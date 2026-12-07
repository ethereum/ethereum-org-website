import json,re,collections,statistics as st
R=json.load(open("rows.json"))
def T(r):
    c,a,t,s=r['c'],r['author'],r['t'].lower(),r['size']
    if t.startswith('deploy v') or c=='auto:release-merge' and a in('app/claude','pettinarip'): return 'A1 release/deploy'
    if c=='auto:intl-import': return 'A2 intl import'
    if a=='app/ethorg-agent-code': return 'A3 recovery-agent fix'
    if a in('app/github-actions','app/allcontributors') : return 'A4 bot sync/contributors'
    if c=='auto:deps' or 'dependabot' in a: return 'A5 dependabot'
    if all('bounty-hunters' in p or 'bounty' in p for p in r['paths']) and r['paths']: return 'H1 bounty leaderboard entry'
    if c in('data','content+data'): return 'H2 data/listing'
    if c in('content','translation','assets') : return 'H3 content fix (<=30 lines)' if s<=30 else 'H4 content rewrite/new page'
    if c in('code','code+'):
        return 'H5 code small (<=60)' if s<=60 else 'H6 code feature/refactor'
    if 'tooling' in c or c in('deps','docs'): return 'H7 tooling/CI/deps/docs'
    return 'H? '+c
for r in R: r['T']=T(r)
json.dump(R,open("rows.json","w"))
first=min(r['created'] for r in R if r['rev'])
print('first bot review on PR created',first)
def table(rs,title):
    g=collections.defaultdict(list)
    for r in rs: g[r['T']].append(r)
    print('\n##',title,len(rs))
    print(f"{'type':30}{'n':>4}{'%':>4}{'ext':>4}{'merg%':>6}{'ttm_d':>6}{'bot':>4}{'find':>5}{'block':>6}{'R≥2':>4}{'hum':>5}{'size':>6}")
    for k,v in sorted(g.items()):
        m=[r for r in v if r['merged']];cl=[r for r in v if r['state']!='OPEN']
        t=[r['ttm'] for r in m];br=[r for r in v if r['rev'] and 'counts' in r['rev']]
        print(f"{k:30}{len(v):4}{100*len(v)/len(rs):4.0f}{sum(r['ext'] for r in v if not r['T'].startswith('A')):4}{(100*len(m)/len(cl) if cl else 0):6.0f}{(st.median(t) if t else 0):6.1f}{len(br):4}{sum(1 for r in br if sum(r['rev']['counts'].values())):5}{sum(1 for r in br if r['rev']['counts'].get('blocking')):6}{sum(1 for r in br if r['rev'].get('risk') in('R2','R3')):4}{st.mean(r['hum'] for r in v):5.1f}{st.median(r['size'] for r in v):6.0f}")
table(R,'all 90d')
table([r for r in R if r['created']>=first],'reviewer era')
