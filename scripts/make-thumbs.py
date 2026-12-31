from PIL import Image
import os
os.makedirs('DIAMOND/thumbs', exist_ok=True)
for i in range(1,101):
    src=f'DIAMOND/images/{i:03d}.png'; dst=f'DIAMOND/thumbs/{i:03d}.webp'
    im=Image.open(src).convert('RGB'); im.thumbnail((256,256))
    im.save(dst,'WEBP',quality=80)
print('thumbs done')
