export const projects=[
  {
    id: "shoppilot-ai",
    title: "ShopPilot AI",
    image: "/projects/shoppilot-ai.png",
    featured: true,
    category: "Full Stack",
    year: "2026",
    shortDescription:
      "An AI-powered full-stack e-commerce platform with personalized recommendations, AI chat assistant, and secure online payments.",

    tech: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "LangChain",
      "Gemini AI"
    ],

    live: "https://shoppilot-web-two.vercel.app",

    github:
      "https://github.com/mahdihasanprogrammer/ShopPilot_AI",

    description:
      "ShopPilot AI is an AI-powered full-stack e-commerce platform that transforms traditional online shopping into a conversational experience. Users can discover products through Gemini AI, receive personalized recommendations, generate AI-powered product summaries, securely complete purchases with Stripe, and manage orders through dedicated user and admin dashboards.",

    challenges: [
      "Integrated LangChain with Gemini AI to deliver personalized product recommendations.",
      "Implemented real-time AI chat streaming using Server-Sent Events (SSE).",
      "Built secure authentication across Next.js and Express.js using Better Auth.",
      "Designed a scalable admin dashboard with analytics and order management."
    ],

    futurePlans: [
      "Add AI conversation history.",
      "Implement wishlist and product review system.",
      "Introduce inventory management with stock alerts.",
      "Send automated email notifications for orders."
    ]
  },

  {
    id: "wisdom-vault",

    title: "WisdomVault",

    image: "/projects/wisdom-vault.png",

    featured: true,

    category: "Full Stack",

    year: "2026",

    shortDescription:
      "A digital life lessons platform where users can create, organize, and share valuable experiences with premium membership support.",

    tech: [
      "Next.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Stripe"
    ],

    live:
      "https://assignment-10-wisdom-vault-client.vercel.app",

    github:
      "https://github.com/mahdihasanprogrammer/Assignment-10-WisdomVault-Client",

    description:
      "WisdomVault is a full-stack platform that allows users to create, organize, and share meaningful life lessons with the community. Users can publish public and private lessons, save favorites, like, comment, report content, and unlock premium features using Stripe. The platform also provides secure role-based dashboards for users and administrators.",

    challenges: [
      "Implemented secure role-based authentication using Better Auth.",
      "Integrated Stripe subscription payments for premium memberships.",
      "Built advanced lesson search, filtering, sorting, and pagination.",
      "Managed user-generated content efficiently with MongoDB."
    ],

    futurePlans: [
      "Add AI-generated lesson summaries.",
      "Implement real-time notifications.",
      "Support multilingual content.",
      "Allow collaborative lesson collections."
    ]
  },

  {
    id: "recipe-nest",

    title: "RecipeNest",

    image: "/projects/recipe-nest.png",

    featured: true,

    category: "Full Stack",

    year: "2026",

    shortDescription:
      "A modern recipe-sharing platform where users can discover, create, and manage recipes with a clean user experience.",

    tech: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "Better Auth"
    ],

    live:
      "https://recipe-nest-client-mu.vercel.app",

    github:
      "https://github.com/mahdihasanprogrammer/RecipeNest-Client",

    description:
      "RecipeNest is a modern full-stack recipe sharing platform where users can securely authenticate, create recipes, browse community recipes, and manage their own content. The application focuses on clean UI, responsive design, and efficient recipe management.",

    challenges: [
      "Developed scalable CRUD operations for recipe management.",
      "Implemented secure authentication using Better Auth.",
      "Maintained reusable TypeScript components throughout the project.",
      "Ensured responsive layouts across all devices."
    ],

    futurePlans: [
      "Introduce AI recipe recommendations.",
      "Add ratings and review system.",
      "Support recipe video uploads.",
      "Build meal planning features."
    ]
  },

  {
    id: "study-nook",

    title: "StudyNook",

    image: "/projects/studynook.png",

    featured: true,

    category: "Full Stack",

    year: "2026",

    shortDescription:
      "A study room booking platform with secure authentication, smart reservations, and personalized dashboards.",

    tech: [
      "Next.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "JWT"
    ],

    live:
      "https://assignment-9-study-nook.vercel.app",

    github:
      "https://github.com/mahdihasanprogrammer/Assignment-9-StudyNook",

    description:
      "StudyNook is a full-stack study room booking platform that enables students to browse, search, and reserve study rooms without scheduling conflicts. Users can manage bookings, create room listings, and access personalized dashboards through secure Better Auth and JWT authentication.",

    challenges: [
      "Prevented overlapping room bookings.",
      "Implemented secure JWT authentication with Better Auth.",
      "Built dynamic room availability management.",
      "Created a smooth booking workflow."
    ],

    futurePlans: [
      "Integrate online payment for premium bookings.",
      "Add Google Calendar synchronization.",
      "Implement room ratings and reviews.",
      "Send booking confirmation emails."
    ]
  },
  {
    id: "book-hive",

    title: "Book Hive",

    image: "/projects/book-hive.png",

    featured: false,

    category: "Full Stack",

    year: "2025",

    shortDescription:
      "A modern online library platform where users can discover, borrow, and manage books through secure authentication and an intuitive interface.",

    tech: [
      "Next.js",
      "MongoDB",
      "Better Auth"
    ],

    live:
      "https://assignment-8-book-hive.vercel.app",

    github:
      "https://github.com/mahdihasanprogrammer/assignment-8-book-hive",

    description:
      "Book Hive is a full-stack online library management platform that enables users to browse, search, and borrow books seamlessly. It includes secure authentication, category filtering, membership features, reviews, and personalized dashboards, providing an enjoyable reading experience across all devices.",

    challenges: [
      "Implemented secure authentication using Better Auth.",
      "Designed a book borrowing workflow with availability management.",
      "Built category filtering and search functionality.",
      "Maintained responsive layouts for every device."
    ],

    futurePlans: [
      "Introduce overdue notifications.",
      "Add book recommendation system.",
      "Implement barcode support.",
      "Enable online book reservations."
    ]
  },

  {
    id: "dragon-news",

    title: "Dragon News",

    image: "/projects/dragon-news.png",

    featured: false,

    category: "Full Stack",

    year: "2025",

    shortDescription:
      "A responsive news platform featuring dynamic categories, secure authentication, and real-time content browsing.",

    tech: [
      "Next.js",
      "MongoDB",
      "Better Auth"
    ],

    live:
      "https://m-47-dragon-news.vercel.app",

    github:
      "https://github.com/mahdihasanprogrammer/dragon-news",

    description:
      "Dragon News is a modern news portal where users can explore articles by category with secure authentication. The application demonstrates dynamic routing, protected pages, conditional rendering, and responsive UI using Next.js.",

    challenges: [
      "Implemented dynamic category-based routing.",
      "Integrated Better Auth with multiple login methods.",
      "Managed protected routes efficiently.",
      "Created responsive layouts for all screen sizes."
    ],

    futurePlans: [
      "Integrate live news APIs.",
      "Add bookmark functionality.",
      "Introduce personalized news recommendations.",
      "Support dark and light reading modes."
    ]
  },

  {
    id: "keen-keeper",

    title: "KeenKeeper",

    image: "/projects/keenkeeper.png",

    featured: false,

    category: "Frontend",

    year: "2025",

    shortDescription:
      "A friendship management application that helps users track interactions, communication goals, and relationship activities.",

    tech: [
      "React",
      "React Router",
      "Recharts"
    ],

    live:
      "https://assignment-7-keen-keeper.vercel.app",

    github:
      "https://github.com/mahdihasanprogrammer/Assignment-7-Keen-Keeper",

    description:
      "KeenKeeper is a responsive friendship tracking application where users can manage friends, record calls, texts, and meetings, analyze interaction history, and visualize communication statistics through interactive charts.",

    challenges: [
      "Designed an intuitive friendship tracking interface.",
      "Integrated Recharts for analytics visualization.",
      "Managed routing between multiple pages.",
      "Ensured responsive UI across devices."
    ],

    futurePlans: [
      "Add reminder notifications.",
      "Implement cloud synchronization.",
      "Enable user authentication.",
      "Introduce friendship milestone tracking."
    ]
  },

  {
    id: "book-vibe",

    title: "Book Vibe",

    image: "/projects/book-vibe.png",

    featured: false,

    category: "Frontend",

    year: "2025",

    shortDescription:
      "A book discovery platform that helps users organize reading lists, wishlists, and visualize reading progress.",

    tech: [
      "React",
      "React Router",
      "Recharts"
    ],

    live:
      "https://book-vibe-m-39.vercel.app",

    github:
      "https://github.com/mahdihasanprogrammer/Book-Vibe-M-39",

    description:
      "Book Vibe is a modern book management application where users can browse books, maintain reading and wishlist collections, track progress through charts, and enjoy a responsive reading experience powered by React.",

    challenges: [
      "Managed localStorage data synchronization.",
      "Implemented reading and wishlist management.",
      "Built progress visualization using Recharts.",
      "Created reusable React components."
    ],

    futurePlans: [
      "Add user authentication.",
      "Support online book reviews.",
      "Introduce AI book recommendations.",
      "Enable cloud data synchronization."
    ]
  },
  {
    id: "heroio-app-store",

    title: "Hero IO App Store",

    image: "/projects/heroio.png",

    featured: false,

    category: "Frontend",

    year: "2025",

    shortDescription:
      "A modern app store interface featuring responsive layouts, dashboard analytics, interactive installation system, and reusable UI components.",

    tech: [
      "React",
      "React Router",
      "JavaScript"
    ],

    live:
      "https://ph-play-store-kappa.vercel.app",

    github:
      "https://github.com/mahdihasanprogrammer/Hero-Apps",

    description:
      "Hero IO App Store is a responsive frontend application inspired by modern app marketplaces. Users can browse featured apps, explore detailed information, install applications, and visualize installation statistics through an interactive dashboard. The project focuses on clean UI design, reusable React components, and responsive user experience.",

    challenges: [
      "Designed reusable React components for better scalability.",
      "Implemented dashboard analytics using interactive charts.",
      "Created responsive layouts for mobile, tablet, and desktop.",
      "Managed application state efficiently across multiple pages."
    ],

    futurePlans: [
      "Add backend integration.",
      "Implement user authentication.",
      "Enable app reviews and ratings.",
      "Introduce search and category filtering."
    ]
  },

  {
    id: "digitools-platform",

    title: "DigiTools Platform",

    image: "/projects/digitools.png",

    featured: false,

    category: "Frontend",

    year: "2025",

    shortDescription:
      "A responsive digital tools marketplace where users can browse products, manage shopping carts, and experience a smooth purchasing workflow.",

    tech: [
      "React",
      "JavaScript"
    ],

    live:
      "https://b-13-assignment-06-digitools-platform.netlify.app",

    github:
      "https://github.com/mahdihasanprogrammer/Assignment-6-DigiTools-Platform",

    description:
      "DigiTools Platform is a responsive e-commerce frontend application built for purchasing digital tools. Users can browse products, add or remove items from the shopping cart, view dynamic cart updates, and enjoy a clean user interface with interactive notifications.",

    challenges: [
      "Implemented dynamic cart management.",
      "Managed product rendering from JSON data.",
      "Created responsive layouts for all devices.",
      "Integrated toast notifications for better user experience."
    ],

    futurePlans: [
      "Connect with a real backend API.",
      "Add secure authentication.",
      "Integrate online payment gateway.",
      "Implement product search and filtering."
    ]
  }


]