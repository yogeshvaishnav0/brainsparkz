from flask import Flask
import os
from dotenv import load_dotenv

load_dotenv()

from .config import Config

def create_app(config_class=Config):
    app = Flask(__name__, template_folder='../templates', static_folder='../static')
    app.config.from_object(config_class)

    # Initialize extensions if any (e.g. login manager)

    # Inject translations context (using defaults)
    @app.context_processor
    def inject_translations():
        return dict(translations={})


    # Register Blueprints
    from .routes import main_bp, auth_bp, student_bp, game_bp, ai_bp
    app.register_blueprint(main_bp)
    app.register_blueprint(auth_bp)
    app.register_blueprint(student_bp)
    app.register_blueprint(game_bp)
    app.register_blueprint(ai_bp)

    from .models import init_db
    with app.app_context():
        # Ensure database exists
        if not os.path.exists(app.config['DATABASE_PATH']):
            init_db()

    return app
