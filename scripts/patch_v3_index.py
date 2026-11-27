#!/usr/bin/env python3
"""One-shot patch: remove Formula Student, add filters, RL curves, sim-to-real,
code excerpts, math blocks, OG metadata. Idempotency guard: aborts if already applied."""
import re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
html_p, js_p, css_p = ROOT / 'index.html', ROOT / 'script.js', ROOT / 'style.css'
html, js, css = html_p.read_text(), js_p.read_text(), css_p.read_text()

if 'proj-filter' in html:
    sys.exit('Already patched')

def once(s, old, new, count=1):
    assert s.count(old) >= 1, f'anchor not found: {old[:70]!r}'
    return s.replace(old, new, count)

# ---------------------------------------------------------------- 1. Formula Student removal
start = html.index('            <!-- EXP 2: Formula Student -->')
end = html.index('          </div>\n        </section>', start)
html = html[:start].rstrip('\n') + '\n\n' + html[end:]

html = once(html,
  'data-i18n="stack_cat5">CAO &amp; Prototypage Physique</h4>' if 'CAO &amp;' in html else 'data-i18n="stack_cat5">CAO & Prototypage Physique</h4>',
  'data-i18n="stack_cat5">Simulation & Prototypage</h4>')
html = once(html, '>Modélisation, Cinématique & Fabrication</div>', '>Gazebo, Modélisation 3D & Impression</div>')
html = once(html, '                <span class="tool-badge">CATIA 3DEXPERIENCE</span>\n',
            '                <span class="tool-badge">Gazebo Harmonic</span>\n                <span class="tool-badge">RViz 2</span>\n')
html = once(html, '                <span class="tool-badge">Usinage CNC & Tôlerie</span>\n', '')

# i18n: drop exp2_*, retitle stack_cat5
js = re.sub(r'\n      exp2_[a-z0-9]+: "[^\n]*",', '', js)
js = once(js, 'stack_cat5: "CAO & Prototypage Physique",', 'stack_cat5: "Simulation & Prototypage",')
js = once(js, 'stack_cat5: "CAD & Physical Prototyping",', 'stack_cat5: "Simulation & Prototyping",')

# ---------------------------------------------------------------- 2. Filters (B)
html = once(html, '<article class="project-card ', '<article data-tags="ros rt" class="project-card ')
parts = html.split('<article class="project-card ')
assert len(parts) == 4, len(parts)
html = (parts[0] + '<article data-tags="rl rt" class="project-card ' + parts[1]
        + '<article data-tags="vision ros" class="project-card ' + parts[2]
        + '<article data-tags="vision rt" class="project-card ' + parts[3])

filter_bar = '''          <!-- Recruiter Track : project filters -->
          <div class="flex flex-wrap items-center gap-2" role="group" aria-label="Filtres projets">
            <button type="button" class="proj-filter active" data-filter="all" aria-pressed="true"><span data-i18n="filter_all">Tous</span> <span class="proj-count">4</span></button>
            <button type="button" class="proj-filter" data-filter="ros" aria-pressed="false"><span data-i18n="filter_ros">Loco-Manipulation & ROS 2</span></button>
            <button type="button" class="proj-filter" data-filter="rl" aria-pressed="false"><span data-i18n="filter_rl">Deep RL & Tactile</span></button>
            <button type="button" class="proj-filter" data-filter="rt" aria-pressed="false"><span data-i18n="filter_rt">Temps réel & Embarqué</span></button>
            <button type="button" class="proj-filter" data-filter="vision" aria-pressed="false"><span data-i18n="filter_vision">Vision 3D & Inspection</span></button>
          </div>

'''
html = once(html, '          <div class="space-y-10">\n\n            <!-- PROJECT 1', filter_bar + '          <div class="space-y-10" id="projects-list">\n\n            <!-- PROJECT 1')

