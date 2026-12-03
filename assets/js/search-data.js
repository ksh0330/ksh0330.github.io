// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "Projects",
          description: "Software in live use, research, AI-assisted builds, and early embedded work. Each page starts with period, role, stack, AI use, and results.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-blog",
          title: "Blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Education, experience, research, awards, scholarships, leadership, and international programs.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-received-the-best-paper-presentation-award-at-iemek-2024-for-the-eo-ir-drone-object-detection-work",
          title: 'Received the Best Paper Presentation Award at IEMEK 2024 for the EO/IR drone...',
          description: "",
          section: "News",},{id: "news-published-a-first-author-journal-paper-on-vehicle-speed-estimation-and-accident-risk-classification",
          title: 'Published a first-author journal paper on vehicle speed estimation and accident-risk classification.',
          description: "",
          section: "News",},{id: "news-ridesure-received-the-special-award-at-the-dsc-platform-university-kt-open-data-startup-challenge-team-lead",
          title: 'RideSure received the Special Award at the DSC Platform University × KT Open...',
          description: "",
          section: "News",},{id: "news-led-a-four-person-team-at-the-dsc-platform-university-global-pbl-in-hokkaido-proposing-a-staged-campus-drone-delivery-pilot-cv",
          title: 'Led a four-person team at the DSC Platform University Global PBL in Hokkaido,...',
          description: "",
          section: "News",},{id: "news-received-the-top-excellence-award-individual-from-the-dsc-platform-university-recognized-as-an-outstanding-regional-talent",
          title: 'Received the Top Excellence Award (individual) from the DSC Platform University, recognized as...',
          description: "",
          section: "News",},{id: "news-joined-the-16th-cohort-of-ssafy-samsung-sw-ai-academy-for-youth",
          title: 'Joined the 16th cohort of SSAFY (Samsung SW·AI Academy For Youth).',
          description: "",
          section: "News",},{id: "news-grit-edu-lms-cms-launched-for-academy-operations",
          title: 'GRIT Edu LMS/CMS launched for academy operations.',
          description: "",
          section: "News",},{id: "news-advanced-to-the-finals-of-the-sk-hynix-ai-hackathon-2026-individual-200-finalists-coex-and-used-two-codex-sessions-to-implement-and-review",
          title: 'Advanced to the finals of the SK hynix AI Hackathon 2026 (individual; 200...',
          description: "",
          section: "News",},{id: "news-released-agent-kit-a-git-guard-and-workflow-kit-for-working-with-coding-agents",
          title: 'Released agent-kit, a Git guard and workflow kit for working with coding agents....',
          description: "",
          section: "News",},{id: "projects-coding-agent-workflow-tools",
          title: 'Coding-Agent Workflow Tools',
          description: "Three small standard-library Python tools for working with coding agents. They record decisions and evidence between sessions and keep unwanted attribution out of Git history.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/agent-workflow-tools/";
            },},{id: "projects-related-party-incentive-payout-workflow",
          title: 'Related-Party Incentive Payout Workflow',
          description: "An AX Talent War (Samil PwC round) entry that finds related dealers, routes approval by combined amount, and reconciles mock payouts line by line.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ax-incentive-payout/";
            },},{id: "projects-real-time-eo-ir-drone-object-detection",
          title: 'Real-Time EO/IR Drone Object Detection',
          description: "Sensor-specific preprocessing and YOLOv9 detection for 4K visible-light and thermal drone video sent over a private 5G network.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/eo-ir-drone-object-detection/";
            },},{id: "projects-grit-edu-academy-lms-amp-cms",
          title: 'GRIT Edu — Academy LMS &amp;amp; CMS',
          description: "A live academy website, LMS, and CMS with role-based access for members, students, parents, instructors, and staff, run on static hosting and serverless functions.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/grit-edu-lms/";
            },},{id: "projects-jejuoneeyes-jeju-data-analysis-agent",
          title: 'JeJuOneEyes - Jeju Data Analysis Agent',
          description: "A natural-language data exploration agent for Jeju public data, built as a one-day team contest MVP.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/jejuoneyes/";
            },},{id: "projects-lab-occupancy-display-with-rfid",
          title: 'Lab Occupancy Display with RFID',
          description: "A two-board Arduino prototype that shows how many people are in a lab and lets visitors call or leave a note at the door.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/lab-occupancy-rfid/";
            },},{id: "projects-lane-specific-speed-estimation-amp-accident-risk-classification",
          title: 'Lane-Specific Speed Estimation &amp;amp; Accident-Risk Classification',
          description: "Undergraduate research that turns oblique CCTV video into per-lane road coordinates, estimates vehicle speed, and classifies intersection risk with an MLP.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/lane-speed-risk-research/";
            },},{id: "projects-ridesure-bus-boarding-likelihood",
          title: 'RideSure — Bus Boarding Likelihood',
          description: "A transit prototype that judges boarding likelihood from historical bus load data in a Neo4j graph and recommends alternative routes.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ridesure/";
            },},{id: "projects-teleguiderag-telecom-technology-guide",
          title: 'TeleGuideRAG — Telecom Technology Guide',
          description: "A RAG service that explains networking and telecom technologies with cited sources, side-by-side comparisons, and device connection checklists.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/teleguiderag/";
            },},{id: "projects-vitas-intersection-risk-alert-prototype",
          title: 'VITAS — Intersection Risk Alert Prototype',
          description: "A model-intersection prototype that shows tracked vehicles, speed, and risk on a monitoring screen and drives an LED and buzzer alert over TCP.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/vitas/";
            },},{id: "projects-youtube-live-transcript-stt",
          title: 'YouTube Live Transcript STT',
          description: "A Chrome extension that transcribes YouTube live audio in real time with a local Whisper server, even when no captions are available.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/youtube-live-stt/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%73%67%68%6E%30%33%33%30@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/ksh0330", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/sghnkim", "_blank");
        },
      },{
        id: 'social-velog_username',
        title: 'Velog_username',
        section: 'Socials',
        handler: () => {
          window.open("", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
