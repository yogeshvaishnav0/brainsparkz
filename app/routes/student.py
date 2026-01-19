from flask import Blueprint, render_template, request, jsonify, session, redirect, url_for, flash, current_app
from app.models import get_db
from app.curriculum_data import CURRICULUM_CONTENT
from werkzeug.utils import secure_filename
import datetime
import os
from app.utils.helpers import login_required, get_current_user, update_user_streak

student_bp = Blueprint('student', __name__)

@student_bp.route('/onboarding', methods=['GET', 'POST'])
@login_required
def onboarding():
    db = get_db()
    if request.method == 'POST':
        full_name = request.form.get('full_name')
        gender = request.form.get('gender')
        age_group = request.form.get('age_group')
        user_class = request.form.get('class')
        stream = request.form.get('stream')
        study_level = request.form.get('study_level')
        subjects = request.form.getlist('subjects')
        
        db.execute('''
            UPDATE users SET 
            full_name=?, gender=?, age_group=?, class=?, stream=?, study_level=?
            WHERE id=?
        ''', (full_name, gender, age_group, user_class, stream, study_level, session['user_id']))
        
        # Add subjects
        db.execute('DELETE FROM user_subjects WHERE user_id = ?', (session['user_id'],))
        for sub in subjects:
            db.execute('INSERT INTO user_subjects (user_id, subject) VALUES (?, ?)',
                       (session['user_id'], sub))
            
        db.commit()
        db.commit()
        return redirect(url_for('student.welcome'))
        
    return render_template('onboarding.html')

@student_bp.route('/welcome')
@login_required
def welcome():
    user = get_current_user()
    return render_template('welcome.html', user=user)

@student_bp.route('/student_home')
@login_required
def student_home():
    user = get_current_user()
    db = get_db()
    subjects = db.execute('SELECT subject FROM user_subjects WHERE user_id = ?', (user['id'],)).fetchall()
    subject_list = [s['subject'].strip() for s in subjects]
    
    # Get progress for UI
    total_xp = user['xp']
    streak = user['day_streak']
    
    # For now, pass all curriculum data for the user's class
    class_content = CURRICULUM_CONTENT.get(user['class'], {})
    
    # Get user progress
    progress_rows = db.execute('SELECT subject, chapter, summary_completed, quiz_completed, game_completed, activities_completed, deepdive_completed FROM user_progress WHERE user_id = ?', (user['id'],)).fetchall()
    
    progress = {}
    for row in progress_rows:
        if row['subject'] not in progress:
            progress[row['subject']] = {}
        progress[row['subject']][row['chapter']] = {
            'summary': bool(row['summary_completed']),
            'quiz': bool(row['quiz_completed']),
            'game': bool(row['game_completed']),
            'activities': bool(row['activities_completed']),
            'deepdive': bool(row['deepdive_completed'])
        }
    
    return render_template('student_home.html', 
                         user=user, 
                         subjects=subject_list,
                         curriculum=class_content,
                         progress=progress,
                         total_xp=total_xp,
                         streak=streak)

# ----------------- ACTIVITY ROUTES -----------------
@student_bp.route('/summary/<subject>/<chapter>')
@login_required
def summary(subject, chapter):
    user = get_current_user()
    content = CURRICULUM_CONTENT.get(user['class'], {}).get(subject, {}).get(chapter, {})
    if not content:
        flash("Content not found", "error")
        return redirect(url_for('student.student_home'))
        
    return render_template('content_wrapper.html', 
                         type='summary',
                         content=content['summary'],
                         subject=subject,
                         chapter=chapter)

@student_bp.route('/api/update_progress', methods=['POST'])
@login_required
def update_progress():
    data = request.json
    subject = data.get('subject')
    chapter = data.get('chapter')
    activity_type = data.get('type') # summary, quiz, game, etc.
    score = data.get('score')
    
    db = get_db()
    user_id = session['user_id']
    
    # Check if already completed
    # This needs a proper check to avoid infinite XP. 
    # For now, let's assume if it's not marked in DB, we award.
    
    # Update user_progress
    # First ensure row exists
    progress_row = db.execute('SELECT * FROM user_progress WHERE user_id = ? AND subject = ? AND chapter = ?', 
                            (user_id, subject, chapter)).fetchone()
    
    if not progress_row:
        db.execute('INSERT INTO user_progress (user_id, subject, chapter) VALUES (?, ?, ?)',
                  (user_id, subject, chapter))
        progress_row = {'summary_completed': 0, 'quiz_completed': 0, 'game_completed': 0, 'activities_completed': 0, 'deepdive_completed': 0}

    # Determine validation column based on type
    col_map = {
        'summary': 'summary_completed',
        'quiz': 'quiz_completed',
        'game': 'game_completed',
        'activities': 'activities_completed', 
        'deepdive': 'deepdive_completed'
    }
    
    col = col_map.get(activity_type)
    already_completed = False
    
    if col:
        # Check if already completed
        # Need to re-fetch if we just inserted? No, we can just check logic or DB.
        # Let's rely on DB for robustness
        curr = db.execute(f'SELECT {col} FROM user_progress WHERE user_id = ? AND subject = ? AND chapter = ?',
                        (user_id, subject, chapter)).fetchone()
        if curr and curr[col]:
            already_completed = True
        
        # Mark as complete
        db.execute(f'UPDATE user_progress SET {col} = 1, last_updated = CURRENT_TIMESTAMP WHERE user_id = ? AND subject = ? AND chapter = ?',
                 (user_id, subject, chapter))
    
    awarded = False
    xp = 0
    
    if not already_completed:
        # Award XP based on type
        xp_map = {'summary': 50, 'game': 50, 'activities': 40, 'deepdive': 30}
        
        if (activity_type == 'quiz' or activity_type == 'game') and score is not None:
             xp = int(score)
             # Cap game XP at 50
             if activity_type == 'game' and xp > 50:
                 xp = 50
        else:
             xp = xp_map.get(activity_type, 0)
        
        if xp > 0:
            db.execute('UPDATE users SET xp = xp + ? WHERE id = ?', (xp, user_id))
            awarded = True
            
    # Update Streak regardless of XP award (participation counts)
    # Only if activity is successfully marked (which implies meaningful interaction)
    if awarded or already_completed:
        update_user_streak(user_id, db)
            
    db.commit()
    
    # Get updated user stats
    user = db.execute('SELECT xp, day_streak FROM users WHERE id = ?', (user_id,)).fetchone()
    
    return jsonify({
        'success': True, 
        'awarded': awarded,
        'new_xp': user['xp'],
        'new_streak': user['day_streak']
    })

