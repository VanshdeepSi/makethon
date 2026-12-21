"""Prepare neutral CRT glass, local corner repair and portrait set extensions.
Run through npm run media. Requires Python with numpy and opencv-python.
"""
import json
import subprocess
import os
import sys
from pathlib import Path
import numpy as np
import cv2 as cv

cv.setNumThreads(4)
source, desktop, mobile = sys.argv[1:]
track = json.loads(Path('docs/intro-reference/crt-bounds.json').read_text())['frames']
rng = np.random.default_rng(91)
base = Path('public/loader')
base.mkdir(parents=True, exist_ok=True)


def repair(frame):
    # The four-point mark is stationary in image space, even as props move.
    patch = frame[810:990, 1650:1830].copy()
    yy, xx = np.mgrid[-90:90, -90:90]
    mask = ((np.abs(xx / 40)**.67 + np.abs(yy / 40)**.67) < 1.07)
    painted = cv.inpaint(patch, mask.astype('uint8')*255, 6, cv.INPAINT_TELEA)
    # Feather only the local retouch. Keep the rest of the table intact.
    a = cv.GaussianBlur(mask.astype('float32'), (5,5), 1)[:, :, None]
    frame[810:990, 1650:1830] = patch*(1-a) + painted*a


def replace_glass(frame, box):
    _, _, x,y,w,h = box
    # Convex hull closes specular highlights on the original phosphor.
    b,g,r = cv.split(frame.astype('int16'))
    mask = ((b>65)&(b-r>32)&(b-g>8)).astype('uint8')
    contours,_ = cv.findContours(cv.morphologyEx(mask,cv.MORPH_CLOSE,np.ones((15,15),'uint8')),cv.RETR_EXTERNAL,cv.CHAIN_APPROX_SIMPLE)
    mask.fill(0)
    cv.fillConvexPoly(mask,cv.convexHull(max(contours,key=cv.contourArea)),255)
    mask = cv.GaussianBlur(cv.dilate(mask,np.ones((7,7),'uint8')),(7,7),1.3)
    # Soft dark glass with an oblique room light and a little reflected warmth.
    Y,X = np.ogrid[:1080,:1920]
    u,v = (X.astype('float32')-x)/w, (Y.astype('float32')-y)/(w*.75)
    light = 15*np.exp(-((u+.42*v-.2)/.14)**2)+9*(1-v)+5*np.exp(-((u+.4*v-1.16)/.07)**2)
    glass = np.clip(light[:,:,None]+np.array([21,12,8],'float32'),0,255)
    a = mask[:,:,None].astype('float32') / 255
    frame[:] = frame*(1-a)+a*glass


# Extend the physical set beyond the camera gate for a full-height portrait shot.
# The ceiling, shelf and near wood grain keep a fixed reference in desk space.
PAD=960
HEIGHT=3000

