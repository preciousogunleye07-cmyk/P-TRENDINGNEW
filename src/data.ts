import { Project, Pillar, Client } from './types';

// Project cover thumbnails
import lexiThumbImg from './assets/images/projects/lexi-thumb.jpg';
import tacheThumbImg from './assets/images/projects/tache-thumb.jpg';
import logoforgeThumbImg from './assets/images/projects/logoforge-thumb.jpg';
import orbitSpaceThumbImg from './assets/images/projects/orbit-space-thumb.jpg';
import motionCoverImg from './assets/images/projects/motion-cover.jpg';
import orbitVirtualThumbImg from './assets/images/projects/orbit-virtual-thumb.jpg';

const bustCache = (src: string) =>
  src.startsWith('data:') ? src : `${src}${src.includes('?') ? '&' : '?'}v=20261204b`;

// Orbit Space website gallery screens
import gOsHomeDesktop from './assets/images/projects/g-os-home-desktop.jpg';
import gOsCoursesDesktop from './assets/images/projects/g-os-courses-desktop.jpg';
import gOsSiwesDesktop from './assets/images/projects/g-os-siwes-desktop.jpg';
import gOsQuizDesktop from './assets/images/projects/g-os-quiz-desktop.jpg';
import gOsTimetableDesktop from './assets/images/projects/g-os-timetable-desktop.jpg';
import gOsHomeMobile from './assets/images/projects/g-os-home-mobile.jpg';
import gOsCoursesMobile from './assets/images/projects/g-os-courses-mobile.jpg';
import gOsQuizMobile from './assets/images/projects/g-os-quiz-mobile.jpg';
import gOsSiwesMobile from './assets/images/projects/g-os-siwes-mobile.jpg';

// Orbit Space Operations portal gallery screens
import gOsPortalOverviewDesktop from './assets/images/projects/g-os-portal-overview-desktop.jpg';
import gOsPortalCertificatesDesktop from './assets/images/projects/g-os-portal-certificates-desktop.jpg';
import gOsPortalSiwesLettersDesktop from './assets/images/projects/g-os-portal-siwes-letters-desktop.jpg';
import gOsPortalAttendanceDesktop from './assets/images/projects/g-os-portal-attendance-desktop.jpg';
import gOsPortalCohortsDesktop from './assets/images/projects/g-os-portal-cohorts-desktop.jpg';
import gOsPortalProgramsDesktop from './assets/images/projects/g-os-portal-programs-desktop.jpg';
import gOsPortalTimetableDesktop from './assets/images/projects/g-os-portal-timetable-desktop.jpg';
import gOsCertificateVerifyDesktop from './assets/images/projects/g-os-certificate-verify-desktop.jpg';

// Orbit Virtual gallery screens (desktop + mobile)
import gOvStudentOverviewDesktop from './assets/images/projects/g-ov-student-overview-desktop.jpg';
import gOvStudentOverviewMobile from './assets/images/projects/g-ov-student-overview-mobile.jpg';
import gOvStudentChatDesktop from './assets/images/projects/g-ov-student-chat-desktop.jpg';
import gOvStudentChatMobile from './assets/images/projects/g-ov-student-chat-mobile.jpg';
import gOvStudentGradesDesktop from './assets/images/projects/g-ov-student-grades-desktop.jpg';
import gOvStudentGradesMobile from './assets/images/projects/g-ov-student-grades-mobile.jpg';
import gOvTeacherOverviewDesktop from './assets/images/projects/g-ov-teacher-overview-desktop.jpg';
import gOvTeacherOverviewMobile from './assets/images/projects/g-ov-teacher-overview-mobile.jpg';
import gOvTeacherGradebookDesktop from './assets/images/projects/g-ov-teacher-gradebook-desktop.jpg';
import gOvTeacherGradebookMobile from './assets/images/projects/g-ov-teacher-gradebook-mobile.jpg';

// Lexi gallery screens (desktop + mobile)
import gLexiReaderDesktop from './assets/images/projects/g-lexi-reader-desktop.jpg';
import gLexiLibraryDesktop from './assets/images/projects/g-lexi-library-desktop.jpg';
import gLexiTopicEditorDesktop from './assets/images/projects/g-lexi-topic-editor-desktop.jpg';
import gLexiTextSettingsDesktop from './assets/images/projects/g-lexi-text-settings-desktop.jpg';
import gLexiSearchDesktop from './assets/images/projects/g-lexi-search-desktop.jpg';
import gLexiAddDesktop from './assets/images/projects/g-lexi-add-desktop.jpg';
import gLexiReaderMobile from './assets/images/projects/g-lexi-reader-mobile.jpg';
import gLexiLibraryMobile from './assets/images/projects/g-lexi-library-mobile.jpg';
import gLexiAddMobile from './assets/images/projects/g-lexi-add-mobile.jpg';
import gLexiTopicEditorMobile from './assets/images/projects/g-lexi-topic-editor-mobile.jpg';
import gLexiTextSettingsMobile from './assets/images/projects/g-lexi-text-settings-mobile.jpg';

