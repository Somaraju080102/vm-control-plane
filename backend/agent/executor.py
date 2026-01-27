import subprocess

def run_service_cmd(service, action):
    if action == "status":
        cmd = ["sudo", "systemctl", "is-active", service]
        result = subprocess.run(
            cmd,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True
        )

        # systemctl semantics
        if result.returncode == 0:
            return "active"
        elif result.returncode == 3:
            return "inactive"
        elif result.returncode == 4:
            return "not-found"
        else:
            return "unknown"

    else:
        cmd = ["sudo", "systemctl", action, service]
        result = subprocess.run(
            cmd,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True
        )

        if result.returncode != 0:
            raise RuntimeError(result.stderr.strip())

        return "ok"