# ---------------------------------------------------------------- 3. P1 sim-to-real strip
p1_strip = '''                <!-- Sim-to-Real : Gazebo vs robot physique -->
                <div class="space-y-2">
                  <div class="text-xs font-mono font-semibold text-sky-400" data-i18n="s2r_title">Sim-to-Real : même robot, deux mondes</div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button type="button" class="video-modal-trigger s2r-card group" data-video-webm="assets/media/eval_kairos_rl.webm" data-video-mp4="assets/media/eval_kairos_rl.mp4" data-video-title="Robotnik KAIROS+ : Évaluation DRL sous Gazebo Harmonic (CiTIUS)">
                      <span class="s2r-badge s2r-sim">SIM</span>
                      <span class="s2r-body"><strong data-i18n="s2r_p1_sim">Gazebo Harmonic</strong><span data-i18n="s2r_p1_sim_d">Évaluation de la politique DRL, correctif NaN Mecanum</span></span>
                      <svg class="w-5 h-5 text-sky-400 fill-current flex-shrink-0" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </button>
                    <button type="button" class="video-modal-trigger s2r-card group" data-video-webm="assets/media/video_1_Navigation_x2.webm" data-video-mp4="assets/media/video_1_Navigation_x2.mp4" data-video-title="Robotnik KAIROS+ : Navigation Autonome Nav2 & Évitement d'Obstacles (CiTIUS)">
                      <span class="s2r-badge s2r-real">REAL</span>
                      <span class="s2r-body"><strong data-i18n="s2r_p1_real">Robot physique CiTIUS</strong><span data-i18n="s2r_p1_real_d">Nav2 + double LiDAR SICK, évitement d'obstacles</span></span>
                      <svg class="w-5 h-5 text-sky-400 fill-current flex-shrink-0" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </button>
                  </div>
                </div>

'''
html = once(html, '                <!-- Key Technical Highlights -->', p1_strip + '                <!-- Key Technical Highlights -->')

# ---------------------------------------------------------------- 4. P2 RL curves (C) + sim-to-real slider (D)
p2_block = '''                <!-- Deep RL : real TensorBoard curves -->
                <div class="p-4 rounded-xl bg-black/60 border border-cyan-500/25 space-y-3">
                  <div class="flex items-center gap-2 border-b border-cyan-500/15 pb-2">
                    <span class="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                    <span class="text-cyan-300 font-mono font-bold text-xs uppercase tracking-wider" data-i18n="p2_rl_title">Convergence PPO réelle : Niveau 0 Reach (4M pas)</span>
                  </div>
                  <div class="image-modal-trigger rounded-lg overflow-hidden border border-cyan-500/30 bg-white cursor-pointer" data-img-src="assets/media/rl_level0_metrics.webp" data-img-title="TensorBoard : fps, longueur d'épisode et récompense moyenne (PPO, niveau 0 Reach, 4M pas)">
                    <img src="assets/media/rl_level0_metrics.webp" loading="lazy" decoding="async" alt="Courbes TensorBoard PPO niveau 0 : fps, ep_len_mean, ep_rew_mean" class="w-full h-auto">
                  </div>
                  <div class="grid grid-cols-3 gap-2 text-center font-mono">
                    <div class="metric-card rounded-lg border border-cyan-500/20 bg-[#0a0f1d] p-2"><div class="text-cyan-300 font-bold text-sm">-360 → +95</div><div class="text-[10px] text-gray-400" data-i18n="p2_rl_m1">Récompense moyenne</div></div>
                    <div class="metric-card rounded-lg border border-cyan-500/20 bg-[#0a0f1d] p-2"><div class="text-cyan-300 font-bold text-sm">400 → ~115</div><div class="text-[10px] text-gray-400" data-i18n="p2_rl_m2">Pas par épisode</div></div>
                    <div class="metric-card rounded-lg border border-cyan-500/20 bg-[#0a0f1d] p-2"><div class="text-cyan-300 font-bold text-sm">4M</div><div class="text-[10px] text-gray-400" data-i18n="p2_rl_m3">Pas d'entraînement</div></div>
                  </div>
                  <p class="text-xs font-mono text-gray-300 leading-relaxed" data-i18n="p2_rl_desc">Courbes TensorBoard brutes (lissage EMA 0,6). La politique atteint la cible en trois fois moins de pas qu'au départ.</p>
                </div>

                <!-- Sim-to-Real comparison slider (Gazebo vs real hand) -->
                <div class="space-y-2">
                  <div class="text-xs font-mono font-semibold text-cyan-400" data-i18n="s2r_title">Sim-to-Real : même robot, deux mondes</div>
                  <div class="compare-slider rounded-xl overflow-hidden border border-cyan-500/25 bg-black" data-compare>
                    <img src="assets/media/main_tesollo.webp" loading="lazy" decoding="async" alt="Main Tesollo réelle montée sur UR5e" class="compare-img">
                    <img src="assets/media/tesollo_gazebo.webp" loading="lazy" decoding="async" alt="Main Tesollo simulée sous Gazebo Harmonic" class="compare-img compare-top">
                    <span class="s2r-badge s2r-sim compare-label-l">SIM : Gazebo Harmonic</span>
                    <span class="s2r-badge s2r-real compare-label-r">REAL : Tesollo 20-DoF</span>
                    <input type="range" min="0" max="100" value="50" class="compare-range" aria-label="Comparer simulation et réel">
                    <div class="compare-handle" aria-hidden="true"></div>
                  </div>
                </div>

'''
html = once(html, '                <!-- Key Highlights -->', p2_block + '                <!-- Key Highlights -->')

