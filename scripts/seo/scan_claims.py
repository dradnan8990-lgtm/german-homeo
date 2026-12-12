"""Scan built page bodies (<main>) for risky medical / advertising wording. Usage: python3 -I scan_claims.py <built-app-dir> <out.json>"""
import os, re, sys, json, html
PAT = {
 'cure / permanent cure': r'\b(permanent(ly)? (cure|solution|theek)|cures? (from the root|completely)|jad se|100% cure|cured forever|theek ho(te|ti)? ha?i|theek hu(e|i)|permanently theek)\b',
 'guarantee': r'\bguarantee[ds]?\b',
 'no side effects / risk-free': r'\b(no side[- ]effects?|zero side[- ]effects?|risk[- ]free|completely safe|100% safe)\b',
 'avoid surgery claim': r'\b(without surgery|surgery se bach|surgery ki zarurat nahi|surgery zaruri nahi)\b',
 'ranking / superlative': r'\b(best (homeopath|doctor|clinic)|top \d+|number one|no\.? ?1\b|#1|award)\b',
 'success numbers': r'\b(\d{2,3}% (success|patients)|lakhs? of patients|millions of patients|thousands of patients)\b',
 'serious disease treatment': r'\b(cysts? reduce|reduce cysts|fertility improve|improve fertility|stone (remove|nikal)|dissolve (the )?stone|reverse diabetes|cure (diabetes|thyroid|cancer|pcos))\b',
 'WHO endorsement': r'WHO ne homeopathy|WHO (recogni[sz]es|approves)',
}
root, out = sys.argv[1], sys.argv[2]
res = {}
for dp, _, fs in os.walk(root):
    for f in fs:
        if not f.endswith('.html') or f.startswith('_not'): continue
        s = open(os.path.join(dp, f), encoding='utf8').read()
        m = re.search(r'<main[^>]*>(.*)</main>', s, re.S)
        t = re.sub(r'<[^>]+>', ' ', re.sub(r'<script.*?</script>', '', m.group(1) if m else '', flags=re.S))
        t = re.sub(r'\s+', ' ', html.unescape(t))
        rel = os.path.relpath(os.path.join(dp, f), root)[:-5]; url = '/' if rel == 'index' else '/' + rel
        hits = []
        for name, p in PAT.items():
            for mm in re.finditer(p, t, re.I):
                hits.append({'type': name, 'match': mm.group(0), 'context': t[max(0, mm.start()-90):mm.end()+90]})
        if hits: res[url] = hits
json.dump(res, open(out, 'w'), ensure_ascii=False, indent=1)
print(len(res))
