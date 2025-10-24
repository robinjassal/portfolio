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
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  appoctet,
  quizApp,
  pizza,
  movie,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "React.js Developer",
    icon: web,
  },
  {
    title: "Front-End Developer",
    icon: mobile,
  },
  {
    title: "Web Development Enthusiast ",
    icon: creator,
  },
];

const technologies = [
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
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
];

const experiences = [
  {
    title: "Frontend Developer Intern",
    company_name: "AppOctet Technologies Pvt Ltd",
    icon: appoctet, // Add the logo or icon for AppOctet
    iconBg: "#fff", // Choose a suitable background color for the icon
    date: "June 2024 - December 2024",
    points: [
      "Designed and implemented dynamic forms, tables, and UI cards for managing vendor, product, and order data.",
      "Collaborated closely with the design team using Figma to ensure UI designs matched the intended user experience.",
      "Developed responsive user interfaces using React.js, Tailwind CSS, HTML, and CSS for a multi-platform web application.",
      "Participated in Agile development cycles, contributing to sprint planning and daily standups.",
    ],
  },
  {
    title: "Frontend Developer (Full-Time)",
    company_name: "AppOctet Technologies Pvt Ltd",
    icon: appoctet, // Add the logo or icon for AppOctet
    iconBg: "#fff", // Background color for the full-time role's icon
    date: "January 2025 - Present",
    points: [
      "Integrated APIs to fetch and update data dynamically, ensuring seamless interaction between the front-end and back-end.",
      "Built reusable components to improve scalability and maintainability of the codebase.",
      "Developed an interactive quiz app that fetches questions from an API and calculates user scores, enhancing user engagement.",
      "Handled array manipulations and implemented complex UI logic for an admin panel, improving the user experience for administrative tasks.",
      "Collaborated with the back-end team to ensure the front-end application communicates effectively with databases and services.",
    ],
  },
];

const projects = [
  {
    name: "Quiz Web Application",
    description:
      "Built an interactive quiz app that fetches questions from an API and calculates user scores. Managed custom state with useReducer hook and a scoring system with React.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "api",
        color: "green-text-gradient",
      },
      {
        name: "useReducer",
        color: "pink-text-gradient",
      },
    ],
    image: quizApp, // Replace with actual image for "Quiz Web Application"
    source_code_link: "https://github.com/robinjassal", // Example GitHub repo URL
    live_demo_link: "https://rjquizapp.netlify.app/", // Live Demo URL
  },
  {
    name: "Pizza Cart Application",
    description:
      "A simple yet functional pizza ordering app built with React, Redux Toolkit, and Tailwind CSS. Integrated a public API and designed reusable components for scalability. Implemented a dynamic cart module with add/remove/update functionality.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "redux",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: pizza, // Replace with actual image for "Pizza Cart Application"
    source_code_link: "https://github.com/robinjassal", // Example GitHub repo URL
    live_demo_link: "https://rjpizzacart.netlify.app/", // Live Demo URL
  },
  {
    name: "Cinemate (Movie API)",
    description:
      "Created a dynamic web app using the TMDB API to fetch and display movie details. Implemented search, routing, and responsive UI with React.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "tmdbapi",
        color: "green-text-gradient",
      },
      {
        name: "responsive",
        color: "pink-text-gradient",
      },
    ],
    image: movie, // Replace with actual image for "Cinemate"
    source_code_link: "https://github.com/robinjassal", // Example GitHub repo URL
    live_demo_link: "https://rjcinemate.netlify.app/", // Live Demo URL
  },
];

export { services, technologies, experiences, projects };
