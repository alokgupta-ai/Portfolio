"""Run with python tools/check-portfolio.py from any directory."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import sys

root = Path(__file__).resolve().parents[1]
class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.ids, self.links = set(), []
        self.feed(path.read_text(encoding="utf-8-sig"))
    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key == 'id':
                self.ids.add(value)
            if key in ('href', 'src') and value:
                self.links.append(value)

pages = {p: Page(p) for p in root.rglob('*.html') if '.git' not in p.parts}
errors = []
for p, page in pages.items():
    for link in page.links:
        u = urlsplit(link)
        if u.scheme or u.netloc:
            continue
        target = (p.parent / unquote(u.path)).resolve() if u.path else p
        if target.is_dir():
            target /= 'index.html'
        if not target.is_relative_to(root) or not target.is_file():
            errors.append((p, link))
        elif u.fragment and target in pages and unquote(u.fragment) not in pages[target].ids:
            errors.append((p, link))
for project in ['northstar-global-bank', 'meridian']:
    folder = root / 'case-studies' / project
    for d in folder.glob('[0-9][0-9]-*'):
        if not (d/'index.html').exists() or not any(d.glob('*.md')):
            errors.append((d, 'Missing document pair'))
for path, issue in errors:
    print(path.relative_to(root), issue)
print(len(pages), 'pages checked.', len(errors), 'issues.')
sys.exit(bool(errors))
