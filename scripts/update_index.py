import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update tailwind config colors to Aerospace Cobalt & Signal Amber
old_tw = """    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            emerald: {
              400: '#28e98c',
              500: '#28e98c',
            },
            cyan: {
              400: '#00d2ff',
            }
          },
          fontFamily: {
            sans: ['Inter', 'sans-serif'],
            display: ['Space Grotesk', 'sans-serif'],
            mono: ['JetBrains Mono', 'monospace'],
          }
        }
      }
    };"""

new_tw = """    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            sky: {
              400: '#38bdf8',
              500: '#0ea5e9',
            },
            blue: {
              600: '#2563eb',
              700: '#1d4ed8',
            },
            amber: {
              400: '#fbbf24',
              500: '#f59e0b',
            },
            emerald: {
              400: '#34d399',
              500: '#10b981',
            },
            cyan: {
              400: '#38bdf8',
            }
          },
          fontFamily: {
            sans: ['Inter', 'sans-serif'],
            display: ['Space Grotesk', 'sans-serif'],
            mono: ['JetBrains Mono', 'monospace'],
          }
        }
      }
    };"""

content = content.replace(old_tw, new_tw)

# 2. Add Top Engineering HUD & Dual-Version Switcher just after <body ...>
top_hud = """  <!-- Top Engineering HUD & Portfolio Dual-Version Switcher -->
  <aside aria-label="Version Switcher" class="sticky top-0 z-50 bg-[#060913]/95 backdrop-blur-md border-b border-sky-500/25 px-4 py-2.5 text-xs font-mono shadow-xl">
    <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
      <!-- Left: Telemetry status -->
      <div class="flex items-center gap-3 text-slate-300">
        <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-sky-950/80 border border-sky-500/40 text-sky-300 text-[11px] font-semibold tracking-wide">
          <span class="w-2 h-2 rounded-full bg-sky-400 animate-pulse"></span>
          <span>SYS_TELEMETRY // NOMINAL</span>
        </span>
        <span class="hidden md:inline text-slate-400 text-[11px]">
          SIGMA CLERMONT • IMR // CiTIUS R&D LAB (CANopen CiA 402 • DRL PPO)
        </span>
      </div>

      <!-- Center: High-Impact Dual-Version Switcher -->
      <div class="flex items-center bg-[#0d1527] p-1 rounded-xl border border-sky-500/30 shadow-inner">
        <a href="index.html" class="px-3.5 py-1.5 rounded-lg bg-sky-600 text-white font-semibold flex items-center gap-2 shadow-md transition-all text-xs" title="Version 1: Démonstrations R&D & Ingénierie Robotique">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          <span>V1 • R&D Robotique</span>
          <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
        </a>
        <a href="academic.html" class="px-3.5 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 flex items-center gap-2 transition-all text-xs" title="Version 2: Academic & Research CV (Hugo Blox Theme)">
          <svg class="w-3.5 h-3.5 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
          <span>V2 • Academic CV</span>
        </a>
      </div>

      <!-- Right: Target & Language Switcher -->
      <div class="flex items-center gap-2">
        <span class="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-amber-300 bg-amber-950/70 border border-amber-500/40 px-2.5 py-0.5 rounded-md font-mono">
          <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
          <span>PFE 6 mois (Mars 2027)</span>
        </span>
        <button type="button" id="lang-btn-hud" class="lang-switcher-btn px-2.5 py-1 text-xs font-mono rounded-lg border border-white/20 bg-white/5 text-slate-200 hover:border-sky-400 hover:bg-sky-500/10 transition-all cursor-pointer" aria-label="Toggle language">
          <span class="lang-text font-bold">EN</span>
        </button>
      </div>
    </div>
  </aside>
"""

content = re.sub(r'(<body[^>]*>)', r'\1\n' + top_hud, content, count=1)

# 3. Update all image paths to WebP with explicit loading & decoding attributes
img_replacements = [
    ('src="assets/kamil.jpg"', 'src="assets/kamil.webp" loading="eager" decoding="async"'),
    ('src="assets/media/robot_kairos.jpg"', 'src="assets/media/robot_kairos.webp" loading="lazy" decoding="async"'),
    ('src="assets/media/costmap_nav2_kairos.png"', 'src="assets/media/costmap_nav2_kairos.webp" loading="lazy" decoding="async"'),
    ('src="assets/media/comparaison_LiDAR_viz.jpg"', 'src="assets/media/comparaison_LiDAR_viz.webp" loading="lazy" decoding="async"'),
    ('src="assets/media/kairos_avant.jpg"', 'src="assets/media/kairos_avant.webp" loading="lazy" decoding="async"'),
    ('src="assets/media/montage_tesollo_ur5e.jpg"', 'src="assets/media/montage_tesollo_ur5e.webp" loading="lazy" decoding="async"'),
    ('src="assets/media/xela_tactile_main_objet.png"', 'src="assets/media/xela_tactile_main_objet.webp" loading="lazy" decoding="async"'),
    ('src="assets/media/doll_gripping.png"', 'src="assets/media/doll_gripping.webp" loading="lazy" decoding="async"'),
    ('src="assets/media/main_tesollo.jpg"', 'src="assets/media/main_tesollo.webp" loading="lazy" decoding="async"'),
    ('src="assets/media/ur3e_inspection.png"', 'src="assets/media/ur3e_inspection.webp" loading="lazy" decoding="async"'),
]

for old_img, new_img in img_replacements:
    content = content.replace(old_img, new_img)

# 4. Update Video Triggers with dual WebM and MP4 data attributes
content = content.replace(
    'data-video-src="assets/media/video_1_Navigation_x2.mp4"',
    'data-video-webm="assets/media/video_1_Navigation_x2.webm" data-video-mp4="assets/media/video_1_Navigation_x2.mp4" data-video-src="assets/media/video_1_Navigation_x2.mp4"'
)
content = content.replace(
    'data-video-src="assets/media/doll_manipulation_x2.mp4"',
    'data-video-webm="assets/media/doll_manipulation_x2.webm" data-video-mp4="assets/media/doll_manipulation_x2.mp4" data-video-src="assets/media/doll_manipulation_x2.mp4"'
)
content = content.replace(
    'data-video-src="assets/media/mallette_manipulation_x2.mp4"',
    'data-video-webm="assets/media/mallette_manipulation_x2.webm" data-video-mp4="assets/media/mallette_manipulation_x2.mp4" data-video-src="assets/media/mallette_manipulation_x2.mp4"'
)
content = content.replace(
    'data-video-src="assets/media/eval_kairos_rl.mp4"',
    'data-video-webm="assets/media/eval_kairos_rl.webm" data-video-mp4="assets/media/eval_kairos_rl.mp4" data-video-src="assets/media/eval_kairos_rl.mp4"'
)

# 5. Strict deferred loading on modal video: preload="none"
content = content.replace('preload="auto"', 'preload="none"')

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("index.html successfully updated with WebP, strict lazy loading, deferred video, and Dual-Version Switcher HUD!")