// LogoForge gallery screens
import gLogoforgePenDesktop from './assets/images/projects/g-logoforge-pen-desktop.jpg';
import gLogoforgeSelectionDesktop from './assets/images/projects/g-logoforge-selection-desktop.jpg';
import gLogoforgeTemplatesDesktop from './assets/images/projects/g-logoforge-templates-desktop.jpg';
import gLogoforgeLayersDesktop from './assets/images/projects/g-logoforge-layers-desktop.jpg';
import gLogoforgeBrandkitDesktop from './assets/images/projects/g-logoforge-brandkit-desktop.jpg';
import gLogoforgeSymmetryDesktop from './assets/images/projects/g-logoforge-symmetry-desktop.jpg';

// Tache gallery screens (desktop + mobile)
import gTacheWorkspaceHomeDesktop from './assets/images/projects/g-tache-workspace-home-desktop.jpg';
import gTacheWorkspaceHomeMobile from './assets/images/projects/g-tache-workspace-home-mobile.jpg';
import gTacheCalendarTodayDesktop from './assets/images/projects/g-tache-calendar-today-desktop.jpg';
import gTacheCalendarTodayMobile from './assets/images/projects/g-tache-calendar-today-mobile.jpg';
import gTacheTaskDetailsDesktop from './assets/images/projects/g-tache-task-details-desktop.jpg';
import gTacheTaskDetailsMobile from './assets/images/projects/g-tache-task-details-mobile.jpg';
import gTacheClashesDesktop from './assets/images/projects/g-tache-clashes-desktop.jpg';
import gTacheClashesMobile from './assets/images/projects/g-tache-clashes-mobile.jpg';
import gTacheTeamInviteDesktop from './assets/images/projects/g-tache-team-invite-desktop.jpg';
import gTacheTeamInviteMobile from './assets/images/projects/g-tache-team-invite-mobile.jpg';
import gTacheProgressDesktop from './assets/images/projects/g-tache-progress-desktop.jpg';
import gTacheProgressMobile from './assets/images/projects/g-tache-progress-mobile.jpg';
import gTacheBoardDesktop from './assets/images/projects/g-tache-board-desktop.jpg';
import gTacheBoardMobile from './assets/images/projects/g-tache-board-mobile.jpg';
import gTacheChatDesktop from './assets/images/projects/g-tache-chat-desktop.jpg';
import gTacheChatMobile from './assets/images/projects/g-tache-chat-mobile.jpg';

// Existing creative assets
import woodImg from './assets/images/regenerated_image_1784089704169.png';
import barkImg from './assets/images/regenerated_image_1784090037886.jpg';
import blackRisingImg from './assets/images/regenerated_image_1784090879838.png';

export const philosophyPillars: Pillar[] = [
  {
    id: "identity-frameworks",
    num: "01",
    title: "Unified Identity Frameworks",
    description: "Every brochure layout, slide design, banner graphic, or vector asset must reflect the exact same premium corporate narrative. Consistency across spatial and digital channels is absolute design law."
  },
  {
    id: "kinetic-storytelling",
    num: "02",
    title: "Kinetic Storytelling",
    description: "By bridging static assets with dynamic layouts and micro-animations, we convert structured, heavy data and corporate metrics into deep, memorable brand narratives that capture modern client attention."
  },
  {
    id: "architectural-honesty",
    num: "03",
    title: "Tactile Typography & Negative Space",
    description: "We utilize extreme typographic contrasts paired with architectural grid structures. By reducing unnecessary background clutter, the message gains a heavy, undeniable presence."
  },
  {
    id: "strategic-insight",
    num: "04",
    title: "Cross-Disciplinary Art Direction",
    description: "Combining high-culture editorial design with performant digital architectures allows the brand experience to translate seamlessly from heavy matte-printed lookbooks to responsive digital portals."
  }
];

export const clientPartners: Client[] = [
  { name: "Verdi Group", sector: "Luxury & Heritage Artistry" },
  { name: "Synapse Corp", sector: "Decentralized AI Infrastructure" },
  { name: "Atlas Real Estate", sector: "Premium Architectural Venues" },
  { name: "Elysian Wellness", sector: "High-End Cosmetic Science" },
  { name: "Moderna Labs", sector: "Computational Pharmacology" },
  { name: "Vanguard Partners", sector: "Venture Capitals & Equity" },
  { name: "Nova Aerospace", sector: "Next-Gen Commercial Avionics" }
];

export const PORTFOLIO_CATEGORIES = [
  { id: 'all', label: 'All Work' },
  { id: 'product-engineering', label: 'Product Engineering' },
  { id: 'product-engineer', label: 'Product Engineer' },
  { id: 'web-development', label: 'Web Developer' },
  { id: 'video-editing', label: 'Video Editor' },
  { id: 'brand-logo-design', label: 'Brand & Logo Design' },
  { id: 'education', label: 'Educator' },
  { id: 'graphic-design', label: 'Graphic Design' },
  { id: 'thumbnail-design', label: 'Thumbnail Designer' },
] as const;

