#!/usr/bin/env python3
"""Generate PWA icons for Smart Business Manager"""
import os

# SVG icon — golden star on cream background
SVG = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="115" fill="#FDF8F3"/>
  <rect width="512" height="512" rx="115" fill="url(#grad)"/>
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#8B6344"/>
      <stop offset="100%" style="stop-color:#E8C99A"/>
    </linearGradient>
  </defs>
  <!-- Star -->
  <text x="256" y="340" font-size="260" text-anchor="middle" fill="white" font-family="serif">🌟</text>
  <!-- App name in Arabic -->
  <text x="256" y="450" font-size="52" text-anchor="middle" fill="rgba(255,255,255,0.9)"
        font-family="Arial, sans-serif" font-weight="bold">مديرتي</text>
</svg>'''

# Write SVG
os.makedirs('public/icons', exist_ok=True)
with open('public/icon.svg', 'w', encoding='utf-8') as f:
    f.write(SVG)

print("✅ SVG icon created at public/icon.svg")
print()
print("📋 Next steps to generate PNG icons:")
print("   Option A — Online (recommended):")
print("   1. Go to https://realfavicongenerator.net")
print("   2. Upload public/icon.svg")
print("   3. Download the package")
print("   4. Copy icons to public/icons/")
print()
print("   Option B — Using ImageMagick (if installed):")
for size in [72, 96, 128, 144, 152, 192, 384, 512]:
    print(f"   magick public/icon.svg -resize {size}x{size} public/icons/icon-{size}.png")
print()
print("   Option C — Using Node.js sharp:")
print("   npm install sharp")
print("   node generate-icons.js")
