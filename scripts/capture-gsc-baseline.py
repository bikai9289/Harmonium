"""Read-only GSC baseline; requires an existing authorized OAuth access token.

Set GSC_ACCESS_TOKEN in the process environment (never commit it), then run:
python scripts/capture-gsc-baseline.py --site sc-domain:playharmonium.com
Requires the webmasters.readonly OAuth scope and access to the specified property.
"""
import argparse
import datetime as dt
import json
import os
from pathlib import Path
import sys
import urllib.error
import urllib.parse
import urllib.request

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--site', default='sc-domain:playharmonium.com')
parser.add_argument('--country', default='ind', help='GSC country code; use all for no filter')
parser.add_argument('--end', help='Last complete date, YYYY-MM-DD; defaults to three days ago in Shanghai')
parser.add_argument('--output', default='.codex/seo/gsc-baseline.json')
args = parser.parse_args()
token = os.environ.get('GSC_ACCESS_TOKEN')
if not token:
    sys.exit('Blocked: GSC_ACCESS_TOKEN is unavailable. No GSC data was read; no zero-valued baseline was fabricated.')
today = dt.datetime.now(dt.timezone(dt.timedelta(hours=8))).date()
end = dt.date.fromisoformat(args.end) if args.end else today - dt.timedelta(days=3)
url = 'https://www.googleapis.com/webmasters/v3/sites/' + urllib.parse.quote(args.site, safe='') + '/searchAnalytics/query'
pages = ['/notes', '/harmonium-notes', '/blog/harmonium-keyboard-notes-for-beginners', '/blog/sargam-notes-on-web-harmonium-complete-guide']
songs = ['kesariya', 'channa-mereya', 'kabira', 'tum-hi-ho', 'hanuman-chalisa']
reports = [('date', ['date'], []), ('queries', ['query'], []), ('pages', ['page'], []),
           ('harmonium-notes-query-pages', ['page'], [{'dimension': 'query', 'operator': 'contains', 'expression': 'harmonium notes'}])]
reports += [(p, ['query'], [{'dimension': 'page', 'operator': 'equals', 'expression': 'https://playharmonium.com' + p}]) for p in pages + ['/songs/' + s for s in songs]]
result = {'site': args.site, 'country': args.country, 'capturedAt': dt.datetime.now(dt.timezone.utc).isoformat(),
          'note': 'Read-only Search Console data, final data only. Missing rows do not prove zero demand.', 'periods': {}}
for period, last in [('baseline', end), ('previous', end - dt.timedelta(days=28))]:
    first = last - dt.timedelta(days=27)
    period_data = {'start': str(first), 'end': str(last), 'reports': {}}
    for name, dimensions, filters in reports:
        if args.country != 'all':
            filters = filters + [{'dimension': 'country', 'operator': 'equals', 'expression': args.country}]
        rows = []
        while True:
            body = {'startDate': str(first), 'endDate': str(last), 'type': 'web', 'dataState': 'final',
                    'dimensions': dimensions, 'rowLimit': 25000, 'startRow': len(rows)}
            if filters:
                body['dimensionFilterGroups'] = [{'filters': filters}]
            request = urllib.request.Request(url, data=json.dumps(body).encode(),
                        headers={'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json'})
            try:
                with urllib.request.urlopen(request, timeout=60) as response:
                    batch = json.load(response).get('rows', [])
            except urllib.error.HTTPError as error:
                sys.exit(f'GSC request failed: HTTP {error.code}. Check token scope, expiry, and property access. Baseline was not saved.')
            rows.extend(batch)
            if len(batch) < 25000:
                break
        period_data['reports'][name] = rows
    result['periods'][period] = period_data
output = Path(args.output)
output.parent.mkdir(parents=True, exist_ok=True)
output.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')
print('Saved baseline to', output)
