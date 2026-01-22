from flask import Blueprint
from core.agent_client import agent_get, agent_post

bp = Blueprint("services", __name__, url_prefix="/api")

@bp.route("/services", methods=["GET"])
def list_services():
    return agent_get("/services")

@bp.route("/services/<name>/status", methods=["GET"])
def service_status(name):
    return agent_get(f"/services/{name}/status")

@bp.route("/services/<name>/<action>", methods=["POST"])
def service_action(name, action):
    return agent_post(f"/services/{name}/{action}")
