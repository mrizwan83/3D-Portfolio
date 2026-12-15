import {
    mobile,
    backend,
    creator,
    web,
    javascript,
    typescript,
    html,
    css,
    reactjs,
    redux,
    tailwind,
    nodejs,
    mongodb,
    git,
    aalogo,
    logo,
    threejs,
    scaleAIlogo,
    next,
    python,
    postgresql,
    rails,
    awss3,
    scss,
    axios,
    playwright,
    docker,
    githubactions,
    qaIcon,
    facediary,
    rizzyprompts,
    crawl,
    adventurescape

} from "../assets";

export const navLinks = [
    {
        id: "about",
        title: "About",
    },
    {
        id: "work",
        title: "Work",
    }, {
        id: "info",
        title: "Info"
    },
    {
        id: "contact",
        title: "Contact",
    },
];

const services = [
    {
        title: "Web Testing",
        icon: web,
    },
    {
        title: "Mobile Testing",
        icon: mobile,
    },
    {
        title: "API Testing",
        icon: backend,
    },
    {
        title: "Full-Stack Development",
        icon: creator,
    },
];

const technologies = [
    {
        name: "Playwright",
        icon: playwright,
    },
    {
        name: "GitHub Actions",
        icon: githubactions,
    },
    {
        name: "Docker",
        icon: docker,
    },
    {
        name: "HTML 5",
        icon: html,
    },
    {
        name: "CSS 3",
        icon: css,
    },
    {
        name: "JavaScript",
        icon: javascript,
    },
    {
        name: "TypeScript",
        icon: typescript,
    },
    {
        name: "React JS",
        icon: reactjs,
    },
    {
        name: "Redux Toolkit",
        icon: redux,
    },
    {
        name: "Tailwind CSS",
        icon: tailwind,
    },
    {
        name: "Node JS",
        icon: nodejs,
    },
    {
        name: "MongoDB",
        icon: mongodb,
    },
    {
        name: "Three JS",
        icon: threejs,
    },
    {
        name: "git",
        icon: git,
    },
    {
        name: "Next.js",
        icon: next,
    },
    {
        name: "Python",
        icon: python,
    },
    {
        name: "PostgreSQL",
        icon: postgresql,
    },
    {
        name: "Ruby on Rails",
        icon: rails,
    },
    {
        name: "AWS S3",
        icon: awss3,
    },
    {
        name: "SCSS/Sass",
        icon: scss,
    },
    {
        name: "Axios",
        icon: axios,
    },
];

// Newest first
const experiences = [
    {
        title: "QA Engineer II",
        company_name: "QA Wolf",
        icon: qaIcon,
        iconBg: "#0b6b83",
        date: "April 2024 - December 2026",
        points: [
            "Wrote and maintained Playwright (JavaScript/TypeScript) end-to-end test suites for a wide range of client apps across web, iOS and Android.",
            "Investigated test failures daily, separating real bugs from flaky tests and environment issues, and wrote up clear bug reports.",
            "Planned and built a complete suite for a new lead-generation SaaS client, covering consent flows, certificates, APIs and third-party integrations.",
            "Traced recurring launch failures in an automotive client's suite to the root cause and shipped a shared fix, cutting a full-day investigation to about two hours.",
            "Brought 86 broken iOS and Android tests back online in one night, and updated 40+ tests the same day a client released a UI redesign.",
            "Set up test data through APIs when the UI couldn't reach it.",
        ],
    },
    {
        title: "Software Engineer Assistant",
        company_name: "App Academy",
        icon: aalogo,
        iconBg: "#383E56",
        date: "August 2023 - May 2024",
        points: [
            "Ran mock technical interviews and live debugging sessions for bootcamp graduates preparing for engineering interviews.",
            "Reviewed student projects for functionality, UI and code quality, and held technical office hours.",
        ],
    },
    {
        title: "Computer Science Expert, AI Training",
        company_name: "Scale AI",
        icon: scaleAIlogo,
        iconBg: "#000000",
        date: "July 2023 - December 2023",
        points: [
            "Wrote, reviewed and corrected code used to train generative AI models.",
            "Rated model answers for accuracy and reasoning.",
        ],
    },
    {
        title: "RizzyPrompts",
        company_name: "Personal Project",
        icon: logo,
        iconBg: "#01030f",
        date: "July 2023",
        points: [
            "Built a full-stack Next.js app for sharing, discovering and voting on AI prompts.",
            "Used NextAuth for Google and GitHub sign-in, MongoDB for storage and Tailwind CSS for styling.",
        ],
    },
    {
        title: "Full-Stack Software Engineering Bootcamp",
        company_name: "App Academy",
        icon: aalogo,
        iconBg: "#383E56",
        date: "May 2022 - September 2022",
        points: [
            "Trained in JavaScript, React, Redux, Ruby on Rails, Node.js, PostgreSQL and MongoDB.",
            "Built three projects: FaceDiary (React and Rails), Crawl (MERN, team project) and AdventureScape (JavaScript and Canvas).",
        ],
    },
];