# ---------------------------------------------------------------- 5. Project 3: replace the mismatched hero
p3_start = html.index('              <!-- Media Showcase -->', html.index('PROJECT 3: Remain SUDOE'))
p3_end = html.index('              <!-- Content Breakdown -->', p3_start)
p3_hero = '''              <!-- Pipeline showcase (captures de la cellule en cours de mise à jour) -->
              <div class="relative bg-gradient-to-br from-[#0b1020] to-[#120a24] border-b border-purple-500/20 px-6 py-8 sm:py-10">
                <div class="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span class="px-2.5 py-1 rounded-md text-[11px] font-mono bg-black/80 border border-white/20 text-white">SIGMA Clermont • Interreg Sudoe</span>
                  <span class="px-2.5 py-1 rounded-md text-[11px] font-mono bg-purple-950/80 border border-purple-500/30 text-purple-300">2025 - 2026</span>
                </div>
                <div class="pt-8 grid grid-cols-2 sm:grid-cols-5 gap-3 text-center font-mono text-[11px]">
                  <div class="pipe-node">RealSense<br>D435</div>
                  <div class="pipe-node">OpenCV<br><span class="text-gray-400" data-i18n="p3_node_pre">prétraitement</span></div>
                  <div class="pipe-node pipe-node-hl">U-Net<br><span>Dice 0,88</span></div>
                  <div class="pipe-node pipe-node-hl">ResNet18<br><span>94 %</span></div>
                  <div class="pipe-node">MoveIt 2<br><span class="text-gray-400">5 poses</span></div>
                </div>
                <p class="mt-5 text-center text-[11px] font-mono text-purple-300/80" data-i18n="p3_visual_soon">Captures de la cellule d'inspection : mise à jour en cours</p>
              </div>

'''
html = html[:p3_start] + p3_hero + html[p3_end:]
# drop the (now unused) p3 GUI zoom button i18n usage is harmless; strip p3 pt4 mention of GUI stays (text only)

# ---------------------------------------------------------------- 6. Deep-dive code + math blocks (D, E)
note_open = '                    <div class="p-3 rounded-lg bg-black/60 border border-sky-500/15 text-[11px] font-mono text-gray-400 flex items-center gap-2">'
assert html.count(note_open) == 4
chunks = html.split(note_open)

