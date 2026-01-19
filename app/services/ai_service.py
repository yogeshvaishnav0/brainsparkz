import json
import os
import google.generativeai as genai

# Configure Gemini
# Assumes GEMINI_API_KEY is in environment variables. 
# In a real setup, we might load this from app.config
api_key = os.environ.get("GEMINI_API_KEY")
if not api_key:
    print("WARNING: GEMINI_API_KEY not found in environment variables!")
else:
    print(f"GEMINI_API_KEY found: {api_key[:4]}...{api_key[-4:]}")

genai.configure(api_key=api_key)

model = genai.GenerativeModel('gemini-flash-latest')

def generate_summary(grade, subject, chapter, profile=None, language='en'):
    """
    Generates a chapter summary for a student.
    """
    age_context = f"Age: {profile.get('age_group', '12-14')} years" if profile else f"Class {grade}"
    lang_instruction = "Output strictly in HINDI using Devanagari script." if language == 'hi' else "Output in simple, clear ENGLISH."
    
    prompt = f"""
    You are an AI tutor for school students.
    Subject: {subject}
    Chapter: {chapter}
    Student Profile: Class {grade}, {age_context}.
    
    Task: Write a concise, engaging summary of this chapter.
    Target Audience: {grade}th grade students. Use simple, age-appropriate language.
    Alignment: Strictly NCERT syllabus.
    Language: {lang_instruction}
    
    Output Format: return JSON with a single key 'content' containing the summary text (HTML formatted with <p>, <ul>, <li> etc).
    Example: {{ "content": "<p>...</p>" }}
    """
    
    try:
        response = model.generate_content(prompt)
        text = response.text.strip()
        # Cleanup json fences if present
        if text.startswith("```json"):
            text = text[7:]
        if text.endswith("```"):
            text = text[:-3]
        return json.loads(text)
    except Exception as e:
        print(f"AI Generation Error: {e}")
        return {"content": "<p>Sorry, I couldn't generate the summary at this moment. Please try again.</p>"}

def generate_quiz(grade, subject, chapter, profile=None, language='en'):
    """
    Generates a 5-question MCQ quiz.
    """
    age_context = f"Age: {profile.get('age_group', '12-14')} years" if profile else f"Class {grade}"
    lang_instruction = "Output strictly in HINDI using Devanagari script." if language == 'hi' else "Output in simple, clear ENGLISH."

    prompt = f"""
    You are an AI tutor.
    Subject: {subject} (Class {grade})
    Chapter: {chapter}
    Student Profile: {age_context}.
    
    Task: Create a 5-question MCQ quiz.
    Difficulty: appropriate for this age group. Use simple, direct questions. Avoid complex sentence structures.
    Language: {lang_instruction}
    
    Output Format: JSON Array of objects.
    Example:
    [
        {{ "question": "...", "options": ["A", "B", "C", "D"], "correct": 0, "explanation": "Short explanation why this is correct." }}
    ]
    """
    
    try:
        response = model.generate_content(prompt)
        text = response.text.strip()
        if text.startswith("```json"):
            text = text[7:]
        if text.endswith("```"):
            text = text[:-3]
        return json.loads(text)
    except Exception as e:
        print(f"AI Generation Error: {e}")
        return []

def generate_activity(grade, subject, chapter, profile=None, language='en'):
    """
    Generates a fun activity.
    """
    age_context = f"Age: {profile.get('age_group', '12-14')} years" if profile else f"Class {grade}"
    lang_instruction = "Output strictly in HINDI using Devanagari script." if language == 'hi' else "Output in simple, clear ENGLISH."

    prompt = f"""
    You are an AI educational activity designer.
    Subject: {subject} (Class {grade})
    Chapter: {chapter}
    Student Profile: {age_context}.
    
    Task: Design ONE hands-on or thought experiment activity related to this chapter.
    Complexity: Simple, safe, and doable at home.
    Language: {lang_instruction}
    
    Output Format: JSON string.
    Example:
    {{
        "title": "Activity Name",
        "objective": "What will learn",
        "materials": ["Item 1", "Item 2"],
        "steps": ["Step 1", "Step 2"]
    }}
    """
    
    try:
        response = model.generate_content(prompt)
        text = response.text.strip()
        if text.startswith("```json"):
            text = text[7:]
        if text.endswith("```"):
            text = text[:-3]
        return json.loads(text)
    except Exception as e:
        print(f"AI Generation Error: {e}")
        return {
            "title": "Error",
            "objective": "N/A",
            "materials": [],
            "steps": ["Could not generate activity."]
        }
