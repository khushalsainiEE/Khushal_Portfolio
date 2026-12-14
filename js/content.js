/* ============================================================
   CONTENT — the only file you need to edit to change words,
   links, research projects and videos on the site.
   Images: give the path without the extension; .webp and .jpg are used.
   ============================================================ */

/* Bump this whenever an image or PDF is replaced under the same file name.
   The site tells browsers to keep assets for 30 days, so a new ?v= makes
   every visitor download the new copy. */
export const ASSET_V = '1.9.0';

export const PROFILE = {
  first: 'Khushal',
  last: 'Saini',
  school: 'Arizona State University',
  email: 'khushalsaini9636@gmail.com',
  photo: 'assets/img/me',            // .webp + .jpg are both provided
  // Big statement under the hero. Wrap words in [[ ]] to turn them into a coloured chip.
  statement:
    'I design [[aluminum nitride]] devices, first diodes and now transistors, built to be fast enough for radio and tough enough for high power. Away from the lab I’m behind a [[camera]], shooting photos and editing videos as a hobby.',
  bio: [
    'I’m an electrical engineering senior at Arizona State University and a TSMC FURI award recipient. In the Fu Research Group I spent 2026 redesigning ultrawide-bandgap aluminum nitride Schottky diodes for radio frequencies. From January 2027 I’m taking the same material to transistors: AlN T-gate MESFETs.',
    'My work combines Silvaco TCAD device simulation with cleanroom training at the ASU NanoFab. For Senior Design, my capstone team is building a precision log amplifier for semiconductor characterization. I’ve worked as an electrical engineering intern at AKAI, an RF intern at Vodafone and an instrumentation engineer at Anuraj Automation.',
    'Outside engineering, photography and video editing are my hobby. That’s the other side of this site.',
  ],
  facts: [
    ['Based', 'Tempe, Arizona'],
    ['Studying', 'B.S.E. Electrical Engineering, minor in Business · ASU, 2023 — 2027 · GPA 3.67'],
    ['Research', 'AlN T-gate MESFETs (2027) · AlN RF Schottky diodes (2026) · Fu Research Group'],
    ['Honours', 'TSMC FURI cohort · Dean’s List'],
    ['Published', 'Co-author, anti-chair-rocking device study · IJIRMF'],
    ['Simulation', 'Silvaco TCAD (Victory Visual) · LTspice · MATLAB · Python'],
    ['Cleanroom', 'ASU NanoFab Class 100 · wet bench · DekTak · Filmetrics F20/F40 · Woollam VASE'],
    ['Hardware', 'KiCad · ESP32 · Arduino · SystemVerilog · Verilog · AutoCAD 2D/3D'],
    ['Test bench', 'Oscilloscopes · DMMs · log & transimpedance amplifiers · op-amp stability'],
  ],
  socials: [
    { label: 'LinkedIn', short: 'in', url: 'https://linkedin.com/in/khushal-saini1' },
    { label: 'Instagram', short: 'ig', url: 'https://instagram.com/ks_digitaleye' },
    { label: 'YouTube', short: 'yt', url: 'https://youtube.com/@thegamer4life' },
    { label: 'GitHub', short: 'gh', url: 'https://github.com/khushalsainiEE' },
  ],
};

/* ---------- RESEARCH ----------
   Each project gets a row on the page and its own detail page.
   Put images in assets/research/ (give the path without .webp/.jpg).  */
