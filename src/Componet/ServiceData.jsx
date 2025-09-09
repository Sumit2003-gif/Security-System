// servicesData.js
const servicesData = [
  {
    id: "cctv-installation",
    aboutData: {
      header: "CCTV Installation",
      url: "https://demo.farost.net/wiseguard/wp-content/uploads/service-1.webp",
      btntext: "Get Started",
      btntext2: "Watch Video",
      main: "Home",
      texter: "CCTV Installation",
      text: "We provide professional CCTV installation services to keep your property secure."
    },
    serviceData: {
      title: "CCTV Installation Services",
      texter: "We install high-quality CCTV systems...",
      services: ["Indoor Cameras", "Outdoor Cameras", "Remote Monitoring"],
      phone: "02 01061245741",
      paragraphs: [
        "Our CCTV systems give you 24/7 monitoring.",
        "We ensure reliable installation with proper setup."
      ],
      sliderImages: [
        ["https://demo.farost.net/wiseguard/wp-content/uploads/service-1.webp"]
      ],
      chartData: [
        { name: "CCTV", value: 60, color: "#00338D" },
        { name: "Other", value: 40, color: "#AECA2E" }
      ],
      brochureLinks: [{ label: "CCTV Brochure", link: "/brochure/cctv.pdf" }],
      caseStudies: [1, 2, 3],
      heroSection: true
    }
  },

  {
    id: "alarm-systems",
    aboutData: {
      header: "Alarm Systems",
      url: "https://demo.farost.net/wiseguard/wp-content/uploads/service-2.webp",
      btntext: "Get Started",
      btntext2: "Watch Video",
      main: "Home",
      texter: "Alarm Systems",
      text: "Protect your business and home with our smart alarm systems."
    },
    serviceData: {
      title: "Alarm Systems",
      texter: "We provide smart alarms that notify instantly...",
      services: ["Intruder Alarms", "Smoke Detection", "Smart Alerts"],
      phone: "02 01061245741",
      paragraphs: [
        "Our alarms integrate with smart devices.",
        "Reliable monitoring 24/7."
      ],
      sliderImages: [
        ["https://demo.farost.net/wiseguard/wp-content/uploads/service-2.webp"]
      ],
      chartData: [
        { name: "Alarms", value: 50, color: "#00338D" },
        { name: "Other", value: 50, color: "#AECA2E" }
      ],
      brochureLinks: [{ label: "Alarm Brochure", link: "/brochure/alarm.pdf" }],
      caseStudies: [1, 2, 3],
      heroSection: true
    }
  },

  {
    id: "access-control",
    aboutData: {
      header: "Access Control",
      url: "https://demo.farost.net/wiseguard/wp-content/uploads/service-3.webp",
      btntext: "Get Started",
      btntext2: "Watch Video",
      main: "Home",
      texter: "Access Control",
      text: "Manage access to your property with modern access control systems."
    },
    serviceData: {
      title: "Access Control Solutions",
      texter: "We offer card, biometric and keypad access systems...",
      services: ["Card Access", "Biometric", "Remote Management"],
      phone: "02 01061245741",
      paragraphs: [
        "Control access to doors easily.",
        "Integrate with CCTV and alarms."
      ],
      sliderImages: [
        ["https://demo.farost.net/wiseguard/wp-content/uploads/service-3.webp"]
      ],
      chartData: [
        { name: "Access Control", value: 70, color: "#00338D" },
        { name: "Other", value: 30, color: "#AECA2E" }
      ],
      brochureLinks: [
        { label: "Access Control Brochure", link: "/brochure/access.pdf" }
      ],
      caseStudies: [1, 2, 3],
      heroSection: true
    }
  }
];

export default servicesData;
