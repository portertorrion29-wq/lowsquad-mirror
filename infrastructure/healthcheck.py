#!/usr/bin/env python3
"""Read-only public endpoint checks. No credentials or stream keys required."""
import argparse
import json
import urllib.request
import urllib.error
from datetime import datetime, timezone

DEFAULTS = ['https://www.low-squad-website.com/', 'https://weelevate.web.app/live', 'https://dbmggang.low-squad-website.com/']

def probe(url):
    result = {'url': url, 'checked_at': datetime.now(timezone.utc).isoformat()}
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'LowSquadHealth/1.0'}), timeout=15) as response:
            result.update(status=response.status, reachable=True, content_type=response.headers.get('Content-Type'))
    except urllib.error.HTTPError as exc:
        result.update(status=exc.code, reachable=True, error='HTTP error')
    except (OSError, ValueError) as exc:
        result.update(reachable=False, error=type(exc).__name__)
    return result

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('urls', nargs='*', help='Public HTTPS endpoints only; never include secrets')
    args = parser.parse_args()
    urls = args.urls or DEFAULTS
    if any(not url.startswith('https://') or '?' in url or '@' in url for url in urls):
        parser.error('Use public HTTPS URLs without credentials or query strings')
    results = [probe(url) for url in urls]
    print(json.dumps(results, indent=2))
    raise SystemExit(0 if all(200 <= r.get('status', 0) < 300 for r in results) else 1)
