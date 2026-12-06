"""Chạy toàn bộ kiểm thử trình duyệt (Playwright, Chromium). Cần: pip install playwright && playwright install chromium; npm install."""
import subprocess,sys,os,glob
here=os.path.dirname(__file__);bad=[]
for f in sorted(glob.glob(os.path.join(here,'*_test.py'))+glob.glob(os.path.join(here,'test_*.py'))):
    r=subprocess.run([sys.executable,f],capture_output=True,text=True);last=[l for l in r.stdout.splitlines() if l.startswith('FAIL ')]
    print(('OK   ' if r.returncode==0 else 'FAIL ')+os.path.basename(f)+(''.join('\n     '+l for l in last)));bad+= [f] if r.returncode else []
sys.exit(1 if bad else 0)
