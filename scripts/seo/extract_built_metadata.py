import sys,os,re,json,html
root=sys.argv[1]
out=[]
for dp,dn,fn in os.walk(root):
  for f in fn:
    if not f.endswith('.html') or f.startswith('_not-found'): continue
    p=os.path.join(dp,f); rel=os.path.relpath(p,root)[:-5]
    url='/' if rel=='index' else '/'+rel
    s=open(p,encoding='utf8').read()
    g=lambda r: (lambda m: html.unescape(m.group(1)) if m else None)(re.search(r,s,re.S))
    out.append(dict(url=url,title=g(r'<title>(.*?)</title>'),desc=g(r'<meta name="description" content="(.*?)"'),
      robots=g(r'<meta name="robots" content="(.*?)"'),canonical=g(r'<link rel="canonical" href="(.*?)"'),
      lang=g(r'<html lang="(.*?)"'),h1=re.sub('<[^>]+>','',g(r'<h1[^>]*>(.*?)</h1>') or ''),
      hreflang=re.findall(r'hrefLang="(.*?)"',s)))
json.dump(sorted(out,key=lambda x:x['url']),open(sys.argv[2],'w'),ensure_ascii=False,indent=0)
print(len(out))
