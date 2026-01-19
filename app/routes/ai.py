from flask import Blueprint, request, jsonify, session, current_app
from app.utils.helpers import get_current_user as get_current_user_profile, get_db
from app.services.ai_service import generate_summary, generate_quiz, generate_activity
import json

ai_bp = Blueprint('ai', __name__, url_prefix='/ai')



def get_cached_content(class_level, subject, chapter, content_type, language='en'):
    db = get_db()
    # Cache key now effectively includes language via the content_type or a composite key
    # Since we can't easily change DB schema of ai_content, we'll append lang to content_type or separate it
    # Easier to append to content_type for now: e.g. 'summary_en', 'summary_hi'
    # Or just rely on the fact that we can store JSON. But efficient lookup is better.
    
    type_key = f"{content_type}_{language}"
    
    row = db.execute('''
        SELECT content_data FROM ai_content 
        WHERE class_level = ? AND subject = ? AND chapter = ? AND content_type = ?
    ''', (class_level, subject, chapter, type_key)).fetchone()
    
    if row:
        return json.loads(row['content_data'])
    return None

def cache_content(class_level, subject, chapter, content_type, data, language='en'):
    db = get_db()
    type_key = f"{content_type}_{language}"
    
    db.execute('''
        INSERT INTO ai_content (class_level, subject, chapter, content_type, content_data)
        VALUES (?, ?, ?, ?, ?)
    ''', (class_level, subject, chapter, type_key, json.dumps(data)))
    db.commit()

@ai_bp.route('/generate/summary', methods=['POST'])
def get_summary():
    data = request.json
    subject = data.get('subject')
    chapter = data.get('chapter')
    class_level = data.get('class') or session.get('class', '7')
    language = data.get('language', 'en')
    
    user = get_current_user_profile()
    profile = {
        'age_group': user['age_group'] if user else '12-14',
        'study_level': user['study_level'] if user else 'Standard',
        'stream': user['stream'] if user else None
    }
    
    # Check cache
    cached = get_cached_content(class_level, subject, chapter, 'summary', language)
    if cached:
        return jsonify(cached)
        
    # Generate
    result = generate_summary(class_level, subject, chapter, profile, language)
    
    # Cache if successful
    if result and 'content' in result:
        cache_content(class_level, subject, chapter, 'summary', result, language)
        
    return jsonify(result)

@ai_bp.route('/generate/quiz', methods=['POST'])
def get_quiz():
    data = request.json
    subject = data.get('subject')
    chapter = data.get('chapter')
    class_level = data.get('class') or session.get('class', '7')
    language = data.get('language', 'en')
    
    user = get_current_user_profile()
    profile = {
        'age_group': user['age_group'] if user else '12-14',
        'study_level': user['study_level'] if user else 'Standard'
    }
    
    cached = get_cached_content(class_level, subject, chapter, 'quiz', language)
    if cached:
        return jsonify({'questions': cached})
        
    result = generate_quiz(class_level, subject, chapter, profile, language)
    
    if result and isinstance(result, list) and len(result) > 0:
        cache_content(class_level, subject, chapter, 'quiz', result, language)
        
    return jsonify({'questions': result})

@ai_bp.route('/generate/activity', methods=['POST'])
def get_activity():
    data = request.json
    subject = data.get('subject')
    chapter = data.get('chapter')
    class_level = data.get('class') or session.get('class', '7')
    language = data.get('language', 'en')
    
    user = get_current_user_profile()
    profile = {
        'age_group': user['age_group'] if user else '12-14'
    }
    
    cached = get_cached_content(class_level, subject, chapter, 'activity', language)
    if cached:
        return jsonify(cached)
        
    result = generate_activity(class_level, subject, chapter, profile, language)
    
    if result and 'title' in result:
        cache_content(class_level, subject, chapter, 'activity', result, language)
        
    return jsonify(result)
