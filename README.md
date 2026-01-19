# BrainSparkz - AI-Powered Learning Platform

BrainSparkz is an interactive, gamified learning platform designed for school students (Classes 6-10). It aligns with the NCERT curriculum and leverages AI to generate personalized summaries, quizzes, and activities. The platform features gamification elements like XP, streaks, and leaderboards to keep students engaged.

## 🚀 Key Features

*   **AI-Driven Content**: Generates chapter summaries, quizzes, and hands-on activities on demand (Strictly NCERT aligned).
*   **Gamification**: Earn XP for every task, maintain daily streaks, and compete on the global leaderboard.
*   **Interactive Games**: Subject-specific mini-games to reinforce learning concepts.
*   **Progress Tracking**: Visual dashboard tracking completion of summaries, quizzes, and activities.
*   **Mobile-First Design**: Fully responsive UI optimized for mobile devices.

## 🛠️ Technology Stack

*   **Backend**: Python, Flask
*   **Database**: SQLite
*   **AI Engine**: Google Gemini API
*   **Frontend**: HTML5, CSS3, JavaScript (Vanilla)

## 📂 Project Structure

```
brainsparkz-main/
├── app/
│   ├── routes/         # Route controllers (Auth, Student, Game, AI, Main)
│   ├── services/       # Business logic (AI Service)
│   ├── models/         # Database models & schema initialization
│   ├── utils/          # Helper functions (Auth, Decorators)
│   ├── config.py       # Configuration settings
│   └── curriculum_data.py # Static NCERT curriculum mapping
├── static/             # CSS, JS, Images, Games, Uploads
├── templates/          # HTML Templates (Jinja2)
├── BrainSparkz.db      # SQLite Database
├── requirements.txt    # Python dependencies
└── app.py              # Application entry point
```

## ⚙️ Setup & Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd brainsparkz-main
    ```

2.  **Create a virtual environment:**
    ```bash
    python3 -m venv .venv
    source .venv/bin/activate  # On Windows: .venv\Scripts\activate
    ```

3.  **Install dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

4.  **Set up Environment Variables:**
    Create a `.env` file in the root directory:
    ```ini
    FLASK_APP=app.py
    FLASK_ENV=development
    SECRET_KEY=your_secret_key_here
    GEMINI_API_KEY=your_google_gemini_api_key
    ```

5.  **Initialize Database:**
    The database (`BrainSparkz.db`) is automatically initialized on the first run if it doesn't exist.

## ▶️ Running the Application

Start the Flask server:

```bash
python3 app.py
```

Access the application at `http://localhost:5000`.

## 🧪 Verification

*   **Login/Register**: Create a new account to see the Onboarding flow.
*   **Leaderboard**: Check the dashboard to see your rank.
*   **AI Content**: Navigate to a subject chapter and click "Generate Summary" to test AI integration.
*   **Streak**: Complete an activity to see your daily streak increment.

## 📝 License

This project is for educational purposes.