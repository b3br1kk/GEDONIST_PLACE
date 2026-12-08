import sys, numpy as np
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]
a = np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
H = lambda h: [int(h[i:i+2], 16) for i in (1, 3, 5)]
# цвет Яндекса -> цвет сайта
pairs = [
 ('#FBF9F3', '#F3ECDF'), ('#FFFEF7', '#F3ECDF'), ('#FFFFFF', '#F7F2E8'), ('#FCFCF7', '#F3ECDF'),
 ('#F3F1ED', '#E7DDCB'), ('#E8E8E7', '#DCD0BA'), ('#F8F9F6', '#EEE6D6'),   # застройка
 ('#D8D8D6', '#C6B79E'), ('#DCDCDB', '#CBBDA5'),                          # проезды
 ('#D4F2BB', '#C9D1AE'), ('#DAF3C4', '#CDD4B3'), ('#E8F6D8', '#DADCC2'),   # зелень -> шалфей
 ('#E1EFF4', '#D9DED6'), ('#EBF4F6', '#E1E3D9'), ('#D6EBF5', '#CCD6D3'),   # пойма
 ('#B8DFF5', '#93ACB3'), ('#C8E5F5', '#A8BBBE'), ('#BDE1F5', '#9AB1B7'),   # вода
 ('#FFE294', '#D9946B'), ('#F6C55A', '#C0714A'),                          # дороги -> терракота
 ('#4F81B8', '#3D5560'), ('#6FA8DA', '#55707A'),                          # подписи рек
 ('#333333', '#1E211C'), ('#000000', '#1E211C'), ('#666666', '#4D5148'), ('#999999', '#7D7766'),
 ('#9A9FC8', '#7D7766'), ('#B4B8D8', '#A99E88'),                          # серо-фиолетовые подписи
 ('#C0C0C0', '#B3A68F'),
]
S = np.array([H(s) for s, _ in pairs], np.float32); T = np.array([H(t) for _, t in pairs], np.float32)
px = a.reshape(-1, 3)
out = np.empty_like(px)
for i in range(0, len(px), 50000):
    p = px[i:i+50000]
    d = np.sqrt(((p[:, None, :] - S[None]) ** 2).sum(-1)) + 1e-3
    w = d ** -6; w /= w.sum(1, keepdims=True)
    out[i:i+50000] = w @ T
img = Image.fromarray(out.reshape(a.shape).clip(0, 255).astype(np.uint8))
img.save(dst, quality=92, method=6)