export const RESEARCH = [
  {
    id: 'aln-mesfet',
    title: 'Ultrawide-Bandgap AlN T-Gate MESFETs for High-Frequency RF',
    short: 'AlN T-Gate MESFETs',
    year: 'Jan — May 2027',
    status: 'Up next · starts Jan 2027',
    upcoming: true,
    tags: ['UWBG', 'AlN', 'MESFET', 'T-gate', 'E-beam lithography', 'RF'],
    lab: 'Fu Research Group · ASU',
    mentor: 'Dr. Houqiang Fu, Assistant Professor',
    sponsor: 'TSMC · FURI',
    coverArt: 'tgate-pixel',
    coverCaption: 'Concept sketch, not to scale',
    question:
      'How can the design, cleanroom fabrication and testing of aluminum nitride T-gate MESFETs be tuned to minimize parasitic capacitance and maximize RF performance for single-chip circuits?',
    summary:
      'Microwave circuits for 6G (MMICs) need diodes and transistors on the same chip. My diode project covered the first half. AlN MOSFETs lose speed to the capacitance of their gate oxide, so this project builds a MESFET instead: a metal gate sits straight on the AlN channel, shaped like a T so it is both tiny and low-resistance.',
    hypothesis:
      'A T-gate MESFET on AlN removes the oxide capacitance of a MOSFET and lowers gate resistance, which should give higher cutoff frequencies and a better Johnson figure of merit than today’s GaN devices.',
    statsTitle: 'Plan',
    stats: [
      { label: 'Weeks 1 — 4', value: 'Design + TCAD', note: 'T-gate head-to-foot sweeps in Silvaco' },
      { label: 'Weeks 5 — 10', value: 'Fabrication', note: 'mesa, Ohmic contacts, e-beam T-gate at the NanoFab' },
      { label: 'Weeks 11 — 14', value: 'RF + DC tests', note: 'S-parameters, breakdown and leakage at MTW' },
      { label: 'Week 15', value: 'Write-up', note: 'poster for the FURI Symposium' },
    ],
    sections: [
      {
        h: 'Why a T-gate MESFET',
        fig: 'assets/research/fig-tgate-mesfet',
        figCaption: 'Concept cross-section: n-AlN channel on an AlN template, Ohmic source and drain, Schottky T-gate. Not to scale; the real sizes come out of Phase 1.',
        points: [
          'AlN has a ~6.2 eV bandgap, a high breakdown field and high thermal conductivity, so it can run hot and fast without bulky cooling.',
          'AlN MOSFETs suffer from parasitic RF capacitance. A MESFET’s Schottky metal gate has no oxide at all.',
          'A narrow gate foot keeps gate-to-channel capacitance low. A wide head on top keeps gate resistance low.',
        ],
      },
      {
        h: 'How it will run',
        cols: [
          {
            k: 'Phase 1 · weeks 1 — 4', h: 'Design and simulation',
            points: [
              'Model the AlN substrate, the n-AlN channel and the Ohmic source and drain in Silvaco TCAD.',
              'Sweep the T-gate head-to-foot ratio to balance parasitic capacitance against gate resistance.',
              'Extract predicted breakdown voltage, cutoff frequency (fT) and maximum oscillation frequency (fmax) as fab targets.',
            ],
          },
          {
            k: 'Phase 2 · weeks 5 — 10', h: 'Fabrication at the ASU NanoFab',
            points: [
              'Clean AlN-on-sapphire (or bulk AlN) templates, then define the channel and isolate mesas with ICP etching.',
              'Deposit the Ohmic source and drain metal.',
              'Tune electron-beam lithography doses for the sub-micron gate foot, evaporate the Schottky gate metal and lift it off.',
              'Inspect the T-gates under a scanning electron microscope.',
            ],
          },
          {
            k: 'Phase 3 · weeks 11 — 14', h: 'Testing at MacroTechnology Works',
            points: [
              'Extract S-parameters (S11, S21) with vector network analyzers on RF probe stations to find the cutoff frequencies.',
              'Measure breakdown voltage and leakage current.',
              'Compare against the TCAD models and GaN literature, and feed the gaps into the next design round.',
            ],
          },
        ],
      },
    ],
    nextTitle: 'Status',
    next: 'Starts January 2027, with results and a poster at the FURI Symposium in May.',
    thanks: 'Mentored by Dr. Houqiang Fu. Builds directly on my AlN Schottky diode work.',
  },
  {
    id: 'aln-rf',
    title: 'Ultrawide-Bandgap Aluminum Nitride Diodes for High-Frequency Radio',
    short: 'AlN RF Diodes',
    year: 'Feb — Dec 2026',
    status: 'Completed · Dec 2026',
    tags: ['UWBG', 'AlN', 'Schottky diodes', 'RF', 'Silvaco TCAD'],
    lab: 'Fu Research Group · ASU',
    mentor: 'Dr. Houqiang Fu, Assistant Professor',
    sponsor: 'TSMC · FURI',
    cover: 'assets/research/nanofab-metrology',
    coverCaption: 'Metrology suite training at the ASU NanoFab',
    question:
      'Can simulation-guided redesign turn an aluminum nitride (AlN) Schottky diode built for power electronics into one fast enough for radio-frequency use?',
    summary:
      '5G/6G and satellite links need diodes that are both fast and high-power. AlN has a 6.2 eV bandgap and a 12–15 MV/cm critical field, but the lab’s AlN diode was built for power switching and reaches only 0.42 GHz. I rebuilt it in Silvaco TCAD, redesigned the AlN layer and anode, then the whole epitaxial stack, taking it to 262 GHz in simulation.',
    stats: [
      { label: 'Forward cutoff frequency', value: '0.42 → 262 GHz', note: '+25% over our earlier V17a design' },
      { label: 'Zero-bias cutoff frequency', value: '~1.0 THz', note: '~1.6× the published GaN SBD' },
      { label: 'Breakdown', value: '≥ 40 V', note: 'no breakdown seen; ~2× the GaN SBD' },
      { label: 'fc × breakdown', value: '~3×', note: 'vs published GaN and GaAs RF diodes' },
    ],
    sections: [
      {
        h: 'Why ultrawide bandgap',
        fig: 'assets/research/fig-uwbg-bandgap',
        figCaption: 'Breakdown field vs bandgap (dashed line: F_BR ∝ E_G^2.5). AlN sits at the top of the curve.',
        points: [
          'UWBG materials have higher breakdown fields and lower leakage than Si, GaAs or GaN.',
          'AlN: a 6.2 eV bandgap, a 12–15 MV/cm critical field and about 5× GaN’s Johnson figure of merit (JFOM = V_BR × f_T = F_BR·v_sat / 2π), the measure that trades speed against voltage.',
          'The gap: AlN Schottky diodes so far are built for power switching. The lab’s device reaches only 0.42 GHz.',
        ],
      },
      {
        h: 'Method',
        points: [
          'Baseline: the lab’s AlN/AlGaN diode modelled in Silvaco TCAD on ASU’s Sol supercomputer.',
          'Calibration: matched to measured data, with resistance within ~25%.',
          'Redesign: the AlN layer and anode first, then the epitaxial stack underneath.',
          'Evaluation: cutoff frequency, fc = 1 / (2π Rs Cj0), from DC, AC and test structures, plus breakdown.',
          'Physics: polarization charge and partial ionization of the Si dopants.',
        ],
      },
      {
        h: 'Final device (V25c)',
        fig: 'assets/research/fig-device-design',
        figCaption: 'V25c cross-section and top view: 1.5 µm circular Ni/Au anode, ring cathode, 4.5 µm mesa, 2 µm gap. Not to scale.',
        points: [
          'A fully depleted 100 nm AlN layer acts as the capacitor’s dielectric, so the junction capacitance is about 1.6 fF.',
          'A smooth 50 nm graded layer: its polarization charge supplies electrons where the Si dopants ionize poorly [2].',
          'A 2 µm n⁺ Al₀.₇₈Ga₀.₂₂N layer carries current sideways to a ring cathode.',
        ],
      },
      {
        h: 'Results',
        fig: 'assets/research/fig-fc-steps',
        figCaption: 'Forward cutoff frequency of the lab’s diode, our earlier V17a design and the new stack, with a realistic model (log scale).',
        fig2: 'assets/research/fig-grade-rs',
        fig2Caption: '(a) Series resistance vs graded-layer thickness; without polarization charge it would be 297 Ω. (b) With the grade reversed, current at 10 V stays blocked until the Si doping outweighs the polarization charge.',
        points: [
          'Forward cutoff frequency: 0.42 GHz for the lab’s diode, 209 GHz for our earlier V17a design, 238 GHz for the new stack with a 100 nm grade and 262 GHz for V25c with a 50 nm grade.',
          'Series resistance of the final V25c is 147 Ω. Without the grade’s polarization charge, a 100 nm grade would sit at 297 Ω instead of 174 Ω.',
          'Zero-bias cutoff of 0.97 THz, about 1.6× the published GaN Schottky diode [1], and no breakdown seen down to 40 V, about 2× the GaN diode.',
        ],
      },
    ],
    fabrication: [
      'Mesa etch down to the AlGaN layer',
      'Ti/Al/Ti ring cathode + anneal',
      'Ni/Au anode (Ø 1.5 µm) by lift-off',
      'SiO₂ deposition',
      'Air bridge and probe pads',
      'HF removal of the SiO₂ underneath',
    ],
    fabricationNote: 'The air bridge links the 1.5 µm anode to large probe pads while adding very little capacitance.',
    benchmark: {
      head: ['Device', 'fc (0 V)', 'Breakdown', 'fc × V'],
      rows: [
        ['GaAs SBD [1]', '1.3 THz', '10 V', '13 THz·V'],
        ['GaN SBD [1]', '0.59 THz', '18 V', '11 THz·V'],
        ['This work: AlN (simulated)', '0.97 THz', '≥ 40 V', '≥ 39 THz·V'],
      ],
      note: 'Zero-bias fc and breakdown of RF diodes from [1] (Micromachines 13, 1172, 2022). This work is simulated and intrinsic; pads and transit time will lower a measured fc.',
    },
    nextTitle: 'Conclusion',
    next: 'This project wrapped in December 2026.',
    nextPoints: [
      'Feasibility: a thin, fully depleted AlN layer and a 1.5 µm anode reach ~1 THz at 0 V.',
      'Benchmark: about 3× the fc × breakdown of published GaN and GaAs RF diodes.',
      'Key finding: at small anodes the grade limits series resistance; polarization charge cuts it ~42%.',
      'Fallback: a 2 µm anode keeps ~89% of the forward cutoff frequency.',
      'Future work: grow the new stack, then fabricate and measure it. My own next step is taking AlN to transistors with T-gate MESFETs.',
    ],
    refs: [
      { text: '“120 GHz Frequency-Doubler Module Based on GaN Schottky Barrier Diode,” Micromachines 13, 1172, 2022.', url: 'https://doi.org/10.3390/mi13081172' },
      { text: 'C. E. Quiñones et al., Appl. Phys. Express 17, 101002, 2024.', url: 'https://doi.org/10.35848/1882-0786/ad81c9' },
    ],
    thanks: 'Thanks to Dr. Houqiang Fu and PhD mentor Bingcheng Da for mentorship and measured device data, and to ASU Research Computing (Sol), Silvaco and FURI.',
    poster: 'assets/research/furi-poster',
    pdf: 'assets/research/saini-furi-poster.pdf',
    // the page the QR code on the poster leads to
    expo: { label: 'Fulton Forge Expo page', url: 'https://forge.engineering.asu.edu/participant/saini-khushal/' },
  },
];

