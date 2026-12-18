#!/usr/bin/env python3
"""Extract and syntax-check the C++-embedded JavaScript payload."""

import ast
import pathlib
import re
import subprocess
import sys

source_path = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "plugin_source/source/util.cpp")
source = source_path.read_text(encoding="utf-8")
marker = "static const char kHardcodedJs[] ="
if marker not in source:
    raise SystemExit("Embedded JavaScript payload declaration not found")

block = source.split(marker, 1)[1].split(";\n\n    g_js_payload", 1)[0]
literal_pattern = re.compile(r'^\s*("(?:\\.|[^"\\])*")\s*$', re.MULTILINE)
literals = literal_pattern.findall(block)
if not literals:
    raise SystemExit("No C++ string literals found for embedded JavaScript")

payload = "".join(ast.literal_eval(item) for item in literals)
payload_path = pathlib.Path("/tmp/adlesstube-payload.js")
payload_path.write_text(payload, encoding="utf-8")
print(f"Extracted {len(payload)} bytes of embedded JavaScript")
subprocess.run(["node", "--check", str(payload_path)], check=True)
print("Embedded JavaScript syntax: OK")
