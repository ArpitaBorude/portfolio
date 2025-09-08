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
  School,
  graduation,
  college,
  carrent,
  jobit,
  tripguide,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Education",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "Backend Developer",
    icon: mobile,
  },
  {
    title: "Java Developer",
    icon: backend,
  },
  {
    title: "SQL",
    icon: creator,
  },
];

const technologies = [
  { name: "HTML 5", icon: html },
  { name: "CSS 3", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "TypeScript", icon: typescript },
  { name: "React JS", icon: reactjs },
  { name: "Redux Toolkit", icon: redux },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Node JS", icon: nodejs },
  { name: "MongoDB", icon: mongodb },
  { name: "git", icon: git },
  { name: "figma", icon: figma },
  { name: "docker", icon: docker },
];

const experiences = [
  {
    title: "B.Tech ",
    company_name: "CSMSS Chh. Shahu College Of Engineering",
    icon: graduation,
    iconBg: "#383E56",
    date: "2021 - 2025",
    points: [
      "Specialization:  Electronics & Computer Engineering",
      "Current CGPA: 8.7/10",
    ],
  },
  {
    title: "12th Standard (HSC)",
    company_name: "Shri Nath High School, Paithan",
    icon: college,
    iconBg: "#E6DEDD",
    date: "2019 - 2021",
    points: [
      "Stream: PCM (Physics, Chemistry, Mathematics)",
      "Year of Passing: 2021",
      "Percentage: 85.50%",
    ],
  },
  {
    title: "10th Standard (SSC)",
    company_name: "Aarya Chanakya Vidya Mandir, Paithan",
    icon: School,
    iconBg: "#383E56",
    date: "2018 - 2019",
    points: ["Year of Passing: 2019", "Percentage: 79.80%"],
  },
];

const testimonials = [
  {
    testimonial:
      "Dive deeper into my professional journey on LinkedIn.",
    name: "Arpita Borude",
    designation: "LinkedIn",
   
    image: "https://static.vecteezy.com/system/resources/previews/012/660/862/non_2x/linkedin-logo-on-transparent-isolated-background-free-vector.jpg",
     link: "https://www.linkedin.com/in/arpitaborude/",
  },
  {
    testimonial:
      "explore my hands-on projects and contributions on GitHub.",
    name: "Arpita Borude",
    designation: "GitHub",
    image: "https://cdn-icons-png.flaticon.com/256/25/25231.png",
     link: "https://github.com/ArpitaBorude",
  },
  {
    testimonial:
      "Get a detailed view of my skills, education, and projects in my resume.",
    name: "Arpita Borude",
    designation: "Resume",
    image: "https://img.favpng.com/15/9/18/portable-network-graphics-logo-vector-graphics-graphic-design-png-favpng-5wCajMHRHaUEErhMSqC4HZ6MQ.jpg",
    link: "https://drive.google.com/drive/folders/1_V_1tKeJa1Lvr3T-PUiRzeT-Ho_FLOGY?usp=drive_link",
  },
];

const projects = [
  {
    name: "Car Rent",
    description:
      "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.Efficient travel solution & Seamless booking",
    tags: [
      {
        name: "Frontend",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      
    ],
    image: carrent,
    source_code_link: "https://github.com/ArpitaBorude?tab=repositories",
  },
  {
    name: "Hospital Management System ",
    description:
      "I developed a sponsored HMS using the Java full stack to simplify patient records, doctor scheduling, with a secure and user-friendly interface.",
    tags: [
      {
        name: "HTML CSS",
        color: "blue-text-gradient",
      },
      {
        name: "Mongodb",
        color: "green-text-gradient",
      },
      {
        name: "AngularJs",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/ArpitaBorude/Hospital-Management-System",
  },
  {
    name: "Personal Portfolio",
    description:
      "A modern personal portfolio website designed to showcase skills, projects,achievements.Built with responsive design for seamless viewing across devices.Integrated with animations and contact feature.",
    tags: [
      {
        name: "Frontend",
        color: "blue-text-gradient",
      },
      {
        name: "React.js",
        color: "green-text-gradient",
      },
      {
        name: "EmailJS",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/ArpitaBorude?tab=repositories",
  },
];

export { services, technologies, experiences, testimonials, projects };