@student_bp.route('/quiz/<subject>/<chapter>')
@login_required
def quiz(subject, chapter):
    user = get_current_user()
    content = CURRICULUM_CONTENT.get(user['class'], {}).get(subject, {}).get(chapter, {})
    return render_template('quiz.html', 
                         quiz_data=content.get('quiz', []),
                         subject=subject,
                         chapter=chapter,
                         user_class=user['class'])

@student_bp.route('/api/update_subjects', methods=['POST'])
@login_required
def update_subjects():
    data = request.json
    subjects = data.get('subjects')
    
    db = get_db()
    db.execute('DELETE FROM user_subjects WHERE user_id = ?', (session['user_id'],))
    for sub in subjects:
        db.execute('INSERT INTO user_subjects (user_id, subject) VALUES (?, ?)',
                   (session['user_id'], sub))
    db.commit()
    return jsonify({'success': True})

@student_bp.route('/api/get_chapter_content/<class_num>/<subject>/<chapter>')
@login_required
def get_chapter_content(class_num, subject, chapter):
    # Decode chapter if needed, but Flask handles it
    content = CURRICULUM_CONTENT.get(class_num, {}).get(subject, {}).get(chapter, {})
    return jsonify(content)

@student_bp.route('/api/submit_activity', methods=['POST'])
@login_required
def submit_activity():
    if 'file' not in request.files:
        return jsonify({'success': False, 'message': 'No file part'})
    
    file = request.files['file']
    subject = request.form.get('subject')
    chapter = request.form.get('chapter')
    
    if file.filename == '':
        return jsonify({'success': False, 'message': 'No selected file'})
        
    if file:
        filename = secure_filename(file.filename)
        # Unique filename: uid_subject_chapter_timestamp_filename
        timestamp = datetime.datetime.now().strftime("%Y%m%d%H%M%S")
        unique_name = f"{session['user_id']}_{subject}_{chapter}_{timestamp}_{filename}"
        
        # Ensure directory exists (redundant check for safety)
        upload_folder = os.path.join(current_app.static_folder, 'uploads', 'activity_proofs')
        os.makedirs(upload_folder, exist_ok=True)
        
        save_path = os.path.join(upload_folder, unique_name)
        file.save(save_path)
        
        rel_path = f"uploads/activity_proofs/{unique_name}"
        
        # Update DB
        db = get_db()
        db.execute('''
            INSERT INTO activity_submissions (user_id, subject, chapter, image_path)
            VALUES (?, ?, ?, ?)
        ''', (session['user_id'], subject, chapter, rel_path))
        
        # Mark activity as complete and award XP
        # Reuse update_progress logic via internal call or update directly
        # Direct update to ensure atomic transaction within this request
        
        # Check if already completed
        progress_row = db.execute('SELECT activities_completed FROM user_progress WHERE user_id = ? AND subject = ? AND chapter = ?',
                                (session['user_id'], subject, chapter)).fetchone()
        
        awarded = False
        new_xp = 0
                                
        if not progress_row:
             db.execute('INSERT INTO user_progress (user_id, subject, chapter, activities_completed) VALUES (?, ?, ?, 1)',
                       (session['user_id'], subject, chapter))
             new_xp = 40
             db.execute('UPDATE users SET xp = xp + ? WHERE id = ?', (new_xp, session['user_id']))
             awarded = True
        elif not progress_row['activities_completed']:
             db.execute('UPDATE user_progress SET activities_completed = 1, last_updated = CURRENT_TIMESTAMP WHERE user_id = ? AND subject = ? AND chapter = ?',
                      (session['user_id'], subject, chapter))
             new_xp = 40
             db.execute('UPDATE users SET xp = xp + ? WHERE id = ?', (new_xp, session['user_id']))
             awarded = True
        else:
             awarded = False
             new_xp = 0
             
        # Update Streak
        update_user_streak(session['user_id'], db)
             
        db.commit()
        
        user = db.execute('SELECT xp, day_streak FROM users WHERE id = ?', (session['user_id'],)).fetchone()
        
        return jsonify({
            'success': True,
            'awarded': awarded,
            'new_xp': user['xp'],
            'new_streak': user['day_streak'],
            'image_path': rel_path
        })
        
    return jsonify({'success': False, 'message': 'Upload failed'})