p1_dd = '''                    <!-- Math -->
                    <div class="math-block">
                      <div class="math-title" data-i18n="math_title">Formalisation</div>
                      <div class="math-eq">ω<sub>FL</sub> = (v<sub>x</sub> − v<sub>y</sub> − (l<sub>x</sub>+l<sub>y</sub>)·ω<sub>z</sub>) / r &nbsp;&nbsp; ω<sub>FR</sub> = (v<sub>x</sub> + v<sub>y</sub> + (l<sub>x</sub>+l<sub>y</sub>)·ω<sub>z</sub>) / r</div>
                      <div class="math-eq">ω<sub>RL</sub> = (v<sub>x</sub> + v<sub>y</sub> − (l<sub>x</sub>+l<sub>y</sub>)·ω<sub>z</sub>) / r &nbsp;&nbsp; ω<sub>RR</sub> = (v<sub>x</sub> − v<sub>y</sub> + (l<sub>x</sub>+l<sub>y</sub>)·ω<sub>z</sub>) / r</div>
                      <div class="math-note" data-i18n="math_p1_note">Cinématique inverse Mecanum (convention standard). Un rayon de roue r nul dans la description robot produisait des NaN : c'est le bug constructeur corrigé.</div>
                    </div>
                    <!-- Code excerpt -->
                    <div class="code-block">
                      <div class="code-title"><span data-i18n="code_title">Extrait simplifié (illustratif)</span><span>Python • CiA 402</span></div>
<pre><code><span class="c-cm"># Machine d'état CiA 402 : Controlword (0x6040) selon le Statusword (0x6041)</span>
CW_SHUTDOWN, CW_SWITCH_ON, CW_ENABLE_OP, CW_FAULT_RESET, CW_QUICK_STOP = 0x06, 0x07, 0x0F, 0x80, 0x02
WATCHDOG_S = 0.200

<span class="c-kw">def</span> <span class="c-fn">next_controlword</span>(sw: int) -&gt; int:
    <span class="c-kw">if</span> sw &amp; 0x4F == 0x08:  <span class="c-kw">return</span> CW_FAULT_RESET   <span class="c-cm"># Fault</span>
    <span class="c-kw">if</span> sw &amp; 0x4F == 0x40:  <span class="c-kw">return</span> CW_SHUTDOWN      <span class="c-cm"># Switch on disabled</span>
    <span class="c-kw">if</span> sw &amp; 0x6F == 0x21:  <span class="c-kw">return</span> CW_SWITCH_ON     <span class="c-cm"># Ready to switch on</span>
    <span class="c-kw">return</span> CW_ENABLE_OP                              <span class="c-cm"># Switched on / Operation enabled</span>

<span class="c-cm"># Boucle 50 Hz cadencée par la trame SYNC (0x080)</span>
<span class="c-kw">if</span> time.monotonic() - last_rx &gt; WATCHDOG_S:
    send_controlword(CW_QUICK_STOP)   <span class="c-cm"># arrêt sécurisé si le bus se tait</span></code></pre>
                      <div class="code-note" data-i18n="code_note">Version pédagogique : le code complet est disponible sur demande.</div>
                    </div>

'''
p2_dd = '''                    <!-- Math -->
                    <div class="math-block">
                      <div class="math-title" data-i18n="math_title">Formalisation</div>
                      <div class="math-eq">R<sub>t</sub> = −α·‖p<sub>TCP</sub> − p<sub>cible</sub>‖ + β·𝟙<sub>contact stable</sub> − γ·‖a<sub>t</sub>‖²</div>
                      <div class="math-eq">L<sup>CLIP</sup>(θ) = E<sub>t</sub>[ min( r<sub>t</sub>(θ)·Â<sub>t</sub> , clip(r<sub>t</sub>(θ), 1−ε, 1+ε)·Â<sub>t</sub> ) ]</div>
                      <div class="math-eq">F<sub>plateau</sub> ≈ m·g = 1,9 × 9,81 ≈ <strong>18,6 N</strong> &nbsp;(mesuré : 18,6 N, pic 22,96 N)</div>
                      <div class="math-note" data-i18n="math_p2_note">Récompense composite (distance TCP, stabilité de contact, pénalité énergétique), objectif PPO clippé, et vérification physique du plateau d'effort.</div>
                    </div>

'''
p3_dd = '''                    <!-- Math -->
                    <div class="math-block">
                      <div class="math-title" data-i18n="math_title">Formalisation</div>
                      <div class="math-eq">Dice = 2·|A ∩ B| / (|A| + |B|) = <strong>0,88</strong> &nbsp;(U-Net)</div>
                      <div class="math-eq">u = f<sub>x</sub>·X/Z + c<sub>x</sub> &nbsp;&nbsp; v = f<sub>y</sub>·Y/Z + c<sub>y</sub> &nbsp;&nbsp; <sup>base</sup>T<sub>cam</sub> = <sup>base</sup>T<sub>TCP</sub> · <sup>TCP</sup>T<sub>cam</sub></div>
                      <div class="math-note" data-i18n="math_p3_note">Score de segmentation, modèle sténopé de la caméra et chaîne de transformations œil-main vers la base du bras.</div>
                    </div>

'''
html = chunks[0] + p1_dd + note_open + chunks[1] + p2_dd + note_open + chunks[2] + p3_dd + note_open + chunks[3] + note_open + chunks[4]

