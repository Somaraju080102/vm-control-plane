import subprocess

def run_service_cmd(service, action):
    if action == "status":
        cmd = ["systemctl", "is-active", service]
    else:
        cmd = ["systemctl", action, service]

    result = subprocess.run(
        cmd,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True
    )

    if result.returncode != 0:
        raise RuntimeError(result.stderr.strip())

    return result.stdout.strip()
