import functools
import datetime
from flask import session, redirect, url_for
from app.models import get_db

def login_required(view):
    @functools.wraps(view)
    def wrapped_view(**kwargs):
        if 'user_id' not in session:
            return redirect(url_for('auth.auth_page', mode='login'))
        return view(**kwargs)
    return wrapped_view

def get_current_user():
    if 'user_id' not in session:
        return None
    db = get_db()
    user = db.execute('SELECT * FROM users WHERE id = ?', (session['user_id'],)).fetchone()
    if not user:
        session.clear()
        return None
    return user

def update_user_streak(user_id, db):
    """
    Updates user streak based on last activity date.
    Should be called whenever a user completes a meaningful task (summary, quiz, game, activity).
    """
    user = db.execute('SELECT last_activity_date, day_streak FROM users WHERE id = ?', (user_id,)).fetchone()
    if not user:
        return
        
    last_active = user['last_activity_date']
    current_streak = user['day_streak'] or 0
    today = datetime.date.today().isoformat()
    
    # If already active today, do nothing
    if last_active == today:
        return
        
    yesterday = (datetime.date.today() - datetime.timedelta(days=1)).isoformat()
    
    # If active yesterday, increment. Else reset to 1.
    if last_active == yesterday:
        new_streak = current_streak + 1
    else:
        new_streak = 1
        
    db.execute('UPDATE users SET day_streak = ?, last_activity_date = ? WHERE id = ?', 
               (new_streak, today, user_id))
