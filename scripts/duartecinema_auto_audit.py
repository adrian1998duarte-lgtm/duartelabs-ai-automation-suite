#!/usr/bin/env python3
"""
DuarteCinema Pro - Automated Health, Integrity & Streaming Server Auditor
Exit code 0 = ALL_HEALTHY
Exit code 1 = ISSUES_FOUND (prints actionable diagnostics for auto-repair)
"""
import concurrent.futures
import json
import os
import re
import ssl
import subprocess
import sys
import time
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(ROOT, 'docs')
HTML_PATH = os.path.join(DOCS, 'cinema.html')
JS_PATH = os.path.join(DOCS, 'assets', 'cinema.js')
CSS_PATH = os.path.join(DOCS, 'assets', 'cinema.css')
MANIFEST_PATH = os.path.join(DOCS, 'manifest.json')
SW1_PATH = os.path.join(DOCS, 'sw.js')
SW2_PATH = os.path.join(ROOT, 'sw.js')

TMDB_KEY = '844dba0bfd8f3a4f3799f6130ef9e335'
SSL_CTX = ssl._create_unverified_context()
HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    'Referer': 'https://adrian1998duarte-lgtm.github.io/',
}


def http_probe(label, url, timeout=15, expect_min_len=200, retries=1):
    req = urllib.request.Request(url, headers=HEADERS)
    read_size = 8192 if expect_min_len >= 200 else max(expect_min_len, 256)
    last_err = None
    for attempt in range(retries + 1):
        try:
            with urllib.request.urlopen(req, timeout=timeout, context=SSL_CTX) as r:
                body = r.read(read_size)
                ok = (200 <= r.status < 400) and (len(body) >= expect_min_len)
                return (label, ok, f'HTTP {r.status} ({len(body)}B)')
        except Exception as e:
            last_err = e
            if attempt < retries:
                time.sleep(1.5)
    return (label, False, str(last_err))


