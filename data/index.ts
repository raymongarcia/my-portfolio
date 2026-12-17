export const email = "johnraymonm@gmail.com";

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Testimonials", link: "#testimonials" },
  { name: "Contact", link: "#contact" },
];

export const techStack = ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind", "MongoDB"];

export type Shot = { src: string; alt: string; width: number; height: number };

export type Project = {
  slug: string;
  title: string;
  des: string;
  stack: string;
  shots: Shot[];
  /** Only for deployments that are known to be this project. */
  link?: string;
};

const project = (
  slug: string,
  title: string,
  des: string,
  stack: string,
  shots: [file: string, alt: string, width: number, height: number][],
  link?: string,
): Project => ({
  slug,
  title,
  des,
  stack,
  link,
  shots: shots.map(([file, alt, width, height]) => ({ src: `/projects/${file}.webp`, alt, width, height })),
});

/**
 * Every screenshot is a capture of the running app with sample data.
 * `featured` projects are shown large, in this order; `others` follow in a grid.
 */
export const featured: Project[] = [
  project("pila-queue", "Pila Queue", "A kiosk, live queue and SMS alerts for hospitals and city halls.", "React, Fastify, Socket.IO, SQLite", [
    ["pila-queue", "Pila Queue’s hospital TV display, calling tickets P-IM-001 and P-OB-001 to two vitals stations", 1920, 1200],
  ]),
  project("tableside", "Tableside", "Guests order from a QR code and the kitchen sees it live.", "React, Fastify, Socket.IO, PayMongo", [
    ["tableside-kitchen", "Tableside’s kitchen display with open tickets for tables 2, 5 and 7", 1920, 747],
    ["tableside-guest", "Tableside’s menu on a guest’s phone at table 2", 780, 1688],
  ]),
  project("mqms", "MQMS", "A manufacturing quotation management system for creating, tracking, and managing quotations.", "Next.js, PostgreSQL, Drizzle, Supabase", [
    ["mqms", "A new quotation in MQMS, step 1 of 8, filled with sample data", 1600, 929],
  ], "https://mqms.vercel.app/"),
  project("kilig", "Kilig", "Ask someone out with a small game they have to win first.", "React, Fastify, SQLite, PayMongo", [
    ["kilig", "Kilig’s home page with a solved word game that asks “Will you go out with me?”", 1600, 929],
  ]),
  project("little-mandarin", "Little Mandarin", "A platform for learning Mandarin.", "Next.js, TypeScript, Supabase", [
    ["little-mandarin", "Little Mandarin’s overview with learner paths and the first lesson", 1600, 929],
  ], "https://mandarin-training.vercel.app/"),
  project("hcm", "HCM Workspace", "People, time off and attendance for several companies.", "Next.js, PostgreSQL, Drizzle, Better Auth", [
    ["hcm", "HCM Workspace’s dashboard with leave requests waiting for approval", 1600, 929],
  ]),
  project("jk-car-surprise", "JK Car Surprise", "A website for discovering and booking car surprise experiences.", "Next.js, MongoDB, Stripe", [
    ["jk-car-surprise", "JK Car Surprise’s shop with three packages and their prices", 1600, 929],
  ], "https://jkcarsurprise.vercel.app/"),
  project("airp", "AIRP", "A small ERP, from quote to invoice and purchase order to stock.", "Next.js, MUI, PostgreSQL, Drizzle", [
    ["airp", "AIRP’s dashboard with sales, inventory and purchasing totals from demo data", 1600, 929],
  ]),
];

