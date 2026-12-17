#!/usr/bin/env python3
"""Submit a site's URLs to IndexNow (Bing, Yandex, Seznam, Naver; Bing feeds
ChatGPT search and Copilot). Usage: python3 scripts/indexnow.py <dist dir> <host>
The key file <key>.txt lives in each site's public/ folder, so it is served at
https://<host>/<key>.txt. Reads every <loc> from the built sitemap."""
import glob, json, re, sys, urllib.request

dist, host = sys.argv[1], sys.argv[2]
keys = [p for p in glob.glob(f"{dist}/*.txt") if re.fullmatch(r"[0-9a-f]{32}\.txt", p.split('/')[-1])]
key = keys[0].split('/')[-1][:-4]
urls = []
for sm in glob.glob(f"{dist}/sitemap-*.xml"):
    urls += re.findall(r"<loc>([^<]+)</loc>", open(sm).read())
urls = [u for u in dict.fromkeys(urls) if not u.endswith('.xml')]
for i in range(0, len(urls), 9000):
    body = json.dumps({"host": host, "key": key, "keyLocation": f"https://{host}/{key}.txt",
                       "urlList": urls[i:i + 9000]}).encode()
    req = urllib.request.Request("https://api.indexnow.org/indexnow", data=body,
                                 headers={"Content-Type": "application/json; charset=utf-8"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            print(host, len(urls[i:i + 9000]), "urls ->", r.status)
    except urllib.error.HTTPError as e:
        print(host, "HTTP", e.code, e.read()[:200])
