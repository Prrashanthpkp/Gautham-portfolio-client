export const NODES = [
  { id: "about",    label: "ABOUT",    sub: "Who I am",       angle: 270, radius: 0,   size: 52, primary: true },
  { id: "projects", label: "PROJECTS", sub: "Mission Log",    angle: 30,  radius: 220, size: 44 },
  { id: "skills",   label: "SKILLS",   sub: "Skill Tree",     angle: 120, radius: 210, size: 40 },
  { id: "resume",   label: "RESUME",   sub: "Player Dossier", angle: 200, radius: 230, size: 38 },
  { id: "contact",  label: "CONTACT",  sub: "Comms",          angle: 310, radius: 215, size: 36 },
];

export const LOADER_MSGS = {
  about:    ["LOADING PROFILE DATA...", "PARSING IDENTITY...", "RENDERING PLAYER...", "ACCESS GRANTED"],
  projects: ["FETCHING MISSION LOG...", "VERIFYING RECORDS...", "COMPILING ENTRIES...", "ACCESS GRANTED"],
  skills:   ["SCANNING SKILL TREE...", "CALIBRATING LEVELS...", "LOADING MODULES...", "ACCESS GRANTED"],
  resume:   ["RETRIEVING DOSSIER...", "DECRYPTING FILES...", "AUTHENTICATING...", "ACCESS GRANTED"],
  contact:  ["OPENING CHANNEL...", "ESTABLISHING LINK...", "SIGNAL LOCKED...", "ACCESS GRANTED"],
};

