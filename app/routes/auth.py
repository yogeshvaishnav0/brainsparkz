from flask import Blueprint, render_template, request, session, redirect, url_for, flash
from app.models import get_db
from werkzeug.security import check_password_hash, generate_password_hash

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/', methods=['GET'])
@auth_bp.route('/auth', methods=['GET', 'POST'])
def auth_page():
    mode = request.args.get('mode', 'login')
    
    if request.method == 'POST':
        action = request.form.get('action')
        db = get_db()
        
        if action == 'register':
            email = request.form['email']
            password = request.form['password']
            # Basic validation
            if db.execute('SELECT id FROM users WHERE email = ?', (email,)).fetchone():
                flash('Email already exists', 'error')
            else:
                db.execute('INSERT INTO users (email, password) VALUES (?, ?)',
                           (email, generate_password_hash(password)))
                db.commit()
                # Auto login
                user = db.execute('SELECT * FROM users WHERE email = ?', (email,)).fetchone()
                session['user_id'] = user['id']
                return redirect(url_for('student.onboarding'))
                
        elif action == 'login':
            email = request.form['email']
            password = request.form['password']
            user = db.execute('SELECT * FROM users WHERE email = ?', (email,)).fetchone()
            
            if user and check_password_hash(user['password'], password):
                session['user_id'] = user['id']
                # Check if onboarding needed
                if not user['class']:
                    return redirect(url_for('student.onboarding'))
                return redirect(url_for('student.student_home'))
            else:
                flash('Invalid credentials', 'error')
                
    return render_template('auth.html', mode=mode)

@auth_bp.route('/logout')
def logout():
    session.clear()
    return redirect(url_for('auth.auth_page'))

@auth_bp.route('/forgot_password', methods=['GET', 'POST'])
def forgot_password():
    if request.method == 'POST':
        step = request.form.get('step')
        db = get_db()
        
        if step == '1':
            email = request.form.get('email')
            full_name = request.form.get('full_name')
            
            user = db.execute('SELECT * FROM users WHERE email = ? AND full_name = ?', 
                            (email, full_name)).fetchone()
            
            if user:
                return render_template('forgot_password.html', step='2', email=email, full_name=full_name)
            else:
                flash('Invalid email or full name', 'error')
                return render_template('forgot_password.html', step='1')
                
        elif step == '2':
            email = request.form.get('email')
            full_name = request.form.get('full_name')
            new_password = request.form.get('new_password')
            
            # Verify again just to be safe
            user = db.execute('SELECT * FROM users WHERE email = ? AND full_name = ?', 
                            (email, full_name)).fetchone()
                            
            if user:
                hashed_password = generate_password_hash(new_password)
                db.execute('UPDATE users SET password = ? WHERE id = ?', 
                         (hashed_password, user['id']))
                db.commit()
                flash('Password reset successfully! Please login.', 'success')
                return redirect(url_for('auth.auth_page', mode='login'))
            else:
                flash('Something went wrong. Please try again.', 'error')
                return render_template('forgot_password.html', step='1')
    
    return render_template('forgot_password.html', step='1')
