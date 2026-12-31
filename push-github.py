import json,sys,os,base64,urllib.request,urllib.error
sys.path.insert(0,"/opt/muse/skills/custom-connector-setup/bin")
from dynamic_credentials import add_surrogate_to_request, read_json_response
CONN=sys.argv[1] if len(sys.argv)>1 else "custom.github-pat"
ROOT=os.path.expanduser("~/workspace/ukssc-portal-web")
OWNER,REPO="Vidish-Bijalwan","uksssc-practice-portal"
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*a): raise RuntimeError("redirect refused")
def call(method,path,data=None):
    body=json.dumps(data).encode() if data is not None else None
    req=urllib.request.Request("https://api.github.com"+path,data=body,method=method)
    req.add_header("Accept","application/vnd.github+json")
    if body: req.add_header("Content-Type","application/json")
    add_surrogate_to_request(req,CONN,allowed_hosts=["api.github.com"])
    try:
        with urllib.request.build_opener(NoRedirect()).open(req,timeout=120) as r:
            return r.status,read_json_response(r)
    except urllib.error.HTTPError as e:
        return e.code,e.read().decode()[:400]
files=[l.strip() for l in open('/tmp/keep2.txt') if l.strip()]+['README.md','.gitignore']
files=sorted(set(files))
# check main exists
st,ref=call("GET",f"/repos/{OWNER}/{REPO}/git/ref/heads/main")
print("main ref:",st)
entries=[]
for i,p in enumerate(files):
    with open(os.path.join(ROOT,p),'rb') as fh: content=base64.b64encode(fh.read()).decode()
    st,blob=call("POST",f"/repos/{OWNER}/{REPO}/git/blobs",{"content":content,"encoding":"base64"})
    if st!=201:
        print("BLOB FAIL",p,st,blob); sys.exit(2)
    entries.append({"path":p,"mode":"100644","type":"blob","sha":blob["sha"]})
    if i%50==0: print(i,"/",len(files))
st,tree=call("POST",f"/repos/{OWNER}/{REPO}/git/trees",{"tree":entries})
print("tree:",st); assert st==201,tree
parents=[]
if isinstance(ref,dict) and ref.get("object"): parents=[ref["object"]["sha"]]
st,commit=call("POST",f"/repos/{OWNER}/{REPO}/git/commits",{"message":"Initial commit: UKSSSC Practice Portal (frontend, API, question bank, notes, PYQ, blog/news, admin CRM)\n\nScreenshots, backups and secrets excluded via .gitignore.","tree":tree["sha"],"parents":parents,"author":{"name":"Vidish Bijalwan","email":"182254320+Vidish-Bijalwan@users.noreply.github.com"}})
print("commit:",st); assert st==201,commit
if parents:
    st,_=call("PATCH",f"/repos/{OWNER}/{REPO}/git/refs/heads/main",{"sha":commit["sha"]})
else:
    st,_=call("POST",f"/repos/{OWNER}/{REPO}/git/refs",{"ref":"refs/heads/main","sha":commit["sha"]})
print("ref:",st)
print(json.dumps({"ok":st in (200,201),"commit":commit["sha"],"files":len(files)}))
