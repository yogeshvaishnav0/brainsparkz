from flask import Blueprint, render_template, request, jsonify, session, redirect, url_for
from app.models import get_db
from app.utils.helpers import login_required, get_current_user

main_bp = Blueprint('main', __name__)

@main_bp.route('/')
def index():
    if 'user_id' in session:
        return redirect(url_for('student.student_home'))
    return render_template('index.html')

@main_bp.route('/about_us')
def about_us():
    return render_template('about_us.html')

@main_bp.route('/leaderboard')
@login_required
def leaderboard():
    db = get_db()
    user_id = session['user_id']
    limit = request.args.get('limit', '20')
    search_query = request.args.get('q', '').strip()
    
    # Base query for ranking
    rank_query = '''
        SELECT id, full_name, xp, avatar, class, day_streak as streak,
        row_number() OVER (ORDER BY xp DESC) as rank 
        FROM users
    '''
    
    # 1. Get ALL leaders with rank (CTE approach best for filtering after ranking)
    # SQLite 3.25+ supports window functions which we are using.
    # To filter by name AFTER ranking, we need a subquery.
    
    query = f'''
        WITH RankedUsers AS (
            {rank_query}
        )
        SELECT * FROM RankedUsers
    '''
    
    params = []
    
    # Apply Search Logic
    if search_query:
        query += ' WHERE full_name LIKE ?'
        params.append(f'%{search_query}%')
    
    # Apply Limit Logic (only if not searching, or if explicit limit)
    # If searching, we usually show all matches or a higher limit.
    # If showing "Top 20", we limit.
    # If "Show Full", we don't limit (or limit high).
    
    if limit != 'all' and not search_query:
        query += f' LIMIT {limit}'
        
    leaders = db.execute(query, params).fetchall()
    
    # 2. Get Current User's Rank & Info
    user_rank_info = db.execute('''
        SELECT * FROM (
            SELECT id, full_name, xp, avatar, class, day_streak as streak,
            row_number() OVER (ORDER BY xp DESC) as rank 
            FROM users
        ) WHERE id = ?
    ''', (user_id,)).fetchone()
    
    # 3. Determine if current user is in the fetched list
    user_in_list = any(l['id'] == user_id for l in leaders)
    
    return render_template('leaderboard.html', 
                         leaders=leaders, 
                         user_rank=user_rank_info, 
                         user_in_list=user_in_list,
                         current_limit=limit,
                         search_query=search_query,
                         current_user=get_current_user())

@main_bp.route('/api/user_details/<int:user_id>')
@login_required
def get_user_details(user_id):
    db = get_db()
    user = db.execute('SELECT id, full_name, avatar, class, xp, day_streak FROM users WHERE id = ?', (user_id,)).fetchone()
    if not user:
        return jsonify({'error': 'User not found'}), 404
    
    # Get preferred language if available in local storage-like way, but usually it's client side. 
    # Whatever, we return what we have. User model doesn't seem to have language column explicit in `auth` route inserts?
    # Checking auth route: users table has email, password, full_name, gender, age_group, class, stream, study_level.
    # No language column found in route.py. It might be in localStorage on client.
    # We will return None for language and handle it on frontend or just omit it if not in DB.
    
    return jsonify({
        'id': user['id'],
        'full_name': user['full_name'],
        'avatar': user['avatar'],
        'class': user['class'],
        'xp': user['xp'],
        'streak': user['day_streak']
    })