# ---------------------------------------------------------------- 7. OG / SEO metadata (F)
og = '''  <meta property="og:type" content="website">
  <meta property="og:title" content="Kamil Benmadi : Robotique Autonome &amp; IA">
  <meta property="og:description" content="Loco-manipulation mobile ROS 2, contrôle temps réel CiA 402, Deep RL et capteurs tactiles. Disponible pour un PFE de 6 mois dès mars 2027.">
  <meta property="og:image" content="assets/og-cover.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Kamil Benmadi : Robotique Autonome &amp; IA">
  <meta name="twitter:image" content="assets/og-cover.jpg">
  <meta name="theme-color" content="#060913">
'''
html = once(html, '  <link rel="icon" type="image/svg+xml" href="favicon.svg">\n', '  <link rel="icon" type="image/svg+xml" href="favicon.svg">\n' + og)

# ---------------------------------------------------------------- 8. i18n strings (FR + EN)
fr = '''      filter_all: "Tous",
      filter_ros: "Loco-Manipulation & ROS 2",
      filter_rl: "Deep RL & Tactile",
      filter_rt: "Temps réel & Embarqué",
      filter_vision: "Vision 3D & Inspection",
      s2r_title: "Sim-to-Real : même robot, deux mondes",
      s2r_p1_sim: "Gazebo Harmonic",
      s2r_p1_sim_d: "Évaluation de la politique DRL, correctif NaN Mecanum",
      s2r_p1_real: "Robot physique CiTIUS",
      s2r_p1_real_d: "Nav2 + double LiDAR SICK, évitement d'obstacles",
      p2_rl_title: "Convergence PPO réelle : Niveau 0 Reach (4M pas)",
      p2_rl_m1: "Récompense moyenne",
      p2_rl_m2: "Pas par épisode",
      p2_rl_m3: "Pas d'entraînement",
      p2_rl_desc: "Courbes TensorBoard brutes (lissage EMA 0,6). La politique atteint la cible en environ trois fois moins de pas qu'au départ.",
      p3_node_pre: "prétraitement",
      p3_visual_soon: "Captures de la cellule d'inspection : mise à jour en cours",
      math_title: "Formalisation",
      math_p1_note: "Cinématique inverse Mecanum (convention standard). Un rayon de roue r nul dans la description robot produisait des NaN : c'est le bug constructeur corrigé.",
      math_p2_note: "Récompense composite (distance TCP, stabilité de contact, pénalité énergétique), objectif PPO clippé, et vérification physique du plateau d'effort.",
      math_p3_note: "Score de segmentation, modèle sténopé de la caméra et chaîne de transformations œil-main vers la base du bras.",
      code_title: "Extrait simplifié (illustratif)",
      code_note: "Version pédagogique : le code complet est disponible sur demande.",
'''
en = '''      filter_all: "All",
      filter_ros: "Loco-Manipulation & ROS 2",
      filter_rl: "Deep RL & Tactile",
      filter_rt: "Real-Time & Embedded",
      filter_vision: "3D Vision & Inspection",
      s2r_title: "Sim-to-Real: same robot, two worlds",
      s2r_p1_sim: "Gazebo Harmonic",
      s2r_p1_sim_d: "DRL policy evaluation, Mecanum NaN patch",
      s2r_p1_real: "Physical robot at CiTIUS",
      s2r_p1_real_d: "Nav2 + dual SICK LiDAR, obstacle avoidance",
      p2_rl_title: "Real PPO convergence: Level 0 Reach (4M steps)",
      p2_rl_m1: "Mean reward",
      p2_rl_m2: "Steps per episode",
      p2_rl_m3: "Training steps",
      p2_rl_desc: "Raw TensorBoard curves (EMA 0.6 smoothing). The policy reaches the target in roughly a third of the initial steps.",
      p3_node_pre: "preprocessing",
      p3_visual_soon: "Inspection cell captures: update in progress",
      math_title: "Formalization",
      math_p1_note: "Mecanum inverse kinematics (standard convention). A zero wheel radius r in the robot description produced NaNs: this is the vendor bug that was fixed.",
      math_p2_note: "Composite reward (TCP distance, contact stability, energy penalty), clipped PPO objective, and physical sanity check of the force plateau.",
      math_p3_note: "Segmentation score, camera pinhole model and the hand-eye transform chain to the arm base.",
      code_title: "Simplified excerpt (illustrative)",
      code_note: "Educational version: full code available upon request.",
'''
js = once(js, '      deepdive_hint: "Architecture & Flowchart",\n', '      deepdive_hint: "Architecture & Flowchart",\n' + fr)
idx = js.index('      deepdive_hint: "Architecture & Flowchart",\n', js.index('en: {'))
js = js[:idx] + '      deepdive_hint: "Architecture & Flowchart",\n' + en + js[idx + len('      deepdive_hint: "Architecture & Flowchart",\n'):]

