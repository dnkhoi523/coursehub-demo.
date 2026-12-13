"""Smoke test chi-doc de kiem tra release CourseHub qua Nginx."""

from __future__ import annotations

import json
import sys
import urllib.error
import urllib.request


BASE_URL = "http://127.0.0.1:8080/api"


def get_json(path: str) -> tuple[int, object]:
    request = urllib.request.Request(f"{BASE_URL}{path}", method="GET")
    try:
        with urllib.request.urlopen(request, timeout=5) as response:
            return response.status, json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8")
        raise RuntimeError(f"HTTP {exc.code} for {path}: {body}") from exc


def main() -> int:
    checks = [
        "/sections",
        "/sections?available_only=true",
        "/sections?course_code=INT2204",
        "/sections?course_code=INT9999",
        "/sections?course_code=INT2204&available_only=true",
    ]

    for path in checks:
        status, body = get_json(path)
        if status != 200:
            raise RuntimeError(f"{path}: expected 200, got {status}")
        if not isinstance(body, list):
            raise RuntimeError(f"{path}: expected JSON array")
        if "available_only=true" in path:
            for row in body:
                if int(row["remaining"]) <= 0:
                    raise RuntimeError(f"{path}: found full or overfull section")
        if "course_code=INT9999" in path and body != []:
            raise RuntimeError(f"{path}: expected []")
        print(f"PASS {path}: HTTP 200, {len(body)} rows")

    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except (RuntimeError, urllib.error.URLError) as exc:
        print(f"FAIL {exc}", file=sys.stderr)
        raise SystemExit(1)