def main():
    issues = []
    warnings = []

    html = open(HTML_PATH, encoding='utf-8').read()
    js = open(JS_PATH, encoding='utf-8').read()
    css = open(CSS_PATH, encoding='utf-8').read()

    # 1. JS syntax check via node --check
    for p in (JS_PATH, SW1_PATH, SW2_PATH):
        res = subprocess.run(['node', '--check', p], capture_output=True, text=True)
        if res.returncode != 0:
            issues.append(f'JS_SYNTAX_ERROR in {os.path.relpath(p, ROOT)}: {res.stderr.strip()}')

    # 2. SW sync check
    if open(SW1_PATH, encoding='utf-8').read() != open(SW2_PATH, encoding='utf-8').read():
        issues.append('SW_DESYNC: docs/sw.js and root sw.js differ')

    # 3. CSS brace balance & undefined CSS vars
    if css.count('{') != css.count('}'):
        issues.append(f'CSS_BRACE_MISMATCH: {{={css.count("{")} }}={css.count("}")}')
    defined_vars = set(re.findall(r'(--[A-Za-z0-9\-]+)\s*:', css))
    used_vars = set(re.findall(r'var\(\s*(--[A-Za-z0-9\-]+)', css))
    undef_vars = sorted(used_vars - defined_vars)
    if undef_vars:
        issues.append(f'CSS_UNDEFINED_VARS: {undef_vars}')

    # 4. HTML integrity: duplicate IDs, <script> balance, empty src=""
    ids = re.findall(r'\bid="([^"]+)"', html)
    dup_ids = sorted({i for i in ids if ids.count(i) > 1})
    if dup_ids:
        issues.append(f'HTML_DUPLICATE_IDS: {dup_ids}')
    open_s = len(re.findall(r'<script\b', html, re.I))
    close_s = len(re.findall(r'</script>', html, re.I))
    if open_s != close_s:
        issues.append(f'HTML_SCRIPT_TAG_MISMATCH: open={open_s} close={close_s}')
    if re.search(r'src=""', html):
        issues.append('HTML_EMPTY_SRC_FOUND')

    # 5. Missing getElementById targets & missing inline handlers
    js_get_ids = set(re.findall(r"getElementById\(\s*['\"]([^'\"]+)['\"]\s*\)", js))
    known_ids = set(ids) | set(re.findall(r'id="([^"]+)"', js))
    missing_ids = sorted(js_get_ids - known_ids)
    if missing_ids:
        issues.append(f'MISSING_DOM_IDS: {missing_ids}')

    fn_defs = set(re.findall(r'function\s+([A-Za-z0-9_$]+)\s*\(', js))
    builtin = {'if', 'document', 'window', 'event', 'this', 'console', 'parseInt', 'parseFloat'}
    missing_fns = set()
    for attr in re.findall(r'\bon(?:click|change|input|focus|keydown)="([^"]+)"', html):
        for fn in re.findall(r'\b([A-Za-z_$][A-Za-z0-9_$]*)\s*\(', attr):
            if fn not in fn_defs and fn not in builtin and not fn.startswith('getElement'):
                missing_fns.add(fn)
    if missing_fns:
        issues.append(f'MISSING_INLINE_HANDLERS: {sorted(missing_fns)}')

    top_fns = re.findall(r'^function\s+([A-Za-z0-9_$]+)\s*\(', js, re.M)
    dup_fns = sorted({f for f in top_fns if top_fns.count(f) > 1})
    if dup_fns:
        issues.append(f'DUPLICATE_TOP_FUNCTIONS: {dup_fns}')

    if re.search(r'[^A-Za-z0-9_](?:alert|confirm)\(', js):
        issues.append('BLOCKING_NATIVE_DIALOG_FOUND (alert/confirm)')

    # 6. Manifest icons & shortcuts check
    try:
        man = json.load(open(MANIFEST_PATH, encoding='utf-8'))
        for ic in man.get('icons', []):
            p = os.path.join(DOCS, ic['src'].lstrip('./'))
            if not os.path.exists(p):
                issues.append(f'MANIFEST_MISSING_ICON: {ic["src"]}')
        for sc in man.get('shortcuts', []):
            u = sc.get('url', '').split('?')[0]
            if u.startswith('/'):
                issues.append(f'MANIFEST_ROOT_RELATIVE_SHORTCUT: {u}')
            else:
                p = os.path.join(DOCS, u.lstrip('./'))
                if not os.path.exists(p):
                    issues.append(f'MANIFEST_MISSING_SHORTCUT: {u}')
    except Exception as e:
        issues.append(f'MANIFEST_INVALID_JSON: {e}')

    # 7. Live network checks: TMDB API, Active Embed Servers, 4 Radio Lofi streams
    probes = [
        ('TMDB API', f'https://api.themoviedb.org/3/movie/693134?api_key={TMDB_KEY}&language=es-MX', 100),
        ('PlayLatin (Movie)', 'https://playlatinsrc.co/embed/movie/tt15239678', 1000),
        ('PlayLatin (Series)', 'https://playlatinsrc.co/custom/serial/tt38201910/1/4', 1000),
        ('VidLink Pro 4K', 'https://vidlink.pro/movie/693134?sub_lang=es', 500),
        ('VidSrc ME (HD)', 'https://vidsrc.me/embed/movie?tmdb=693134&ds_lang=es', 500),
        ('VidFast Pro 4K', 'https://vidfast.pro/movie/693134?theme=f43f5e', 500),
        ('VidSrc SU (Sub S4)', 'https://vidsrc.su/embed/movie/693134', 500),
    ]
    for idx, rurl in enumerate(re.findall(r"streamUrl:\s*'([^']+)'", js), 1):
        probes.append((f'Radio Lofi #{idx}', rurl, 64))

    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as ex:
        futs = [ex.submit(http_probe, lbl, u, 15, min_l) for lbl, u, min_l in probes]
        for fut in futs:
            lbl, ok, info = fut.result()
            status_tag = 'OK' if ok else 'FAIL'
            print(f'  [{status_tag:4s}] {lbl:20s} -> {info}')
            if not ok:
                # External servers can have transient blips; flag as issue so agent can verify/replace
                issues.append(f'ENDPOINT_DOWN: {lbl} ({info})')

    print('----------------------------------------')
    print(f'STATIC_AND_LIVE_SUMMARY: issues={len(issues)} warnings={len(warnings)}')
    for iss in issues:
        print('  ISSUE:', iss)
    if not issues:
        print('STATUS: ALL_HEALTHY')
        sys.exit(0)
    else:
        print('STATUS: ISSUES_FOUND')
        sys.exit(1)


if __name__ == '__main__':
    main()
