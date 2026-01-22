from flask import Flask
from flask_cors import CORS

from routes.services import bp as services_bp
from routes.health import bp as health_bp

app = Flask(__name__)

# ✅ PROPER CORS FOR GET + POST + PREFLIGHT
CORS(
    app,
    resources={r"/api/*": {
        "origins": "http://localhost:5173",
        "methods": ["GET", "POST", "OPTIONS"],
        "allow_headers": ["Content-Type"]
    }}
)

app.register_blueprint(services_bp)
app.register_blueprint(health_bp)

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