# ---------------------------------------------------------------- 9. JS : filters + compare slider
js_add = '''
  // ==========================================
  // 5. PROJECT FILTERS (Recruiter Track)
  // ==========================================
  const filterBtns = document.querySelectorAll('.proj-filter');
  const projectCards = document.querySelectorAll('#projects-list > article[data-tags]');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.getAttribute('data-filter');
      filterBtns.forEach(b => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      projectCards.forEach(card => {
        const tags = (card.getAttribute('data-tags') || '').split(' ');
        card.style.display = (f === 'all' || tags.includes(f)) ? '' : 'none';
      });
    });
  });

  // ==========================================
  // 6. SIM-TO-REAL COMPARISON SLIDER
  // ==========================================
  document.querySelectorAll('[data-compare]').forEach(box => {
    const range = box.querySelector('.compare-range');
    const top = box.querySelector('.compare-top');
    const handle = box.querySelector('.compare-handle');
    const update = () => {
      const v = Number(range.value);
      top.style.clipPath = 'inset(0 ' + (100 - v) + '% 0 0)';
      handle.style.left = v + '%';
    };
    range.addEventListener('input', update);
    update();
  });

'''
marker = '''  // ==========================================
  // 4. QUICK COPY-TO-CLIPBOARD WITH TOAST'''
js = once(js, marker, js_add + marker)

