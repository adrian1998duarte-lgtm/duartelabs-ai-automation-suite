#!/usr/bin/env python3
"""
DuarteCinema Pro - Silent Hourly Background Guard
Runs duartecinema_auto_audit.py completely silently (0 new Antigravity chats when healthy).
Only wakes up the AI repair agent if a real, persistent failure survives a retry.
"""
import datetime
import os
import subprocess
import sys
import time

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIT_SCRIPT = os.path.join(REPO_ROOT, 'scripts', 'duartecinema_auto_audit.py')
PYTHON_EXE = sys.executable
AGENTAPI_BIN = r'C:\Users\Duart\.gemini\antigravity\bin\agentapi.bat'
LOG_PATH = r'C:\Users\Duart\.gemini\config\sidecars\duartecinema-hourly-debugger\health.log'


def append_log(status, detail=''):
    try:
        os.makedirs(os.path.dirname(LOG_PATH), exist_ok=True)
        ts = datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        line = f'[{ts}] {status}' + (f' | {detail}' if detail else '') + '\n'
        lines = []
        if os.path.exists(LOG_PATH):
            with open(LOG_PATH, encoding='utf-8', errors='ignore') as f:
                lines = f.readlines()[-49:]
        lines.append(line)
        with open(LOG_PATH, 'w', encoding='utf-8') as f:
            f.writelines(lines)
    except Exception:
        pass


def run_audit():
    res = subprocess.run(
        [PYTHON_EXE, AUDIT_SCRIPT],
        capture_output=True,
        text=True,
        timeout=60,
    )
    return res.returncode, (res.stdout or '') + (res.stderr or '')


def main():
    code, out = run_audit()
    if code == 0:
        append_log('ALL_HEALTHY', '10/10 live checks + static checks passed (silent)')
        return 0

    # Retry once after 5s to filter out brief network/provider blips
    time.sleep(5)
    code2, out2 = run_audit()
    if code2 == 0:
        append_log('ALL_HEALTHY', 'Recovered on retry (transient blip ignored)')
        return 0

    # Extract concise issue lines for the AI repair agent
    issue_lines = [ln.strip() for ln in out2.splitlines() if 'ISSUE:' in ln or '[FAIL]' in ln]
    summary = '; '.join(issue_lines[:6]) or 'Audit failed with non-zero exit code'
    append_log('ISSUES_FOUND', summary)

    if os.path.exists(AGENTAPI_BIN):
        prompt = (
            'ALERTA REAL de DuarteCinema Pro (falló 2 veces seguidas en la auditoría automática silenciosa).\n'
            f'Errores detectados: {summary}\n'
            f'Repositorio: {REPO_ROOT}\n'
            'Instrucciones: 1) Corrige solo los errores reales en docs/cinema.html, docs/assets/cinema.js, '
            'docs/assets/cinema.css, docs/manifest.json, docs/sw.js o sw.js (manteniendo docs/sw.js y sw.js idénticos '
            'y subiendo ?v= y CACHE_NAME). 2) Vuelve a correr python '
            f'"{AUDIT_SCRIPT}" hasta obtener STATUS: ALL_HEALTHY. 3) Haz git add SOLO de los archivos de DuarteCinema '
            '(NUNCA toques LEADS_PROSPECCION_DUARTELABS.csv ni .github/workflows/), commit y git push origin main.'
        )
        subprocess.run([AGENTAPI_BIN, 'new-conversation', '--', prompt], check=False)
    return 1


if __name__ == '__main__':
    sys.exit(main())
