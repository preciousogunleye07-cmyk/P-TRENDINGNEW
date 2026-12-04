CASE STUDY COPY — use this text exactly (light grammar fixes only). Do not add numbers that are not here.

=====================================================================
1) LEXI
=====================================================================
title: Lexi
tagline: Listen to anything you have to read — and never lose your place.
status: In beta · year: 2026 · client: Personal product
role: Product design, front-end, back-end and security
timeline: 2026, ongoing
stack: React, TypeScript, Vite, Tailwind CSS, Firebase Auth, Cloud Firestore, pdf.js, Microsoft Edge neural voices, Piper/VITS on-device voices (ONNX Runtime Web), Gemini API, PWA, Vercel

overview:
Lexi turns a PDF or a block of pasted text into natural-sounding audio, and lights up each word as it is spoken. It is built for students and busy people who have more to read than time to sit and read it: you can listen on the bus, follow along when you need to focus, and pick up exactly where you stopped on any device.

problem:
Most text-to-speech tools treat reading like a podcast. They read the words but hide them, lose your place when you close the tab, and make you start from the top when you only want page twelve. For people who learn by seeing and hearing at once — and for anyone with a long reading list on a small screen — that breaks concentration and wastes time.

approach:
I designed Lexi around one moment: you press play and your eyes and ears stay on the same word. Everything else serves that.
• Read-along first. Every spoken word is timed and highlighted, and the current sentence stays in view as the page scrolls.
• Start anywhere. The progress bar works like a music player, and tapping any sentence starts reading from there.
• Make long documents navigable. Gemini splits a document into topics you can rename or merge, so a 40-page PDF becomes a short, editable outline.
• Two voice engines. Cloud neural voices sound the most natural; on-device voices keep working offline and cost nothing to run. Readers choose the voice, and audio is cached so a page is never generated twice.
• Respect the reader's eyes. Text size and spacing are adjustable, so people who struggle with dense text can make it comfortable.
• Feels like an app. Lexi installs on phones and laptops as a PWA, with Google sign-in that sets up an account in one tap, and a library that syncs across devices.

features:
- Word-by-word highlighting | Every word lights up as it is spoken, so you can read and listen at the same time.
- Tap to start, drag to seek | Jump to any sentence or scrub through the document like a song.
- AI topic outline | Gemini detects the topics in a document; you can rename, merge or reorder them.
- Offline voices | On-device neural voices keep reading with no connection.
- Synced library | Documents, topics and your exact place follow you across devices.
- Highlights, search and export | Mark passages, search inside a document, and export audio as MP3.

securityNotes:
- Guests never touch the database: until you sign in, everything stays on your device (IndexedDB), and Firestore rejects requests without a signed-in user.
- Verified accounts only: every read and write requires a verified email.
- Strict per-user isolation: you can only read or write your own profile, documents, text chunks and highlights. Listing other users is blocked for everyone.
- Ownership is enforced, not trusted: each record carries an ownerId that the rules check against the signed-in user on create, read and update.
- I wrote a security spec for the data model first, then wrote the rules to match it.

outcome:
Lexi is in beta and moving towards a public launch. Building it taught me that the hard part of a "simple" reading app is timing: keeping audio, highlighting and scrolling in step across two voice engines, slow phones and flaky networks. It also gave me a clean example of designing access control before writing features.

=====================================================================
2) ORBIT VIRTUAL
=====================================================================
title: Orbit Virtual
tagline: A live online campus for Orbit Tech Academy — classes, cohort, coursework and payments in one place.
status: Live · liveUrl: https://getorbitapp.com.ng · year: 2026 · client: Orbit Space, Ilorin
role: Product design, full-stack development and security
timeline: 2026
stack: React, TypeScript, Vite, Tailwind CSS, Material UI, Firebase (Auth, Firestore, Storage, Cloud Functions), LiveKit (WebRTC), Paystack, Cloudflare Workers, Capacitor (Android), PWA

overview:
Orbit Virtual takes the academy's hands-on classes online without losing what makes them work: a real teacher, a real cohort, and someone keeping track of attendance and progress. It has three portals — students, teachers and the academy — and runs in the browser, installs like an app, and ships as a native Android app.

problem:
Orbit Space could only teach people who could get to Ilorin. Video-call tools could carry a lesson, but everything around it — attendance, assignments, grades, payments, announcements — lived in WhatsApp groups and spreadsheets. Teachers lost time on admin, students lost track of work, and the academy had no clear view of who had paid or who was falling behind.