/* ---------- PROJECTS ---------- */
export const PROJECTS = [
  {
    id: 'lin-log',
    title: 'Lin-Log Amplifier',
    subtitle: 'Precision log amplifier for SSRM semiconductor characterization',
    event: 'ASU ECE Senior Design · Team 41',
    role: '2013 Log Amplifier Baseline sub-team',
    mentor: 'Prof. Umberto Celano',
    year: 'Aug 2026 — Now',
    wide: true,
    tags: ['KiCad', 'LTspice', 'Log amplifier', 'PCB layout', 'Analog'],
    points: [
      'Rebuilt the 2013 SSRM log amplifier (matched-BJT feedback, ± log paths, 1 kΩ – 1 GΩ range) in KiCad as the team’s baseline, swapping the obsolete MAT01 for the MAT14 and cross-checking every net against LTspice.',
      'Simulated 10 kΩ – 1 GΩ sweeps in both polarities: a 330 ms time constant at 100 GΩ (vs 1.87 µs at 5 kΩ), no AC peaking and 1.29% log-uniformity error, the benchmark for the team’s faster redesign.',
      'Co-designed the baseline PCB (~1 V/decade gain) with jumper options to test a grounded-base topology, and found alternates for backordered parts.',
      'Planned the bench tests: current-limited power-up, stability checks, square-wave response through 10 MΩ – 1 GΩ inputs, and current sweeps against the ideal log transfer function.',
    ],
    images: [],
  },
  {
    id: 'visionforce',
    title: 'VisionForce',
    subtitle: 'Edge-controlled electromagnetic system',
    event: 'StarHacks Hardware Hackathon',
    role: 'Embedded Systems Lead',
    year: 'Spring 2026',
    tags: ['ESP32-S3', 'Wi-Fi firmware', 'OpenCV', 'Power design'],
    points: [
      'Built the edge-controlled actuation system on an ESP32-S3 and wrote its Wi-Fi control firmware, linked to the team’s Python OpenCV target-tracking pipeline.',
      'Designed a dual-voltage power system: an LM2596 buck converter powers the ESP32, and a 5 V relay switches the electromagnet on a shared ground.',
    ],
    images: [],   // e.g. ['assets/projects/visionforce-1']
  },
  {
    id: 'cats',
    title: 'CATS',
    subtitle: 'Capstan Actuated Tilt System for jet engine inlet guide vanes',
    event: 'Devils Invent Hackathon',
    role: 'Hardware & Embedded Software Lead',
    year: 'Fall 2025',
    tags: ['Arduino', 'Servo control', '3D printing', 'Mechatronics'],
    points: [
      'Designed the electrical control system for a capstan mechanism that replaces the gear assembly in jet engine Variable Inlet Guide Vanes.',
      'Programmed Arduino code mapping input commands to servo positions that tilt the vanes.',
      'Built and tested a 3D-printed prototype. Team analysis projected a 94.5% mass reduction, 6.7× MTBF and 35% cost savings over gears.',
    ],
    images: [],
  },
];

