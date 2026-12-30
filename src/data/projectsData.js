export const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A modern e-commerce platform with real-time inventory management, secure payment processing, and an intuitive admin dashboard.",
    thumbnail: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
    category: "Web Application",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    liveUrl: "https://example.com",
    caseStudy: {
      overview: "This e-commerce platform was built for a medium-sized retail business looking to expand their online presence.",
      challenge: "Integrating multiple payment gateways while maintaining PCI compliance and real-time inventory updates.",
      solution: "Implemented microservices, Stripe payments, WebSockets for inventory, and UX-focused admin panel.",
      results: [
        "40% increase in online sales within the first quarter",
        "Reduced cart abandonment rate by 25%",
        "Admin task completion time reduced by 60%",
        "99.9% uptime over 6 months"
      ],
      features: [
        "Real-time inventory synchronization",
        "Multi-currency support",
        "Advanced search",
        "Order tracking",
        "Customer reviews",
        "Automated emails",
        "Mobile-first design"
      ],
      techStack: [
        "React, Tailwind CSS",
        "Node.js, Express",
        "MongoDB, Redis",
        "Stripe API",
        "AWS, Socket.io"
      ],
      lessons: "Scalability planning and monitoring systems are critical from day one."
    }
  },

  {
    id: 2,
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates and team collaboration.",
    thumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    category: "Productivity",
    technologies: ["React", "Firebase", "Material-UI"],
    liveUrl: "https://example.com",
    caseStudy: {
      overview: "Designed for remote teams to collaborate effectively.",
      challenge: "Handling concurrent edits and performance with large datasets.",
      solution: "Used Firebase real-time sync and UI virtualization.",
      results: [
        "500+ teams onboarded",
        "35% productivity increase",
        "95% satisfaction rate"
      ],
      features: [
        "Real-time collaboration",
        "Kanban & list views",
        "Time tracking",
        "File attachments",
        "Notifications"
      ],
      techStack: [
        "React",
        "Firebase",
        "Redux Toolkit",
        "React Native"
      ],
      lessons: "UX simplicity and offline support are essential."
    }
  },

  {
    id: 3,
    title: "Social Media Dashboard",
    description: "Analytics dashboard for managing multiple social media accounts.",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    category: "Analytics",
    technologies: ["Next.js", "PostgreSQL", "Chart.js", "TailwindCSS"],
    liveUrl: "https://example.com",
    caseStudy: {
      overview: "Unified dashboard for social media analytics.",
      challenge: "Handling multiple APIs and large datasets.",
      solution: "API aggregation layer with caching and SSR.",
      results: [
        "10,000+ accounts managed",
        "5M+ posts processed daily",
        "10 hours saved weekly per user"
      ],
      features: [
        "Post scheduling",
        "Competitor analysis",
        "Custom reports",
        "Sentiment analysis"
      ],
      techStack: [
        "Next.js",
        "Node.js",
        "PostgreSQL",
        "Redis",
        "Chart.js"
      ],
      lessons: "Actionable insights matter more than raw data."
    }
  },

  {
    id: 4,
    title: "Real Estate Listing Platform",
    description: "Property listing platform with advanced search and AI recommendations.",
    thumbnail: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
    category: "Web Application",
    technologies: ["React", "Python", "Django", "PostgreSQL"],
    liveUrl: "https://example.com",
    caseStudy: {
      overview: "Platform connecting buyers, sellers, and agents.",
      challenge: "Complex search queries and 3D virtual tours.",
      solution: "Used Elasticsearch, WebGL, and recommendation engine.",
      results: [
        "1M+ listings",
        "500K+ monthly users",
        "45% engagement increase"
      ],
      features: [
        "Advanced filters",
        "Map view",
        "360° tours",
        "AI recommendations"
      ],
      techStack: [
        "React",
        "Django REST",
        "PostgreSQL",
        "Elasticsearch",
        "Three.js"
      ],
      lessons: "Mobile-first design and perceived performance are crucial."
    }
  },

  {
    id: 5,
    title: "Fitness Tracking App",
    description: "Fitness app with AI-powered workout and nutrition recommendations.",
    thumbnail: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80",
    category: "Mobile App",
    technologies: ["React Native", "Node.js", "MongoDB", "TensorFlow"],
    liveUrl: "https://example.com",
    caseStudy: {
      overview: "All-in-one fitness and wellness platform.",
      challenge: "User retention and accurate tracking.",
      solution: "Gamification, ML analysis, and device integration.",
      results: [
        "200K+ active users",
        "85% retention after 3 months",
        "4.8★ app rating"
      ],
      features: [
        "Workout tracking",
        "Meal planning",
        "Progress analytics",
        "Social challenges"
      ],
      techStack: [
        "React Native",
        "Node.js",
        "MongoDB",
        "TensorFlow Lite",
        "Socket.io"
      ],
      lessons: "Gamification and privacy transparency drive retention."
    }
  },

  {
    id: 6,
    title: "Learning Management System",
    description: "Enterprise LMS with live classes and analytics.",
    thumbnail: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80",
    category: "Education",
    technologies: ["Vue.js", "Laravel", "MySQL", "WebRTC"],
    liveUrl: "https://example.com",
    caseStudy: {
      overview: "LMS for institutions and corporate training.",
      challenge: "Scalable live classes and course creation.",
      solution: "WebRTC, drag-and-drop builder, Kubernetes scaling.",
      results: [
        "50+ institutions",
        "500K+ students",
        "99.8% uptime"
      ],
      features: [
        "Live video classes",
        "Course builder",
        "Assessments",
        "Analytics"
      ],
      techStack: [
        "Vue.js",
        "Laravel",
        "MySQL",
        "Redis",
        "Docker",
        "Kubernetes"
      ],
      lessons: "Scalability, accessibility, and video reliability are non-negotiable."
    }
  }
];