approach:
I mapped a full week of an in-person cohort and rebuilt each part of it online.
• The class itself. Teachers go live with video, voice and screen share. Students raise a hand to speak, react, and answer live quizzes during the lesson.
• The cohort. Each class has its own group chat with files and voice notes, plus private 1-to-1 calls for focused help.
• The work. Assignments, quizzes, tests, a gradebook with feedback, and attendance all live next to the class.
• Momentum. Students see a countdown to their next class, their course progress and an attendance streak, and get a "class is live" alert.
• Getting paid. Students pay at sign-up with Paystack (card, transfer or USSD), and access opens the moment payment clears.
• Running the academy. Owners manage courses, pricing, people and announcements, and see payments and reports in one dashboard.

features:
- Live classroom | Video, voice, screen share, raise hand, reactions and in-lesson quizzes.
- Cohort chat and 1-to-1 calls | A group chat per class, plus private voice and video calls.
- Coursework | Assignments, quizzes, tests, grades with feedback and attendance.
- Progress at a glance | Next-class countdown, course progress and attendance streaks.
- Payments built in | Paystack at sign-up, verified receipts, finances for the academy.
- Web, Android and installable | One codebase for browser, PWA and a native Android app.

securityNotes:
- Role-based access for students, teachers and admins, enforced in the app's routing and again in Firestore and Storage rules, so the server never trusts the interface.
- Payment webhooks from Paystack are checked with an HMAC-SHA512 signature in a Cloudflare Worker before any account is unlocked, so a faked "payment successful" message cannot open a course.
- Sensitive actions run in Cloud Functions on the server, not in the browser.
- One active device per account, which stops shared logins.
- Content protection: each student's name is watermarked over the lesson, and the Android app blocks screenshots and screen recording.
- An audit log records admin actions.

outcome:
Orbit Virtual is live at getorbitapp.com.ng and gives the academy a way to teach beyond Ilorin. It is the largest system I have built, and it pushed me to think like an attacker: who can see a lesson, who can change a grade, and how a payment can be faked.

=====================================================================
3) ORBIT SPACE
=====================================================================
title: Orbit Space — Academy Website & Operations Portal
tagline: The academy's front door, and the back office that runs it.
status: Live · year: 2026 · client: Orbit Space, Ilorin
role: Design, development and security hardening
timeline: 2026
stack: React, TypeScript, Vite, Tailwind CSS, Firebase (Auth, Firestore), Paystack, jsPDF, QR codes, GSAP, Three.js

overview:
Orbit Space is a hands-on tech academy in Ilorin. I built its public website — where people discover the 9 programs and enrol — and the admin portal the team uses every day to run cohorts, payments, certificates and SIWES placements.

problem:
I work on the academy's front desk, so I saw the problem every day. Enquiries came in from everywhere, payments were checked by hand, certificates were designed one at a time, and SIWES acceptance letters were typed for each student. Nobody could easily answer simple questions like "who has paid?" or "is this certificate real?"

approach:
I built the tools I wished I had at the front desk.
• Help people choose. A clear course catalogue with syllabi, plus a short career-advisor quiz for people who don't know where to start.
• Make paying simple. Paystack checkout with instant, downloadable receipts.
• Automate the paperwork. Certificates are issued one at a time or in bulk as PDFs, each with a QR code that opens a public verification page. SIWES acceptance letters are generated from student records.
• Give staff one place to work. Student management, cohort boards, timetables, tutor roll-call and a teaching-hours ledger live in one dashboard.

features:
- Course catalogue and enrolment | 9 programs with syllabi, durations and a career-advisor quiz.
- Payments and receipts | Paystack checkout with downloadable receipts.
- Verifiable certificates | Single or bulk issuing, with a QR code and a public verification page.
- SIWES letters | Acceptance letters generated from student records.
- Tutor attendance | Roll-call and a teaching-hours ledger for facilitators.
- Content | An articles CMS and the Orbit Virtual launch countdown.

securityNotes:
- I ran a security audit of the app and fixed what it found.
- Tightened Firestore rules so admins and facilitators only reach the data their role needs.
- Put admin routes behind an extra security gate.
- Removed the third-party SheetDB sync entirely, so student records no longer leave Firebase.
- Public certificate checks show only what is needed to prove a certificate is real, never private student details.

outcome:
The site and portal are live and used by the academy team. This project is also the base of my industrial training: it is where I learned to audit a real production app and close the gaps I found.

