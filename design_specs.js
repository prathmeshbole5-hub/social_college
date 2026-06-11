// Gen Z University Social Platform - 10 Visual Themes Figma-Style Specifications
const DESIGN_THEMES_SPECS = {
  aurora_glass: {
    name: "Aurora Glass",
    inspiration: "Windows 11 Fluent, macOS Big Sur, and futuristic synthwave neon.",
    palette: {
      primary: "#8B5CF6 (Electric Violet)",
      secondary: "#06B6D4 (Cosmic Teal)",
      accent: "#22D3EE (Aurora Cyan)",
      background: "#0B0F19 (Midnight Deep Space)",
      cardBg: "rgba(255, 255, 255, 0.08) (Glassmorphic White)",
      text: "#F8FAFC (White-Silver)",
      muted: "#94A3B8 (Slate Gray)"
    },
    colors: ["#8B5CF6", "#06B6D4", "#22D3EE", "#0B0F19", "rgba(255,255,255,0.08)"],
    typography: {
      fontFamily: "'Inter', system-ui, sans-serif",
      heading: "Inter SemiBold (Geometric, sleek)",
      body: "Inter Regular (High readability, neutral)"
    },
    navigation: "Translucent floating bottom bar with dynamic backdrop blur (20px), thin border outlines, and neon neon-active-glow halos.",
    wireframe: "Floating glass containers stacked over colorful, slow-rotating orbital background gradients. Text relies on varying weights and high contrast opacity to guide the eye.",
    layouts: [
      "1px white border with 0.15 opacity simulating frosted edges.",
      "Backdrop-filter blur(20px) to render crystal-clear depth separation.",
      "Vibrant glowing buttons with box-shadows matched to primary brand color gradients."
    ],
    components: [
      "App Wrapper -> Gradient Orbitals -> Glass Card Container -> Frosted Header -> Glowing Glass Button -> Floating Chip Tags."
    ],
    motion: [
      "Slow rotation of orbital gradients in the background (60s loop).",
      "Springy elastic card expansion on click/hover.",
      "Ripple-glow transition effects when switching pages or selections."
    ],
    features: [
      "Nebula Pulse visual equalizer for music sharing.",
      "Light refraction simulation that shifts card glows based on pointer position."
    ],
    accessibility: [
      "Backdrop blur fallback styles for low-end devices.",
      "Text contrast ratios strictly checked by overlaying drop-shadows on white text.",
      "High-contrast border outlines toggleable for low-vision support."
    ]
  },

  neo_brutalist: {
    name: "Neo-Brutalist Campus",
    inspiration: "Figma marketing campaigns, Gumroad interfaces, and collage zines.",
    palette: {
      primary: "#FACC15 (Cyber Yellow)",
      secondary: "#EC4899 (Electric Pink)",
      accent: "#2563EB (Cobalt Blue)",
      background: "#FFFFFF (Pure Stark White)",
      cardBg: "#F3F4F6 (Light Concrete Gray)",
      text: "#171717 (Matte Charcoal)",
      muted: "#4B5563 (Slate)"
    },
    colors: ["#FACC15", "#EC4899", "#2563EB", "#FFFFFF", "#171717"],
    typography: {
      fontFamily: "'Space Grotesk', 'Outfit', sans-serif",
      heading: "Space Grotesk Bold (Heavy weights, tight spacing)",
      body: "Space Grotesk Medium / Monospace body (Raw, geometric, technical)"
    },
    navigation: "Solid black thick-bordered bottom dock. Active tabs shift down and right by 4px to simulate physical push-buttons.",
    wireframe: "Flat, high-contrast block layouts. Thick borders, sticker overlays, offset boxes, and hard contrast elements stacked non-traditionally.",
    layouts: [
      "Thick 3px solid black outlines on all components.",
      "Hard 45-degree flat drop-shadows with 4px offset in solid black.",
      "Bold, asymmetric spacing and overlapping cards simulating physical collage boards."
    ],
    components: [
      "Solid Card Box -> Thick Outline Header -> Highlight Neon Tag -> Saturated Action Button (with 4px Offset Shift on Hover)."
    ],
    motion: [
      "Snap-bouncy animations with zero easing decay.",
      "Playful card 'wiggles' and tilt offsets on hover.",
      "Pop-out sticker expansions when milestones are completed."
    ],
    features: [
      "Sticker Pinning: students customize their profiles by dragging and layering enamel pins.",
      "Zine Creator: dynamic college feed posts formatted like print cut-outs."
    ],
    accessibility: [
      "Extremely high contrast ratio (exceeding WCAG 2.1 AAA).",
      "Screen reader friendly semantic borders.",
      "Focus rings replaced with high-contrast, thick primary colored outline highlights."
    ]
  },

  liquid_3d: {
    name: "Liquid 3D Universe",
    inspiration: "Spline 3D designs, organic physics, claymorphism, and physical toys.",
    palette: {
      primary: "#F43F5E (Coral Sunset)",
      secondary: "#D946EF (Orchid Purple)",
      accent: "#3B82F6 (Ocean Wave)",
      background: "#0F172A (Deep Abyss Dark)",
      cardBg: "#1E293B (Soft Clay Slate)",
      text: "#F1F5F9 (Pearl White)",
      muted: "#64748B (Muted Lavender)"
    },
    colors: ["#F43F5E", "#D946EF", "#3B82F6", "#0F172A", "#1E293B"],
    typography: {
      fontFamily: "'Outfit', 'Inter', sans-serif",
      heading: "Outfit Bold (Soft, rounded geometric letterforms)",
      body: "Outfit Regular (Curved, friendly, high readability)"
    },
    navigation: "Liquid floating bottom deck. Sub-menus morph like water droplets, and the active menu bubble expands with organic spring physics.",
    wireframe: "Claymorphic containers utilizing internal light shadows and external soft blurs to simulate physical squeeze-toy buttons and rounded floating objects.",
    layouts: [
      "High border-radius (24px to 32px) for a soft, friendly aesthetic.",
      "Dual inner shadows (light top-left, dark bottom-right) generating clay-like volume.",
      "Layered depths with soft blurred colored shadows instead of dark shadows."
    ],
    components: [
      "Morphing Canvas -> Liquid Blob -> Clay Card -> Inner-Shadow Input Field -> Squeezable Bubble Button."
    ],
    motion: [
      "Organic morphing SVG blobs that react to touch/clicks.",
      "Squishy button clicks using CSS scale changes (scale down, bounce back to 1.05, settle).",
      "Gooey filter transitions during page shifts."
    ],
    features: [
      "3D Clay-tar: interactive customizer where avatars are rendered with squishy textures.",
      "Dynamic Match Bubble: two users' avatars morph together like fluid droplets when matched."
    ],
    accessibility: [
      "Strict color contrast overlays for light-shaded text.",
      "Disable-Motion toggle to freeze liquid blobs and morphing frames for screen stability.",
      "Bold inner borders to retain shape definitions for color-blind users."
    ]
  },

  cyber_y2k: {
    name: "Cyber Y2K",
    inspiration: "Early 2000s tech, Winamp skins, metallic hardware, and retro-futuristic digital consoles.",
    palette: {
      primary: "#22C55E (Alien Green)",
      secondary: "#94A3B8 (Silver Chrome)",
      accent: "#C084FC (Holographic Violet)",
      background: "#0F172A (Matrix Slate)",
      cardBg: "rgba(15, 23, 42, 0.75) (Console Metal Grid)",
      text: "#38BDF8 (Cyber Cyan)",
      muted: "#64748B (Steel Gray)"
    },
    colors: ["#22C55E", "#94A3B8", "#C084FC", "#0F172A", "rgba(15,23,42,0.75)"],
    typography: {
      fontFamily: "'Fira Code', 'Share Tech Mono', monospace",
      heading: "Fira Code Bold (Techy, monospaced style with tags)",
      body: "Share Tech Mono Regular (Sci-fi terminal font, compact)"
    },
    navigation: "Modular diagnostic console panel with brackets. Active tabs display blinking command cursors and coordinate values.",
    wireframe: "Thin neon frames, crosshair targets at corners, grid pattern lines backdrop, and command terminal console outputs.",
    layouts: [
      "Blinking borders, corner bracket markers (`[ ]`), scanline overlays.",
      "Holographic metallic gradients blending silver, pale blue, and toxic green.",
      "Digital console cards with command lines and technical stats labels."
    ],
    components: [
      "Matrix Grid -> Bracket Outline Container -> Scanline Overlay -> Glossy Metallic Card -> Green Glow Text -> Glitch Button."
    ],
    motion: [
      "Blinking terminal cursors and digital clock feeds.",
      "Glitch-outs on hover: text elements flicker briefly on mouse over.",
      "Laser line sweeping vertically down active widgets."
    ],
    features: [
      "Console Commands: students can press `~` to type command line shortcuts across the app.",
      "Iridescent Badges: holographic achievements that rotate with simulated metallic shine."
    ],
    accessibility: [
      "Scanlines filter toggle (users can disable grid/laser effects to prevent eye strain).",
      "High-contrast mono font styling ensuring absolute letter distinction.",
      "Alternative static borders option."
    ]
  },

  bento_grid: {
    name: "Bento Grid Social OS",
    inspiration: "Apple iOS widgets, Notion dashboards, and editorial grid layouts.",
    palette: {
      primary: "#334155 (Slate Dark)",
      secondary: "#F8FAFC (Ash White)",
      accent: "#10B981 (Emerald Green)",
      background: "#0F172A (Deep Slate Midnight)",
      cardBg: "#1E293B (Bento Block Dark)",
      text: "#F1F5F9 (Text Ice)",
      muted: "#94A3B8 (Slate Gray)"
    },
    colors: ["#334155", "#F8FAFC", "#10B981", "#0F172A", "#1E293B"],
    typography: {
      fontFamily: "'Inter', sans-serif",
      heading: "Inter Bold (Dense spacing, impactful letters)",
      body: "Inter Medium (Highly clean, structured, editorial columns)"
    },
    navigation: "Clean minimalist horizontal pill dock. Thin borders, clear indicator tags, simple micro-icons.",
    wireframe: "Strict grid of modular tiles of varying aspect ratios (1x1, 2x1, 2x2). Each box holds a self-contained micro-app or widget.",
    layouts: [
      "Grid gap system (12px) separating distinct tiles.",
      "Subtle 1px border lines with clean border-radius (18px).",
      "Bento containers with unified padding (16px) containing direct micro-data widgets."
    ],
    components: [
      "Bento Grid Grid -> 1x1 / 2x1 Bento Box -> Clean Header Indicator -> Widget Body Data -> Micro Metric Badge."
    ],
    motion: [
      "Smooth grid item expansion: clicking a tile expands it to fullscreen using morphing transitions.",
      "Micro-movement stats widgets (e.g. step counters rising, tiny chart lines fading in).",
      "Subtle hover card scale (up 1.02) and background tint shift."
    ],
    features: [
      "Layout Editor: students drag and rearrange widget boxes on their home page.",
      "Widget Feed: customizable tiles for class schedule, active music, library crowd count, and streak."
    ],
    accessibility: [
      "Logical TabIndex ordering sequentially traversing columns first, then rows.",
      "Text labels hidden on widgets have aria-label fallback specs.",
      "Strict color coding for stats variables with high-contrast symbols."
    ]
  },

  dynamic_island: {
    name: "Dynamic Island HUD",
    inspiration: "Contextual software overlays, floating notifications, and minimal focus-driven systems.",
    palette: {
      primary: "#09090B (Jet Obsidian Black)",
      secondary: "#FFFFFF (Bright Pearl)",
      accent: "#F59E0B (Amber Glow)",
      background: "#18181B (Zinc Dark Background)",
      cardBg: "#27272A (Zinc Card Gray)",
      text: "#FAFAFA (Clear White)",
      muted: "#A1A1AA (Zinc Muted)"
    },
    colors: ["#09090B", "#FFFFFF", "#F59E0B", "#18181B", "#27272A"],
    typography: {
      fontFamily: "'Outfit', sans-serif",
      heading: "Outfit Bold (Sleek, centered, focused)",
      body: "Outfit Light/Medium (Highly readable, spacious)"
    },
    navigation: "Centered floating capsule at the top or bottom that expands smoothly on user interactions.",
    wireframe: "Minimal canvas containing clean content. A single dominant black 'island' pill sits centered, serving as the navigation and hub.",
    layouts: [
      "Fluid capsules that morph aspect ratios depending on active context.",
      "Clean dark components contrasted against bright background modules.",
      "Overlay notifications appearing out of the main interaction pill."
    ],
    components: [
      "Clean Page Canvas -> Dynamic Pill Container -> Morphing HUD Wrapper -> Context Info Row -> Minimal Action Pill."
    ],
    motion: [
      "Liquid morphing borders utilizing complex cubic-bezier curves (`cubic-bezier(0.175, 0.885, 0.32, 1.275)`).",
      "Expand-from-center transitions on click.",
      "Notification bounces that pull user focus cleanly."
    ],
    features: [
      "Live HUD Bar: displays real-time countdown of study sessions, walking navigation coordinates to events, and current music queue."
    ],
    accessibility: [
      "Direct screen reader announcements whenever the Island HUD morphs or alerts.",
      "High-contrast border overlays toggleable around the dark island block.",
      "Keyboard escape binding (`ESC`) to immediately collapse any expanded HUD state."
    ]
  },

  dark_neon: {
    name: "Dark Neon Nightlife",
    inspiration: "Cyberpunk visuals, nightlife signage, and glowing neon clubs.",
    palette: {
      primary: "#FF007F (Hot Magenta Pink)",
      secondary: "#00FFFF (Electric Cyan)",
      accent: "#FF9F00 (Neon Amber)",
      background: "#080710 (Deep Void Space)",
      cardBg: "#121124 (Vibe Purple-Blue Container)",
      text: "#FFFFFF (Stark Neon White)",
      muted: "#6B7280 (Slate)"
    },
    colors: ["#FF007F", "#00FFFF", "#FF9F00", "#080710", "#121124"],
    typography: {
      fontFamily: "'Inter', sans-serif",
      heading: "Inter ExtraBold (Glow shadows applied to letters)",
      body: "Inter Medium (Clean, glowing border readability)"
    },
    navigation: "Wireframe bottom dock with glowing border halos. Active buttons pulse with neon cyan light projections.",
    wireframe: "Glowing outlines against dark navy backgrounds. Visual assets are rendered as line-art vectors and neon highlights.",
    layouts: [
      "Glow shadow styles (`box-shadow: 0 0 15px var(--neon-color)`).",
      "Deep gradient overlays blending dark violet and black space.",
      "Floating particle canvas sheets representing digital nightlife embers."
    ],
    components: [
      "Night Canvas -> Particle Overlay -> Neon Glowing Card -> Glow Border Wrapper -> Laser Neon Button."
    ],
    motion: [
      "Flickering neon boot sequence animation when opening the dashboard.",
      "Floating embers drift animation in the background.",
      "Active glowing laser sweeps across clickable actions."
    ],
    features: [
      "Night Vibe Radar: matches users active at the same hour ranges (e.g. late night library studiers vs. concert goers).",
      "Shared Playlist Audio Waveform: dynamic visualizer that pulses to the music tracks shared on chat."
    ],
    accessibility: [
      "Disable Glow toggle which replaces all neon glows with flat, safe colors to prevent visual fatigue.",
      "Screen brightness optimization alerts.",
      "Alt-contrast white text overlays for neon green/pink text."
    ]
  },

  cozy_study: {
    name: "Cozy Study Space",
    inspiration: "Lofi Hip Hop streams, hand-drawn journals, warm wooden libraries, and soft paper templates.",
    palette: {
      primary: "#827055 (Warm Wooden Walnut)",
      secondary: "#4E6E58 (Sage Green)",
      accent: "#E2A980 (Peach Orange)",
      background: "#F7F4EB (Warm Tea Cream)",
      cardBg: "#FAF8F2 (Soft Paper White)",
      text: "#2D2A26 (Charcoal Coffee)",
      muted: "#7F7A72 (Soft Clay Muted)"
    },
    colors: ["#827055", "#4E6E58", "#E2A980", "#F7F4EB", "#FAF8F2"],
    typography: {
      fontFamily: "'Playfair Display', 'Inter', serif",
      heading: "Playfair Display Bold (Classic, serif, academic, warm)",
      body: "Inter Regular (Comfortable, high-readability sans-serif)"
    },
    navigation: "Ring-bound planner tabs at the bottom. Tapping tabs plays page-turn effects and shifts color schemes like paper pages.",
    wireframe: "Sketch-like borders, soft warm colors, paper textures (dotted sheets), hand-drawn illustrations, and warm wooden frames.",
    layouts: [
      "Subtle sepia filters, soft text colors, organic lines.",
      "Rounded card structures with thin brown outlines resembling craft notebooks.",
      "Dotted journal backdrops for dashboard widgets."
    ],
    components: [
      "Wooden Desk Canvas -> Dotted Paper Grid -> Binder Ring Header -> Warm Card Container -> Sketch Outline Button."
    ],
    motion: [
      "Cloud and coffee steam drift animations.",
      "Flip page transition animations when navigating.",
      "Hand-drawn border drawing paths dynamically traced on load."
    ],
    features: [
      "Lofi Study Mixer: choose ambient background tracks (rain, coffee shop chatter, library quiet) directly in-app.",
      "Study Desk: visual group room showing friends' avatars sitting at a study table."
    ],
    accessibility: [
      "Dyslexia-friendly reading fonts selector (incorporating OpenDyslexic).",
      "Gentle soft contrast palette optimized for low blue light output.",
      "Warm background reduces visual glare for long reading hours."
    ]
  },

  ai_companion: {
    name: "AI Companion Theme",
    inspiration: "Iron Man JARVIS, Cortana, minimalist smart assistant dashboards, and conversational modules.",
    palette: {
      primary: "#2563EB (Smart Cobalt Blue)",
      secondary: "#8B5CF6 (Cognitive Violet)",
      accent: "#38BDF8 (Light Tech Cyan)",
      background: "#0F172A (Deep Intelligent Void)",
      cardBg: "#1E293B (Slate Core Panel)",
      text: "#FFFFFF (Digital White)",
      muted: "#64748B (Steel Gray)"
    },
    colors: ["#2563EB", "#8B5CF6", "#38BDF8", "#0F172A", "#1E293B"],
    typography: {
      fontFamily: "'Space Grotesk', sans-serif",
      heading: "Space Grotesk Bold (Clean, high-tech structure)",
      body: "Inter Regular (Balanced digital spacing)"
    },
    navigation: "Centrally anchored AI Companion sphere. Dragging the sphere reveals radial quick shortcuts, while tapping opens a voice dialog.",
    wireframe: "Minimal chat bubble lists, dynamic sound wave widgets, system diagnostics, and adaptive visual widgets.",
    layouts: [
      "Voice visualizer waveforms.",
      "Sleek glowing AI cores reflecting active states (thinking, listening, idle).",
      "Adaptive suggestion chips floating dynamically around message bubbles."
    ],
    components: [
      "AI Workspace Canvas -> Pulsing Smart Orb -> Waveform Monitor -> Adaptive Chat Card -> Suggested Prompt Tag."
    ],
    motion: [
      "Orb pulsing and breathing animations representing voice-activity.",
      "Speech-to-text fluid card expansions.",
      "Typing telemetry lines tracing details in background."
    ],
    features: [
      "AI Wingman: analyzes compatible profile traits and generates smart icebreakers.",
      "Schedule Auto-Pilot: automatically parses syllabus documents to form study groups."
    ],
    accessibility: [
      "Speech feedback features reading screen outputs for visually impaired students.",
      "Voice command mapping (fully navigable by voice speech triggers).",
      "High-contrast color variants targeting low vision needs."
    ]
  },

  spatial: {
    name: "Spatial Social Network",
    inspiration: "Apple Vision Pro interface, spatial computing, depth-based layered layouts, and glass panel overlay stacks.",
    palette: {
      primary: "#F1F5F9 (Spatial Pearl)",
      secondary: "#60A5FA (Stellar Sky)",
      accent: "#4ADE80 (Highlight Emerald)",
      background: "#020617 (Deep Void Depth)",
      cardBg: "rgba(255, 255, 255, 0.05) (Translucent Glass Shell)",
      text: "#FFFFFF (Core White)",
      muted: "#64748B (Slate Gray)"
    },
    colors: ["#F1F5F9", "#60A5FA", "#4ADE80", "#020617", "rgba(255,255,255,0.05)"],
    typography: {
      fontFamily: "'Outfit', sans-serif",
      heading: "Outfit ExtraBold (Layered letters, wide tracking)",
      body: "Outfit Light (Thin spatial letters, clean)"
    },
    navigation: "Floating bubble dock hovering off the canvas. Bubbles tilt towards the mouse to simulate depth.",
    wireframe: "Stacked parallax cards, deep casting shadows, translucent panels, and coordinate grid lines simulating 3D spaces.",
    layouts: [
      "High levels of shadow depth (`box-shadow: 0 20px 40px -10px rgba(0,0,0,0.8)`).",
      "Tilt perspective coordinates mapped to mouse movements.",
      "Overlapping cards that slide dynamically above one another."
    ],
    components: [
      "3D Spatial Space -> Perspective Grid -> Glass Layer Stack -> Hover Depth Card -> Floating Circle Button."
    ],
    motion: [
      "3D Tilt Parallax: cards rotate slightly along the X and Y axes depending on mouse cursor coordinate.",
      "Card slide overlays: smooth shifting of depths when active cards change.",
      "Depth scaling: inactive widgets scale down to 0.95 and dim in background layers."
    ],
    features: [
      "Spatial Map: view campus clubs orbiting on a 3D spherical constellation map.",
      "Shared Spatial Playlists: playlists appearing as vinyl records floating in a 3D stack."
    ],
    accessibility: [
      "Tilt Motion switch allowing users to turn off all 3D parallax and tilt shifts (critical for motion sickness prevention).",
      "Contrast overlay borders to keep items defined against complex backgrounds.",
      "Keyboard arrows support for shifting spatial layouts."
    ]
  }
};