export const CONTENT = {
  about: {
    title: "Gautham C",
    subtitle: "Game Designer",
    body: [
      "Specializing in core mechanics and intuitive UI design — crafting player-centered experiences that are engaging, balanced and cohesive.",
      "Currently pursuing an MA in Game Design at Falmouth University. My approach combines creativity with technical understanding, ensuring both the feel and functionality of a game are polished.",
      "I design systems that are not only fun and balanced, but also clear and accessible to players.",
    ],
    tags: ["Core Mechanics", "UI Design", "Unity Engine", "Falmouth University", "Chennai, India"],
  },

  projects: {
    title: "Mission Log",
    subtitle: "Projects & Prototypes",
    items: [
      {
        id: "ETW-001",
        name: "Escape the Witch's House",
        driveUrl:"https://drive.google.com/file/d/1sFmWP340lvDCVGanEdZzfy4m7iZhWKvR/view?usp=sharing ",
        period: "Apr – May 2025",
        type: "PROJECT",
        tags: ["Unity", "Narrative", "Puzzle", "Android"],
        featured: true,
        images: [
          "/assets/images/witch-house/witch-1.jpg",
          "/assets/images/witch-house/witch-2.jpg",
          "/assets/images/witch-house/witch-3.jpg",
          "/assets/images/witch-house/witch-4.jpg",
          "/assets/images/witch-house/witch-5.jpg",
          "/assets/images/witch-house/witch-6.jpg",
          "/assets/images/witch-house/witch-7.jpg",
          "/assets/images/witch-house/witch-8.jpg",
          "/assets/images/witch-house/witch-9.jpg",
        ],
        description:
          "A horror exploration game developed in Unity for Android. The player navigates a dark and eerie house, searching for hidden keys to unlock the final exit while experiencing a tense and unsettling atmosphere. Focuses on environmental storytelling through lighting, sound, and spatial design. Developed entirely from scratch — level design, programming, sound design, and lighting all independently created.",
      },
      {
        id: "DGN-002",
        name: "Dungeon Generator",
        driveUrl:"https://drive.google.com/file/d/1dV3ErB93oXlOTk70hjYpQ00w66ITi7XB/view?usp=sharing",
        period: "Sep – Nov 2025",
        type: "PROTOTYPE",
        tags: ["Unity", "Procedural", "Mobile"],
        video: "/assets/videos/dungeon-generator/Dungeon.mp4",
        images: [],
        description:
          "A modular procedural dungeon generator in Unity that creates randomized room layouts along predefined pathways. Enhances replayability with unique dungeon configurations while maintaining high performance for low- and mid-end devices. Highly flexible — developers can customize room types, layout flow, and spawn behavior via the Unity Inspector without touching core code. Ideal for survival, horror, and escape room–style games.",
      },
      {
        id: "HNF-003",
        name: "Hope and Faith",
        driveUrl:"https://drive.google.com/file/d/1pVTzsbQI628lpfotPq5UAHpFk3dbO4rg/view?usp=sharing",
        period: "Dec 2025 – Feb 2026",
        type: "PROTOTYPE",
        tags: ["Twine", "Choice Systems", "Narrative"],
        images: [
          "/assets/images/hope-faith/hope-1.jpg",
        ],
        description:
          "Explores the concept of illusion of choice through a narrative-driven experience built in Twine. Players face multiple decision points throughout the story, yet regardless of choices made, the narrative converges to the same outcome. Designed as an allegory reflecting on themes of control, consequence, and predetermined paths. Focused on narrative structure, pacing, and emotional engagement rather than traditional gameplay mechanics.",
      },
      {
        id: "CLS-004",
        name: "Classroom",
        driveUrl:"https://drive.google.com/file/d/1Jz0-39b6flJV0iceGVa51oscPp-viKf9/view?usp=sharing",
        period: "Dec 2025 – Feb 2026",
        type: "PROTOTYPE",
        tags: ["Unity", "UI/UX", "Physics"],
        images: [
          "/assets/images/classroom/class-1.jpg",
          "/assets/images/classroom/class-2.jpg",
          "/assets/images/classroom/class-3.jpg",
          "/assets/images/classroom/class-4.jpg",
          "/assets/images/classroom/class-5.jpg",
          "/assets/images/classroom/class-6.jpg",
          "/assets/images/classroom/class-7.jpg",
        ],
        description:
          "Based on the theme 'small scale, large scope' — a compact classroom environment supporting a wide range of player interactions. Players can pick up, throw, and manipulate objects, draw on a board, solve the Tower of Hanoi, and organize books. Emphasizes physics-based interactions and player-driven exploration, with a simple progression system to encourage engagement through tasks and activities.",
      },
      {
        id: "EFV-005",
        name: "Escape the Forest VR",
        driveUrl:"https://drive.google.com/file/d/1tDZa7u6HanfN6-fTN0ymQ5mV5dRiArNh/view?usp=sharing",
        period: "Dec 2025 – Feb 2026",
        type: "PROTOTYPE",
        tags: ["Unity", "VR", "Atmosphere"],
        images: [
          "/assets/images/forest-vr/forest-1.jpg",
          "/assets/images/forest-vr/forest-2.jpg",
          "/assets/images/forest-vr/forest-3.jpg",
          "/assets/images/forest-vr/forest-4.jpg",
          "/assets/images/forest-vr/forest-5.jpg",
          "/assets/images/forest-vr/forest-6.jpg",
          "/assets/images/forest-vr/forest-7.jpg",
        ],
        description:
          "An immersive VR prototype focused on atmosphere over mechanics. Evokes an eerie and unsettling feeling using environmental design, lighting, and sound. Developed in Unity for VR, the experience places the player in a carefully designed space where navigation, audio cues, and visual elements build tension together. Involved adapting to VR performance constraints, optimizing assets, and experimenting with jumpscare mechanics and spatial audio.",
      },
      {
        id: "PSB-006",
        name: "Possibilities",
        driveUrl:"https://drive.google.com/file/d/16COHcVEbaammP3Mt-59nRVc1_odQhVS_/view?usp=sharing ",
        period: "Feb – Mar 2026",
        type: "PROTOTYPE",
        tags: ["Unity", "Systems Design", "Sacrifice Mechanics"],
        images: [
          "/assets/images/possibilities/poss-1.png",
          "/assets/images/possibilities/poss-2.png",
          "/assets/images/possibilities/poss-3.png",
          "/assets/images/possibilities/poss-4.png",
          "/assets/images/possibilities/poss-5.png",
          "/assets/images/possibilities/poss-6.png",
        ],
        description:
          "An experimental game exploring decision-making under pressure through sacrifice. The player navigates a maze filled with doors, each requiring a sacrifice to open — losing vision, movement, or emotion — each directly altering gameplay mechanics with irreversible consequences. A behaviour-based system at the end analyses the player's choices and presents an interpretation of their decision-making style. Built with a central sacrifice management system, raycast-based interaction, post-processing effects, and adaptive camera mechanics.",
      },
      {
        id: "MCH-007",
        name: "Colourblind",
        driveUrl: "https://possumspaghetti.itch.io/colourblind",
        period: "2025 – 2026",
        type: "PROJECT",
        tags: ["Unity", "Systems Design", "UI/UX"],
        video: "https://youtu.be/xG6w3erzOjo?si=p4jlUpdq2DczbXby",
        images: [],
        role: "System and UI/UX Designer",
        description:
          "Colour blind is 3D narrative-based game, playing as a student whose world has faded to black and white under the weight of growing up as a teen. Through collecting the objects in the classroom which are tied to forgotten memories, you slowly bring colours back by uncovering the story with the help of your plushie friends.",
      },
    ],
  },

  skills: {
    title: "Skill Tree",
    subtitle: "Capabilities",
    bars: [
      { name: "Unity Engine",          level: 90, cat: "ENGINE" },
      { name: "Core Mechanics Design", level: 88, cat: "DESIGN" },
      { name: "UI/UX for Games",       level: 85, cat: "DESIGN" },
      { name: "Blender",               level: 60, cat: "ART"    },
      { name: "Adobe Illustrator",     level: 40, cat: "ART"    },
      { name: "Adobe After Effects",   level: 50, cat: "ART"    },
      { name: "Python",                level: 55, cat: "CODE"   },
      { name: "Unreal Engine",         level: 40, cat: "ENGINE" },
    ],
  },

  resume: {
    title: "Player Dossier",
    subtitle: "Background & Experience",
    resumeUrl: "/assets/resume/Gautham-Resume.pdf",
    education: [
      { title: "M.A. Game Design",              place: "Falmouth University",                    date: "2025 — Present" },
      { title: "B.Tech. CSE — Gaming Technology",  place: "SRM Institute of Science & Technology", date: "Completed 2025" },
      { title: "Secondary & Higher Secondary", place: "Shri Anand Jain Vidhyalaya, Tambaram", date: "" },
    ],
    softSkills: ["Quick Learning", "Communication", "Time Management", "Leadership", "Creative Thinking"],
    languages: [["English", 95], ["Tamil", 95], ["Hindi", 55]],
  },

  contact: {
    title: "Establish Comms",
    subtitle: "Get in Touch",
    links: [
      { label: "EMAIL",    val: "Gauthamchandrakumar04@gmail.com",         href: "mailto:Gauthamchandrakumar04@gmail.com" },
      { label: "PHONE",    val: "+44 07798762720",               href: null },
      { label: "LINKEDIN", val: "gautham-chandrakumar",         href: "https://www.linkedin.com/in/gautham-chandra-kumar-9598a4266" },
      { label: "LOCATION", val: " Cornwall, UK", href: null },
    ],
  },
};
