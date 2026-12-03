#!/usr/bin/env python3
"""
DuarteTV Pro — Automated Stream Health Verifier
Validates HTTPS channel streams in docs/assets/tv.js concurrently and writes
docs/stream_health_report.json (plus optional GitHub Actions Job Summary).
Usage:
  python scripts/check_tv_streams.py
  python scripts/check_tv_streams.py --prune-dead
"""

import argparse
import concurrent.futures
import datetime
import json
import os
import pathlib
import re
import ssl
import urllib.error
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
TV_JS_PATH = ROOT / "docs" / "assets" / "tv.js"
REPORT_PATH = ROOT / "docs" / "stream_health_report.json"

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
    "Accept": "*/*",
}

SSL_CTX = ssl.create_default_context()
SSL_CTX.check_hostname = False
SSL_CTX.verify_mode = ssl.CERT_NONE


def check_url(url: str, timeout: int = 6):
    try:
        req = urllib.request.Request(url, headers=HEADERS, method="GET")
        with urllib.request.urlopen(req, timeout=timeout, context=SSL_CTX) as resp:
            status = resp.status
            resp.read(128)
            return {"url": url, "ok": 200 <= status < 400, "status": status, "error": None}
    except urllib.error.HTTPError as e:
        return {"url": url, "ok": False, "status": e.code, "error": f"HTTP {e.code}"}
    except Exception as e:
        return {"url": url, "ok": False, "status": 0, "error": str(e)[:80]}


def main():
    parser = argparse.ArgumentParser(description="Check DuarteTV stream health.")
    parser.add_argument("--prune-dead", action="store_true", help="Remove offline channels from defaultChannels in docs/assets/tv.js")
    args = parser.parse_args()

    tv_js = TV_JS_PATH.read_text(encoding="utf-8")
    m = re.search(r"var defaultChannels = (\[.*?\]);", tv_js)
    if not m:
        raise RuntimeError("Could not find defaultChannels array in docs/assets/tv.js")

    default_channels = json.loads(m.group(1))
    def_results = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=20) as ex:
        futs = {ex.submit(check_url, c["url"]): c for c in default_channels if c.get("url")}
        for fut in concurrent.futures.as_completed(futs):
            c = futs[fut]
            def_results[c["id"]] = fut.result()

    online_def = [c for c in default_channels if def_results.get(c["id"], {}).get("ok")]
    offline_def = [
        {
            "id": c["id"],
            "name": c.get("name"),
            "country": c.get("country"),
            "url": c.get("url"),
            "error": def_results.get(c["id"], {}).get("error"),
        }
        for c in default_channels
        if not def_results.get(c["id"], {}).get("ok")
    ]

    # Check direct VIP/Ent HTTPS streams (.m3u8 / .mpd)
    vip_start = tv_js.find("function getSportsVipChannels")
    vip_end = tv_js.find("function loadSportsVipPack")
    vip_section = tv_js[vip_start:vip_end] if (vip_start != -1 and vip_end != -1) else ""
    vip_direct_urls = sorted(
        set(u for u in re.findall(r"url:\s*'(https://[^']+)'", vip_section) if (".m3u8" in u or ".mpd" in u))
    )
    vip_checks = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=15) as ex:
        vip_checks = list(ex.map(check_url, vip_direct_urls))

    vip_ok = sum(1 for r in vip_checks if r["ok"])
    vip_fail = [r for r in vip_checks if not r["ok"]]

    if args.prune_dead and offline_def:
        dead_ids = {x["id"] for x in offline_def}
        kept = [c for c in default_channels if c["id"] not in dead_ids]
        new_line = "var defaultChannels = " + json.dumps(kept, ensure_ascii=False, separators=(",", ":")) + ";"
        tv_js_updated = tv_js[: m.start()] + new_line + tv_js[m.end() :]
        TV_JS_PATH.write_text(tv_js_updated, encoding="utf-8")
        print(f"Pruned {len(dead_ids)} offline channels from defaultChannels ({len(default_channels)} -> {len(kept)}).")

    report = {
        "checkedAtUtc": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "defaultChannels": {
            "total": len(default_channels),
            "online": len(online_def),
            "offline": len(offline_def),
            "healthPercent": round((len(online_def) / max(len(default_channels), 1)) * 100, 1),
            "offlineList": offline_def,
        },
        "vipDirectStreams": {
            "total": len(vip_checks),
            "online": vip_ok,
            "offline": len(vip_fail),
            "offlineList": vip_fail,
        },
    }

    REPORT_PATH.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(
        f"DuarteTV Health Check Complete: defaultChannels {len(online_def)}/{len(default_channels)} online "
        f"({report['defaultChannels']['healthPercent']}%), VIP direct {vip_ok}/{len(vip_checks)} online."
    )

    summary_file = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary_file:
        lines = [
            "## 📡 DuarteTV Pro — Reporte Semanal de Señales",
            f"- **Fecha UTC:** `{report['checkedAtUtc']}`",
            f"- **Canales Base:** **{len(online_def)}/{len(default_channels)}** activos (`{report['defaultChannels']['healthPercent']}%`)",
            f"- **Streams VIP Directos (HLS/DASH):** **{vip_ok}/{len(vip_checks)}** activos",
        ]
        if offline_def:
            lines.append("\n### ⚠️ Canales Base Fuera de Línea")
            for x in offline_def[:25]:
                lines.append(f"- `{x['id']}` **{x['name']}** ({x['country']}): `{x['error']}`")
        with open(summary_file, "a", encoding="utf-8") as sf:
            sf.write("\n".join(lines) + "\n")


if __name__ == "__main__":
    main()
