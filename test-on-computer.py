"""Runs My Voice on this computer only, for testing. Nothing is put online.
Double-click test-on-computer.bat, or run:  python test-on-computer.py"""
import functools, http.server, os, threading, webbrowser

HERE = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    # Set these here because Windows sometimes reports the wrong type for .js files.
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map,
                      ".js": "text/javascript", ".mjs": "text/javascript", ".wasm": "application/wasm",
                      ".html": "text/html", ".webmanifest": "application/manifest+json", ".png": "image/png"}
    def log_message(self, *args):
        pass

for port in range(8020, 8040):
    try:
        server = http.server.ThreadingHTTPServer(("127.0.0.1", port), functools.partial(Handler, directory=HERE))
        break
    except OSError:
        continue
else:
    raise SystemExit("No free port found. Restart the computer and try again.")

url = f"http://localhost:{port}/"
print(f"\n  My Voice is running at {url}\n  Keep this window open while you test. Close it when you are done.\n", flush=True)
if not os.environ.get("NO_BROWSER"):
    threading.Timer(0.5, webbrowser.open, [url]).start()
try:
    server.serve_forever()
except KeyboardInterrupt:
    pass
