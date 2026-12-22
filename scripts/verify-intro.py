"""Measure the beam, light grid reveal and handoff in local Chrome recordings."""
from pathlib import Path
import json
import cv2 as cv
import numpy as np


def analyze(device):
    name = device + '-intro'
    cap = cv.VideoCapture('recordings/' + name + '.mp4')
    fps = cap.get(cv.CAP_PROP_FPS)
    assert fps == 60
    timing = json.loads(Path('.qa/' + name + '-timings.json').read_text())
    signal, color, end = [], [], []
    while True:
        ok, image = cap.read()
        if not ok:
            break
        t = (cap.get(cv.CAP_PROP_POS_FRAMES) - 1) / fps
        h, w = image.shape[:2]
        cover = max(w / 1440, h / 3000) if device == 'mobile' else max(w / 1920, h / 1080)
        x, y = int(w/2-6*cover), int(h/2-37*cover)
        if t < 1:
            width, radius = round(130*cover), max(6, round(35*cover))
            strip = image[y-radius:y+radius, x-width:x+width]
            rows = cv.cvtColor(strip, cv.COLOR_BGR2GRAY).mean(axis=1)
            strength = rows.max() - (rows[:2].mean()+rows[-2:].mean())/2
            signal.append((t, float(strength)))
        # Cool white separates the paper grid from the warm desk lighting.
        b, g, r = cv.split(image[::4, ::4].astype('int16'))
        paper = (b > 205) & (g > 190) & (r > 185) & (b >= r - 5)
        color.append((t, float(paper.mean())))
        if 3.4 < t < 3.9:
            end.append((t, image))
    cap.release()
    line = [t for t, strength in signal if .40<t<.74 and strength>55]
    assert len(line) >= 3, ('Ignition line missing', device, signal)
    assert max(c for t, c in color if t<.42) < .03, 'Early grid content'
    assert max(c for t, c in color if .85<t<1.1) > .018, 'Missing reveal'
    assert min(c for t,c in color if 3.45<t<3.9) > .50, 'Missing landing page'
    changes = [(t, float(cv.absdiff(a,b).mean())) for (_,a),(t,b) in zip(end,end[1:])]
    assert max(v for t,v in changes) < 4, 'Handoff flash'
    assert timing['stats']['delta'] < 2
    print(device, 'line visible (s)', round(min(line),3), 'to', round(max(line),3),
          'peak contrast/255', round(max(v for t,v in signal if t<.67),2),
          'grid coverage', [round(min(color, key=lambda row:abs(row[0]-sample))[1],3)
                            for sample in [.35,.9,1.5,2.5,3,3.5,3.8]],
          'largest handoff frame change/255', round(max(v for t,v in changes),3),
          'handoff error (px)', round(timing['stats']['delta'],5))


for device in ('desktop','mobile'):
    analyze(device)
