from flask import Flask, jsonify
from executor import run_service_cmd
from whitelist import ALLOWED_SERVICES

app = Flask(__name__)

@app.route("/services", methods=["GET"])
def list_services():
    return jsonify(ALLOWED_SERVICES)

@app.route("/services/<name>/<action>", methods=["POST"])
def service_action(name, action):
    if name not in ALLOWED_SERVICES:
        return {"error": "service not allowed"}, 403

    if action not in ALLOWED_SERVICES[name]:
        return {"error": "action not allowed"}, 403
    
    print("Executing service command:", name, action)
    result = run_service_cmd(name, action)
    print(result);

    return {
        "service": name,
        "action": action,
        "result": result
    }

@app.route("/services/<name>/status", methods=["GET"])
def service_status(name):
    print("Checking status for service:", name)
    if name not in ALLOWED_SERVICES:
        return {"error": "service not allowed"}, 403

    result = run_service_cmd(name, "status")
    return {
        "service": name,
        "status": result
    }

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=9000)