export const portfolioProjects: Project[] = [
  {
    id: "lexi",
    category: "product-engineering",
    status: "In beta",
    title: "Lexi",
    tagline: "Listen to anything you have to read — and never lose your place.",
    badge: "Product Engineering",
    role: "Product design, front-end, back-end and security",
    timeline: "2026, ongoing",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Firebase Auth",
      "Cloud Firestore",
      "pdf.js",
      "Microsoft Edge neural voices",
      "Piper/VITS on-device voices (ONNX Runtime Web)",
      "Gemini API",
      "PWA",
      "Vercel"
    ],
    description:
      "Lexi turns a PDF or a block of pasted text into natural-sounding audio, and lights up each word as it is spoken. It is built for students and busy people who have more to read than time to sit and read it: you can listen on the bus, follow along when you need to focus, and pick up exactly where you stopped on any device.",
    challenge:
      "Most text-to-speech tools treat reading like a podcast. They read the words but hide them, lose your place when you close the tab, and make you start from the top when you only want page twelve. For people who learn by seeing and hearing at once — and for anyone with a long reading list on a small screen — that breaks concentration and wastes time.",
    solution:
      "I designed Lexi around one moment: you press play and your eyes and ears stay on the same word. Everything else serves that.\n\n• Read-along first. Every spoken word is timed and highlighted, and the current sentence stays in view as the page scrolls.\n• Start anywhere. The progress bar works like a music player, and tapping any sentence starts reading from there.\n• Make long documents navigable. Gemini splits a document into topics you can rename or merge, so a 40-page PDF becomes a short, editable outline.\n• Two voice engines. Cloud neural voices sound the most natural; on-device voices keep working offline and cost nothing to run. Readers choose the voice, and audio is cached so a page is never generated twice.\n• Respect the reader's eyes. Text size and spacing are adjustable, so people who struggle with dense text can make it comfortable.\n• Feels like an app. Lexi installs on phones and laptops as a PWA, with Google sign-in that sets up an account in one tap, and a library that syncs across devices.",
    features: [
      {
        title: "Word-by-word highlighting",
        text: "Every word lights up as it is spoken, so you can read and listen at the same time."
      },
      {
        title: "Tap to start, drag to seek",
        text: "Jump to any sentence or scrub through the document like a song."
      },
      {
        title: "AI topic outline",
        text: "Gemini detects the topics in a document; you can rename, merge or reorder them."
      },
      {
        title: "Offline voices",
        text: "On-device neural voices keep reading with no connection."
      },
      {
        title: "Synced library",
        text: "Documents, topics and your exact place follow you across devices."
      },
      {
        title: "Highlights, search and export",
        text: "Mark passages, search inside a document, and export audio as MP3."
      }
    ],
    securityNotes: [
      "Guests never touch the database: until you sign in, everything stays on your device (IndexedDB), and Firestore rejects requests without a signed-in user.",
      "Verified accounts only: every read and write requires a verified email.",
      "Strict per-user isolation: you can only read or write your own profile, documents, text chunks and highlights. Listing other users is blocked for everyone.",
      "Ownership is enforced, not trusted: each record carries an ownerId that the rules check against the signed-in user on create, read and update.",
      "I wrote a security spec for the data model first, then wrote the rules to match it."
    ],
    outcome:
      "Lexi is in beta and moving towards a public launch. Building it taught me that the hard part of a \"simple\" reading app is timing: keeping audio, highlighting and scrolling in step across two voice engines, slow phones and flaky networks. It also gave me a clean example of designing access control before writing features.",
    deliverables: [],
    metrics: [],
    client: "Personal product",
    year: "2026",
    imageUrl: bustCache(lexiThumbImg),
    gallery: [
      { src: gLexiReaderDesktop, caption: "Reader", device: "desktop" },
      { src: gLexiLibraryDesktop, caption: "Library", device: "desktop" },
      { src: gLexiTopicEditorDesktop, caption: "Topic editor", device: "desktop" },
      { src: gLexiTextSettingsDesktop, caption: "Text settings", device: "desktop" },
      { src: gLexiSearchDesktop, caption: "Search", device: "desktop" },
      { src: gLexiAddDesktop, caption: "Add a document", device: "desktop" },
      { src: gLexiReaderMobile, caption: "Reader", device: "mobile" },
      { src: gLexiLibraryMobile, caption: "Library", device: "mobile" },
      { src: gLexiAddMobile, caption: "Add a document", device: "mobile" },
      { src: gLexiTopicEditorMobile, caption: "Topic editor", device: "mobile" },
      { src: gLexiTextSettingsMobile, caption: "Text settings", device: "mobile" }
    ]
  },
  {
    id: "orbit-virtual",
    category: "product-engineering",
    status: "Live",
    liveUrl: "https://getorbitapp.com.ng",
    title: "Orbit Virtual",
    tagline: "A live online campus for Orbit Tech Academy — classes, cohort, coursework and payments in one place.",
    badge: "Product Engineering",
    role: "Product design, full-stack development and security",
    timeline: "2026",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Material UI",
      "Firebase (Auth, Firestore, Storage, Cloud Functions)",
      "LiveKit (WebRTC)",
      "Paystack",
      "Cloudflare Workers",
      "Capacitor (Android)",
      "PWA"
    ],
    description:
      "Orbit Virtual takes the academy's hands-on classes online without losing what makes them work: a real teacher, a real cohort, and someone keeping track of attendance and progress. It has three portals — students, teachers and the academy — and runs in the browser, installs like an app, and ships as a native Android app.",
    challenge:
      "Orbit Space could only teach people who could get to Ilorin. Video-call tools could carry a lesson, but everything around it — attendance, assignments, grades, payments, announcements — lived in WhatsApp groups and spreadsheets. Teachers lost time on admin, students lost track of work, and the academy had no clear view of who had paid or who was falling behind.",
    solution:
      "I mapped a full week of an in-person cohort and rebuilt each part of it online.\n\n• The class itself. Teachers go live with video, voice and screen share. Students raise a hand to speak, react, and answer live quizzes during the lesson.\n• The cohort. Each class has its own group chat with files and voice notes, plus private 1-to-1 calls for focused help.\n• The work. Assignments, quizzes, tests, a gradebook with feedback, and attendance all live next to the class.\n• Momentum. Students see a countdown to their next class, their course progress and an attendance streak, and get a \"class is live\" alert.\n• Getting paid. Students pay at sign-up with Paystack (card, transfer or USSD), and access opens the moment payment clears.\n• Running the academy. Owners manage courses, pricing, people and announcements, and see payments and reports in one dashboard.",
    features: [
      {
        title: "Live classroom",
        text: "Video, voice, screen share, raise hand, reactions and in-lesson quizzes."
      },
      {
        title: "Cohort chat and 1-to-1 calls",
        text: "A group chat per class, plus private voice and video calls."
      },
      {
        title: "Coursework",
        text: "Assignments, quizzes, tests, grades with feedback and attendance."
      },
      {
        title: "Progress at a glance",
        text: "Next-class countdown, course progress and attendance streaks."
      },
      {
        title: "Payments built in",
        text: "Paystack at sign-up, verified receipts, finances for the academy."
      },
      {
        title: "Web, Android and installable",
        text: "One codebase for browser, PWA and a native Android app."
      }
    ],
    securityNotes: [
      "Role-based access for students, teachers and admins, enforced in the app's routing and again in Firestore and Storage rules, so the server never trusts the interface.",
      "Payment webhooks from Paystack are checked with an HMAC-SHA512 signature in a Cloudflare Worker before any account is unlocked, so a faked \"payment successful\" message cannot open a course.",
      "Sensitive actions run in Cloud Functions on the server, not in the browser.",
      "One active device per account, which stops shared logins.",
      "Content protection: each student's name is watermarked over the lesson, and the Android app blocks screenshots and screen recording.",
      "An audit log records admin actions."
    ],
    outcome:
      "Orbit Virtual is live at getorbitapp.com.ng and gives the academy a way to teach beyond Ilorin. It is the largest system I have built, and it pushed me to think like an attacker: who can see a lesson, who can change a grade, and how a payment can be faked.",
    deliverables: [],
    metrics: [],
    client: "Orbit Space, Ilorin",
    year: "2026",
    imageUrl: bustCache(orbitVirtualThumbImg),
    gallery: [
      { src: gOvStudentOverviewDesktop, caption: "Student overview", device: "desktop" },
      { src: gOvStudentChatDesktop, caption: "Class chat", device: "desktop" },
      { src: gOvStudentGradesDesktop, caption: "Grades", device: "desktop" },
      { src: bustCache(gOvTeacherOverviewDesktop), caption: "Teacher overview", device: "desktop" },
      { src: gOvTeacherGradebookDesktop, caption: "Gradebook", device: "desktop" },
      { src: gOvStudentOverviewMobile, caption: "Student overview", device: "mobile" },
      { src: gOvStudentChatMobile, caption: "Class chat", device: "mobile" },
      { src: gOvStudentGradesMobile, caption: "Grades", device: "mobile" },
      { src: gOvTeacherOverviewMobile, caption: "Teacher overview", device: "mobile" },
      { src: gOvTeacherGradebookMobile, caption: "Gradebook", device: "mobile" }
    ]
  },
  {
    id: "orbit-space-platform",
    category: "product-engineering",
    status: "Live",
    title: "Orbit Space — Academy Website & Operations Portal",
    tagline: "The academy's front door, and the back office that runs it.",
    badge: "Product Engineering",
    role: "Design, development and security hardening",
    timeline: "2026",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Firebase (Auth, Firestore)",
      "Paystack",
      "jsPDF",
      "QR codes",
      "GSAP",
      "Three.js"
    ],
    description:
      "Orbit Space is a hands-on tech academy in Ilorin. I built its public website — where people discover the 9 programs and enrol — and the admin portal the team uses every day to run cohorts, payments, certificates and SIWES placements.",
    challenge:
      "I work on the academy's front desk, so I saw the problem every day. Enquiries came in from everywhere, payments were checked by hand, certificates were designed one at a time, and SIWES acceptance letters were typed for each student. Nobody could easily answer simple questions like \"who has paid?\" or \"is this certificate real?\"",
    solution:
      "I built the tools I wished I had at the front desk.\n\n• Help people choose. A clear course catalogue with syllabi, plus a short career-advisor quiz for people who don't know where to start.\n• Make paying simple. Paystack checkout with instant, downloadable receipts.\n• Automate the paperwork. Certificates are issued one at a time or in bulk as PDFs, each with a QR code that opens a public verification page. SIWES acceptance letters are generated from student records.\n• Give staff one place to work. Student management, cohort boards, timetables, tutor roll-call and a teaching-hours ledger live in one dashboard.",
    features: [
      {
        title: "Course catalogue and enrolment",
        text: "9 programs with syllabi, durations and a career-advisor quiz."
      },
      {
        title: "Payments and receipts",
        text: "Paystack checkout with downloadable receipts."
      },
      {
        title: "Verifiable certificates",
        text: "Single or bulk issuing, with a QR code and a public verification page."
      },
      {
        title: "SIWES letters",
        text: "Acceptance letters generated from student records."
      },
      {
        title: "Tutor attendance",
        text: "Roll-call and a teaching-hours ledger for facilitators."
      },
      {
        title: "Content",
        text: "An articles CMS and the Orbit Virtual launch countdown."
      }
    ],
    securityNotes: [
      "I ran a security audit of the app and fixed what it found.",
      "Tightened Firestore rules so admins and facilitators only reach the data their role needs.",
      "Put admin routes behind an extra security gate.",
      "Removed the third-party SheetDB sync entirely, so student records no longer leave Firebase.",
      "Public certificate checks show only what is needed to prove a certificate is real, never private student details."
    ],
    outcome:
      "The site and portal are live and used by the academy team. This project is also the base of my industrial training: it is where I learned to audit a real production app and close the gaps I found.",
    deliverables: [],
    metrics: [],
    client: "Orbit Space, Ilorin",
    year: "2026",
    imageUrl: bustCache(orbitSpaceThumbImg),
    gallery: [
      { src: gOsHomeDesktop, caption: "Home", device: "desktop", group: "Website" },
      { src: gOsCoursesDesktop, caption: "Course catalogue", device: "desktop", group: "Website" },
      { src: gOsSiwesDesktop, caption: "SIWES placement", device: "desktop", group: "Website" },
      { src: gOsQuizDesktop, caption: "Career advisor quiz", device: "desktop", group: "Website" },
      { src: gOsTimetableDesktop, caption: "Weekly timetable", device: "desktop", group: "Website" },
      { src: gOsHomeMobile, caption: "Home", device: "mobile", group: "Website" },
      { src: gOsCoursesMobile, caption: "Course catalogue", device: "mobile", group: "Website" },
      { src: gOsQuizMobile, caption: "Career advisor quiz", device: "mobile", group: "Website" },
      { src: gOsSiwesMobile, caption: "SIWES placement", device: "mobile", group: "Website" },
      { src: gOsPortalOverviewDesktop, caption: "Portal overview", device: "desktop", group: "Operations portal" },
      { src: gOsPortalCertificatesDesktop, caption: "Certificates", device: "desktop", group: "Operations portal" },
      { src: gOsPortalSiwesLettersDesktop, caption: "SIWES letter generator", device: "desktop", group: "Operations portal" },
      { src: gOsPortalAttendanceDesktop, caption: "Tutor attendance", device: "desktop", group: "Operations portal" },
      { src: gOsPortalCohortsDesktop, caption: "Cohorts", device: "desktop", group: "Operations portal" },
      { src: gOsPortalProgramsDesktop, caption: "Programs", device: "desktop", group: "Operations portal" },
      { src: gOsPortalTimetableDesktop, caption: "Timetable manager", device: "desktop", group: "Operations portal" },
      { src: gOsCertificateVerifyDesktop, caption: "Public certificate check", device: "desktop", group: "Operations portal" }
    ]
  },
  {
    id: "tache",
    category: "product-engineering",
    status: "In beta",
    title: "Tâche",
    tagline: "Your week and your team, in one flow.",
    badge: "Product Engineering",
    role: "Product design, UX research and development",
    timeline: "2026",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Firebase (Auth, Firestore, Storage)",
      "Gemini and Claude APIs",
      "PWA"
    ],
    description:
      "Tâche is a planner for people who work for more than one team. One account holds your personal week and every company that invites you, and Tâche warns you before two of them book the same hours.",
    challenge:
      "Freelancers and part-time staff often answer to several companies, each with its own task tool. No single tool sees the whole week, so clashes appear only when it's too late, and managers can't see why work is late.",
    solution:
      "I started with the question a busy person asks each morning, and designed the Home screen to answer it in order: What do I need to tell Tâche? Is anything on fire? What am I doing today? What am I working towards? How am I doing? Urgent items stay open, groups of similar items scroll sideways, and reports fold away until you need them.\n\n• Plan in plain words. An AI \"What needs doing?\" bar turns a sentence into planned tasks for today or the week.\n• Join any team. Companies invite you with one link, and you choose your role.\n• Catch clashes early. Tâche compares schedules across companies and flags overlaps before they happen.\n• Make hand-offs clear. Tasks move from submitted to review to verified, and the reviewer sees \"Verify work\", not a generic button.\n\nI also wrote a UX audit of the app and fixed issues from most to least serious: a broken invite link, destructive buttons sitting next to \"Copy\", and overdue tasks showing two different due dates.",
    features: [
      {
        title: "AI planning bar",
        text: "Describe your day or week and Tâche plans it."
      },
      {
        title: "Personal planner",
        text: "Your week, goals, notes and a focus timer."
      },
      {
        title: "Company workspaces",
        text: "Invite links, roles and progress by person."
      },
      {
        title: "Clash detection",
        text: "Overlaps across companies are flagged before they happen."
      },
      {
        title: "Clear review flow",
        text: "Submit, review and verify, with dependencies and attachments."
      },
      {
        title: "Installable",
        text: "Works on phone and desktop as a PWA."
      }
    ],
    securityNotes: [
      "Workspace data is limited to members through Firestore rules.",
      "Invite links can be reset or turned off at any time, behind a confirmation step.",
      "Risky actions sit in an overflow menu with a confirm dialog, so they can't be tapped by accident."
    ],
    outcome:
      "Tâche is in beta. It is my clearest example of design thinking on paper: an information-architecture document and a prioritised UX audit, both turned into shipped changes.",
    deliverables: [],
    metrics: [],
    client: "Personal product",
    year: "2026",
    imageUrl: bustCache(tacheThumbImg),
    gallery: [
      { src: gTacheWorkspaceHomeDesktop, caption: "Workspace home", device: "desktop" },
      { src: gTacheCalendarTodayDesktop, caption: "Today's calendar", device: "desktop" },
      { src: gTacheTaskDetailsDesktop, caption: "Task details", device: "desktop" },
      { src: gTacheClashesDesktop, caption: "Clash detection", device: "desktop" },
      { src: gTacheTeamInviteDesktop, caption: "Team & invite link", device: "desktop" },
      { src: gTacheProgressDesktop, caption: "Progress", device: "desktop" },
      { src: gTacheBoardDesktop, caption: "Board", device: "desktop" },
      { src: gTacheChatDesktop, caption: "Chat", device: "desktop" },
      { src: gTacheWorkspaceHomeMobile, caption: "Workspace home", device: "mobile" },
      { src: gTacheCalendarTodayMobile, caption: "Today's calendar", device: "mobile" },
      { src: gTacheTaskDetailsMobile, caption: "Task details", device: "mobile" },
      { src: gTacheClashesMobile, caption: "Clash detection", device: "mobile" },
      { src: gTacheTeamInviteMobile, caption: "Team & invite link", device: "mobile" },
      { src: gTacheProgressMobile, caption: "Progress", device: "mobile" },
      { src: gTacheBoardMobile, caption: "Board", device: "mobile" },
      { src: gTacheChatMobile, caption: "Chat", device: "mobile" }
    ]
  },
  {
    id: "logoforge",
    category: "product-engineering",
    status: "Live",
    title: "LogoForge",
    tagline: "A focused vector editor for making logos in the browser.",
    badge: "Product Engineering",
    role: "Design and development",
    timeline: "2026",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "opentype.js",
      "polygon-clipping",
      "jsPDF",
      "fflate"
    ],
    description:
      "LogoForge is a lightweight vector editor that gives designers the tools a logo needs — and none of the clutter of a full design suite.",
    challenge:
      "As a designer, I often needed to sketch or tweak a logo quickly, but full design tools are heavy, paid, or hard to use on a borrowed computer.",
    solution:
      "I kept the editor to the essentials and made each tool precise: a real pen tool with Bézier handles, boolean operations for combining shapes, text that converts to outlines, and guides for safe areas and symmetry. Exports go straight to SVG, PNG and PDF, or a zipped brand kit with every format at once.",
    features: [
      {
        title: "Pen and shape tools",
        text: "Bézier pen, shapes and precise handles."
      },
      {
        title: "Boolean operations",
        text: "Union, subtract and intersect shapes."
      },
      {
        title: "Text to outlines",
        text: "Convert typography into editable vector paths."
      },
      {
        title: "Guides",
        text: "Rulers, grid, snapping, logo safe area and symmetry axis."
      },
      {
        title: "Layers and templates",
        text: "Organise artwork and start from templates."
      },
      {
        title: "Brand kit export",
        text: "SVG, PNG, PDF, or every format zipped together."
      }
    ],
    securityNotes: [],
    outcome:
      "LogoForge shows the overlap of my two disciplines: I designed the tool as a designer would use it and built it as an engineer.",
    deliverables: [],
    metrics: [],
    client: "Personal product",
    year: "2026",
    imageUrl: bustCache(logoforgeThumbImg),
    gallery: [
      { src: gLogoforgePenDesktop, caption: "Pen tool", device: "desktop" },
      { src: gLogoforgeSelectionDesktop, caption: "Selection & transform", device: "desktop" },
      { src: gLogoforgeTemplatesDesktop, caption: "Templates", device: "desktop" },
      { src: gLogoforgeLayersDesktop, caption: "Layers", device: "desktop" },
      { src: gLogoforgeBrandkitDesktop, caption: "Brand kit export", device: "desktop" },
      { src: gLogoforgeSymmetryDesktop, caption: "Symmetry guides", device: "desktop" }
    ]
  },
  {
    id: "motion-studio",
    category: "product-engineering",
    status: "Concept",
    title: "Motion Studio",
    tagline: "A browser-based studio for 2D motion graphics.",
    badge: "Product Engineering",
    stack: ["React", "TypeScript", "Canvas"],
    description:
      "A keyframe animation editor with a timeline, trim paths, easing and video export, designed for desktop and tablet. I ran a UX audit on the editor and defined the effects, presets and audio handling for the MVP.",
    challenge: "",
    solution: "",
    features: [],
    securityNotes: [],
    deliverables: [],
    metrics: [],
    client: "Personal product",
    year: "2026",
    imageUrl: bustCache(motionCoverImg),
    gallery: []
  },
  {
    id: "rekay-artist",
    category: "video-editing",
    title: "Rekay Artist Space",
    tagline: "An immersive digital showcase and visual identity designed for artist Rekay.",
    badge: "Video Editing",
    role: "Lead Motion Designer & Art Director",
    tools: ["Adobe Premiere Pro", "After Effects", "Figma", "Cinema 4D"],
    description: "A tailored, high-culture visual platform created for Rekay, focusing on kinetic layouts, heavy typographic structure, and fluid media presentation.",
    challenge: "Developing a visual language that matches the raw aesthetic and pacing of modern musical and visual art.",
    solution: "Built a sleek, video-forward grid layout using high-contrast slate containers and custom typography.",
    deliverables: [
      "Core Visual Identity System",
      "Responsive Media Performance Grid",
      "Motion Direction & Video Framework",
      "Interactive Digital Showcase"
    ],
    metrics: [],
    client: "Rekay",
    year: "2026",
    videoUrl: "https://videotourl.com/videos/1783963763509-723428b6-5bf5-4c42-96f8-66cf44c0b291.mp4"
  },
  {
    id: "great-man-artist",
    category: "brand-logo-design",
    title: "Great Man Brand Identity",
    tagline: "A bold and cohesive physical-to-digital system crafted to project the sonic authority of Great Man.",
    badge: "Brand & Logo Design",
    role: "Brand Identity Lead & Design Architect",
    tools: ["Adobe Illustrator", "Figma", "Photoshop", "After Effects"],
    description: "An uncompromising identity framework, custom presentation, and layout templates designed for artist Great Man, built on pure typographic contrast.",
    challenge: "Translating monumental performance energy and musical narratives into a fast, fluid digital medium.",
    solution: "Engineered high-contrast, minimalist interfaces emphasizing direct statements, tactile details, and raw video loops.",
    deliverables: [
      "Unified Brand Architecture",
      "Responsive Portfolio Showcase",
      "Editorial Asset Guidelines",
      "Social Presentation Motion Kit"
    ],
    metrics: [],
    client: "Great Man",
    year: "2026",
    videoUrl: "https://videotourl.com/videos/1783964057494-e8343be1-7397-4677-8c83-3e4f2add61dd.mp4"
  },
  {
    id: "wood-ecommerce",
    category: "web-development",
    title: "Wood E-Commerce Platform",
    tagline: "A performant fullstack e-commerce web platform bringing the warmth of natural living into modern spaces.",
    badge: "Web Development",
    role: "Lead Fullstack Web Developer & Architect",
    tools: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Node.js"],
    description: "Wood is a high-speed, modern fullstack web platform engineered to bring the warmth of natural living into digital shopping. Built with React and TypeScript, it prioritizes instant page loads, organic layout aesthetics, seamless cart transitions, and modular component tokens.",
    challenge: "Creating a digital environment that conveys the physical warmth and high craftsmanship of sustainable furniture while maintaining frictionless, conversion-focused user patterns.",
    solution: "Synthesized a soothing earthy color palette led by desaturated sage green, warm off-white tones, and elegant humanist typography, integrated with organic wood-grain background details and editorial product showcases.",
    deliverables: [
      "E-commerce Interface Architecture",
      "Earthy Visual System & Grid Guidelines",
      "Organic Accent & Graphic Asset Library",
      "Trust-Driven Checkout Flow Patterns"
    ],
    metrics: [],
    client: "Wood Furniture",
    year: "2026",
    imageUrl: woodImg,
    gallery: [woodImg]
  },
  {
    id: "bark-ecommerce",
    category: "product-engineer",
    title: "Bark E-Commerce",
    tagline: "A vibrant, conversion-focused e-commerce web application designed to simplify the shopping experience for pet parents.",
    badge: "Product Engineer",
    role: "Senior Product Engineer",
    tools: ["Next.js", "Tailwind CSS", "Figma", "Stripe API"],
    description: "Bark is a vibrant, modern, and conversion-focused e-commerce web application designed to simplify the shopping experience for pet parents. The platform combines bright, engaging visuals with high-performance UX patterns—such as quick-view modals and clear social proof—to simplify product discovery and checkout.",
    challenge: "Designing a playful yet structured shopping experience for pet owners with fast product comparison and clear navigation.",
    solution: "Engineered a high-performance visual system utilizing a joyful honey-yellow primary accent, high-contrast typography, promotional banners, quick-view slide-over product detail drawers, and social sign-in utilities.",
    deliverables: [
      "End-to-End E-commerce UX Framework",
      "Joyful Honey-Yellow Visual Identity System",
      "Product Catalog & Quick-View Interaction Models",
      "Frictionless Authentication & Checkout Flow Patterns"
    ],
    metrics: [],
    client: "Bark Co.",
    year: "2026",
    imageUrl: barkImg,
    gallery: [barkImg]
  },
  {
    id: "solstice-graphic-identity",
    category: "graphic-design",
    title: "Solstice Graphic & Editorial Identity",
    tagline: "A modular, typographic graphic design system and editorial art direction for contemporary cultural pavilions.",
    badge: "Graphic Design",
    role: "Lead Graphic Designer",
    tools: ["Adobe InDesign", "Illustrator", "Photoshop", "Variable Fonts"],
    description: "Solstice is an editorial and spatial graphic design identity created for an international architectural exhibition. It blends dynamic poster grids, sharp micro-typography, and high-contrast duotone imagery to establish a contemporary visual manifesto.",
    challenge: "Unifying multi-scale print collateral—from large format exhibition banners to fine tactile monographs—into a single coherent graphic language.",
    solution: "Developed an uncompromising grid-based design layout featuring customized geometric display typography, tactile textured stocks, and bold monochromatic graphic accents.",
    deliverables: [
      "Modular Exhibition Poster Series",
      "Comprehensive Editorial Monograph Layout",
      "Vector Graphic Iconography Suite",
      "Environmental & Spatial Typography Guidelines"
    ],
    metrics: [],
    client: "Solstice Pavilion",
    year: "2026",
    imageUrl: woodImg,
    gallery: [woodImg]
  },
  {
    id: "black-rising",
    category: "education",
    title: "Black Rising Platform",
    tagline: "A compelling web platform designed to empower Black youth with access to education, careers, and mentorship.",
    badge: "Education",
    role: "Product & Impact Design Lead",
    tools: ["Figma", "React", "Tailwind CSS", "Educational LMS"],
    description: "The goal of this project was to design a compelling landing page for Black Rising, an organization dedicated to 'Empowering Black Excellence'. The platform needed to clearly communicate their mission of providing Black youth, especially Nigerians, with access to education, careers, and mentorship.",
    challenge: "Communicating a strong cultural mission and educational programs to potential students, mentors, and donors while maintaining frictionless user pathways.",
    solution: "Designed a deep, premium dark mode layout paired with strategic, high-contrast orange CTA accents, African geometric pattern graphics, and a clear offerings grid.",
    deliverables: [
      "Impact-Driven Landing Page Design",
      "Culturally Resonant Visual Identity System",
      "Bento-Style Core Offerings Navigation",
      "Frictionless Involvement Flow Architecture"
    ],
    metrics: [],
    client: "Black Rising",
    year: "2026",
    imageUrl: blackRisingImg,
    gallery: [blackRisingImg]
  },
  {
    id: "apex-thumbnail-suite",
    category: "thumbnail-design",
    title: "Apex Creator Thumbnail Suite",
    tagline: "A high-contrast visual packaging and thumbnail design system crafted for digital creators.",
    badge: "Thumbnail Design",
    role: "Lead Thumbnail Designer & Visual Strategist",
    tools: ["Adobe Photoshop", "Illustrator", "Blender 3D", "Figma"],
    description: "The Apex Creator Thumbnail Suite was formulated to give creators a consistent, recognizable visual identity across recommendation feeds by pairing directional gaze cues, dynamic lighting, and crisp typographic hierarchy.",
    challenge: "Cutting through dense recommendation feeds and conveying video narratives clearly even at small mobile thumbnail sizes.",
    solution: "Developed an authoritative visual system utilizing dramatic edge lighting, balanced contrast, expressive 3D character cutouts, and hyper-legible focal wordmarks.",
    deliverables: [
      "Custom YouTube Thumbnail Templates",
      "Dynamic 3D Asset & Lighting Compositions",
      "A/B Testing Thumbnail Matrix",
      "Visual Gaze Direction Guidelines"
    ],
    metrics: [],
    client: "Apex Media Group",
    year: "2026",
    imageUrl: blackRisingImg,
    gallery: [blackRisingImg]
  }
];
