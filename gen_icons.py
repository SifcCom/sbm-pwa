import cairosvg
import os

os.makedirs('public/icons', exist_ok=True)

svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#8B6344"/>
      <stop offset="60%" stop-color="#C4956A"/>
      <stop offset="100%" stop-color="#E8C99A"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="115" fill="url(#g)"/>
  <circle cx="256" cy="210" r="145" fill="rgba(255,255,255,0.15)"/>
  <text x="256" y="280" font-size="200" text-anchor="middle" dominant-baseline="middle" fill="white">&#x2605;</text>
  <rect x="80" y="360" width="352" height="80" rx="16" fill="rgba(0,0,0,0.15)"/>
  <text x="256" y="415" font-size="62" text-anchor="middle" fill="white" font-family="Arial" font-weight="bold">SBM</text>
</svg>"""

svg_bytes = svg.encode('utf-8')

sizes = [72, 96, 128, 144, 152, 192, 384, 512]
for s in sizes:
    cairosvg.svg2png(bytestring=svg_bytes, write_to=f'public/icons/icon-{s}.png', output_width=s, output_height=s)
    print(f'icon-{s}.png OK')

cairosvg.svg2png(bytestring=svg_bytes, write_to='public/apple-touch-icon.png', output_width=180, output_height=180)
cairosvg.svg2png(bytestring=svg_bytes, write_to='public/favicon.png', output_width=32, output_height=32)
print('All icons generated!')