# ---------------------------------------------------------------- 10. CSS
css += '''

/* Recruiter Track filters */
.proj-filter {
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.04);
  color: #cbd5e1;
  font-family: var(--font-mono);
  font-size: 11px;
  cursor: pointer;
  transition: all 0.2s ease;
}
.proj-filter:hover { border-color: rgba(56, 189, 248, 0.5); color: #f8fafc; }
.proj-filter.active {
  background: #0284c7;
  border-color: #38bdf8;
  color: #fff;
  font-weight: 600;
}
.proj-count {
  display: inline-block;
  margin-left: 4px;
  padding: 0 6px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.35);
  font-size: 10px;
}

/* Sim-to-Real cards */
.s2r-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  text-align: left;
  border-radius: 12px;
  border: 1px solid rgba(56, 189, 248, 0.18);
  background: rgba(255, 255, 255, 0.03);
  cursor: pointer;
  transition: all 0.2s ease;
}
.s2r-card:hover { border-color: rgba(56, 189, 248, 0.55); background: rgba(56, 189, 248, 0.07); }
.s2r-body { display: flex; flex-direction: column; flex: 1; font-family: var(--font-mono); font-size: 11px; color: #94a3b8; }
.s2r-body strong { color: #f1f5f9; font-size: 12px; }
.s2r-badge {
  padding: 3px 8px;
  border-radius: 6px;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
}
.s2r-sim { background: rgba(245, 158, 11, 0.18); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.4); }
.s2r-real { background: rgba(16, 185, 129, 0.15); color: #6ee7b7; border: 1px solid rgba(16, 185, 129, 0.4); }

/* Comparison slider */
.compare-slider { position: relative; aspect-ratio: 4 / 3; max-height: 420px; width: 100%; user-select: none; }
.compare-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; }
.compare-label-l, .compare-label-r { position: absolute; bottom: 10px; z-index: 3; background-color: rgba(0, 0, 0, 0.75); }
.compare-label-l { left: 10px; }
.compare-label-r { right: 10px; }
.compare-range { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: ew-resize; z-index: 4; margin: 0; }
.compare-handle {
  position: absolute; top: 0; bottom: 0; width: 2px; z-index: 2;
  background: #38bdf8; box-shadow: 0 0 12px rgba(56, 189, 248, 0.8);
  transform: translateX(-1px); pointer-events: none;
}
.compare-handle::after {
  content: '\\2194'; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
  width: 32px; height: 32px; border-radius: 50%; background: #0284c7; color: #fff;
  display: flex; align-items: center; justify-content: center; font-size: 15px; border: 2px solid #fff;
}

/* Pipeline nodes (Project 3 hero) */
.pipe-node {
  padding: 12px 6px; border-radius: 10px; color: #e2e8f0;
  background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.1);
}
.pipe-node-hl { border-color: rgba(192, 132, 252, 0.5); background: rgba(168, 85, 247, 0.12); }
.pipe-node-hl span { color: #d8b4fe; font-weight: 700; }

/* Math & code blocks */
.math-block {
  padding: 12px 16px; border-radius: 10px; background: rgba(2, 6, 23, 0.7);
  border: 1px solid rgba(56, 189, 248, 0.2); font-family: var(--font-mono); font-size: 12px; color: #e2e8f0; overflow-x: auto;
}
.math-title, .code-title {
  font-size: 10px; text-transform: uppercase; letter-spacing: 0.08em; color: #38bdf8; margin-bottom: 8px; font-weight: 700;
}
.math-eq { padding: 3px 0; white-space: nowrap; }
.math-note, .code-note { margin-top: 8px; font-size: 11px; color: #94a3b8; line-height: 1.5; white-space: normal; }
.code-block {
  padding: 12px 16px; border-radius: 10px; background: #050913;
  border: 1px solid rgba(255, 255, 255, 0.1); overflow-x: auto;
}
.code-title { display: flex; justify-content: space-between; gap: 8px; }
.code-block pre { font-family: var(--font-mono); font-size: 11.5px; line-height: 1.6; color: #cbd5e1; }
.code-block code { font-family: inherit; white-space: pre; display: block; }
.c-cm { color: #64748b; }
.c-kw { color: #c084fc; }
.c-fn { color: #38bdf8; }
'''

html_p.write_text(html)
js_p.write_text(js)
css_p.write_text(css)
print('index/script/style patched')
