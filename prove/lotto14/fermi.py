import subprocess,sys,numpy as np
f=sys.argv[1];w,h=270,350
raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf',f'crop=1080:1400:0:0,scale={w}:{h},format=gray','-f','rawvideo','-'],capture_output=True).stdout
a=np.frombuffer(raw,np.uint8).reshape(-1,h,w).astype(int)
d=np.abs(np.diff(a,axis=0)).max(axis=(1,2))
run=m=0
for x in d:
  run=run+1 if x==0 else 0; m=max(m,run)
print(f, 'fermo max %.2f s'%((m+1)/30))