export const others: Project[] = [
  project("teachflow", "Teachflow", "An education platform for teaching and learning workflows.", "Next.js, Supabase", [
    ["teachflow-app", "Teachflow’s sign-in page", 1440, 900],
  ], "https://teachflow-gray.vercel.app/login"),
  project("anong-ulam", "Anong Ulam?", "Filipino meals from what you have and your budget.", "Next.js, Tailwind", [
    ["anong-ulam", "Anong Ulam’s ingredient picker and its best picks within budget", 1440, 900],
  ]),
  project("studiq", "Studiq", "A study planner that builds your first week.", "Next.js, NestJS, Prisma", [
    ["studiq", "Studiq’s landing page", 1440, 900],
  ]),
  project("alabok", "Alabok", "A memorial app for remembering loved ones.", "Next.js, Redux, Flutter", [
    ["alabok", "Three Alabok phone screens: the feed, the marketplace and the inbox", 1440, 900],
  ]),
  project("qr-price-survey", "QR price survey", "A QR payment demo that also records market prices.", "HTML, JavaScript", [
    ["qr-price-survey", "The QR payment demo with a 46 peso rice order and its QR code", 1440, 900],
  ]),
  project("job-fit-reviewer", "Job fit reviewer", "Checks a job description against your resume with Claude.", "JavaScript, Claude", [
    ["job-fit-reviewer", "Job fit reviewer’s cheat sheet form", 1440, 900],
  ]),
  project("biasly-news", "Biasly News", "The design system for a news reader.", "Next.js, Tailwind", [
    ["biasly-news", "Biasly News typography and button styles", 1440, 900],
  ]),
  project("sureprise", "Sureprise", "An early build of a surprise gift shop.", "Next.js, Tailwind", [
    ["sureprise", "Sureprise’s trending product and gift categories", 1440, 900],
  ]),
];

export const testimonials = [
  {
    quote:
      "You're one of the most reliable developers I've worked with. Your attention to detail and ability to craft user-friendly React applications make a huge difference in the projects we deliver. It's clear you take pride in creating clean, efficient code, and it inspires the rest of the team to aim higher.",
    name: "Karlo Calzada",
    title: "Advanced App Engineering Specialist",
    pic: "/karlo.jpg",
  },
  {
    quote:
      "Honestly, your work stands out. The way you approach complex frontend challenges and turn them into seamless, intuitive user interfaces is impressive. It’s always reassuring to know that when you’re on a project, the frontend is going to look and function perfectly.",
    name: "James Carl Junio",
    title: "Custom Software Engineering Specialist",
    pic: "/james.jpeg",
  },
  {
    quote:
      "I’ve learned so much just by collaborating with you. You not only create amazing React-based solutions but also bring fresh ideas and creative energy to the team. Your commitment to delivering quality results on time really sets a great example for all of us.",
    name: "Lysa Dee Fabilla",
    title: "Custom Software Engineering Analyst",
    pic: "/lysa.jpg",
  },
];

export const companies = [
  { name: "Vasavah", img: "/vasavah.png", width: 1920, height: 498 },
  { name: "Accenture", img: "/acn.svg", width: 1658, height: 436 },
  { name: "Cosmotech", img: "/cosmotech.png", width: 335, height: 154 },
  { name: "Slick Digital", img: "/slick_digital.png", width: 200, height: 200 },
];

export const workExperience = [
  {
    title: "Frontend Engineer Intern",
    desc: "Assisted in the development of a web-based platform using React.js, enhancing interactivity.",
  },
  {
    title: "Junior Frontend Developer",
    desc: "Designed and developed system app using React Js and Node Js.",
  },
  {
    title: "Custom App Engineering Analyst",
    desc: "Helped move old websites to a new tech stack, React.",
  },
  {
    title: "Frontend Developer",
    desc: "Developed and maintained user-facing features using modern frontend technologies.",
  },
];

export const approach = [
  {
    title: "Planning & Strategy",
    des: "We map out your website’s goals, target audience and key functionalities, then its structure, navigation and content.",
  },
  {
    title: "Development & Progress Update",
    des: "Once we agree on the plan, I cue my lofi playlist and dive into coding. I keep you updated every step of the way.",
  },
  {
    title: "Development & Launch",
    des: "Based on the approved design, I translate everything into functional code, building your website from the ground up.",
  },
];

export const socialMedia = [
  { name: "GitHub", link: "https://github.com/raymongarcia" },
  { name: "X", link: "https://x.com/RaymonMamon" },
  { name: "LinkedIn", link: "https://www.linkedin.com/in/john-raymon-macalib-og-39a12b206/" },
];
