import os

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'dev-key-very-secret'
    DATABASE_PATH = os.path.join(os.getcwd(), 'database.db')
    DEBUG = True