/* ---------- EXPERIENCE ---------- */
export const EXPERIENCE = [
  { org: 'Fu Research Group, ASU', role: 'Undergraduate Researcher', year: 'Feb 2026 — Now',
    note: 'Redesigned AlN Schottky diodes for RF in Silvaco TCAD (Feb — Dec 2026), from 0.42 to 262 GHz in simulation; NanoFab cleanroom, wet bench and metrology training; FURI poster presenter. Next: AlN T-gate MESFETs, Jan — May 2027. Sponsored by TSMC (FURI).' },
  { org: 'AKAI · Adage Kanoo Analytical Industry', role: 'Electrical Engineering Intern', year: 'May — Jul 2026',
    note: 'Integrated factory acceptance testing, leak testing and root-cause analysis on gas chromatograph systems; 3D AutoCAD models for control systems; BOM and spec audits.' },
  { org: 'Vodafone', role: 'RF Intern', year: 'Aug 2022',
    note: 'Shadowed engineers analyzing base station subsystem configurations, logging frequency allocation data and supporting network troubleshooting.' },
  { org: 'Anuraj Automation', role: 'Instrumentation Engineer', year: 'Jul 2022',
    note: 'Calibrated 25 SMART pressure transmitters with HART communicators, logged trim and calibration data in standard reports, and reviewed PCB layouts for failure points.' },
];

