/**
 * Portfolio V2 : Kamil Benmadi
 * Robotics & AI Engineering
 * Features: Bilingual i18n (FR/EN), Deep-Dive Technical Panels, Video Lightbox, Copy-to-Clipboard, ScrollSpy
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. DICTIONNAIRE DE TRADUCTION BILINGUE (FR / EN)
  // ==========================================
  const translations = {
    fr: {
      doc_title: "Kamil Benmadi : Portfolio Ingénierie Robotique & IA",
      status_available: "Dispo PFE Mars 2027",
      badge_availability: "Disponible pour PFE (Mars 2027)",
      identity_role: "Élève-Ingénieur en Robotique & IA",
      identity_school: "SIGMA Clermont • Filière anglophone IMR",
      identity_location: "Paris / Clermont-Ferrand • Mobilité Int.",
      cv_fr_title: "CV Français (PFE Recherche)",
      cv_fr_sub: "PDF • Spécialisé Robotique & IA",
      cv_en_title: "English Resume (R&D Intern)",
      cv_en_sub: "PDF • Focused on Robotics & RL",
      sidebar_language_label: "Langue du portfolio",
      lang_switch_btn: "Passer en EN",
      lang_mobile_label: "EN",

      // Navigation (clean, unnumbered per design system)
      nav_about: "Présentation",
      nav_projects: "Projets R&D",
      nav_experiences: "Expériences",
      nav_stack: "Compétences",
      nav_education: "Formation",
      nav_contact: "Contact",

      // Hero
      greeting_badge: "SYS_ID // AUTONOMOUS ROBOTICS & EMBODIED AI",
      hero_title_prefix: "Kamil Benmadi",
      hero_title_highlight: "Architectures de Loco-Manipulation Mobile, Bus Temps Réel & Deep RL",
      hero_description: "Élève-ingénieur en robotique à <strong>SIGMA Clermont</strong> (filière anglophone <em>IMR</em>). Conception et déploiement d'architectures de <strong>loco-manipulation mobile</strong>, contrôle temps réel <strong>CANopen CiA 402</strong>, perception 3D et <strong>Deep RL</strong> sur robots physiques et en simulation.",

      // Stats
      stat_rl: "Succès RL PPO",
      stat_dice: "Dice Score U-Net",
      stat_dof: "Main Dextre Tesollo",
      stat_fsm: "Boucle CiA 402",

      // Projects Section
      projects_title: "Projets R&D & Démonstrateurs",
      projects_verified: "4 projets vérifiés • Médias réels",
      btn_watch_nav: "Voir la démo de navigation (MP4)",
      btn_watch_manip: "Manipulation corps souple (MP4)",
      btn_watch_heavy: "Levage charge 1,9 kg (MP4)",
      btn_watch_heavy_short: "Voir la vidéo du levage",
      btn_watch_kairos_rl: "Évaluation DRL Gazebo (MP4)",
      btn_watch_mosaic: "Mosaïque Sim-to-Real 4 vues (MP4)",
      p1_video_demos: "Autres démos vidéo :",
      deepdive_hint: "Architecture & Flowchart",
      exp1_report_btn: "Rapport CiTIUS (PDF, 63 pages)",
      modal_footer_caption: "Enregistrement laboratoire R&D réel (CiTIUS / SIGMA)",
      modal_esc_hint: "Esc pour fermer",
      filter_all: "Tous",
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

      // Project 1: KAIROS+
      p1_title: "Loco-Manipulation & Navigation Autonome : Robotnik KAIROS+",
      p1_sub: "Plateforme omnidirectionnelle Mecanum 48V • Bras UR5e • Double LiDAR SICK 360° • ROS 2 Jazzy",
      p1_desc: "Contrôle bas niveau et navigation autonome du robot omnidirectionnel <strong>KAIROS+</strong> (CiTIUS). Pilote moteur Python natif CiA 402 sur SocketCAN (50 Hz), correction cinématique constructeur Gazebo, et fusion double LiDAR 360° pour Nav2.",
      p1_pt1: "<strong>Driver CANopen CiA 402 :</strong> Boucle déterministe 50 Hz avec trames SYNC (0x080) pilotant 4 variateurs AMC.",
      p1_pt2: "<strong>Correction Bug Constructeur :</strong> Résolution division par zéro dans le package Mecanum ROS 2 (NaN éliminés).",
      p1_pt3: "<strong>Sécurité Active & Watchdog :</strong> Chien de garde logiciel 200 ms basculant en arrêt d'urgence sur coupure bus.",
      p1_pt4: "<strong>Perception 360° :</strong> Fusion Ethernet de 2 LiDARs SICK TiM5xx en scan composite unifié pour Nav2.",
      p1_deepdive_btn: "Dossier Technique & Architecture Système",
      p1_deepdive_arch_title: "Architecture Contrôle & Loco-Manipulation Temps Réel (ROS 2 Jazzy)",
      p1_deepdive_b1: "<strong>Machine d'État CiA 402 :</strong> FSM déterministe à 4 états (Switch on disabled → Ready → Switched on → Operation enabled) cadencée sur trame SYNC.",
      p1_deepdive_b2: "<strong>Tolérance aux Pannes & Sécurité :</strong> Chien de garde logiciel 200 ms déclenchant un Quick Stop (0x0002) sur rupture de trames ou gigue bus.",
      p1_deepdive_b3: "<strong>Correction Géométrique URDF :</strong> Résolution du facteur cinématique de rayon de roue Mecanum, éliminant les divergences odométriques.",
      p1_deepdive_b4: "<strong>Pipeline de Navigation Nav2 :</strong> Agrégation de 2 flux SICK CoLa-A et synchronisation temporelle TF pour planification DWB / NavFn.",
      p1_integrity: "Note d'intégrité : Fichiers de configuration URDF/Xacro, packages ROS 2 et enregistrements de trajectoires (ROS 2 bag) disponibles sur demande pour revue technique.",

      // Project 2: DRL Grasping
      p2_title: "Préhension Adaptative Dextre & Deep Reinforcement Learning",
      p2_sub: "Main Anthropomorphe Tesollo 20-DoF • Capteurs Tactiles 3D Xela uSkin • Effort 6 Axes OnRobot • PyTorch PPO",
      p2_desc: "Préhension dextre et Deep RL pour manipulation d'objets déformables (poupée vinyle) et charges lourdes (mallette 1,9 kg). Intégration de capteurs tactiles 3D Xela (500 Hz), régulation d'effort 6 axes OnRobot (100 Hz, pic 22,96 N), et entraînement PPO accéléré sous Gazebo Harmonic.",
      p2_pt1: "<strong>Télémétrie Tactile 3D :</strong> 4 matrices Xela uSkin (500 Hz, UART 3,0 Mbps) avec contrôle de flux RTS/CTS.",
      p2_pt2: "<strong>Contrôle d'Effort Poignet :</strong> Capteur 6 axes OnRobot HEX-E (100 Hz, palier 18,6 N, pic 22,96 N).",
      p2_pt3: "<strong>Curriculum PPO 4 Paliers :</strong> Progression modulaire Reach (6D) → Pick (7D) → Place (7D) → Tâche (21D).",
      p2_pt4: "<strong>Accélération Gazebo Harmonic :</strong> Temps d'entraînement réduit de 20h à 8h42 (4M pas, succès > 95%).",
      p2_force_curve_title: "Télémétrie d'Effort Réel : Levage Charge 1,9 kg",
      p2_force_curve_desc: "Norme d'effort ||F|| mesurée au poignet par le capteur 6 axes OnRobot HEX-E (100 Hz). Plateau stabilisé à 18,6 N (charge m·g) et pic dynamique à 22,96 N, validant le maintien rigide sans glissement ni surcharge.",
      p2_deepdive_btn: "Dossier Technique & Architecture DRL",
      p2_deepdive_arch_title: "Pipeline d'Apprentissage DRL & Télémétrie Tactile",
      p2_deepdive_b1: "<strong>Protocole Bus UART Xela :</strong> Trames binaires 16 octets cadencées à 500 Hz avec contrôle matériel RTS/CTS pour prévenir tout débordement de tampon.",
      p2_deepdive_b2: "<strong>Régulation d'Effort Hybride :</strong> Asservissement position/force OnRobot HEX-E (100 Hz) garantissant un maintien stable sans écrasement ni glissement.",
      p2_deepdive_b3: "<strong>Espace d'Action & Observation :</strong> Vecteur 21D combinant positions articulaires Tesollo, vitesses mesurées, forces de contact et gradients de pression 3D.",
      p2_deepdive_b4: "<strong>Convergence PPO :</strong> Récompense composite (distance euclidienne TCP, stabilité de contact, pénalité énergétique) entraînée sous Gazebo Harmonic.",
      p2_integrity: "Note d'intégrité : Modèles de simulation Gazebo Harmonic, métriques de convergence PPO et logs de télémétrie UART disponibles sur demande.",

      // Project 3: Remain SUDOE
      p3_title: "Inspection Robotisée 3D & Vision Industrielle IA",
      p3_sub: "Bras UR3e • MoveIt 2 (OMPL) • PyTorch U-Net & ResNet18 • Intel RealSense D435",
      p3_desc: "Cellule d'inspection surfacique robotisée sur bras UR3e. Pipeline vision IA à deux étages : segmentation fine de défauts (<strong>U-Net Dice : 0,88</strong>) et classification (<strong>ResNet18 : 94%</strong>), couplé à une trajectoire hémisphérique sans collision MoveIt 2 (cycle 45 s).",
      p3_pt1: "<strong>Vision IA à 2 Étages :</strong> Segmentation U-Net (Dice : 0,88) et classification catégorielle ResNet18 (94% de précision).",
      p3_pt2: "<strong>Asservissement Hémisphérique :</strong> Modèle sténopé projetant 5 poses optimales en quaternions sous MoveIt 2.",
      p3_pt3: "<strong>Planification MoveIt 2 :</strong> Évitement d'obstacles géométrique en temps réel (cycle de 45 s, 80% d'accessibilité).",
      p3_pt4: "<strong>Simulation Ignition Gazebo 6 :</strong> Validation de la cellule UR3e sous ROS 2 Humble avant déploiement physique.",
      p3_deepdive_btn: "Dossier Technique & Pipeline Vision IA",
      p3_deepdive_arch_title: "Pipeline Vision Artificielle Hybride & Contrôle Cinématique MoveIt 2",
      p3_deepdive_b1: "<strong>Segmentation & Classification :</strong> Pipeline séquentiel U-Net (Dice score 0,88) pour la détection pixel des défauts couplé à ResNet18 (94% d'exactitude).",
      p3_deepdive_b2: "<strong>Calibrage Œil-Main & Servoing :</strong> Modélisation sténopé reliant le repère optique caméra D435 au repère TCP UR3e par matrice homogène 4x4.",
      p3_deepdive_b3: "<strong>Planification OMPL RRT-Connect :</strong> Génération de trajectoires sous contraintes d'évitement de volumes de protection polygonaux (cycle 45 s).",
      p3_integrity: "Note d'intégrité : Poids des modèles U-Net et ResNet18, métriques de segmentation et scènes Gazebo disponibles sur demande.",

      // Project 4: Robotic Head
      p4_title: "Tête Robotique Humanoïde Multimodale & IA Embarquée Locale",
      p4_sub: "Suivi Facial MediaPipe • Audio Spatial DoA 360° • LLM Local Ollama • Mécanismes 3D EyeMech & InMoov",
      p4_desc: "Tête humanoïde expressive mécatronique et vocale <strong>100% locale sans cloud</strong>. Vision active MediaPipe (regard binoculaire 6 servos), localisation sonore 360° DoA (cou 2-DoF), et pipeline vocal temps réel (Silero VAD → faster-whisper → Ollama LLaMA 3.2 → Piper TTS).",
      p4_pt1: "<strong>Mécanique Articulée :</strong> Regard binoculaire EyeMech (6 micro-servos) et cou 2-DoF pan/tilt (20 kg·cm).",
      p4_pt2: "<strong>Perception Temps Réel :</strong> Direction sonore 360° (Seeed reSpeaker) et asservissement visuel du regard sur visage.",
      p4_status: "En cours de déploiement",
      p4_deepdive_btn: "Dossier Technique & Architecture Edge AI",
      p4_deepdive_arch_title: "Architecture Multimodale Temps Réel 100% Locale (Zero Cloud)",
      p4_deepdive_b1: "<strong>Audio Spatialisé & DoA 360° :</strong> Matrice Seeed reSpeaker avec estimation de direction d'arrivée, asservissant le cou 2-DoF vers l'interlocuteur.",
      p4_deepdive_b2: "<strong>Vision Active Binoculaire :</strong> MediaPipe Face Mesh guidant le regard sans vis EyeMech piloté via PCA9685 I2C (Raspberry Pi 5).",
      p4_deepdive_b3: "<strong>Pipeline IA 100% Hors-Ligne :</strong> Silero VAD → faster-whisper → Ollama LLaMA 3.2 → Piper TTS et servomoteur de mâchoire.",
      p4_integrity: "Note d'intégrité : Fichiers STL/STEP des mécanismes articulés et scripts d'inférence locale Ollama disponibles sur demande.",

      // Experiences
      exp_title: "Expériences en Recherche & Industrie",
      exp1_role: "Assistant de Recherche en Robotique et IA (Stage R&D)",
      exp1_context: "CiTIUS : Universidade de Santiago de Compostela, Espagne",
      exp1_dates: "Juin 2026 - Sept. 2026 • 16 sem.",
      exp1_desc: "Projet européen <strong>Interreg Sudoe ROBOTA-SUDOE</strong> : manipulation coopérative d'objets avec manipulateur mobile (KAIROS+) et main anthropomorphe (Tesollo 20-DoF).",
      exp1_b1: "Driver Python natif ROS 2 Jazzy pour châssis KAIROS+ (machine d'état CiA 402, boucle déterministe 50 Hz).",
      exp1_b2: "Instrumentation tactile 3D (Xela uSkin) et d'effort 6 axes (HEX-E) pour préhension adaptative d'objets souples et charges de 1,9 kg.",
      exp1_b3: "Conception d'un Curriculum Learning DRL (PPO) sous Gazebo Harmonic, validé à plus de 95% de succès.",


      // Stack
      stack_title: "Stack Technique & Compétences",
      stack_cat1: "Robotique Middleware & Contrôle",
      stack_cat2: "Langages de Programmation",
      stack_cat3: "Perception, Vision & IA",
      stack_cat4: "Matériel Industriel & Capteurs",
      stack_cat5: "Simulation & Prototypage",
      stack_cat6: "Environnement & DevOps",

      // Education
      edu_title: "Formation Académique & Enseignement",
      edu1_title: "Diplôme d'Ingénieur : Innovative Mechanisms and Robots (IMR)",
      edu1_dates: "2024 - Présent",
      edu1_school: "Clermont Auvergne INP • SIGMA Clermont (Formation dispensée en anglais)",
      edu1_desc: "Filière d'excellence internationale axée sur la modélisation cinématique et dynamique avancée, la robotique de manipulation et mobile, la vision artificielle et le contrôle optimal des robots.",
      edu2_title: "Classe Préparatoire aux Grandes Écoles (CPGE PSI)",
      edu2_dates: "2021 - 2024",
      edu2_school: "Lycée Jacques Decour, Paris IX",
      edu2_desc: "Formation intensive en mathématiques avancées, physique fondamentale, automatique continue/échantillonnée, mécanique des solides et sciences de l'ingénieur.",
      edu_tutoring_title: "Transmission Scientifique & Enseignement Particulier",
      edu_tutoring_dates: "2024 - Présent • Mathématiques & Physique-Chimie",
      edu_tutoring_desc: "Accompagnement pédagogique individualisé d'élèves de collège et lycée afin de développer leur rigueur méthodologique, leur intuition scientifique et leur autonomie face aux problèmes complexes.",

      // Contact
      contact_title: "Entrer en Contact",
      contact_intro: "À la recherche de mon <strong>Projet de Fin d'Études (PFE) de 6 mois à partir de Mars 2027</strong> en laboratoire académique ou département R&D robotique/IA. Cliquez ci-dessous pour copier mes coordonnées ou téléchargez directement mes dossiers de candidature.",
      copy_click: "Copier",
      contact_footer_note: "Dossier de candidature PFE complet disponible sur demande.",
      toast_copied: "copié dans le presse-papier !",
      footer_copyright: "© 2026 Kamil Benmadi • Portfolio d'Ingénierie Robotique & IA"
    },

    en: {
      doc_title: "Kamil Benmadi : Robotics & AI Engineering Portfolio",
      status_available: "Available PFE March 2027",
      badge_availability: "Available for PFE / Internship (March 2027)",
      identity_role: "Robotics & AI Engineer Intern",
      identity_school: "SIGMA Clermont • English-Taught IMR Program",
      identity_location: "Paris / Clermont-Ferrand • Global Mobility",
      cv_fr_title: "French Resume (PFE Research)",
      cv_fr_sub: "PDF • Specialized in Robotics & AI",
      cv_en_title: "English Resume (R&D Intern)",
      cv_en_sub: "PDF • Focused on Robotics & RL",
      sidebar_language_label: "Portfolio language",
      lang_switch_btn: "Passer en FR",
      lang_mobile_label: "FR",

      // Navigation
      nav_about: "Overview",
      nav_projects: "R&D Projects",
      nav_experiences: "Experience",
      nav_stack: "Toolkit",
      nav_education: "Education",
      nav_contact: "Contact",

      // Hero
      greeting_badge: "SYS_ID // AUTONOMOUS ROBOTICS & EMBODIED AI",
      hero_title_prefix: "Kamil Benmadi",
      hero_title_highlight: "Autonomous Mobile Manipulation, Real-Time Bus & Deep RL",
      hero_description: "Robotics engineer at <strong>SIGMA Clermont</strong> (English-taught <em>IMR</em> track). Design and deployment of <strong>mobile loco-manipulation</strong>, real-time <strong>CANopen CiA 402</strong> control, 3D perception, and <strong>Deep RL</strong> on physical systems and simulation.",

      // Stats
      stat_rl: "PPO RL Success Rate",
      stat_dice: "U-Net Dice Score",
      stat_dof: "Tesollo Hand 20-DoF",
      stat_fsm: "CiA 402 Loop Rate",

      // Projects Section
      projects_title: "R&D Projects & Demonstrators",
      projects_verified: "4 verified projects • Real media",
      btn_watch_nav: "Watch Navigation Demo (MP4)",
      btn_watch_manip: "Watch Soft Object Manipulation (MP4)",
      btn_watch_heavy: "Watch 1.9 kg Payload Lift (MP4)",
      btn_watch_heavy_short: "Watch payload lift video",
      btn_watch_kairos_rl: "Gazebo DRL Eval (MP4)",
      btn_watch_mosaic: "4-View Sim-to-Real Mosaic (MP4)",
      p1_video_demos: "Other video demos:",
      deepdive_hint: "Architecture & Flowchart",
      exp1_report_btn: "CiTIUS Report (PDF, 63 pages)",
      modal_footer_caption: "Real R&D Lab Recording (CiTIUS / SIGMA)",
      modal_esc_hint: "Esc to close",
      filter_all: "All",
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

      // Project 1: KAIROS+
      p1_title: "Mobile Loco-Manipulation & Autonomous Navigation: Robotnik KAIROS+",
      p1_sub: "48V Omnidirectional Mecanum Base • UR5e Arm • Dual SICK 360° LiDAR • ROS 2 Jazzy",
      p1_desc: "Low-level control and autonomous navigation for the <strong>KAIROS+</strong> mobile manipulator (CiTIUS). Native Python CiA 402 driver over SocketCAN (50 Hz), Gazebo kinematic patch, and dual 360° LiDAR fusion for Nav2.",
      p1_pt1: "<strong>CiA 402 CANopen Driver:</strong> Deterministic 50 Hz loop synchronized by CAN SYNC frames (0x080) commanding 4 AMC drives.",
      p1_pt2: "<strong>Vendor Bug Fix:</strong> Resolved wheel-radius division-by-zero in ROS 2 Mecanum node, eliminating IEEE 754 NaNs.",
      p1_pt3: "<strong>Active Safety Watchdog:</strong> 200 ms software watchdog triggering emergency stop upon bus timeout.",
      p1_pt4: "<strong>360° Perception:</strong> TCP Ethernet stream fusion of 2 SICK TiM5xx LiDARs into a unified scan for Nav2.",
      p1_deepdive_btn: "Technical File & System Architecture",
      p1_deepdive_arch_title: "Real-Time Control & Loco-Manipulation Architecture (ROS 2 Jazzy)",
      p1_deepdive_b1: "<strong>CiA 402 State Machine:</strong> Deterministic 4-state FSM (Switch on disabled → Ready → Switched on → Operation enabled) driven by CAN SYNC.",
      p1_deepdive_b2: "<strong>Fault Tolerance & Safety:</strong> 200 ms software watchdog triggering Quick Stop (0x0002) on frame timeout or bus jitter.",
      p1_deepdive_b3: "<strong>URDF Kinematic Patch:</strong> Corrected Mecanum wheel radius factor in robot description, eliminating odometry divergence.",
      p1_deepdive_b4: "<strong>Nav2 Navigation Pipeline:</strong> SICK CoLa-A TCP dual-stream aggregation with real-time TF frame synchronization for DWB / NavFn.",
      p1_integrity: "Integrity note: URDF/Xacro configs, ROS 2 packages, and trajectory data (ROS 2 bags) available upon request for technical review.",

      // Project 2: DRL Grasping
      p2_title: "Adaptive Dexterous Grasping & Deep Reinforcement Learning",
      p2_sub: "Tesollo 20-DoF Hand • Xela uSkin 3D Tactile Sensors • OnRobot HEX-E 6-Axis F/T • PyTorch PPO",
      p2_desc: "Dexterous grasping and Deep RL for compliant bodies (vinyl doll) and heavy payloads (1.9 kg briefcase). 4x Xela 3D tactile sensors (500 Hz), OnRobot 6-axis force control (100 Hz, 22.96 N peak), and PPO curriculum in Gazebo Harmonic.",
      p2_pt1: "<strong>3D Tactile Telemetry:</strong> 4 Xela uSkin matrices (500 Hz, UART 3.0 Mbps) with RTS/CTS hardware flow control.",
      p2_pt2: "<strong>Wrist Force Control:</strong> OnRobot HEX-E 6-axis sensor (100 Hz, 18.6 N gravity plateau, 22.96 N peak).",
      p2_pt3: "<strong>4-Stage Curriculum PPO:</strong> Stepwise transition Reach (6D) → Pick (7D) → Place (7D) → Full Task (21D).",
      p2_pt4: "<strong>Gazebo Acceleration:</strong> Headless training compressed from 20h to 8h42 (4M steps, final success > 95%).",
      p2_force_curve_title: "Real Force Telemetry: 1.9 kg Briefcase Lift",
      p2_force_curve_desc: "Resultant force norm ||F|| measured at UR5e wrist via OnRobot HEX-E (100 Hz). Plateau stabilizes at 18.6 N (m·g load) with a 22.96 N dynamic peak, validating zero slip.",
      p2_deepdive_btn: "Technical File & DRL Architecture",
      p2_deepdive_arch_title: "DRL Learning Pipeline & Tactile Telemetry",
      p2_deepdive_b1: "<strong>Xela UART Bus Protocol:</strong> 16-byte binary frames streamed at 500 Hz with RTS/CTS flow control preventing FIFO buffer overflow.",
      p2_deepdive_b2: "<strong>Hybrid Force Regulation:</strong> OnRobot HEX-E position/force control (100 Hz) securing rigid 1.9 kg payload without slippage.",
      p2_deepdive_b3: "<strong>Action & Observation Space:</strong> 21D state vector encoding joint angles, velocities, contact forces, and 3D pressure gradients.",
      p2_deepdive_b4: "<strong>PPO Policy Convergence:</strong> Composite reward (TCP Euclidean distance, contact stability, energy penalty) trained in Gazebo Harmonic.",
      p2_integrity: "Integrity note: Gazebo Harmonic simulation models, PPO convergence curves, and UART telemetry logs available upon request.",

      // Project 3: Remain SUDOE
      p3_title: "Autonomous 3D Robotic Inspection & Industrial AI Vision",
      p3_sub: "UR3e Arm • MoveIt 2 (OMPL) • PyTorch U-Net & ResNet18 • Intel RealSense D435",
      p3_desc: "Autonomous surface inspection workcell on UR3e arm. Dual-stage AI vision: defect segmentation (<strong>U-Net Dice: 0.88</strong>) and classification (<strong>ResNet18: 94%</strong>), paired with MoveIt 2 collision-free trajectories (45 s cycle).",
      p3_pt1: "<strong>Dual-Stage AI Vision:</strong> U-Net pixel segmentation (Dice: 0.88) paired with ResNet18 categorical classification (94% accuracy).",
      p3_pt2: "<strong>Hemispherical Servoing:</strong> Pinhole camera model generating 5 optimal poses in quaternion space under MoveIt 2.",
      p3_pt3: "<strong>MoveIt 2 Motion Planning:</strong> Real-time geometric obstacle avoidance with bounding envelopes (45 s cycle, 80% reach).",
      p3_pt4: "<strong>Ignition Gazebo 6 Simulation:</strong> UR3e cell validation under ROS 2 Humble prior to physical deployment.",
      p3_deepdive_btn: "Technical File & AI Vision Pipeline",
      p3_deepdive_arch_title: "Hybrid AI Vision & Kinematic MoveIt 2 Pipeline",
      p3_deepdive_b1: "<strong>Segmentation & Classification:</strong> Sequential PyTorch pipeline pairing U-Net micro-defect segmentation with ResNet18 classification.",
      p3_deepdive_b2: "<strong>Hand-Eye Calibration & Servoing:</strong> Pinhole model linking RealSense optical frame to UR3e TCP via 4x4 homogeneous transform.",
      p3_deepdive_b3: "<strong>OMPL RRT-Connect Planning:</strong> Collision-free trajectory generation within bounding exclusion envelopes across 80% reachable workspace.",
      p3_integrity: "Integrity note: U-Net and ResNet18 model checkpoints, segmentation benchmarks, and Gazebo scenes available upon request.",

      // Project 4: Robotic Head
      p4_title: "Multimodal Humanoid Robotic Head & 100% Local AI Pipeline",
      p4_sub: "MediaPipe Face Mesh • 360° DoA Audio • Ollama Local LLM • 3D Printed Mechanisms",
      p4_desc: "Expressive mechatronic humanoid head with <strong>100% local zero-cloud AI</strong>. Active MediaPipe vision (6-servo binocular gaze), 360° DoA sound tracking (2-DoF neck), and real-time voice pipeline (Silero VAD → faster-whisper → Ollama LLaMA 3.2 → Piper TTS).",
      p4_pt1: "<strong>Articulated Hardware:</strong> EyeMech screwless binocular gaze (6 micro-servos) and 2-DoF pan/tilt neck (20 kg·cm).",
      p4_pt2: "<strong>Real-Time Perception:</strong> 360° acoustic DoA (Seeed reSpeaker mic array) and face-tracking visual servoing.",
      p4_status: "Currently in development",
      p4_deepdive_btn: "Technical File & Edge AI Architecture",
      p4_deepdive_arch_title: "Real-Time 100% Local Multimodal Architecture (Zero Cloud)",
      p4_deepdive_b1: "<strong>Spatial Audio & 360° DoA:</strong> Seeed reSpeaker microphone array with sound localization orienting the 2-DoF pan/tilt neck toward active speakers.",
      p4_deepdive_b2: "<strong>Active Vision & Binocular Tracking:</strong> MediaPipe Face Mesh tracking driving screwless EyeMech v3.2 gaze mechanism via PCA9685 I2C on Raspberry Pi 5.",
      p4_deepdive_b3: "<strong>100% Offline AI Pipeline:</strong> Silero VAD → faster-whisper → Ollama LLaMA 3.2 → Piper TTS and Rhubarb Lip Sync jaw servoing.",
      p4_integrity: "Integrity note: STL/STEP mechanism CAD files and Ollama local inference scripts available upon request.",

      // Experiences
      exp_title: "Research & Engineering Experience",
      exp1_role: "Robotics & AI Research Assistant Intern",
      exp1_context: "CiTIUS : Universidade de Santiago de Compostela, Spain",
      exp1_dates: "June 2026 - Sept. 2026 • 16 wks",
      exp1_desc: "European project <strong>Interreg Sudoe ROBOTA-SUDOE</strong>: cooperative manipulation with mobile manipulator (KAIROS+) and anthropomorphic hand (Tesollo 20-DoF).",
      exp1_b1: "Native ROS 2 Jazzy Python motor driver for KAIROS+ (CiA 402 state machine, deterministic 50 Hz loop).",
      exp1_b2: "Instrumented 3D tactile sensing (Xela uSkin) and 6-axis force sensing (HEX-E) for compliant objects and 1.9 kg loads.",
      exp1_b3: "Designed 4-tier Curriculum DRL agent (PPO) in Gazebo Harmonic, achieving > 95% task success.",


      // Stack
      stack_title: "Engineering Stack & Skills",
      stack_cat1: "Robotics Middleware & Control",
      stack_cat2: "Programming Languages",
      stack_cat3: "Perception, Vision & AI",
      stack_cat4: "Industrial Hardware & Sensors",
      stack_cat5: "Simulation & Prototyping",
      stack_cat6: "DevOps & Real-Time OS",

      // Education
      edu_title: "Academic Background & Teaching",
      edu1_title: "Master of Science in Engineering : Innovative Mechanisms and Robots (IMR)",
      edu1_dates: "2024 - Present",
      edu1_school: "Clermont Auvergne INP • SIGMA Clermont (English-taught curriculum)",
      edu1_desc: "International English-taught master's program focused on advanced kinematic & dynamic modeling, mobile manipulation robotics, computer vision, and optimal robotic control.",
      edu2_title: "Intensive Preparatory Program (CPGE PSI)",
      edu2_dates: "2021 - 2024",
      edu2_school: "Lycée Jacques Decour, Paris IX",
      edu2_desc: "Intensive 3-year preparatory program in advanced mathematics, physics, control theory, multi-body kinematics, and engineering sciences.",
      edu_tutoring_title: "Science Tutoring & STEM Mentorship",
      edu_tutoring_dates: "2024 - Present • Mathematics & Physics",
      edu_tutoring_desc: "One-on-one scientific tutoring in mathematics and physics for secondary school students to instill rigorous methodology, analytical thinking, and autonomy.",

      // Contact
      contact_title: "Contact & Connectivity",
      contact_intro: "Seeking a <strong>6-month Master Thesis / PFE internship starting March 2027</strong> in an advanced research laboratory or robotics/AI R&D department. Click cards below to copy details or download my application files directly.",
      copy_click: "Copy",
      contact_footer_note: "Complete PFE portfolio dossier and references available upon request.",
      toast_copied: "copied to clipboard!",
      footer_copyright: "© 2026 Kamil Benmadi • Robotics & AI Engineering Portfolio"
    }
  };

  // State
  let currentLang = localStorage.getItem('kamil_portfolio_lang') || 'fr';

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('kamil_portfolio_lang', lang);
    document.documentElement.lang = lang;

    const t = translations[lang] || translations.fr;

    // Document title
    document.title = t.doc_title;

    // Elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) {
        el.innerHTML = t[key];
      }
    });

    // Update switcher buttons
    const hudBtn = document.getElementById('lang-btn-hud');
    if (hudBtn) {
      const langSpan = hudBtn.querySelector('.lang-text');
      if (langSpan) {
        langSpan.textContent = lang === 'fr' ? 'EN' : 'FR';
      }
    }

    const desktopBtn = document.getElementById('lang-btn-desktop');
    if (desktopBtn) {
      const langSpan = desktopBtn.querySelector('.lang-text');
      if (langSpan) {
        langSpan.textContent = t.lang_switch_btn;
      }
    }

    const mobileBtn = document.getElementById('lang-btn-mobile');
    if (mobileBtn) {
      const langSpan = mobileBtn.querySelector('.lang-text');
      if (langSpan) {
        langSpan.textContent = t.lang_mobile_label;
      }
    }
  }

  // Toggle Language Handler
  function toggleLanguage() {
    const nextLang = currentLang === 'fr' ? 'en' : 'fr';
    applyLanguage(nextLang);
  }

  // Bind all language switcher buttons across UI (HUD, desktop sidebar, mobile header)
  document.querySelectorAll('.lang-switcher-btn').forEach(btn => {
    btn.addEventListener('click', toggleLanguage);
  });

  // Initialize language
  applyLanguage(currentLang);


  // ==========================================
  // 2. DEEP-DIVE TECHNICAL ACCORDION HANDLER
  // ==========================================
  document.querySelectorAll('.btn-deep-dive').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const panel = document.getElementById(targetId);
      if (!panel) return;

      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isExpanded));

      panel.classList.toggle('collapsed', isExpanded);
      panel.classList.toggle('expanded', !isExpanded);

      const label = btn.querySelector('.deep-dive-label');
      if (label) {
        const t = translations[currentLang] || translations.fr;
        const projectKey = btn.getAttribute('data-deepdive-key');
        if (projectKey && t[projectKey]) {
          label.textContent = t[projectKey];
        }
      }
    });
  });


  // ==========================================
  // 3. MEDIA (VIDEO & IMAGE) LIGHTBOX MODAL CONTROLLER
  // ==========================================
  const videoModal = document.getElementById('video-modal');
  const videoPlayer = document.getElementById('modal-video-player');
  const imageDisplay = document.getElementById('modal-image-display');
  const modalVideoTitle = document.getElementById('modal-video-title');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  function openVideoModal(videoWebm, videoMp4, title) {
    if (!videoModal || !videoPlayer) return;

    if (imageDisplay) imageDisplay.classList.add('hidden');
    videoPlayer.classList.remove('hidden');

    if (modalVideoTitle) {
      modalVideoTitle.textContent = title || "Démonstration Vidéo Robotique";
    }

    // Clean up any old sources to prevent leaks and abort prior requests
    videoPlayer.pause();
    videoPlayer.removeAttribute('src');
    videoPlayer.innerHTML = '';

    // Append WebM source if provided (faster decoding, modern browsers)
    if (videoWebm) {
      const sourceWebm = document.createElement('source');
      sourceWebm.src = videoWebm;
      sourceWebm.type = 'video/webm';
      videoPlayer.appendChild(sourceWebm);
    }

    // Append MP4 source if provided (universal fallback)
    if (videoMp4) {
      const sourceMp4 = document.createElement('source');
      sourceMp4.src = videoMp4;
      sourceMp4.type = 'video/mp4';
      videoPlayer.appendChild(sourceMp4);
    }

    // Explicitly load ONLY upon user click (Strict deferred loading)
    videoPlayer.load();

    // Show modal
    videoModal.classList.add('modal-open');
    document.body.style.overflow = 'hidden';

    // Play video
    const playPromise = videoPlayer.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay may be restricted by user policy; video controls remain available
      });
    }
  }

  function openImageModal(imgSrc, title) {
    if (!videoModal || !imageDisplay) return;

    if (videoPlayer) {
      videoPlayer.pause();
      videoPlayer.removeAttribute('src');
      videoPlayer.innerHTML = '';
      videoPlayer.classList.add('hidden');
    }

    imageDisplay.loading = 'eager';
    imageDisplay.src = imgSrc;
    imageDisplay.alt = title || "Visualisation Média R&D";
    imageDisplay.classList.remove('hidden');

    if (modalVideoTitle) {
      modalVideoTitle.textContent = title || "Visualisation Média R&D";
    }

    videoModal.classList.add('modal-open');
    document.body.style.overflow = 'hidden';
  }

  function closeVideoModal() {
    if (!videoModal) return;

    if (videoPlayer) {
      // Pause and clean up source to abort background network buffering
      videoPlayer.pause();
      videoPlayer.removeAttribute('src');
      videoPlayer.innerHTML = '';
      videoPlayer.load();
      videoPlayer.classList.remove('hidden');
    }

    if (imageDisplay) {
      imageDisplay.classList.add('hidden');
    }

    videoModal.classList.remove('modal-open');
    document.body.style.overflow = '';
  }

  // Bind video triggers
  document.querySelectorAll('.video-modal-trigger').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const videoWebm = btn.getAttribute('data-video-webm');
      const videoMp4 = btn.getAttribute('data-video-mp4') || btn.getAttribute('data-video-src');
      const videoTitle = btn.getAttribute('data-video-title');
      if (videoWebm || videoMp4) {
        openVideoModal(videoWebm, videoMp4, videoTitle);
      }
    });
  });

  // Bind image triggers
  document.querySelectorAll('.image-modal-trigger').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const imgSrc = trigger.getAttribute('data-img-src');
      const imgTitle = trigger.getAttribute('data-img-title');
      if (imgSrc) {
        openImageModal(imgSrc, imgTitle);
      }
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeVideoModal);
  }

  if (videoModal) {
    videoModal.addEventListener('click', (e) => {
      // Close if clicking backdrop outside container
      if (e.target === videoModal) {
        closeVideoModal();
      }
    });
  }

  // Keyboard escape key listener
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && videoModal && videoModal.classList.contains('modal-open')) {
      closeVideoModal();
    }
  });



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

  // ==========================================
  // 4. QUICK COPY-TO-CLIPBOARD WITH TOAST
  // ==========================================
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  let toastTimer = null;

  function showToast(text) {
    if (!toast || !toastMessage) return;

    toastMessage.textContent = text;
    toast.classList.add('toast-show');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('toast-show');
    }, 2500);
  }

  document.querySelectorAll('.copy-card').forEach(card => {
    card.addEventListener('click', async () => {
      const val = card.getAttribute('data-copy-value');
      const type = card.getAttribute('data-copy-type') || 'Valeur';
      if (!val) return;

      try {
        await navigator.clipboard.writeText(val);
        const t = translations[currentLang] || translations.fr;
        showToast(`${type} ${t.toast_copied || 'copié !'}`);

        // Visual badge feedback on card
        const badge = card.querySelector('.copy-badge');
        if (badge) {
          const originalText = badge.textContent;
          badge.textContent = currentLang === 'fr' ? 'Copié !' : 'Copied!';
          badge.classList.add('bg-sky-500/30', 'text-sky-200', 'border-sky-400/40');
          setTimeout(() => {
            badge.textContent = originalText;
            badge.classList.remove('bg-sky-500/30', 'text-sky-200', 'border-sky-400/40');
          }, 1500);
        }
      } catch (err) {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = val;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast(`${type} copié !`);
      }
    });
  });


  // ==========================================
  // 5. SCROLLSPY NAVIGATION OBSERVER
  // ==========================================
  const sections = document.querySelectorAll('main > section[id]');
  const navPills = document.querySelectorAll('.nav-pill');

  if (sections.length > 0 && navPills.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          navPills.forEach(pill => {
            const href = pill.getAttribute('href');
            if (href === `#${currentId}`) {
              pill.classList.add('active');
            } else {
              pill.classList.remove('active');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach(sec => sectionObserver.observe(sec));
  }

});