def timber(h, w, rgb):
    noise = np.zeros((h,w),'float32')
    for x,y,weight in [(8,8,.045),(12,h//3,.063),(38,h,.025),(w,h,.013)]:
        noise += cv.resize(rng.normal(size=(y,x)).astype('float32'),(w,h),interpolation=cv.INTER_CUBIC)*weight
    return np.array(rgb[::-1], 'float32')*(1+noise[:,:,None])


def bulbs(img, x,y,r):
    tile=img[y-110:y+111,x-110:x+111]
    Y,X=np.ogrid[-110:111,-110:111]
    d=(X*X+Y*Y)**.5
    tile+=np.exp(-d[:,:,None]/(r*4))*[36,99,155]
    tile+=np.exp(-(d[:,:,None]/r)**2)*[190,210,240]


def room(first):
    out=np.zeros((HEIGHT,1920,3),'float32')
    top=out[:PAD]
    top[:]=timber(PAD,1920,[76,48,32])
    yy,xx=np.ogrid[:PAD,:1920]
    top*= (.34+.65*yy/PAD+.22*np.cos(xx/400))[:,:,None]
    # Dark walnut shelf just above the poster edges, lit from the left.
    top[-158:-52] *= np.linspace(.82,.2,106)[:,None,None]
    top[-62:-10]=timber(52,1920,[97,56,29])
    top[-61:-56]+=25
    top[-19:-6]*=.45
    top[-10:]=[8,12,21]
    for k in range(2):
        path=[]
        for x in range(1920):
            y=int(360+k*77+220*np.cos((x-600+k*500)/357))
            path.append([x,y])
        cv.polylines(top,[np.array(path)],False,(10,16,23),4)
        for x in range(55,1870,125):
            _,y=path[x]
            if 110<x<1800:bulbs(top,x,y+6,rng.integers(5,10))
    top[:]=cv.GaussianBlur(top,(21,21),4)
    lower=out[PAD+1080:]
    lower[:]=timber(len(lower),1920,[140,80,39])
    # Taper the lamp falloff into the foreground and carry the keyboard shadow.
    lower*= (1.12-.9*yy/PAD-.4*xx/1920)[:,:,None]
    lower[:125]*=(1-.92*np.exp(-yy[:125]/42)*np.clip((550-np.abs(xx-990))/65,0,1))[:,:,None]
    lower[:32] = lower[:32]*(yy[:32,:,None]/32)+first[-1:,:,:]*(1-yy[:32,:,None]/32)
    lower[326:330]+=30
    lower[330:413]*=.53
    lower[413:]*=.11
    lower[412:415]*=.25
    lower[:]=cv.GaussianBlur(lower,(15,15),3)
    out[PAD:PAD+1080]=first
    return np.uint8(out.clip(0,255))


FPS = 60
DURATION = 3.6
# Seconds and apparent CRT width in each camera's native coordinates.
# Ease into the desk, accelerate through the bezel, then arrive at rest.
KEYS = np.array([
    [0, 556, 556], [.375, 568, 568], [.85, 637, 637],
    [1.55, 808, 855], [2.05, 1050, 1320], [2.5, 1385, 2250],
    [2.85, 1720, 3280], [3.18, 2010, 4170], [3.45, 2112, 4400],
])


def camera(t):
    i = np.searchsorted(KEYS[:, 0], t, side='right') - 1
    if i >= len(KEYS) - 1:
        return [2112, 4400, 1]
    def slope(j):
        if j == 0 or j == len(KEYS) - 1:
            return 0
        delta = KEYS[j+1] - KEYS[j-1]
        return delta[1:] / delta[0]
    dt = KEYS[i+1, 0] - KEYS[i, 0]
    u = (t - KEYS[i, 0]) / dt
    size = KEYS[i, 1:] + (KEYS[i+1, 1:]-KEYS[i, 1:])*u*u*(3-2*u)
    size += dt*u*(1-u)*((1-u)*slope(i) - u*slope(i+1))
    v = np.clip((t-1.9)/1.35, 0, 1)
    return [round(float(x), 4) for x in [*size, v*v*(3-2*v)]]


def writer(dest, width, height, rate):
    return subprocess.Popen([
        os.environ.get('FFMPEG', 'ffmpeg'), '-v', 'error', '-y', '-f', 'rawvideo',
        '-pix_fmt', 'bgr24', '-s', f'{width}x{height}', '-r', str(FPS), '-i', '-',
        '-an', '-c:v', 'libx264', '-threads', '4', '-profile:v', 'high',
        '-crf', '19', '-preset', 'medium', '-maxrate', rate, '-bufsize', '1800k',
        '-pix_fmt', 'yuv420p', '-movflags', '+faststart', dest
    ], stdin=subprocess.PIPE)


def screen_centers():
    # Smooth the integer bounds before registration. Local quadratic fits
    # preserve the acceleration of the lens and reject single-pixel chatter.
    samples = np.array([[x+w/2, y+h/2 if n<55 else 500, w]
                        for n, _, x, y, w, h in track], dtype=float)
    centers = []
    for n in range(len(track)):
        start = min(max(n-4, 0), len(track)-9)
        idx = np.arange(start, start+9)
        centers.append(np.polyfit(idx-n, samples[idx], 2)[-1])
    return centers


def projection(key, mobile):
    w, h = (1440, HEIGHT) if mobile else (1920, 1080)
    offset = 1 - key[2]
    return w/2-6*offset, h/2-37*offset, key[int(mobile)]


def sample_map(screen, view, grid, factor):
    cx, cy, size = screen
    x, y, g = view
    return (grid / factor - np.float32([x, y])) * np.float32(size / g) + np.float32([cx, cy])


def draw(img, coords):
    return cv.remap(img, coords, None, cv.INTER_LINEAR, borderMode=cv.BORDER_REPLICATE)


class Shot:
    def __init__(self, mobile, path):
        self.mobile = mobile
        w, h = (864, 1800) if mobile else (1920, 1080)
        self.factor = .6 if mobile else 1.
        self.video = writer(path, w, h, '2350k' if mobile else '2890k')
        self.grid = np.stack(np.meshgrid(np.arange(w, dtype='float32'),
                                         np.arange(h, dtype='float32')), axis=-1)
        self.small = self.grid[::4, ::4].copy()
        self.flow = cv.DISOpticalFlow_create(cv.DISOPTICAL_FLOW_PRESET_FAST)

    def write(self, frame):
        self.video.stdin.write(frame.tobytes())

    def interpolate(self, pair, screens, steps):
        # Remove the camera movement analytically before estimating parallax.
        # This keeps optical flow out of the CRT shape and the HTML itself.
        mid = projection(steps[len(steps)//2][1], self.mobile)
        maps = [sample_map(s, mid, self.small, self.factor) for s in screens]
        a, b = [cv.cvtColor(draw(img, m), cv.COLOR_BGR2GRAY) for img, m in zip(pair, maps)]
        flows = [self.flow.calc(a, b, None), self.flow.calc(b, a, None)]
        for u, key in steps:
            view = projection(key, self.mobile)
            # Sample the residual vectors in the same coordinate system as
            # the matched pair, then remap each original just once.
            uv = sample_map(mid, view, self.grid, self.factor) * (self.factor / 4)
            warped = []
            for i, weight in enumerate((u, 1-u)):
                coords = sample_map(screens[i], view, self.grid, self.factor)
                if weight > 0:
                    coords -= draw(flows[i], uv) * np.float32(weight * 4 * screens[i][2] / (mid[2]*self.factor))
                warped.append(draw(pair[i], coords))
            self.write(cv.addWeighted(warped[0], 1-u, warped[1], u, 0))


def render():
    cap = cv.VideoCapture(source)
    views = [camera(i/FPS) for i in range(round(DURATION*FPS))]
    centers = screen_centers()
    shots = [Shot(False, desktop), Shot(True, mobile)]
    # A smooth, shared source clock avoids a speed step in moving props.
    samples = []
    for i, key in enumerate(views):
        n = np.clip((i/FPS-.375)*24, 0, len(track)-1)
        samples.append((min(int(n), len(track)-2), float(n), key))
    previous = None
    try:
        for n, box in enumerate(track):
            ok, frame = cap.read()
            if not ok:
                raise ValueError('Missing source frame')
            repair(frame)
            replace_glass(frame, box)
            cx, cy, w = centers[n]
            if n == 0:
                extended = room(frame)
                x0, y0, w0 = centers[0]
                alpha = np.clip(np.minimum(np.arange(1080), 1079-np.arange(1080))/105, 0, 1)
                alpha = (alpha*alpha*(3-2*alpha)).astype('float32')[:, None, None]
            # Keep the set extension locked to the same lens for the entire
            # shot instead of switching tracking models mid-zoom.
            scale = w/w0
            transform = np.array([[scale, 0, cx-x0*scale], [0, scale, PAD+cy-(PAD+y0)*scale]])
            portrait = cv.warpAffine(extended, transform, (1920, HEIGHT), borderMode=cv.BORDER_REPLICATE)
            band = portrait[PAD:PAD+1080]
            band[:] = band*(1-alpha) + frame*alpha
            current = [frame, portrait]
            if n:
                steps = [(f-idx, key) for idx, f, key in samples if idx == n-1]
                for j, shot in enumerate(shots):
                    screens = [(x, y+PAD*j, z) for x, y, z in centers[n-1:n+1]]
                    shot.interpolate((previous[j], current[j]), screens, steps)
            previous = current
            if n%12 == 0:
                print('Source frame', n, flush=True)
    finally:
        cap.release()
        for shot in shots:
            shot.video.stdin.close()
        codes = [shot.video.wait() for shot in shots]
        if any(codes):
            raise RuntimeError('FFmpeg failed')
    for path in [desktop, mobile]:
        clip = cv.VideoCapture(path)
        ok, first = clip.read()
        clip.release()
        if not ok or not cv.imwrite(str(Path(path).with_suffix(''))+'-poster.webp', first,
                                  [cv.IMWRITE_WEBP_QUALITY, 94]):
            raise RuntimeError('Poster creation failed')
    # Use exactly the same subpixel camera data in the browser and encoder.
    Path('src/components/loader/camera.json').write_text(
        json.dumps(dict(fps=FPS, views=views), separators=(',', ':'))+'\n')


render()
