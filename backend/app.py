from flask import Flask, request, make_response
from routes.services import bp as services_bp
from routes.health import bp as health_bp

app = Flask(__name__)

# 🔥 MANUAL CORS — NO LIB, NO MAGIC
@app.after_request
def add_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"] = "http://localhost:5173"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    response.headers["Access-Control-Allow-Credentials"] = "true"
    return response

# 🔥 HANDLE PREFLIGHT
@app.route("/api/<path:path>", methods=["OPTIONS"])
def options_handler(path):
    return make_response("", 204)

app.register_blueprint(services_bp)
app.register_blueprint(health_bp)

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