=====================================================================
4) TÂCHE
=====================================================================
title: Tâche
tagline: Your week and your team, in one flow.
status: In beta · year: 2026 · client: Personal product
role: Product design, UX research and development
timeline: 2026
stack: React, TypeScript, Vite, Firebase (Auth, Firestore, Storage), Gemini and Claude APIs, PWA

overview:
Tâche is a planner for people who work for more than one team. One account holds your personal week and every company that invites you, and Tâche warns you before two of them book the same hours.

problem:
Freelancers and part-time staff often answer to several companies, each with its own task tool. No single tool sees the whole week, so clashes appear only when it's too late, and managers can't see why work is late.

approach:
I started with the question a busy person asks each morning, and designed the Home screen to answer it in order: What do I need to tell Tâche? Is anything on fire? What am I doing today? What am I working towards? How am I doing? Urgent items stay open, groups of similar items scroll sideways, and reports fold away until you need them.
• Plan in plain words. An AI "What needs doing?" bar turns a sentence into planned tasks for today or the week.
• Join any team. Companies invite you with one link, and you choose your role.
• Catch clashes early. Tâche compares schedules across companies and flags overlaps before they happen.
• Make hand-offs clear. Tasks move from submitted to review to verified, and the reviewer sees "Verify work", not a generic button.
I also wrote a UX audit of the app and fixed issues from most to least serious: a broken invite link, destructive buttons sitting next to "Copy", and overdue tasks showing two different due dates.

features:
- AI planning bar | Describe your day or week and Tâche plans it.
- Personal planner | Your week, goals, notes and a focus timer.
- Company workspaces | Invite links, roles and progress by person.
- Clash detection | Overlaps across companies are flagged before they happen.
- Clear review flow | Submit, review and verify, with dependencies and attachments.
- Installable | Works on phone and desktop as a PWA.

securityNotes:
- Workspace data is limited to members through Firestore rules.
- Invite links can be reset or turned off at any time, behind a confirmation step.
- Risky actions sit in an overflow menu with a confirm dialog, so they can't be tapped by accident.

outcome:
Tâche is in beta. It is my clearest example of design thinking on paper: an information-architecture document and a prioritised UX audit, both turned into shipped changes.

=====================================================================
5) LOGOFORGE
=====================================================================
title: LogoForge
tagline: A focused vector editor for making logos in the browser.
status: Live · year: 2026 · client: Personal product
role: Design and development
timeline: 2026
stack: React, TypeScript, Vite, opentype.js, polygon-clipping, jsPDF, fflate

overview:
LogoForge is a lightweight vector editor that gives designers the tools a logo needs — and none of the clutter of a full design suite.

problem:
As a designer, I often needed to sketch or tweak a logo quickly, but full design tools are heavy, paid, or hard to use on a borrowed computer.

approach:
I kept the editor to the essentials and made each tool precise: a real pen tool with Bézier handles, boolean operations for combining shapes, text that converts to outlines, and guides for safe areas and symmetry. Exports go straight to SVG, PNG and PDF, or a zipped brand kit with every format at once.

features:
- Pen and shape tools | Bézier pen, shapes and precise handles.
- Boolean operations | Union, subtract and intersect shapes.
- Text to outlines | Convert typography into editable vector paths.
- Guides | Rulers, grid, snapping, logo safe area and symmetry axis.
- Layers and templates | Organise artwork and start from templates.
- Brand kit export | SVG, PNG, PDF, or every format zipped together.

outcome:
LogoForge shows the overlap of my two disciplines: I designed the tool as a designer would use it and built it as an engineer.

=====================================================================
6) MOTION STUDIO (smaller card)
=====================================================================
tagline: A browser-based studio for 2D motion graphics.
status: Concept
overview: A keyframe animation editor with a timeline, trim paths, easing and video export, designed for desktop and tablet. I ran a UX audit on the editor and defined the effects, presets and audio handling for the MVP.
stack: React, TypeScript, Canvas

=====================================================================
7) SEATLOCK (smaller card)
=====================================================================
tagline: Book it. Lock it. No one else can take it.
status: Concept
overview: Real-time seat booking for interstate buses and shared transport in Nigeria. The hard problem is two people tapping the same seat at the same moment.
securityNotes: PostgreSQL row-level locking (SELECT … FOR UPDATE) makes each booking atomic, so a seat can never be sold twice. Payment goes through Paystack.
stack: PostgreSQL, TypeScript, Paystack
