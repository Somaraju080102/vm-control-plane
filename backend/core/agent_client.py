import requests
from config import VM_AGENT_BASE_URL

TIMEOUT = 3

def agent_get(path):
    url = f"{VM_AGENT_BASE_URL}{path}"
    try:
        resp = requests.get(url, timeout=TIMEOUT)
        resp.raise_for_status()
        return resp.json()
    except Exception as e:
        # NEVER crash backend for status
        return {"status": "unknown", "error": str(e)}

def agent_post(path):
    url = f"{VM_AGENT_BASE_URL}{path}"
    try:
        resp = requests.post(url, timeout=TIMEOUT)
        resp.raise_for_status()
        return resp.json()
    except Exception as e:
        return {"result": "error", "error": str(e)}
