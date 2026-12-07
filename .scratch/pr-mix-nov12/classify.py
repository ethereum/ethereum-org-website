import json,re,collections,statistics as st
from datetime import datetime as D
d=json.load(open("prs.json"))
assoc={}
for l in open("assoc.jsonl"):
    o=json.loads(l);assoc[o['n']]=o['a']
BOTS={'dependabot','github-actions','allcontributors','ethorg-agent','ethorg-agent-code'}
def kind(p):
    h=p['headRefName'];a=p['author']['login'].replace('app/','').replace('[bot]','')
    if a in BOTS or 'dependabot' in a: return 'auto:deps' if 'dependabot' in a else 'auto:bot'
    if h.startswith('intl/'): return 'auto:intl-import'
    if h.startswith('automated') : return 'auto:data-sync'
    if h in('dev','staging','master') or p['baseRefName'] in ('master','staging') and h in('dev','staging') : return 'auto:release-merge'
    if re.match(r'release',h): return 'auto:release-merge'
    return None
def lanes(files):
    s=set()
    for f in files:
        f=f['path']
        if f.startswith('public/content/translations/') or re.match(r'src/intl/(?!en/)',f): s.add('translation')
        elif f.startswith('public/content/') and f.endswith('.md'): s.add('content')
        elif f.startswith('src/intl/en/'): s.add('content')
        elif f.startswith('public/') : s.add('assets')
        elif f.startswith('src/data/') or f.startswith('src/data-layer/mocks'): s.add('data')
        elif f.startswith('.github/') or f.startswith('src/scripts/') or f.startswith('.claude/') or f.startswith('tests/') or f in('netlify.toml','next.config.js','AGENTS.md','CLAUDE.md') or f.startswith('.') and '/' not in f: s.add('tooling')
        elif f in('package.json','pnpm-lock.yaml'): s.add('deps')
        elif f.startswith('docs/') or f.upper().startswith(('README','CONTRIBUTING')): s.add('docs')
        else: s.add('code')
    return s
def cls(p):
    k=kind(p)
    if k: return k
    L=lanes(p['files'])
    L.discard('assets') if len(L)>1 else None
    if 'deps' in L and len(L)>1: L.discard('deps')
    if len(L)==1: return list(L)[0]
    if not L: return 'empty'
    if L<= {'content','translation'}: return 'content'
    if 'code' in L: return 'code+'
    return '+'.join(sorted(L))
EXT={'CONTRIBUTOR','FIRST_TIME_CONTRIBUTOR','FIRST_TIMER','NONE'}
rows=[]
for p in d:
    a=assoc.get(p['number'],'?')
    rev=None
    for c in p['comments']:
        m=re.search(r'ethorg-review: (\{.*\}) -->',c['body'] or '')
        if m:
            try: rev=json.loads(m.group(1))
            except: rev={'bad':1}
    human=[r for r in p['reviews']+p['comments'] if r['author']['login'] not in ('ethorg-agent','netlify','github-actions','coderabbitai','vercel','gitguardian','allcontributors') and r['author']['login']!=p['author']['login'] and 'bot' not in r['author']['login']]
    ttm=(D.fromisoformat(p['mergedAt'][:-1])-D.fromisoformat(p['createdAt'][:-1])).total_seconds()/86400 if p['mergedAt'] else None
    rows.append(dict(n=p['number'],t=p['title'],c=cls(p),ext=a in EXT,assoc=a,author=p['author']['login'],state=p['state'],draft=p['isDraft'],merged=bool(p['mergedAt']),ttm=ttm,size=p['additions']+p['deletions'],files=p['changedFiles'],rev=rev,hum=len(human),labels=[l['name'] for l in p['labels']],created=p['createdAt'],paths=[f['path'] for f in p['files']]))
json.dump(rows,open("rows.json","w"))