const projects = [
    {
        name: "RizzyPrompts",
        description:
            "A full-stack Next.js app that allows users to explore a collection of AI prompts, share their ideas, collaborate with others, and vote on the most inspiring prompts in the field of artificial intelligence.",
        tags: [
            {
                name: "Next.js",
                color: "blue-text-gradient",
            },
            {
                name: "NextAuth",
                color: "orange-text-gradient",
            },
            {
                name: "MongoDB",
                color: "green-text-gradient",
            },
            {
                name: "Tailwind CSS",
                color: "pink-text-gradient",
            },
        ],
        image: rizzyprompts,
        source_code_link: "https://github.com/mrizwan83/RizzyPrompts",
        test_report_link: "https://mrizwan83.github.io/RizzyPrompts/",
        live_demo_link: "https://rizzy-prompts.vercel.app",
    },
    {
        name: "Crawl",
        description:
            "A MERN stack web app that allows users to signup and create crawls with their favorite venues, making it easy to explore new places and share experiences.",
        tags: [
            {
                name: "MongoDB",
                color: "green-text-gradient",
            },
            {
                name: "Express.js",
                color: "orange-text-gradient",
            },
            {
                name: "React",
                color: "blue-text-gradient",
            },

            {
                name: "Node.js",
                color: "gold-text-gradient",
            },

            {
                name: "OpenStreetMap",
                color: "aqua-text-gradient",
            },
            {
                name: "Cloudinary Upload API",
                color: "aqua-text-gradient",
            },
        ],
        image: crawl,
        source_code_link: "https://github.com/mrizwan83/crawl",
        test_report_link: "https://mrizwan83.github.io/crawl/",
        live_demo_link: "https://crawl-qfz8.onrender.com",
    },
    {
        name: "FaceDiary",
        description:
            "A diary you can share. Write about your day and choose who reads each entry: only you, your friends, or everyone. Visitors can look around as a guest without signing up.",
        tags: [
            {
                name: "React",
                color: "blue-text-gradient",
            },
            {
                name: "Redux",
                color: "green-text-gradient",
            },
            {
                name: "JavaScript",
                color: "gold-text-gradient",
            },
            {
                name: "Ruby on Rails",
                color: "pink-text-gradient",
            },
            {
                name: "PostgreSQL",
                color: "aqua-text-gradient",
            },
            {
                name: "Playwright",
                color: "cyan-text-gradient",
            },
        ],
        image: facediary,
        source_code_link: "https://github.com/mrizwan83/FaceDiary",
        test_report_link: "https://mrizwan83.github.io/FaceDiary/",
        live_demo_link: "https://facediary-zry9.onrender.com",
    },
    {
        name: "AdventureScape",
        description:
            "A small role-playing game for computers and phones. Free four cursed neighbors and bring daylight back to the island. Playwright tests play it from start to finish.",
        tags: [
            {
                name: "TypeScript",
                color: "blue-text-gradient",
            },
            {
                name: "HTML Canvas",
                color: "aqua-text-gradient",
            },
            {
                name: "Playwright",
                color: "green-text-gradient",
            },
            {
                name: "Vite",
                color: "pink-text-gradient",
            },
        ],
        image: adventurescape,
        source_code_link: "https://github.com/mrizwan83/adventurescape",
        test_report_link: "https://mrizwan83.github.io/adventurescape/test-report/",
        live_demo_link: "https://mrizwan83.github.io/adventurescape",
    },

];

export { services, technologies, experiences, projects };
