# core/agent_client.py

import requests
from config import VM_AGENT_BASE_URL

TIMEOUT = 3  # seconds

def agent_get(path):
    url = f"{VM_AGENT_BASE_URL}{path}"
    resp = requests.get(url, timeout=TIMEOUT)
    resp.raise_for_status()
    return resp.json()

def agent_post(path):
    url = f"{VM_AGENT_BASE_URL}{path}"
    resp = requests.post(url, timeout=TIMEOUT)
    resp.raise_for_status()
    return resp.json()
