import os
import glob
from PIL import Image

image_paths = glob.glob('assets/**/*.jpg', recursive=True) + \
              glob.glob('assets/**/*.png', recursive=True) + \
              glob.glob('*.png')

print(f"Found {len(image_paths)} images to convert to WebP.")

total_orig = 0
total_webp = 0

for img_path in image_paths:
    if 'node_modules' in img_path or '.agent' in img_path or 'taste-skill' in img_path:
        continue
    base, _ = os.path.splitext(img_path)
    out_path = f"{base}.webp"
    try:
        with Image.open(img_path) as im:
            # Convert RGBA to RGB if needed when saving as lossy webp, or keep RGBA if transparency is present
            if im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info):
                im.save(out_path, 'WEBP', quality=85, method=6)
            else:
                im = im.convert('RGB')
                im.save(out_path, 'WEBP', quality=85, method=6)
        
        orig_sz = os.path.getsize(img_path)
        webp_sz = os.path.getsize(out_path)
        total_orig += orig_sz
        total_webp += webp_sz
        reduction = (1 - webp_sz / orig_sz) * 100
        print(f"✓ Converted: {img_path} ({orig_sz/1024:.1f} KB) -> {out_path} ({webp_sz/1024:.1f} KB) [-{reduction:.1f}%]")
    except Exception as e:
        print(f"✗ Failed {img_path}: {e}")

print(f"\nTotal original: {total_orig/1024:.1f} KB")
print(f"Total WebP: {total_webp/1024:.1f} KB")
print(f"Overall reduction: {(1 - total_webp/total_orig)*100:.1f}%")
