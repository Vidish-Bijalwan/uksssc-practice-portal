#!/usr/bin/env python3
import sys,os,json,base64,hashlib,urllib.request,urllib.error,time
sys.path.insert(0,"/opt/muse/skills/custom-connector-setup/bin")
from dynamic_credentials import add_surrogate_to_request
ROOT=os.path.dirname(os.path.abspath(__file__));TEAM="team_6X7QUP6XnK6eGFE4aXpFL3FA"
def call(method,path,body=None):
    req=urllib.request.Request("https://api.vercel.com"+path,method=method,
      data=json.dumps(body).encode() if body else None,headers={"Content-Type":"application/json"})
    add_surrogate_to_request(req,"custom.vercel-team",allowed_hosts=["api.vercel.com"])
    try:
        with urllib.request.urlopen(req,timeout=120) as r:return r.status,json.loads(r.read() or b"{}")
    except urllib.error.HTTPError as e:return e.code,json.loads(e.read() or b"{}")
files=[]
for dp,dn,fn in os.walk(ROOT):
    dn[:]=[d for d in dn if d not in ("node_modules","mobile-qa-2026-12-31","bank-expansion","__pycache__")]
    for f in fn:
        if f in ("deploy.py","bank_build.py","IMPROVEMENTS.md","kb_build.py","seo_build.py","index-live.html","pyq-extracted.json","ca-sources.json","pyq-2025-key.json","KB-COVERAGE.md","SWARM-FEEDBACK-2026-12-30.md") or f.endswith(".png") and f not in ("icon-192.png","icon-512.png","apple-touch-icon.png") and "icons" not in dp or f.endswith((".bak",".md")) or f.startswith(("live","swarm-","ditto-","opt3-","auth-","testux-")) or f.endswith(".md"):continue
        p=os.path.join(dp,f);rel=os.path.relpath(p,ROOT)
        data=open(p,'rb').read()
        files.append({"file":rel,"sha":hashlib.sha1(data).hexdigest(),"size":len(data),"_path":p})
print("files",len(files))
def deploy():
    pub=[{k:v for k,v in f.items() if not k.startswith("_")} for f in files]
    return call("POST",f"/v13/deployments?teamId={TEAM}",{"name":"uksssc-practice-portal","project":"prj_DDBHOK03MtuXpMoFGL9azF8aqJbj","target":"production","files":pub,"projectSettings":{"framework":None,"buildCommand":None,"installCommand":"npm install --omit=dev","outputDirectory":None}})
st,body=deploy()
if st==400 and body.get("error",{}).get("code")=="missing_files":
    missing=set(body["error"].get("missing",[]));print("uploading missing",len(missing))
    for f in files:
        if f["sha"] not in missing:continue
        data=open(f["_path"],'rb').read()
        req=urllib.request.Request(f"https://api.vercel.com/v2/files?teamId={TEAM}",method="POST",data=data,
          headers={"Content-Type":"application/octet-stream","x-vercel-digest":f["sha"],"Content-Length":str(len(data))})
        add_surrogate_to_request(req,"custom.vercel-team",allowed_hosts=["api.vercel.com"])
        try:
            with urllib.request.urlopen(req,timeout=120) as r:r.read()
        except urllib.error.HTTPError as e:
            print("upload fail",f["file"],e.code,e.read()[:200]);sys.exit(1)
    st,body=deploy()
print("deploy",st,body.get("url"),body.get("readyState"),body.get("id"))
if st not in (200,201):print(json.dumps(body)[:800]);sys.exit(1)
did=body["id"]
for _ in range(40):
    time.sleep(5);st,b=call("GET",f"/v13/deployments/{did}?teamId={TEAM}")
    print(b.get("readyState"),b.get("url"))
    if b.get("readyState") in ("READY","ERROR","CANCELED"):break