/* ---------- FILM SIDE ----------
   type 'youtube' plays inside the site. 'external' opens a new tab.
   type 'game' plays a WebGL build (in /game) on the TV; "watch large" opens it in its own tab.
   vertical: true for Shorts / Reels.                              */
export const SHOWREEL = { title: 'Showreel', year: '2025', type: 'youtube', url: 'https://youtu.be/YgXusYEIP94' };

export const FILMS = [
  { title: 'Circuit Runner', client: 'Personal', kind: 'Playable Game', year: '2026', type: 'game', url: 'game/index.html', vertical: false,
    thumb: 'assets/img/film-circuit-runner-md.webp',
    blurb: 'A 2D pixel-art speedrun platformer I made in Unity. Put the tape in and play it right on the TV.' },
  { title: 'Team DevLabs', client: 'DevLabs', kind: 'Org Film', year: '2024', type: 'youtube', url: 'https://youtu.be/YgXusYEIP94', vertical: false,
    blurb: 'A portrait of the people behind DevLabs — shot, directed and edited end to end.' },
  { title: 'DevSpace', client: 'DevLabs', kind: 'Event Coverage', year: '2024', type: 'youtube', url: 'https://youtube.com/shorts/ibNgZQlYSCM', vertical: true,
    blurb: 'Fast-cut coverage of DevSpace, built for vertical feeds.' },
  { title: 'Marketing 101', client: 'DevLabs', kind: 'Promo', year: '2024', type: 'youtube', url: 'https://youtube.com/shorts/6kJu9nWQiTM', vertical: true,
    blurb: 'A punchy promo for a DevLabs workshop.' },
  { title: 'Recap in 25 Seconds', client: 'DevLabs', kind: 'Short Form', year: '2024', type: 'youtube', url: 'https://youtube.com/shorts/S3GYzalZgxQ', vertical: true,
    blurb: 'An entire event, compressed to twenty-five seconds.' },
  { title: 'Launch Into Learning', client: 'DevLabs', kind: 'Campaign', year: '2024', type: 'youtube', url: 'https://youtube.com/shorts/5VTnpdJkXJk', vertical: true,
    blurb: 'Campaign spot for a learning series launch.' },
  { title: 'Meetings Intro', client: 'HackerDevils @ ASU', kind: 'Branding', year: '2023', type: 'youtube', url: 'https://youtube.com/shorts/AO1VCFzFgeI', vertical: true,
    blurb: 'An intro sequence that opens every HackerDevils meeting.' },
  { title: 'Code-a-Thon', client: 'HackerDevils @ ASU', kind: 'Hackathon Film', year: '2023', type: 'youtube', url: 'https://youtube.com/shorts/O4KAkXnGlTs', vertical: true,
    blurb: 'Hype film for the HackerDevils Code-a-Thon.' },
  { title: 'Anime Edit', client: 'Personal', kind: 'Creative Edit', year: '2023', type: 'youtube', url: 'https://youtu.be/PI9cmjUz1-Q', vertical: false,
    blurb: 'A personal rhythm-driven edit.' },
  { title: 'True Love', client: 'Personal', kind: 'Featured Film', year: '2024', type: 'external', platform: 'Instagram', url: 'https://www.instagram.com/reel/C7ra5A1PWKy/', vertical: true,
    thumb: 'assets/img/film-true-love-md.webp',   // a frame from the reel (0:27)
    blurb: 'A short film — opens on Instagram.' },
];

export const PHOTOS = [
  { src: 'assets/img/event-sparky', label: 'ASU Sparky' },
  { src: 'assets/img/event-hindu-yuva', label: 'Hindu Yuva ASU' },
  { src: 'assets/img/event-devil-palooza', label: 'Devil Palooza' },
];
