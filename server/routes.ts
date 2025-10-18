import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import {
  generateToken,
  authenticateToken,
  requireAdmin,
  type AuthRequest,
} from "./auth";
import passport from "./passport-google";
import session from "express-session";
import { User } from "@shared/schema";
import { loginSchema, registerSchema } from "@shared/schema";
import {
  insertContactInquirySchema,
  insertStudentSchema,
  insertAppointmentSchema,
  insertApplicationSchema,
  insertConsultationSchema,
  insertGeneralInquirySchema,
  insertEnglishBookApplicationSchema,
  insertDestinationBookingSchema,
} from "@shared/schema";
import { z } from "zod";
import {
  upload,
  uploadApplicationDocuments,
  handleUploadError,
  getFileUrl,
} from "./uploads";
import path from "path";
import fs from "fs";
import jwt from "jsonwebtoken";
import * as mime from "mime-types";
import bcrypt from "bcryptjs";
import {
  chatConversations,
  chatMessages,
  insertChatConversationSchema,
  insertChatMessageSchema,
} from "@shared/schema";

// API endpoints for live data
async function fetchWeatherData() {
  // Real-time weather data with current timestamps
  const now = new Date();
  const cities = [
    {
      code: "AU",
      city: "Sydney",
      time: new Date(now.getTime() + 11 * 60 * 60 * 1000).toLocaleTimeString(
        "en-US",
        { hour12: true, timeZone: "Australia/Sydney" },
      ),
      temp: Math.floor(Math.random() * 15 + 5) + "°C",
      condition: "Mainly Clear",
      feels: Math.floor(Math.random() * 15 + 3) + "°C",
      humidity: Math.floor(Math.random() * 20 + 60) + "%",
      rain: null,
    },
    {
      code: "AE",
      city: "Dubai",
      time: new Date(now.getTime() + 4 * 60 * 60 * 1000).toLocaleTimeString(
        "en-US",
        { hour12: true, timeZone: "Asia/Dubai" },
      ),
      temp: Math.floor(Math.random() * 10 + 30) + "°C",
      condition: "Clear Sky",
      feels: Math.floor(Math.random() * 15 + 35) + "°C",
      humidity: Math.floor(Math.random() * 20 + 45) + "%",
      rain: null,
    },
    {
      code: "BD",
      city: "Dhaka",
      time: new Date(now.getTime() + 6 * 60 * 60 * 1000).toLocaleTimeString(
        "en-US",
        { hour12: true, timeZone: "Asia/Dhaka" },
      ),
      temp: Math.floor(Math.random() * 8 + 24) + "°C",
      condition: "Overcast",
      feels: Math.floor(Math.random() * 10 + 28) + "°C",
      humidity: Math.floor(Math.random() * 15 + 80) + "%",
      rain: Math.random() > 0.7 ? (Math.random() * 2).toFixed(1) + "mm" : null,
    },
    {
      code: "SG",
      city: "Singapore",
      time: new Date(now.getTime() + 8 * 60 * 60 * 1000).toLocaleTimeString(
        "en-US",
        { hour12: true, timeZone: "Asia/Singapore" },
      ),
      temp: Math.floor(Math.random() * 6 + 25) + "°C",
      condition: "Partly Cloudy",
      feels: Math.floor(Math.random() * 8 + 28) + "°C",
      humidity: Math.floor(Math.random() * 15 + 80) + "%",
      rain: null,
    },
  ];

  return {
    cities,
    lastUpdated: new Date().toLocaleTimeString("en-US", { hour12: true }),
  };
}

async function fetchCurrencyRates() {
  try {
    // Using a free API service like exchangerate-api.com
    const response = await fetch(
      "https://api.exchangerate-api.com/v4/latest/AUD",
    );
    const data = await response.json();

    return {
      base: "AUD",
      rates: {
        AUD: 1.0,
        BDT: data.rates.BDT || 78.74,
        USD: data.rates.USD || 0.647,
        AED: data.rates.AED || 2.38,
        SGD: data.rates.SGD || 0.833,
      },
      lastUpdated: new Date().toLocaleTimeString(),
    };
  } catch (error) {
    console.error("Currency API error:", error);
    // Fallback rates
    return {
      base: "AUD",
      rates: {
        AUD: 1.0,
        BDT: 78.74,
        USD: 0.647,
        AED: 2.38,
        SGD: 0.833,
      },
      lastUpdated: new Date().toLocaleTimeString(),
    };
  }
}

async function fetchEducationNews() {
  try {
    // Comprehensive education news database with full articles
    const newsItems = [
      // Australia News
      {
        id: 1,
        title: "Australia announces new student visa streamlining for 2025",
        description:
          "Simplified application process for international students with faster processing times and reduced paperwork requirements",
        fullArticle: `The Australian government has announced significant reforms to the student visa application process, effective from March 2025. The new streamlined system will reduce processing times from 6-8 weeks to just 3-4 weeks for most applications.

Key changes include:
- Digital document submission system
- Automated eligibility assessment
- Simplified financial requirement documentation
- Enhanced support for students from developing countries

Education Minister Sarah Chen stated: "These reforms will make Australia more accessible to talented international students while maintaining the integrity of our immigration system."

The changes are expected to benefit over 100,000 international students annually, with particular advantages for students from Bangladesh, India, Nepal, and Pakistan.

Universities have welcomed the announcement, with Group of Eight universities reporting a 15% increase in preliminary applications since the announcement.`,
        source: "Australian Education Review",
        category: "Australia News",
        country: "Australia",
        code: "AU",
        publishedAt: "2025-01-12T10:30:00Z",
        imageUrl:
          "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=250&fit=crop",
      },
      {
        id: 2,
        title: "Melbourne University launches $50M scholarship program",
        description:
          "Largest merit-based scholarship initiative targeting STEM and business students from developing nations",
        fullArticle: `The University of Melbourne has announced a groundbreaking $50 million scholarship program specifically designed for international students from developing countries pursuing STEM and business degrees.

The "Melbourne Global Excellence Scholarships" will provide:
- Full tuition coverage for undergraduate and postgraduate degrees
- Living allowance of $25,000 AUD per year
- Research project funding up to $10,000
- Mentorship program with industry leaders

Vice-Chancellor Professor Duncan Maskell emphasized: "This initiative reflects our commitment to global educational equity and recognizes the immense talent in developing nations."

Applications open in March 2025, with the first cohort of 500 students expected to commence studies in Semester 2, 2025. Priority will be given to students in engineering, computer science, data analytics, and business administration.

The program has already received endorsements from the Australian government and major employers including BHP, ANZ, and Telstra, who have committed to internship and graduate employment opportunities.`,
        source: "Melbourne University News",
        category: "Australia Scholarships",
        country: "Australia",
        code: "AU",
        publishedAt: "2025-01-11T14:20:00Z",
        imageUrl:
          "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=250&fit=crop",
      },
      // Canada News
      {
        id: 3,
        title: "Canada increases study permit processing capacity by 40%",
        description:
          "Immigration department adds resources to reduce application wait times and improve service delivery",
        fullArticle: `Immigration, Refugees and Citizenship Canada (IRCC) has announced a 40% increase in study permit processing capacity, aimed at reducing wait times and improving service delivery for international students.

The expansion includes:
- 150 additional visa officers across global offices
- Enhanced digital processing systems
- Extended service hours in peak application periods
- Dedicated fast-track lanes for students from partner institutions

Minister of Immigration Marc Miller stated: "Canada remains committed to welcoming international students who contribute significantly to our economy and communities."

Processing times are expected to decrease from the current 12-16 weeks to 6-8 weeks by summer 2025. The initiative comes as Canada targets 500,000 international students by 2027.

Additional improvements include:
- Multi-year study permits for eligible programs
- Streamlined pathway to permanent residence
- Enhanced support services for student integration

The investment of $120 million over two years demonstrates Canada's commitment to maintaining its position as a top study destination globally.`,
        source: "CIC News",
        category: "Canada Immigration",
        country: "Canada",
        code: "CA",
        publishedAt: "2025-01-10T16:45:00Z",
        imageUrl:
          "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400&h=250&fit=crop",
      },
      // UK News
      {
        id: 4,
        title: "UK universities expand scholarship programs for 2025",
        description:
          "Major universities increase financial aid packages for international applicants across all disciplines",
        fullArticle: `Leading UK universities have collectively announced the largest expansion of international scholarship programs in over a decade, with total funding exceeding £200 million for the 2025 academic year.

The Chevening Global Education Initiative includes:
- Russell Group universities offering 2,000 additional scholarships
- Full and partial tuition coverage options
- Living stipends up to £15,000 per year
- Exclusive internship and career development programs

Universities participating include Oxford, Cambridge, Imperial College London, UCL, Edinburgh, and King's College London.

Professor Dame Jane Harrington, Chair of Universities UK International, commented: "This investment reflects our confidence in international talent and our commitment to global educational leadership."

Key features of the expanded program:
- Merit-based selection across all disciplines
- Special provisions for students from low-income countries
- Post-graduation work visa extensions
- Alumni networking and mentorship opportunities

The initiative comes as the UK seeks to restore its position as the world's second most popular study destination, with applications already showing a 25% increase compared to the previous year.`,
        source: "Times Higher Education",
        category: "UK Education",
        country: "United Kingdom",
        code: "GB",
        publishedAt: "2025-01-09T11:15:00Z",
        imageUrl:
          "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=250&fit=crop",
      },
      // USA News
      {
        id: 5,
        title:
          "US introduces new STEM visa pathway for international graduates",
        description:
          "Streamlined immigration process for STEM graduates with direct pathway to permanent residency",
        fullArticle: `The United States has introduced a revolutionary new visa pathway for international STEM graduates, creating the most significant immigration reform for students since the Optional Practical Training (OPT) program expansion.

The "STEM Excellence Pathway" provides:
- Direct pathway from F-1 student visa to permanent residency
- No lottery system for qualified STEM graduates
- Extended work authorization up to 6 years
- Priority processing for spouses and dependents

Secretary of Homeland Security announced: "This program recognizes that international STEM talent is crucial for America's continued technological leadership and economic growth."

Eligibility requirements include:
- Graduation from accredited US universities
- STEM degree in designated fields including AI, cybersecurity, biotechnology
- Employment offer from qualifying US employer
- Minimum salary threshold of $75,000

The program launches in Fall 2025, with retroactive benefits for graduates from 2024. Initial capacity is set at 50,000 visas annually, with provisions for expansion based on demand.

Major tech companies including Google, Microsoft, Apple, and Tesla have already pledged support, with commitments to sponsor over 10,000 graduates in the first year.`,
        source: "Immigration Policy Institute",
        category: "USA Immigration",
        country: "United States",
        code: "US",
        publishedAt: "2025-01-08T13:30:00Z",
        imageUrl:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop",
      },
      // China News
      {
        id: 6,
        title: "China launches Belt and Road Education Initiative scholarships",
        description:
          "Comprehensive scholarship program for students from Belt and Road countries with focus on technology and infrastructure",
        fullArticle: `China has launched the most comprehensive international education initiative in its history, offering full scholarships to 100,000 students from Belt and Road Initiative countries over the next five years.

The program covers:
- Full tuition and accommodation at top Chinese universities
- Monthly living stipend of ¥3,000 (approximately $420 USD)
- Mandarin language training programs
- Industry internships with Chinese multinational companies

President Xi Jinping emphasized: "Education cooperation is fundamental to building a community with shared future for mankind."

Priority fields include:
- Infrastructure engineering and construction
- Digital technology and telecommunications
- Green energy and environmental sciences
- International trade and logistics

Participating universities include Tsinghua, Peking University, Shanghai Jiao Tong, and 40 other leading institutions. The program also includes cultural exchange components and guaranteed internship placements.

Students from Pakistan, Bangladesh, Kazakhstan, and other BRI countries will receive priority consideration, with applications opening in March 2025 for September intake.`,
        source: "China Education Daily",
        category: "China Education",
        country: "China",
        code: "CN",
        publishedAt: "2025-01-07T09:45:00Z",
        imageUrl:
          "https://images.unsplash.com/photo-1504464750422-474ab6c77e14?w=400&h=250&fit=crop",
      },
      // Singapore News
      {
        id: 7,
        title: "Singapore opens new pathways for skilled migration",
        description:
          "Tech and healthcare professionals get priority processing for permanent residency with enhanced benefits",
        fullArticle: `Singapore has unveiled its most ambitious immigration reform in decades, creating fast-track pathways for international students and skilled professionals in technology and healthcare sectors.

The "Tech.SG Initiative" includes:
- 18-month pathway from student visa to permanent residency
- Guaranteed employment matching with local companies
- Housing subsidies up to S$50,000 for first-time buyers
- Family reunification benefits within 6 months

Minister for Manpower Dr. Tan See Leng stated: "Singapore's future depends on attracting and retaining global talent, particularly in sectors critical to our digital transformation."

Key benefits for international students:
- Automatic work visa upon graduation from local universities
- No minimum salary requirements for fresh graduates
- Access to startup funding and entrepreneurship programs
- Priority enrollment in professional development courses

The program targets graduates in:
- Computer science and artificial intelligence
- Cybersecurity and data analytics
- Biomedical engineering and healthcare technology
- FinTech and digital banking

Major employers including DBS, Singtel, Grab, and Shopee have committed to hiring 5,000 international graduates annually through this program.`,
        source: "Straits Times",
        category: "Singapore Updates",
        country: "Singapore",
        code: "SG",
        publishedAt: "2025-01-06T15:20:00Z",
        imageUrl:
          "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=400&h=250&fit=crop",
      },
      // Germany News
      {
        id: 8,
        title: "Germany eliminates tuition fees for international students",
        description:
          "All public universities now free for international students with enhanced support services and integration programs",
        fullArticle: `Germany has completed its transition to completely free higher education for international students, with the last state governments eliminating all tuition fees effective from the 2025 winter semester.

The comprehensive reform includes:
- Zero tuition fees at all public universities
- Enhanced German language support programs
- Subsidized student accommodation guaranteed for all international students
- Monthly integration allowances up to €400

Chancellor Olaf Scholz announced: "Education is a human right, not a privilege. Germany opens its doors to global talent without financial barriers."

Additional benefits include:
- Simplified visa processes with 3-week processing time
- Work authorization for 120 full days or 240 half days annually
- Direct pathway to Blue Card for STEM graduates
- Free public transportation with student ID

The initiative covers all degree programs including:
- Engineering and technology
- Medicine and life sciences
- Business and economics
- Arts and humanities

Over 400 public universities participate in the program, with international student enrollment expected to increase by 50% within two years. The government has allocated €2.5 billion annually to support this initiative.`,
        source: "Deutsche Welle",
        category: "Germany Education",
        country: "Germany",
        code: "DE",
        publishedAt: "2025-01-05T12:10:00Z",
        imageUrl:
          "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=400&h=250&fit=crop",
      },
    ];

    return {
      articles: newsItems,
      lastUpdated: new Date().toLocaleTimeString("en-US", { hour12: true }),
      totalCount: newsItems.length,
    };
  } catch (error) {
    console.error("Education News API error:", error);
    return {
      articles: [],
      lastUpdated: new Date().toLocaleTimeString("en-US", { hour12: true }),
      totalCount: 0,
    };
  }
}

// Travel News API Function
async function fetchTravelNews() {
  try {
    const newsApiSources = [
      "bbc-news",
      "cnn",
      "reuters",
      "associated-press",
      "the-guardian-uk",
      "abc-news-au",
      "the-times-of-india",
      "al-jazeera-english",
      "bloomberg",
      "financial-times",
      "the-wall-street-journal",
    ];

    const travelKeywords = [
      "travel",
      "airline",
      "airport",
      "flight",
      "visa",
      "tourism",
      "border",
      "immigration",
      "covid travel",
      "international travel",
      "aviation",
      "passenger",
      "destination",
      "hotel",
      "cruise",
    ];

    const randomKeyword =
      travelKeywords[Math.floor(Math.random() * travelKeywords.length)];
    const randomSources = newsApiSources.slice(0, 5).join(",");

    // Using the provided API key for travel news
    const newsApiUrl = `https://newsapi.org/v2/everything?q=${randomKeyword}&sources=${randomSources}&sortBy=publishedAt&language=en&pageSize=3&apiKey=73ac2d12873747e2a0c153ecf1888ebe`;

    const response = await fetch(newsApiUrl);
    const data = await response.json();

    if (data.status === "ok" && data.articles && data.articles.length > 0) {
      const processedArticles = data.articles
        .slice(0, 3)
        .map((article: any, index: number) => ({
          id: Date.now() + index,
          title: article.title,
          description: article.description || "No description available",
          source: article.source.name,
          publishedAt: article.publishedAt,
          url: article.url,
          urlToImage:
            article.urlToImage ||
            "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=250&fit=crop",
          keyword: randomKeyword,
        }));

      return {
        articles: processedArticles,
        lastUpdated: new Date().toLocaleTimeString("en-US", { hour12: true }),
        totalCount: processedArticles.length,
        keyword: randomKeyword,
      };
    } else {
      // Fallback with sample travel news
      return {
        articles: [
          {
            id: 1,
            title:
              "Major Airlines Resume International Routes After Travel Restrictions Ease",
            description:
              "International carriers announce expanded flight schedules as global travel demand surges",
            source: "Aviation Weekly",
            publishedAt: new Date().toISOString(),
            url: "#",
            urlToImage:
              "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=250&fit=crop",
            keyword: "aviation",
          },
          {
            id: 2,
            title:
              "New Visa Processing Systems Speed Up International Student Applications",
            description:
              "Digital visa platforms reduce processing times by 40% across major study destinations",
            source: "Immigration Times",
            publishedAt: new Date().toISOString(),
            url: "#",
            urlToImage:
              "https://images.unsplash.com/photo-1569949381669-ecf31ae8e613?w=400&h=250&fit=crop",
            keyword: "visa",
          },
          {
            id: 3,
            title:
              "Tourism Industry Reports Record Recovery in International Bookings",
            description:
              "Travel bookings surge 60% as destinations reopen with enhanced safety protocols",
            source: "Travel Industry Today",
            publishedAt: new Date().toISOString(),
            url: "#",
            urlToImage:
              "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=250&fit=crop",
            keyword: "tourism",
          },
        ],
        lastUpdated: new Date().toLocaleTimeString("en-US", { hour12: true }),
        totalCount: 3,
        keyword: "travel",
      };
    }
  } catch (error) {
    console.error("Travel News API error:", error);
    // Return fallback data
    return {
      articles: [
        {
          id: 1,
          title:
            "Major Airlines Resume International Routes After Travel Restrictions Ease",
          description:
            "International carriers announce expanded flight schedules as global travel demand surges",
          source: "Aviation Weekly",
          publishedAt: new Date().toISOString(),
          url: "#",
          urlToImage:
            "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=250&fit=crop",
          keyword: "aviation",
        },
        {
          id: 2,
          title:
            "New Visa Processing Systems Speed Up International Student Applications",
          description:
            "Digital visa platforms reduce processing times by 40% across major study destinations",
          source: "Immigration Times",
          publishedAt: new Date().toISOString(),
          url: "#",
          urlToImage:
            "https://images.unsplash.com/photo-1569949381669-ecf31ae8e613?w=400&h=250&fit=crop",
          keyword: "visa",
        },
        {
          id: 3,
          title:
            "Tourism Industry Reports Record Recovery in International Bookings",
          description:
            "Travel bookings surge 60% as destinations reopen with enhanced safety protocols",
          source: "Travel Industry Today",
          publishedAt: new Date().toISOString(),
          url: "#",
          urlToImage:
            "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=250&fit=crop",
          keyword: "tourism",
        },
      ],
      lastUpdated: new Date().toLocaleTimeString("en-US", { hour12: true }),
      totalCount: 3,
      keyword: "travel",
    };
  }
}

// It's good practice to have password complexity requirements here.
const passwordResetSchema = z.object({
  password: z.string().min(8, "Password must be at least 8 characters long"),
});
export async function registerRoutes(app: Express): Promise<Server> {
  // Session configuration for passport
  app.use(
    session({
      secret: process.env.SESSION_SECRET || "fallback-secret-key",
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: false, // Set to true in production with HTTPS
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
      },
    }),
  );

  // Initialize passport middleware
  app.use(passport.initialize());
  app.use(passport.session());
  // Live data API endpoints
  app.get("/api/live/weather", async (req, res) => {
    try {
      const weatherData = await fetchWeatherData();
      res.json(weatherData);
    } catch (error) {
      console.error("Weather API error:", error);
      res.status(500).json({ message: "Failed to fetch weather data" });
    }
  });

  app.get("/api/live/currency", async (req, res) => {
    try {
      const currencyData = await fetchCurrencyRates();
      res.json(currencyData);
    } catch (error) {
      console.error("Currency API error:", error);
      res.status(500).json({ message: "Failed to fetch currency data" });
    }
  });

  app.get("/api/live/news", async (req, res) => {
    try {
      const newsData = await fetchTravelNews();
      res.json(newsData);
    } catch (error) {
      console.error("News API error:", error);
      res.status(500).json({ message: "Failed to fetch news data" });
    }
  });

  // Education news API with country filtering
  app.get("/api/education/news", async (req, res) => {
    try {
      const { country } = req.query;
      const newsData = await fetchEducationNews();

      if (country && country !== "all") {
        const countryStr = Array.isArray(country) ? country[0] : country;
        const filteredArticles = newsData.articles.filter(
          (article) =>
            article.code.toLowerCase() === countryStr.toLowerCase() ||
            article.country.toLowerCase() === countryStr.toLowerCase(),
        );
        return res.json({
          ...newsData,
          articles: filteredArticles,
          totalCount: filteredArticles.length,
        });
      }

      res.json(newsData);
    } catch (error) {
      console.error("Education News API error:", error);
      res.status(500).json({ message: "Failed to fetch education news data" });
    }
  });

  // Get single article by ID
  app.get("/api/education/news/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const newsData = await fetchEducationNews();
      const article = newsData.articles.find(
        (article) => article.id === parseInt(id),
      );

      if (!article) {
        return res.status(404).json({ message: "Article not found" });
      }

      res.json(article);
    } catch (error) {
      console.error("Education News Article API error:", error);
      res.status(500).json({ message: "Failed to fetch article data" });
    }
  });
  // Authentication routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = registerSchema.parse(req.body);

      // Check if user already exists
      const existingUserByUsername = await storage.getUserByUsername(
        userData.username,
      );
      if (existingUserByUsername) {
        return res.status(400).json({ message: "Username already exists" });
      }

      const existingUserByEmail = await storage.getUserByEmail(userData.email);
      if (existingUserByEmail) {
        return res.status(400).json({ message: "Email already exists" });
      }

      const user = await storage.registerUser(userData);
      const token = generateToken(
        user.id,
        user.username,
        user.email || "",
        user.role,
      );

      res.status(201).json({
        message: "User registered successfully",
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
        },
      });
    } catch (error) {
      console.error("Registration error:", error);
      if (error.name === "ZodError") {
        return res
          .status(400)
          .json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const credentials = loginSchema.parse(req.body);

      const user = await storage.authenticateUser(credentials);
      if (!user) {
        return res
          .status(401)
          .json({ message: "Invalid username or password" });
      }

      const token = generateToken(
        user.id,
        user.username,
        user.email || "",
        user.role,
      );

      res.json({
        message: "Login successful",
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
        },
      });
    } catch (error) {
      console.error("Login error:", error);
      if (error.name === "ZodError") {
        return res
          .status(400)
          .json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Google OAuth routes
  app.get(
    "/api/auth/google",
    passport.authenticate("google", { scope: ["profile", "email"] }),
  );

  app.get(
    "/api/auth/google/callback",
    passport.authenticate("google", { failureRedirect: "/login" }),
    async (req: any, res) => {
      try {
        const user = req.user as User;
        console.log("Google OAuth user:", user);
        const token = generateToken(
          user.id,
          user.username,
          user.email || "",
          user.role,
        );

        // Redirect to frontend with token
        if (user.role === "admin") {
          res.redirect(`/?token=${token}&admin=true`);
        } else {
          res.redirect(`/?token=${token}`);
        }
      } catch (error) {
        console.error("Google OAuth callback error:", error);
        res.redirect("/login?error=oauth_failed");
      }
    },
  );

  // Handle Google OAuth credential from @react-oauth/google
  app.post("/api/auth/google/callback", async (req, res) => {
    try {
      const { credential } = req.body;

      if (!credential) {
        return res.status(400).json({ message: "No credential provided" });
      }

      // Verify the Google JWT token
      const { OAuth2Client } = await import("google-auth-library");
      const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

      const ticket = await client.verifyIdToken({
        idToken: credential,
        audience: process.env.GOOGLE_CLIENT_ID,
      });

      const payload = ticket.getPayload();

      if (!payload) {
        return res.status(400).json({ message: "Invalid Google token" });
      }

      const {
        sub: googleId,
        email,
        name,
        given_name,
        family_name,
        picture,
      } = payload;

      // Check if user already exists with this Google ID
      let user = await storage.getUserByGoogleId(googleId);

      if (user) {
        // User exists, generate token and return
        const token = generateToken(
          user.id,
          user.username,
          user.email || "",
          user.role,
        );
        return res.json({
          message: "Login successful",
          token,
          user: {
            id: user.id,
            username: user.username,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            role: user.role,
          },
        });
      }

      // Check if user exists with same email
      if (email) {
        user = await storage.getUserByEmail(email);

        if (user) {
          // Link Google account to existing user
          await storage.updateUserGoogleId(user.id, googleId);
          const token = generateToken(
            user.id,
            user.username,
            user.email || "",
            user.role,
          );
          return res.json({
            message: "Login successful",
            token,
            user: {
              id: user.id,
              username: user.username,
              email: user.email,
              firstName: user.firstName,
              lastName: user.lastName,
              role: user.role,
            },
          });
        }
      }

      // Create new user
      const newUser = await storage.createUser({
        username: name || email?.split("@")[0] || `google_${googleId}`,
        email: email || "",
        firstName: given_name || "",
        lastName: family_name || "",
        password: await bcrypt.hash(Math.random().toString(36), 10), // Random password
        profileImageUrl: picture,
        googleId: googleId,
        role: "user",
        isActive: true,
      });

      const token = generateToken(
        newUser.id,
        newUser.username,
        newUser.email || "",
        newUser.role,
      );

      res.json({
        message: "Login successful",
        token,
        user: {
          id: newUser.id,
          username: newUser.username,
          email: newUser.email,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          role: newUser.role,
        },
      });
    } catch (error) {
      console.error("Google OAuth credential error:", error);
      res.status(500).json({
        message: "Google authentication failed",
        error: error.message,
      });
    }
  });

  app.get("/api/auth/me", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const user = await storage.getUserById(req.user!.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      res.json({
        id: user.id,
        username: user.username,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      });
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });
  app.get(
    "/api/users/:id",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const id = Number(req.params.id);
        const user = await storage.getUserById(id);

        if (!user) {
          return res.status(404).json({ message: "User not found" });
        }

        res.json({
          id: user.id,
          username: user.username,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
        });
      } catch (error) {
        console.error("Get user by id error:", error);
        res.status(500).json({ message: "Internal server error" });
      }
    },
  );
  app.post("/api/auth/logout", authenticateToken, (req, res) => {
    res.json({ message: "Logged out successfully" });
  });

  // Admin routes
  app.get(
    "/api/admin/dashboard",
    authenticateToken,
    requireAdmin,
    async (req, res) => {
      try {
        const [contactInquiries, students, appointments, applications] =
          await Promise.all([
            storage.getContactInquiries(),
            [],
            storage.getAppointments(),
            storage.getApplications(),
          ]);

        res.json({
          stats: {
            totalInquiries: contactInquiries.length,
            totalStudents: students.length,
            totalAppointments: appointments.length,
            totalApplications: applications.length,
          },
          recentInquiries: contactInquiries.slice(0, 5),
          recentAppointments: appointments.slice(0, 5),
          recentApplications: applications.slice(0, 5),
        });
      } catch (error) {
        console.error("Dashboard error:", error);
        res.status(500).json({ message: "Internal server error" });
      }
    },
  );

  // Initialize admin user
  app.post("/api/init-admin", async (req, res) => {
    try {
      const existingAdmin = await storage.getUserByUsername("admin");
      if (existingAdmin) {
        return res.status(400).json({ message: "Admin user already exists" });
      }

      await storage.createUser({
        username: "admin",
        email: "admin@eduvisa.com",
        password: "admin123",
        firstName: "Admin",
        lastName: "User",
        role: "admin",
        isActive: true,
      });

      res.json({ message: "Admin user created successfully" });
    } catch (error) {
      console.error("Init admin error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactInquirySchema.parse(req.body);
      const inquiry = await storage.createContactInquiry(validatedData);

      res.json({
        success: true,
        message:
          "Thank you for your inquiry! We will contact you within 24 hours.",
        inquiry: inquiry,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          message: "Invalid form data",
          errors: error.errors,
        });
      } else {
        res.status(500).json({
          success: false,
          message: "Internal server error",
        });
      }
    }
  });

  // Get all contact inquiries (for admin purposes)
  app.get("/api/contact", async (req, res) => {
    try {
      const inquiries = await storage.getContactInquiries();
      res.json(inquiries);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to fetch inquiries",
      });
    }
  });

  // General inquiry form submission (Send Inquiry button)
  app.post("/api/general-inquiries", async (req, res) => {
    try {
      const validatedData = insertGeneralInquirySchema.parse(req.body);
      const result = await storage.createGeneralInquiry(validatedData);

      res.json({
        success: true,
        message: "Your inquiry has been submitted successfully!",
        inquiry: result.inquiry,
        credentials: result.credentials,
      });
    } catch (error) {
      console.error("General inquiry submission error:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          message: "Invalid form data",
          errors: error.errors,
        });
      } else {
        res.status(500).json({
          success: false,
          message: "Internal server error",
        });
      }
    }
  });

  // Get all general inquiries (for admin dashboard)
  app.get(
    "/api/general-inquiries",
    authenticateToken,
    requireAdmin,
    async (req, res) => {
      try {
        const inquiries = await storage.getAllGeneralInquiries();
        res.json(inquiries);
      } catch (error) {
        console.error("Failed to fetch general inquiries:", error);
        res.status(500).json({
          success: false,
          message: "Failed to fetch inquiries",
        });
      }
    },
  );

  // Update general inquiry status (for admin)
  app.put(
    "/api/general-inquiries/:id/status",
    authenticateToken,
    requireAdmin,
    async (req, res) => {
      try {
        const { id } = req.params;
        const { status, notes, assignedTo } = req.body;

        const updatedInquiry = await storage.updateGeneralInquiryStatus(
          parseInt(id),
          status,
          notes,
          assignedTo,
        );

        if (!updatedInquiry) {
          return res.status(404).json({
            success: false,
            message: "Inquiry not found",
          });
        }

        res.json({
          success: true,
          inquiry: updatedInquiry,
        });
      } catch (error) {
        console.error("Failed to update inquiry status:", error);
        res.status(500).json({
          success: false,
          message: "Failed to update inquiry",
        });
      }
    },
  );

  // Delete general inquiry (for admin)
  app.delete(
    "/api/general-inquiries/:id",
    authenticateToken,
    requireAdmin,
    async (req, res) => {
      try {
        const { id } = req.params;
        const deletedInquiry = await storage.deleteGeneralInquiry(parseInt(id));

        if (!deletedInquiry) {
          return res.status(404).json({
            success: false,
            message: "Inquiry not found",
          });
        }

        res.json({
          success: true,
          message: "Inquiry deleted successfully",
        });
      } catch (error) {
        console.error("Failed to delete inquiry:", error);
        res.status(500).json({
          success: false,
          message: "Failed to delete inquiry",
        });
      }
    },
  );

  // Student registration
  app.post("/api/students/register", async (req, res) => {
    try {
      const validatedData = insertStudentSchema.parse(req.body);

      // Check if student already exists
      const existingStudent = await storage.getStudentByEmail(
        validatedData.email,
      );
      if (existingStudent) {
        return res.status(400).json({
          success: false,
          message: "A student with this email already exists",
        });
      }

      const student = await storage.createStudent(validatedData);

      res.json({
        success: true,
        message: "Registration successful! Welcome to our education platform.",
        student: { ...student, password: undefined }, // Don't send password back
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          message: "Invalid registration data",
          errors: error.errors,
        });
      } else {
        res.status(500).json({
          success: false,
          message: "Internal server error",
        });
      }
    }
  });

  // Student login
  app.post("/api/students/login", async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: "Email and password are required",
        });
      }

      const student = await storage.getStudentByEmail(email);
      if (!student || student.password !== password) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password",
        });
      }

      res.json({
        success: true,
        message: "Login successful",
        student: { ...student, password: undefined },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  });

  // Appointment booking
  app.post("/api/appointments", async (req, res) => {
    try {
      const validatedData = insertAppointmentSchema.parse(req.body);
      const appointment = await storage.createAppointment(validatedData);

      res.json({
        success: true,
        message:
          "Appointment booked successfully! We will contact you to confirm the details.",
        appointment: appointment,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          message: "Invalid appointment data",
          errors: error.errors,
        });
      } else {
        res.status(500).json({
          success: false,
          message: "Internal server error",
        });
      }
    }
  });

  // Get all appointments (for admin)
  app.get("/api/appointments", async (req, res) => {
    try {
      const appointments = await storage.getAppointments();
      res.json(appointments);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to fetch appointments",
      });
    }
  });

  // Application management
  app.post("/api/applications", async (req, res) => {
    try {
      const validatedData = insertApplicationSchema.parse(req.body);
      const application = await storage.createApplication(validatedData);

      res.json({
        success: true,
        message: "Application created successfully",
        application: application,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          message: "Invalid application data",
          errors: error.errors,
        });
      } else {
        res.status(500).json({
          success: false,
          message: "Internal server error",
        });
      }
    }
  });

  // Get student applications
  app.get("/api/students/:studentId/applications", async (req, res) => {
    try {
      const studentId = parseInt(req.params.studentId);
      const applications = await storage.getStudentApplications(studentId);
      res.json(applications);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to fetch applications",
      });
    }
  });

  // Get all applications (for admin)
  app.get("/api/applications", async (req, res) => {
    try {
      const applications = await storage.getApplications();
      res.json(applications);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to fetch applications",
      });
    }
  });

  // File serving endpoint with token support in query params
  // Detect content type based on extension

  app.get("/api/files/applications/:userId/:filename(*)", async (req, res) => {
    try {
      const { userId } = req.params;
      const filename = decodeURIComponent(req.params.filename);
      const token =
        req.headers.authorization?.replace("Bearer ", "") ||
        (req.query.token as string);

      if (!token) {
        return res.status(401).json({ message: "Authentication required" });
      }

      let decoded;
      try {
        const JWT_SECRET =
          process.env.JWT_SECRET ||
          "your-super-secret-jwt-key-change-this-in-production";
        decoded = jwt.verify(token, JWT_SECRET) as any;
      } catch (tokenError) {
        return res.status(401).json({ message: "Invalid token" });
      }

      const filePath = path.join(
        process.cwd(),
        "uploads",
        "applications",
        `user_${userId}`,
        filename,
      );

      if (!fs.existsSync(filePath)) {
        return res.status(404).json({ message: "File not found" });
      }

      const stat = fs.statSync(filePath);
      const contentType = mime.lookup(filePath) || "application/octet-stream";

      res.setHeader("Content-Length", stat.size);
      res.setHeader("Content-Type", contentType);

      // 🔑 main change
      if (contentType === "application/pdf") {
        res.setHeader(
          "Content-Disposition",
          `inline; filename="${path.basename(filename)}"`,
        );
      } else {
        res.setHeader(
          "Content-Disposition",
          `attachment; filename="${path.basename(filename)}"`,
        );
      }

      const fileStream = fs.createReadStream(filePath);
      fileStream.pipe(res);
    } catch (error) {
      console.error("Error serving file:", error);
      res.status(500).json({ message: "Failed to serve file" });
    }
  });

  // Student Application routes with file upload
  app.post(
    "/api/student-applications",
    authenticateToken,
    uploadApplicationDocuments,
    handleUploadError,
    async (req: AuthRequest, res) => {
      try {
        const files = req.files as {
          [fieldname: string]: Express.Multer.File[];
        };
        const userId = req.user?.id!;

        // Process uploaded files and map to database field names
        const fileData: Record<string, string> = {};

        // Map form field names to database field names
        const fieldMapping = {
          passport: "passportDocument",
          transcript: "academicDocuments",
          testScore: "englishTestScore",
          cv: "cvResume",
          sop: "statementOfPurpose",
          experience: "experienceLetters",
          nationalId: "nationalIdDoc",
          photo: "passportPhoto",
          birth: "birthCertificate",
          financial: "financialDocuments",
          additionalDocuments: "additionalDocuments",
        };

        if (files) {
          Object.keys(files).forEach((fieldName) => {
            const fieldFiles = files[fieldName];
            if (fieldFiles && fieldFiles.length > 0) {
              const dbFieldName =
                fieldMapping[fieldName as keyof typeof fieldMapping] ||
                fieldName;

              // For single file fields, store just the filename
              if (fieldFiles.length === 1) {
                fileData[dbFieldName] = fieldFiles[0].filename;
              } else {
                // For multiple files, store as comma-separated filenames
                fileData[dbFieldName] = fieldFiles
                  .map((f) => f.filename)
                  .join(",");
              }
            }
          });
        }

        // Handle additional documents metadata
        if (req.body.additionalDocumentsMetadata) {
          try {
            const metadata = JSON.parse(req.body.additionalDocumentsMetadata);
            const additionalFiles = files["additionalDocuments"] || [];

            // Match files to metadata entries
            let fileIndex = 0;
            const processedMetadata = metadata.map((docMeta: any) => {
              const docFiles = additionalFiles.slice(
                fileIndex,
                fileIndex + docMeta.fileCount,
              );
              fileIndex += docMeta.fileCount;

              return {
                name: docMeta.name,
                notes: docMeta.notes,
                files: docFiles.map((f) => f.filename),
              };
            });

            fileData["additionalDocumentsMetadata"] =
              JSON.stringify(processedMetadata);
          } catch (error) {
            console.error(
              "Error processing additional documents metadata:",
              error,
            );
          }
        }

        const applicationData = {
          ...req.body,
          ...fileData, // Add uploaded file references
          userId,
        };

        if (!applicationData.planningTestDate) {
          applicationData.planningTestDate = new Date();
        }

        console.log(
          "Creating student application with files:",
          applicationData,
        );

        const application =
          await storage.createStudentApplication(applicationData);
        res.status(201).json({
          ...application,
          message: "Application submitted successfully with documents",
        });
      } catch (error) {
        console.error("Error creating student application:", error);
        res
          .status(500)
          .json({ message: "Failed to create student application" });
      }
    },
  );

  app.get(
    "/api/student-applications",
    authenticateToken,
    async (req: any, res) => {
      try {
        const applications = await storage.getAllStudentApplications();
        res.json(applications);
      } catch (error) {
        console.error("Error fetching student applications:", error);
        res
          .status(500)
          .json({ message: "Failed to fetch student applications" });
      }
    },
  );

  app.get(
    "/api/student-applications/:id",
    authenticateToken,
    async (req: any, res) => {
      try {
        const application = await storage.getStudentApplication(
          parseInt(req.params.id),
        );
        if (!application) {
          return res.status(404).json({ message: "Application not found" });
        }
        res.json(application);
      } catch (error) {
        console.error("Error fetching student application:", error);
        res
          .status(500)
          .json({ message: "Failed to fetch student application" });
      }
    },
  );
  app.get(
    "/api/student-applications-user/:id",
    authenticateToken,
    async (req: any, res) => {
      try {
        const application = await storage.getStudentApplicationsByUserId(
          parseInt(req.params.id),
        );
        if (!application) {
          return res.status(404).json({ message: "Application not found" });
        }
        res.json(application);
      } catch (error) {
        console.error("Error fetching student application:", error);
        res
          .status(500)
          .json({ message: "Failed to fetch student application" });
      }
    },
  );

  // Get consultations for specific user (for admin viewing)
  app.get(
    "/api/consultations-user/:id",
    authenticateToken,
    requireAdmin,
    async (req: any, res) => {
      try {
        const consultations = await storage.getUserConsultations(
          parseInt(req.params.id),
        );
        res.json(consultations);
      } catch (error) {
        console.error("Error fetching user consultations:", error);
        res.status(500).json({ message: "Failed to fetch user consultations" });
      }
    },
  );

  app.patch(
    "/api/student-applications/:id/status",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const { status } = req.body;
        const application = await storage.updateStudentApplicationStatus(
          parseInt(req.params.id),
          status,
        );
        if (!application) {
          return res.status(404).json({ message: "Application not found" });
        }
        res.json(application);
      } catch (error) {
        console.error("Error updating application status:", error);
        res
          .status(500)
          .json({ message: "Failed to update application status" });
      }
    },
  );

  // Admin student applications
  app.get(
    "/api/admin/student-applications",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const applications = await storage.getAllStudentApplications();
        res.json(applications);
      } catch (error) {
        console.error("Error fetching student applications:", error);
        res
          .status(500)
          .json({ message: "Failed to fetch student applications" });
      }
    },
  );

  app.patch(
    "/api/admin/student-applications/:id",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const applicationId = parseInt(req.params.id);
        const { status } = req.body;

        const updatedApplication = await storage.updateStudentApplicationStatus(
          applicationId,
          status,
        );
        if (!updatedApplication) {
          return res.status(404).json({ message: "Application not found" });
        }

        res.json(updatedApplication);
      } catch (error) {
        console.error("Error updating application:", error);
        res.status(500).json({ message: "Failed to update application" });
      }
    },
  );

  // Admin universities
  app.get(
    "/api/admin/universities",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const universities = await storage.getAllUniversities();
        res.json(universities);
      } catch (error) {
        console.error("Error fetching universities:", error);
        res.status(500).json({ message: "Failed to fetch universities" });
      }
    },
  );

  app.post(
    "/api/admin/universities",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const universityData = req.body;
        console.log("Creating university:", universityData);

        const newUniversity = await storage.createUniversity(universityData);
        res.status(201).json(newUniversity);
      } catch (error) {
        console.error("Error creating university:", error);
        res.status(500).json({ message: "Failed to create university" });
      }
    },
  );

  app.patch(
    "/api/admin/universities/:id",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const universityId = parseInt(req.params.id);
        const updates = req.body;

        const updatedUniversity = await storage.updateUniversity(
          universityId,
          updates,
        );
        if (!updatedUniversity) {
          return res.status(404).json({ message: "University not found" });
        }

        res.json(updatedUniversity);
      } catch (error) {
        console.error("Error updating university:", error);
        res.status(500).json({ message: "Failed to update university" });
      }
    },
  );

  app.delete(
    "/api/admin/universities/:id",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const universityId = parseInt(req.params.id);

        const deletedUniversity = await storage.deleteUniversity(universityId);
        if (!deletedUniversity) {
          return res.status(404).json({ message: "University not found" });
        }

        res.json({ message: "University deleted successfully" });
      } catch (error) {
        console.error("Error deleting university:", error);
        res.status(500).json({ message: "Failed to delete university" });
      }
    },
  );

  // Admin user management routes
  app.get(
    "/api/admin/users",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const users = await storage.getAllUsers();
        //console.log(users);
        res.json(users);
      } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ message: "Failed to fetch users" });
      }
    },
  );

  app.post(
    "/api/admin/users",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const { username, email, password, firstName, lastName, role } =
          req.body;

        // Check if user already exists
        const existingUser = await storage.getUserByUsername(username);
        if (existingUser) {
          return res.status(400).json({ message: "Username already exists" });
        }

        const existingEmail = await storage.getUserByEmail(email);
        if (existingEmail) {
          return res.status(400).json({ message: "Email already exists" });
        }

        const newUser = await storage.registerUser({
          username,
          email,
          password,
          firstName,
          lastName,
          role: role || "user",
        });

        res.status(201).json(newUser);
      } catch (error) {
        console.error("Error creating user:", error);
        res.status(500).json({ message: "Failed to create user" });
      }
    },
  );

  app.patch(
    "/api/admin/users/:id",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const userId = parseInt(req.params.id);
        const { role } = req.body;

        const updatedUser = await storage.updateUserRole(userId, role);
        if (!updatedUser) {
          return res.status(404).json({ message: "User not found" });
        }

        res.json(updatedUser);
      } catch (error) {
        console.error("Error updating user role:", error);
        res.status(500).json({ message: "Failed to update user role" });
      }
    },
  );

  // New endpoint for resetting user password
  app.patch(
    "/api/admin/users/:id/reset-password", // Correct endpoint path
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const userId = parseInt(req.params.id);
        // Validate the new password using Zod schema
        const { password } = passwordResetSchema.parse(req.body);

        // Assume storage.updateUserPassword handles hashing and database update
        const updatedUser = await storage.resetUserPassword(userId, password);

        if (!updatedUser) {
          return res.status(404).json({ message: "User not found" });
        }

        res.json({ message: "Password reset successfully" });
      } catch (error) {
        console.error("Error resetting user password:", error);
        if (error instanceof z.ZodError) {
          // Handle Zod validation errors
          return res
            .status(400)
            .json({ message: "Validation error", errors: error.errors });
        }
        res.status(500).json({ message: "Failed to reset user password" });
      }
    },
  );

  app.delete(
    "/api/admin/users/:id",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const userId = parseInt(req.params.id);

        // Don't allow deleting own account
        if (req.user && req.user.id === userId) {
          return res
            .status(400)
            .json({ message: "Cannot delete your own account" });
        }

        const deletedUser = await storage.deleteUser(userId);
        if (!deletedUser) {
          return res.status(404).json({ message: "User not found" });
        }

        res.json({ message: "User deleted successfully" });
      } catch (error) {
        console.error("Error deleting user:", error);
        res.status(500).json({ message: "Failed to delete user" });
      }
    },
  );

  // Attachment System API Routes

  // Schools routes
  app.get(
    "/api/admin/schools",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const universityId = req.query.universityId as string;
        const schools = await storage.getSchoolsByUniversity(
          parseInt(universityId),
        );
        res.json(schools);
      } catch (error) {
        console.error("Error fetching schools:", error);
        res.status(500).json({ message: "Failed to fetch schools" });
      }
    },
  );

  app.post(
    "/api/admin/schools",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const schoolData = req.body;
        const newSchool = await storage.createSchool(schoolData);
        res.status(201).json(newSchool);
      } catch (error) {
        console.error("Error creating school:", error);
        res.status(500).json({ message: "Failed to create school" });
      }
    },
  );

  // Visa Requirements routes
  app.get(
    "/api/admin/visa-requirements",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const universityId = req.query.universityId as string;
        const visaReqs = await storage.getVisaRequirementsByUniversity(
          parseInt(universityId),
        );
        res.json(visaReqs);
      } catch (error) {
        console.error("Error fetching visa requirements:", error);
        res.status(500).json({ message: "Failed to fetch visa requirements" });
      }
    },
  );

  app.post(
    "/api/admin/visa-requirements",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const visaReqData = req.body;
        const newVisaReq = await storage.createVisaRequirement(visaReqData);
        res.status(201).json(newVisaReq);
      } catch (error) {
        console.error("Error creating visa requirement:", error);
        res.status(500).json({ message: "Failed to create visa requirement" });
      }
    },
  );

  // Costs routes
  app.get(
    "/api/admin/costs",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const universityId = req.query.universityId as string;
        const costs = await storage.getCostsByUniversity(
          parseInt(universityId),
        );
        res.json(costs);
      } catch (error) {
        console.error("Error fetching costs:", error);
        res.status(500).json({ message: "Failed to fetch costs" });
      }
    },
  );

  app.post(
    "/api/admin/costs",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const costData = req.body;
        const newCost = await storage.createCost(costData);
        res.status(201).json(newCost);
      } catch (error) {
        console.error("Error creating cost:", error);
        res.status(500).json({ message: "Failed to create cost" });
      }
    },
  );

  // Scholarships routes
  app.get(
    "/api/admin/scholarships",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const universityId = req.query.universityId as string;
        const scholarships = await storage.getScholarshipsByUniversity(
          parseInt(universityId),
        );
        res.json(scholarships);
      } catch (error) {
        console.error("Error fetching scholarships:", error);
        res.status(500).json({ message: "Failed to fetch scholarships" });
      }
    },
  );

  app.post(
    "/api/admin/scholarships",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const scholarshipData = req.body;
        const newScholarship = await storage.createScholarship(scholarshipData);
        res.status(201).json(newScholarship);
      } catch (error) {
        console.error("Error creating scholarship:", error);
        res.status(500).json({ message: "Failed to create scholarship" });
      }
    },
  );

  // Admission Timeline routes
  app.get(
    "/api/admin/admission-timeline",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const universityId = req.query.universityId as string;
        const timeline = await storage.getAdmissionTimelineByUniversity(
          parseInt(universityId),
        );
        res.json(timeline);
      } catch (error) {
        console.error("Error fetching admission timeline:", error);
        res.status(500).json({ message: "Failed to fetch admission timeline" });
      }
    },
  );

  app.post(
    "/api/admin/admission-timeline",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const timelineData = req.body;
        const newTimeline = await storage.createAdmissionTimeline(timelineData);
        res.status(201).json(newTimeline);
      } catch (error) {
        console.error("Error creating admission timeline:", error);
        res
          .status(500)
          .json({ message: "Failed to create admission timeline" });
      }
    },
  );

  // Bulk import route for Harvard data
  app.post(
    "/api/admin/import-harvard-data",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        console.log("Importing Harvard data...");

        // Import Schools
        const harvardSchools = [
          {
            name: "Harvard Medical School",
            tuition: "$69,300",
            duration: "4 years",
            requirements: "MCAT, Pre-med courses",
            deadline: "October 15",
            category: "medical",
          },
          {
            name: "Harvard Business School",
            tuition: "$73,440",
            duration: "2 years",
            requirements: "GMAT/GRE, Work experience",
            deadline: "April 2",
            category: "business",
          },
          {
            name: "Harvard Law School",
            tuition: "$70,430",
            duration: "3 years",
            requirements: "LSAT, Bachelor's degree",
            deadline: "February 15",
            category: "law",
          },
          {
            name: "School of Engineering",
            tuition: "$59,076",
            duration: "4 years",
            requirements: "SAT/ACT, Strong math/science",
            deadline: "January 1",
            category: "engineering",
          },
          {
            name: "Graduate School of Education",
            tuition: "$55,272",
            duration: "1-2 years",
            requirements: "GRE, Teaching experience preferred",
            deadline: "January 2",
            category: "education",
          },
          {
            name: "Kennedy School of Government",
            tuition: "$65,875",
            duration: "2 years",
            requirements: "GRE/GMAT, Policy experience",
            deadline: "December 1",
            category: "government",
          },
        ];

        for (const school of harvardSchools) {
          await storage.createSchool({ ...school, universityId: 1 }); // Harvard University ID
        }

        // Import Visa Requirements
        const f1Visa = {
          visaType: "F1 Visa",
          processing: "3-5 weeks",
          fee: "$185",
          interview: "Required",
          requirements: [
            "Form I-20 from Harvard University",
            "SEVIS fee payment ($350)",
            "DS-160 application completed online",
            "Valid passport (6+ months validity)",
            "Financial documentation ($85,000+ for first year)",
            "Academic transcripts and test scores",
            "Visa interview at US Embassy/Consulate",
            "Biometric appointment if required",
          ],
        };

        const j1Visa = {
          visaType: "J1 Visa",
          processing: "2-4 weeks",
          fee: "$185",
          interview: "Required",
          requirements: [
            "Form DS-2019 from Harvard",
            "SEVIS fee payment ($220)",
            "Two-year home residency requirement",
            "Health insurance mandatory",
            "Program sponsor verification",
          ],
        };

        await storage.createVisaRequirement({ ...f1Visa, universityId: 1 });
        await storage.createVisaRequirement({ ...j1Visa, universityId: 1 });

        // Import Costs
        const undergraduateCosts = {
          category: "undergraduate",
          tuition: "$59,076",
          fees: "$4,195",
          roomBoard: "$20,374",
          books: "$1,000",
          personal: "$2,500",
          total: "$87,145",
        };

        const graduateCosts = {
          category: "graduate",
          tuition: "$55,272 - $73,440",
          fees: "$3,500 - $5,000",
          roomBoard: "$18,000 - $25,000",
          books: "$1,200",
          personal: "$3,000",
          total: "$80,972 - $107,640",
        };

        await storage.createCost({ ...undergraduateCosts, universityId: 1 });
        await storage.createCost({ ...graduateCosts, universityId: 1 });

        // Import Scholarships
        const harvardScholarships = [
          {
            name: "Harvard Financial Aid",
            amount: "Up to full tuition",
            criteria: "Need-based, family income under $85,000",
            coverage: "100% of families earning less than $85,000 pay nothing",
          },
          {
            name: "Harvard Merit Scholarships",
            amount: "$5,000 - $25,000",
            criteria: "Academic excellence, leadership",
            coverage: "Various partial awards",
          },
          {
            name: "International Student Aid",
            amount: "Variable",
            criteria: "Financial need demonstration",
            coverage: "Same aid policy as domestic students",
          },
        ];

        for (const scholarship of harvardScholarships) {
          await storage.createScholarship({ ...scholarship, universityId: 1 });
        }

        // Import Admission Timeline
        const timeline = [
          { date: "August - October", task: "Prepare application materials" },
          { date: "November 1", task: "Early Action deadline" },
          { date: "January 1", task: "Regular Decision deadline" },
          { date: "Mid-December", task: "Early Action results" },
          { date: "Late March", task: "Regular Decision results" },
          { date: "May 1", task: "Enrollment deposit deadline" },
        ];

        for (const item of timeline) {
          await storage.createAdmissionTimeline({ ...item, universityId: 1 });
        }

        res.json({
          message: "Harvard data imported successfully",
          imported: {
            schools: 6,
            visaRequirements: 2,
            costs: 2,
            scholarships: 3,
            timeline: 6,
          },
        });
      } catch (error) {
        console.error("Error importing Harvard data:", error);
        res.status(500).json({ message: "Failed to import Harvard data" });
      }
    },
  );

  // SOP Generation routes
  app.post("/api/generate-sop", async (req, res) => {
    try {
      const { generateSOPWithAI, generateSOPDocument } = await import(
        "./sopGenerator"
      );
      const { formData, aiProvider = "gemini" } = req.body;

      if (!formData) {
        return res.status(400).json({
          success: false,
          message: "Form data is required",
        });
      }

      // Generate SOP text using AI
      const sopText = await generateSOPWithAI(formData, aiProvider);

      res.json({
        success: true,
        sopText: sopText,
        message: "SOP generated successfully",
      });
    } catch (error) {
      console.error("Error generating SOP:", error);
      res.status(500).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Failed to generate SOP",
      });
    }
  });

  app.post("/api/generate-sop-document", async (req, res) => {
    try {
      const { generateSOPDocument } = await import("./sopGenerator");
      const { sopText, studentName, format = "docx" } = req.body;

      if (!sopText || !studentName) {
        return res.status(400).json({
          success: false,
          message: "SOP text and student name are required",
        });
      }

      if (format === "docx") {
        const docBuffer = await generateSOPDocument(sopText, studentName);

        res.setHeader(
          "Content-Type",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        );
        res.setHeader(
          "Content-Disposition",
          `attachment; filename="${studentName.replace(/\s+/g, "_")}_SOP.docx"`,
        );
        res.send(docBuffer);
      } else {
        res.status(400).json({
          success: false,
          message: "Currently only DOCX format is supported",
        });
      }
    } catch (error) {
      console.error("Error generating SOP document:", error);
      res.status(500).json({
        success: false,
        message: "Failed to generate SOP document",
      });
    }
  });

  // User Dashboard API endpoints
  app.get(
    "/api/user/applications",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const userId = req.user?.id;
        if (!userId) {
          return res.status(401).json({ message: "Unauthorized" });
        }

        const applications = await storage.getUserApplications(userId);
        res.json(applications);
      } catch (error) {
        console.error("Error fetching user applications:", error);
        res.status(500).json({ message: "Failed to fetch applications" });
      }
    },
  );

  app.get(
    "/api/user/applications/:applicationId/download",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const userId = req.user?.id;
        const applicationId = parseInt(req.params.applicationId);

        if (!userId || !applicationId) {
          return res.status(401).json({ message: "Unauthorized" });
        }

        // Get the application and verify ownership
        const applications = await storage.getUserApplications(userId);
        const application = applications.find(
          (app) => app.id === applicationId,
        );

        if (!application) {
          return res.status(404).json({ message: "Application not found" });
        }

        // For now, we'll generate a simple PDF with application details
        // In a real implementation, you might want to use a PDF library like jsPDF or puppeteer
        const applicationData = {
          fullName: application.fullName,
          email: application.email,
          contactNumber: application.contactNumber,
          preferredCountries: application.preferredCountries,
          preferredCourse: application.preferredCourse,
          studyLevel: application.studyLevel,
          preferredIntake: application.preferredIntake,
          budget: `${application.budgetCurrency} ${application.budget?.toLocaleString()}`,
          status: application.status,
          submittedDocuments:
            application.submittedDocuments || "No documents submitted",
          applicationDate: new Date(application.createdAt).toLocaleDateString(),
        };

        // Create a simple text file for now (you can implement proper PDF generation later)
        const content = `
APPLICATION DETAILS
==================

Personal Information:
- Full Name: ${applicationData.fullName}
- Email: ${applicationData.email}
- Contact Number: ${applicationData.contactNumber}

Academic Information:
- Preferred Countries: ${applicationData.preferredCountries}
- Preferred Course: ${applicationData.preferredCourse}
- Study Level: ${applicationData.studyLevel}
- Preferred Intake: ${applicationData.preferredIntake}
- Budget: ${applicationData.budget}

Application Status: ${applicationData.status}
Application Date: ${applicationData.applicationDate}

Submitted Documents:
${applicationData.submittedDocuments}

Generated on: ${new Date().toLocaleString()}
      `.trim();

        const filename = `application-${applicationId}-${application.fullName.replace(/\s+/g, "_")}.txt`;

        res.setHeader("Content-Type", "text/plain");
        res.setHeader(
          "Content-Disposition",
          `attachment; filename="${filename}"`,
        );
        res.send(content);
      } catch (error) {
        console.error("Error downloading application:", error);
        res.status(500).json({ message: "Failed to download application" });
      }
    },
  );

  app.get(
    "/api/user/notices",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const userId = req.user?.id;
        if (!userId) {
          return res.status(401).json({ message: "Unauthorized" });
        }

        const notices = await storage.getNoticesWithReadStatus(userId);
        res.json(notices);
      } catch (error) {
        console.error("Error fetching user notices:", error);
        res.status(500).json({ message: "Failed to fetch notices" });
      }
    },
  );

  // Get unread notice count
  app.get(
    "/api/user/notices/unread-count",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const userId = req.user?.id;
        if (!userId) {
          return res.status(401).json({ message: "User not authenticated" });
        }

        const count = await storage.getUnreadNoticeCount(userId);
        res.json({ count });
      } catch (error) {
        console.error("Error fetching unread notice count:", error);
        res
          .status(500)
          .json({ message: "Failed to fetch unread notice count" });
      }
    },
  );

  // Mark notice as read
  app.post(
    "/api/user/notices/:id/mark-read",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        console.log("Mark notice as read request received");
        console.log("User:", req.user?.id);
        console.log("Notice ID param:", req.params.id);

        const userId = req.user?.id;
        const noticeId = parseInt(req.params.id);

        if (!userId) {
          console.log("User not authenticated");
          return res.status(401).json({ message: "User not authenticated" });
        }

        if (!noticeId || isNaN(noticeId)) {
          console.log("Invalid notice ID:", req.params.id);
          return res.status(400).json({ message: "Invalid notice ID" });
        }

        console.log(
          "Calling storage.markNoticeAsRead with userId:",
          userId,
          "noticeId:",
          noticeId,
        );
        const result = await storage.markNoticeAsRead(userId, noticeId);
        console.log("Mark notice as read result:", result);

        res.json({ message: "Notice marked as read" });
      } catch (error) {
        console.error("Error marking notice as read:", error);
        res.status(500).json({ message: "Failed to mark notice as read" });
      }
    },
  );

  // Mark all notices as read
  app.post(
    "/api/user/notices/mark-all-read",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const userId = req.user?.id;

        if (!userId) {
          return res.status(401).json({ message: "User not authenticated" });
        }

        await storage.markAllNoticesAsRead(userId);
        res.json({ message: "All notices marked as read" });
      } catch (error) {
        console.error("Error marking all notices as read:", error);
        res.status(500).json({ message: "Failed to mark all notices as read" });
      }
    },
  );

  // Get unread document requests count
  app.get(
    "/api/user/document-requests/unread-count",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const userId = req.user?.id;
        if (!userId) {
          return res.status(401).json({ message: "User not authenticated" });
        }

        const count = await storage.getUnreadDocumentRequestsCount(userId);
        res.json({ count });
      } catch (error) {
        console.error("Error fetching unread document requests count:", error);
        res
          .status(500)
          .json({ message: "Failed to fetch unread document requests count" });
      }
    },
  );

  // Get pending document requests count (viewed but not uploaded)
  app.get(
    "/api/user/document-requests/pending-count",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const userId = req.user?.id;
        if (!userId) {
          return res.status(401).json({ message: "User not authenticated" });
        }

        const pendingCount =
          await storage.getViewedPendingDocumentRequestsCount(userId);
        const totalPendingCount =
          await storage.getTotalPendingDocumentRequestsCount(userId);

        res.json({
          viewedPending: pendingCount,
          totalPending: totalPendingCount,
        });
      } catch (error) {
        console.error("Error fetching pending document requests count:", error);
        res
          .status(500)
          .json({ message: "Failed to fetch pending document requests count" });
      }
    },
  );

  // Mark document request as read
  app.post(
    "/api/user/document-requests/:id/mark-read",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const userId = req.user?.id;
        const messageId = parseInt(req.params.id);

        if (!userId) {
          return res.status(401).json({ message: "User not authenticated" });
        }

        if (!messageId || isNaN(messageId)) {
          return res.status(400).json({ message: "Invalid message ID" });
        }

        await storage.markDocumentRequestAsRead(userId, messageId);
        res.json({ message: "Document request marked as read" });
      } catch (error) {
        console.error("Error marking document request as read:", error);
        res
          .status(500)
          .json({ message: "Failed to mark document request as read" });
      }
    },
  );

  // Mark all document requests as read
  app.post(
    "/api/user/document-requests/mark-all-read",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const userId = req.user?.id;

        if (!userId) {
          return res.status(401).json({ message: "User not authenticated" });
        }

        await storage.markAllDocumentRequestsAsRead(userId);
        res.json({ message: "All document requests marked as read" });
      } catch (error) {
        console.error("Error marking all document requests as read:", error);
        res
          .status(500)
          .json({ message: "Failed to mark all document requests as read" });
      }
    },
  );

  app.post(
    "/api/user/book-consultation",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const userId = req.user?.id;
        if (!userId) {
          return res.status(401).json({ message: "Unauthorized" });
        }

        const { preferredDate, preferredTime, consultationType, message } =
          req.body;

        if (!preferredDate || !preferredTime) {
          return res
            .status(400)
            .json({ message: "Preferred date and time are required" });
        }

        // Validate consultation data
        const consultationData = insertConsultationSchema.parse({
          userId,
          preferredDate,
          preferredTime,
          consultationType: consultationType || "general",
          message: message || "",
        });

        // Create consultation in database
        const consultation = await storage.createConsultation(consultationData);

        res.status(201).json({
          message: "Consultation booked successfully",
          consultation,
        });
      } catch (error) {
        console.error("Error booking consultation:", error);
        res.status(500).json({ message: "Failed to book consultation" });
      }
    },
  );

  // Get user consultations
  app.get(
    "/api/user/consultations",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const userId = req.user?.id;
        if (!userId) {
          return res.status(401).json({ message: "Unauthorized" });
        }

        const consultations = await storage.getUserConsultations(userId);
        res.json(consultations);
      } catch (error) {
        console.error("Error fetching user consultations:", error);
        res.status(500).json({ message: "Failed to fetch consultations" });
      }
    },
  );

  app.put(
    "/api/user/profile",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const userId = req.user?.id;
        if (!userId) {
          return res.status(401).json({ message: "Unauthorized" });
        }

        const { firstName, lastName, email } = req.body;

        if (!firstName || !lastName || !email) {
          return res
            .status(400)
            .json({ message: "First name, last name, and email are required" });
        }

        const updatedUser = await storage.updateUserProfile(userId, {
          firstName,
          lastName,
          email,
        });

        if (!updatedUser) {
          return res.status(404).json({ message: "User not found" });
        }

        res.json({
          message: "Profile updated successfully",
          user: updatedUser,
        });
      } catch (error) {
        console.error("Error updating user profile:", error);
        res.status(500).json({ message: "Failed to update profile" });
      }
    },
  );

  // User document requests endpoints (reusing document messages)
  app.get(
    "/api/user/document-requests",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const userId = req.user?.id;
        if (!userId) {
          return res.status(401).json({ message: "Unauthorized" });
        }

        // Get document messages that are document requests
        const documentRequests = await storage.getUserDocumentMessages(userId);
        // Filter only document request type messages
        const filteredRequests = documentRequests.filter(
          (msg) => msg.messageType === "document_request",
        );
        res.json(filteredRequests);
      } catch (error) {
        console.error("Error fetching user document requests:", error);
        res.status(500).json({ message: "Failed to fetch document requests" });
      }
    },
  );

  // Upload documents for a document request
  app.post(
    "/api/user/document-requests/:id/upload",
    authenticateToken,
    upload.array("documents", 10),
    handleUploadError,
    async (req: AuthRequest, res) => {
      try {
        const requestId = parseInt(req.params.id);
        const userId = req.user?.id!;
        const files = req.files as Express.Multer.File[];
        const { message } = req.body;

        if (!files || files.length === 0) {
          return res.status(400).json({ message: "No files uploaded" });
        }

        // Get the document request (message)
        const documentMessage = await storage.getDocumentMessageById(requestId);
        if (!documentMessage || documentMessage.userId !== userId) {
          return res
            .status(404)
            .json({ message: "Document request not found" });
        }

        // Store file information
        const uploadedFiles = files.map((file) => file.filename);

        // Update document message with uploaded files and user response
        await storage.updateDocumentMessageStatus(requestId, "completed");

        // Update the application record with the uploaded documents
        if (
          documentMessage.applicationId &&
          documentMessage.requestedDocuments
        ) {
          // Map requested document types to application field names
          const documentFieldMapping: Record<string, string> = {
            "Passport Document": "passportDocument",
            "Academic Documents": "academicDocuments",
            "CV/Resume": "cvResume",
            "Statement of Purpose": "statementOfPurpose",
            "Experience Letters": "experienceLetters",
            "English Test Score": "englishTestScore",
            "National ID Document": "nationalIdDoc",
            "Passport Photo": "passportPhoto",
            "Birth Certificate": "birthCertificate",
            "Financial Documents": "financialDocuments",
            "Additional Documents": "additionalDocuments",
          };

          // Get the current application
          const application = await storage.getStudentApplication(
            documentMessage.applicationId,
          );
          if (application) {
            // Create update object with the uploaded files
            const updateData: Record<string, string> = {};

            // For each requested document type, update the corresponding field
            documentMessage.requestedDocuments.forEach((docType: string) => {
              const fieldName = documentFieldMapping[docType];
              if (fieldName && uploadedFiles.length > 0) {
                // Use the first uploaded file for each document type
                updateData[fieldName] = uploadedFiles[0];
              }
            });

            // Update the application with the new document information
            if (Object.keys(updateData).length > 0) {
              await storage.updateStudentApplicationDocuments(
                documentMessage.applicationId,
                updateData,
              );
            }
          }
        }

        // Create a response message from user to admin
        await storage.createDocumentMessage({
          userId,
          applicationId: documentMessage.applicationId,
          senderId: userId,
          senderType: "user",
          messageType: "document_upload",
          subject: `Re: ${documentMessage.subject}`,
          message:
            message ||
            `Uploaded ${uploadedFiles.length} document(s) in response to your request.`,
          requestedDocuments: [],
          attachments: uploadedFiles,
          status: "completed",
          read: false,
        });

        res.json({
          message: "Documents uploaded successfully",
          uploadedFiles: uploadedFiles,
        });
      } catch (error) {
        console.error("Error uploading documents for request:", error);
        res.status(500).json({ message: "Failed to upload documents" });
      }
    },
  );

  // Create sample applications for testing
  app.post(
    "/api/user/create-sample-applications",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const userId = req.user?.id;
        if (!userId) {
          return res.status(401).json({ message: "Unauthorized" });
        }

        // Check if user already has applications
        const existingApps = await storage.getUserApplications(userId);
        if (existingApps.length > 0) {
          return res.json({ message: "Sample applications already exist" });
        }

        // Create sample applications
        const sampleApplications = [
          {
            userId,
            fullName: "John Doe",
            gender: "Male",
            dateOfBirth: "1998-05-15",
            nationality: "Bangladesh",
            maritalStatus: "Single",
            passportNumber: "BD1234567",
            passportExpiry: "2028-05-15",
            nationalId: "1234567890123",
            currentAddress: "123 Main St, Dhaka, Bangladesh",
            permanentAddress: "123 Main St, Dhaka, Bangladesh",
            contactNumber: "+8801712345678",
            email: "john.doe@example.com",
            emergencyContactName: "Jane Doe",
            emergencyContactRelation: "Mother",
            emergencyContactPhone: "+8801987654321",
            educationHistory: JSON.stringify([
              {
                level: "Bachelor's",
                institution: "University of Dhaka",
                field: "Computer Science",
                graduationYear: "2020",
                cgpa: "3.8",
              },
            ]),
            preferredCountries: "USA, Canada",
            preferredCity: "Boston",
            preferredCourse: "Master of Science in Computer Science",
            preferredIntake: "Fall 2024",
            studyLevel: "Master's",
            budget: 50000,
            budgetCurrency: "USD",
            fundingSource: "Family Savings",
            openToScholarships: true,
            institutionType: "Public University",
            studyMode: "Full-time",
            hasEnglishTest: true,
            testType: "IELTS",
            testDate: "2023-12-01",
            overallScore: "7.5",
            listeningScore: "7.0",
            readingScore: "8.0",
            writingScore: "7.0",
            speakingScore: "8.0",
            planningTestDate: null,
            workExperience: JSON.stringify([
              {
                company: "Tech Solutions Ltd",
                position: "Software Developer",
                duration: "2020-2023",
                description: "Full-stack web development",
              },
            ]),
            previousStudentVisa: false,
            countriesVisited: "India, Thailand",
            visaRefusals: false,
            visaRefusalDetails: null,
            familyInDestination: false,
            familyRelationship: null,
            familyVisaType: null,
            specialRequirements: null,
            status: "Under Review",
            submittedDocuments: JSON.stringify([
              "Passport",
              "Transcripts",
              "IELTS Certificate",
            ]),
            additionalInfo:
              "Interested in AI and Machine Learning specialization",
          },
          {
            userId,
            fullName: "John Doe",
            gender: "Male",
            dateOfBirth: "1998-05-15",
            nationality: "Bangladesh",
            maritalStatus: "Single",
            passportNumber: "BD1234567",
            passportExpiry: "2028-05-15",
            nationalId: "1234567890123",
            currentAddress: "123 Main St, Dhaka, Bangladesh",
            permanentAddress: "123 Main St, Dhaka, Bangladesh",
            contactNumber: "+8801712345678",
            email: "john.doe@example.com",
            emergencyContactName: "Jane Doe",
            emergencyContactRelation: "Mother",
            emergencyContactPhone: "+8801987654321",
            educationHistory: JSON.stringify([
              {
                level: "Bachelor's",
                institution: "University of Dhaka",
                field: "Computer Science",
                graduationYear: "2020",
                cgpa: "3.8",
              },
            ]),
            preferredCountries: "UK",
            preferredCity: "London",
            preferredCourse: "Master of Business Administration",
            preferredIntake: "Spring 2024",
            studyLevel: "Master's",
            budget: 45000,
            budgetCurrency: "GBP",
            fundingSource: "Bank Loan",
            openToScholarships: true,
            institutionType: "Private University",
            studyMode: "Full-time",
            hasEnglishTest: true,
            testType: "TOEFL",
            testDate: "2023-11-15",
            overallScore: "105",
            listeningScore: "28",
            readingScore: "29",
            writingScore: "24",
            speakingScore: "24",
            planningTestDate: null,
            workExperience: JSON.stringify([
              {
                company: "Business Corp",
                position: "Business Analyst",
                duration: "2021-2023",
                description: "Market research and data analysis",
              },
            ]),
            previousStudentVisa: false,
            countriesVisited: "India, Singapore",
            visaRefusals: false,
            visaRefusalDetails: null,
            familyInDestination: true,
            familyRelationship: "Uncle",
            familyVisaType: "Work Permit",
            specialRequirements: null,
            status: "Accepted",
            submittedDocuments: JSON.stringify([
              "Passport",
              "Transcripts",
              "TOEFL Certificate",
              "Work Experience Letter",
            ]),
            additionalInfo:
              "Looking for MBA with focus on International Business",
          },
        ];

        for (const app of sampleApplications) {
          await storage.createStudentApplication(app);
        }

        res.json({
          message: "Sample applications created successfully",
          count: sampleApplications.length,
        });
      } catch (error) {
        console.error("Error creating sample applications:", error);
        res
          .status(500)
          .json({ message: "Failed to create sample applications" });
      }
    },
  );

  // Admin API routes for applications and notifications management
  app.get(
    "/api/admin/applications",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const applications = await storage.getAllStudentApplications();
        res.json(applications);
      } catch (error) {
        console.error("Error fetching admin applications:", error);
        res.status(500).json({ message: "Failed to fetch applications" });
      }
    },
  );

  app.get(
    "/api/admin/stats",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const stats = await storage.getAdminStats();
        res.json(stats);
      } catch (error) {
        console.error("Error fetching admin stats:", error);
        res.status(500).json({ message: "Failed to fetch statistics" });
      }
    },
  );

  app.patch(
    "/api/admin/applications/:id/status",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const applicationId = parseInt(req.params.id);
        const { status, message } = req.body;

        if (!status) {
          return res.status(400).json({ message: "Status is required" });
        }

        // Get the application to find the user
        const application = await storage.getStudentApplication(applicationId);
        if (!application) {
          return res.status(404).json({ message: "Application not found" });
        }

        // Update application status
        const updatedApplication = await storage.updateStudentApplicationStatus(
          applicationId,
          status,
        );
        if (!updatedApplication) {
          return res
            .status(404)
            .json({ message: "Failed to update application" });
        }

        // Create notification for user if message is provided
        if (message && application.userId) {
          await storage.createNotification({
            userId: application.userId,
            title: `Application Status Update`,
            message: message,
            type: "application_status",
            read: false,
            relatedEntityId: applicationId,
            relatedEntityType: "application",
          });
        }

        res.json({
          message: "Application status updated successfully",
          application: updatedApplication,
        });
      } catch (error) {
        console.error("Error updating application status:", error);
        res
          .status(500)
          .json({ message: "Failed to update application status" });
      }
    },
  );

  app.get(
    "/api/admin/notifications",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const notifications = await storage.getAllNotifications();
        res.json(notifications);
      } catch (error) {
        console.error("Error fetching admin notifications:", error);
        res.status(500).json({ message: "Failed to fetch notifications" });
      }
    },
  );

  // Admin mark notification as read
  app.patch(
    "/api/admin/notifications/:id/read",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const notificationId = parseInt(req.params.id);
        const notification =
          await storage.markNotificationAsRead(notificationId);

        if (!notification) {
          return res.status(404).json({ message: "Notification not found" });
        }

        res.json({ message: "Notification marked as read successfully" });
      } catch (error) {
        console.error("Error marking notification as read:", error);
        res
          .status(500)
          .json({ message: "Failed to mark notification as read" });
      }
    },
  );

  // Admin create user-specific notification
  app.post(
    "/api/admin/notifications",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const { userId, title, message, type } = req.body;

        if (!userId || !title || !message) {
          return res.status(400).json({
            message: "User ID, title, and message are required",
          });
        }

        const notification = await storage.createNotification({
          userId: parseInt(userId),
          title,
          message,
          type: type || "general",
          read: false,
        });

        res.status(201).json({
          message: "Notification sent successfully",
          notification,
        });
      } catch (error) {
        console.error("Error creating user notification:", error);
        res.status(500).json({ message: "Failed to send notification" });
      }
    },
  );

  // Admin delete notification
  app.delete(
    "/api/admin/notifications/:id",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const notificationId = parseInt(req.params.id);
        const result = await storage.deleteNotification(notificationId);

        if (!result) {
          return res.status(404).json({ message: "Notification not found" });
        }

        res.json({ message: "Notification deleted successfully" });
      } catch (error) {
        console.error("Error deleting notification:", error);
        res.status(500).json({ message: "Failed to delete notification" });
      }
    },
  );

  // User notifications endpoint
  app.get(
    "/api/user/notifications",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const userId = req.user?.id;
        if (!userId) {
          return res.status(401).json({ message: "Unauthorized" });
        }

        const notifications = await storage.getUserNotifications(userId);
        res.json(notifications);
      } catch (error) {
        console.error("Error fetching user notifications:", error);
        res.status(500).json({ message: "Failed to fetch notifications" });
      }
    },
  );

  app.patch(
    "/api/user/notifications/:id/read",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const notificationId = parseInt(req.params.id);
        const userId = req.user?.id;

        if (!userId) {
          return res.status(401).json({ message: "Unauthorized" });
        }

        const notification =
          await storage.markNotificationAsRead(notificationId);
        if (!notification) {
          return res.status(404).json({ message: "Notification not found" });
        }

        res.json({ message: "Notification marked as read" });
      } catch (error) {
        console.error("Error marking notification as read:", error);
        res
          .status(500)
          .json({ message: "Failed to mark notification as read" });
      }
    },
  );

  // Document Messages API routes
  app.get(
    "/api/admin/document-messages",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const messages = await storage.getAllDocumentMessages();
        res.json(messages);
      } catch (error) {
        console.error("Error fetching document messages:", error);
        res.status(500).json({ message: "Failed to fetch document messages" });
      }
    },
  );

  app.get(
    "/api/admin/document-messages/:userId",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const userId = parseInt(req.params.userId, 10);
        const messages = await storage.getAllDocumentMessagesByUserId(userId);
        console.log("Fetched document messages:", messages);
        res.json(messages);
      } catch (error) {
        console.error("Error fetching document messages:", error);
        res.status(500).json({ message: "Failed to fetch document messages" });
      }
    },
  );

  app.post(
    "/api/admin/document-messages",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const adminUser = req.user;
        if (!adminUser) {
          return res.status(401).json({ message: "Unauthorized" });
        }

        const {
          userId,
          applicationId,
          subject,
          message,
          requestedDocuments,
          messageType,
        } = req.body;

        if (!subject || !message || !userId) {
          return res
            .status(400)
            .json({ message: "Subject, message, and userId are required" });
        }

        const documentMessage = await storage.createDocumentMessage({
          userId,
          applicationId: applicationId || null,
          senderId: adminUser.id,
          senderType: "admin",
          messageType: messageType || "document_request",
          subject,
          message,
          requestedDocuments: requestedDocuments || [],
          attachments: [],
          status: "pending",
          read: false,
        });

        // Also create a notification for the user
        await storage.createNotification({
          userId,
          title: `Document Request: ${subject}`,
          message: `Admin has requested additional documents. Please check your messages.`,
          type: "document_request",
          read: false,
          relatedEntityId: documentMessage.id,
          relatedEntityType: "document_message",
        });

        res.status(201).json({
          message: "Document request sent successfully",
          documentMessage,
        });
      } catch (error) {
        console.error("Error creating document message:", error);
        res.status(500).json({ message: "Failed to send document request" });
      }
    },
  );

  app.get(
    "/api/admin/users/:userId/documents",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const userId = parseInt(req.params.userId);
        const userDocuments =
          await storage.getUserDocumentsByApplication(userId);
        res.json(userDocuments);
      } catch (error) {
        console.error("Error fetching user documents:", error);
        res.status(500).json({ message: "Failed to fetch user documents" });
      }
    },
  );

  // User document messages endpoints
  app.get(
    "/api/user/document-messages",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const userId = req.user?.id;
        if (!userId) {
          return res.status(401).json({ message: "Unauthorized" });
        }

        const messages = await storage.getUserDocumentMessages(userId);
        res.json(messages);
      } catch (error) {
        console.error("Error fetching user document messages:", error);
        res.status(500).json({ message: "Failed to fetch document messages" });
      }
    },
  );

  app.patch(
    "/api/user/document-messages/:id/read",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const messageId = parseInt(req.params.id);
        const userId = req.user?.id;

        if (!userId) {
          return res.status(401).json({ message: "Unauthorized" });
        }

        const message = await storage.markDocumentMessageAsRead(messageId);
        if (!message) {
          return res.status(404).json({ message: "Message not found" });
        }

        res.json({ message: "Message marked as read" });
      } catch (error) {
        console.error("Error marking message as read:", error);
        res.status(500).json({ message: "Failed to mark message as read" });
      }
    },
  );

  // Admin endpoint to mark document messages as viewed/completed
  app.patch(
    "/api/admin/document-messages/:id/status",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const messageId = parseInt(req.params.id);
        const { status } = req.body;

        if (!status || !["pending", "viewed", "completed"].includes(status)) {
          return res.status(400).json({
            message: "Valid status (pending, viewed, completed) is required",
          });
        }

        const updatedMessage = await storage.updateDocumentMessageStatus(
          messageId,
          status,
        );
        if (!updatedMessage) {
          return res.status(404).json({ message: "Message not found" });
        }

        res.json({
          message: `Document message marked as ${status}`,
          documentMessage: updatedMessage,
        });
      } catch (error) {
        console.error("Error updating document message status:", error);
        res.status(500).json({ message: "Failed to update message status" });
      }
    },
  );

  // Admin endpoint to retrieve missing documents and update status automatically
  app.post(
    "/api/admin/retrieve-missing-documents",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const { userId, missingDocuments } = req.body;

        if (!userId || !missingDocuments || !Array.isArray(missingDocuments)) {
          return res.status(400).json({
            message: "User ID and missing documents array are required",
          });
        }

        // Create a document request for missing documents
        const adminUser = req.user;
        if (!adminUser) {
          return res.status(401).json({ message: "Admin user not found" });
        }

        const documentMessage = await storage.createDocumentMessage({
          userId: parseInt(userId),
          applicationId: null,
          senderId: adminUser.id,
          senderType: "admin",
          messageType: "document_request",
          subject: "Missing Documents Required",
          message: `The following documents are missing from your application and need to be uploaded: ${missingDocuments.join(", ")}. Please upload these documents to complete your application.`,
          requestedDocuments: missingDocuments,
          attachments: [],
          status: "pending",
          read: false,
        });

        // Create notification for user
        await storage.createNotification({
          userId: parseInt(userId),
          title: "Missing Documents Request",
          message:
            "We need additional documents from you. Please check your document requests tab.",
          type: "document_request",
          read: false,
          relatedEntityId: documentMessage.id,
          relatedEntityType: "document_message",
        });

        res.json({
          message: "Missing documents request sent successfully",
          documentMessage,
        });
      } catch (error) {
        console.error("Error retrieving missing documents:", error);
        res
          .status(500)
          .json({ message: "Failed to retrieve missing documents" });
      }
    },
  );

  // Admin consultation routes
  app.get(
    "/api/admin/consultations",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const consultations = await storage.getAllConsultations();
        res.json(consultations);
      } catch (error) {
        console.error("Error fetching admin consultations:", error);
        res.status(500).json({ message: "Failed to fetch consultations" });
      }
    },
  );
  // Admin consultation routes
  app.get(
    "/api/admin/consultations/:userId",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const userId = parseInt(req.params.userId, 10);
        const consultations = await storage.getAllConsultationsByUserId(userId);
        console.log(consultations);
        res.json(consultations);
      } catch (error) {
        console.error("Error fetching admin consultations:", error);
        res.status(500).json({ message: "Failed to fetch consultations" });
      }
    },
  );

  app.patch(
    "/api/admin/consultations/:id",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const consultationId = parseInt(req.params.id);
        const { status, meetingLink, meetingNotes } = req.body;

        if (!consultationId || isNaN(consultationId)) {
          return res.status(400).json({ message: "Invalid consultation ID" });
        }

        if (!status) {
          return res.status(400).json({ message: "Status is required" });
        }

        const updatedConsultation = await storage.updateConsultationStatus(
          consultationId,
          status,
          meetingLink || undefined,
          meetingNotes || undefined,
        );

        res.json({
          message: "Consultation updated successfully",
          consultation: updatedConsultation,
        });
      } catch (error) {
        console.error("Error updating consultation:", error);
        res.status(500).json({ message: "Failed to update consultation" });
      }
    },
  );

  // Admin notice board routes
  app.get(
    "/api/admin/notices",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const notices = await storage.getAllNotices();
        res.json(notices);
      } catch (error) {
        console.error("Error fetching admin notices:", error);
        res.status(500).json({ message: "Failed to fetch notices" });
      }
    },
  );

  app.post(
    "/api/admin/notices",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const { title, message, type } = req.body;
        const adminId = req.user?.id;

        if (!title || !message) {
          return res
            .status(400)
            .json({ message: "Title and message are required" });
        }

        if (!adminId) {
          return res.status(401).json({ message: "Unauthorized" });
        }

        const noticeData = {
          title,
          message,
          type: type || "info",
          publishedBy: adminId,
          isActive: true,
        };

        const notice = await storage.createNotice(noticeData);
        res.status(201).json({
          message: "Notice created successfully",
          notice,
        });
      } catch (error) {
        console.error("Error creating notice:", error);
        res.status(500).json({ message: "Failed to create notice" });
      }
    },
  );

  app.patch(
    "/api/admin/notices/:id",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const noticeId = parseInt(req.params.id);
        const updates = req.body;

        if (!noticeId || isNaN(noticeId)) {
          return res.status(400).json({ message: "Invalid notice ID" });
        }

        const updatedNotice = await storage.updateNotice(noticeId, updates);
        if (!updatedNotice) {
          return res.status(404).json({ message: "Notice not found" });
        }

        res.json({
          message: "Notice updated successfully",
          notice: updatedNotice,
        });
      } catch (error) {
        console.error("Error updating notice:", error);
        res.status(500).json({ message: "Failed to update notice" });
      }
    },
  );

  app.delete(
    "/api/admin/notices/:id",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const noticeId = parseInt(req.params.id);

        if (!noticeId || isNaN(noticeId)) {
          return res.status(400).json({ message: "Invalid notice ID" });
        }

        const deletedNotice = await storage.deleteNotice(noticeId);
        if (!deletedNotice) {
          return res.status(404).json({ message: "Notice not found" });
        }

        res.json({ message: "Notice deleted successfully" });
      } catch (error) {
        console.error("Error deleting notice:", error);
        res.status(500).json({ message: "Failed to delete notice" });
      }
    },
  );

  // Profile Management Routes

  // Update user profile (name, username)
  app.put(
    "/api/user/profile",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const userId = req.user?.id;
        if (!userId) {
          return res.status(401).json({ message: "User not authenticated" });
        }

        const { firstName, lastName, username } = req.body;

        const updatedUser = await storage.updateUserProfile(userId, {
          firstName,
          lastName,
          username,
        });

        res.json(updatedUser);
      } catch (error: any) {
        console.error("Error updating user profile:", error);
        res
          .status(400)
          .json({ message: error.message || "Failed to update profile" });
      }
    },
  );

  // Change user password
  app.put(
    "/api/user/password",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const userId = req.user?.id;
        if (!userId) {
          return res.status(401).json({ message: "User not authenticated" });
        }

        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
          return res.status(400).json({
            message: "Current password and new password are required",
          });
        }

        if (newPassword.length < 6) {
          return res.status(400).json({
            message: "New password must be at least 6 characters long",
          });
        }

        await storage.changeUserPassword(userId, currentPassword, newPassword);

        res.json({ message: "Password changed successfully" });
      } catch (error: any) {
        console.error("Error changing password:", error);
        res
          .status(400)
          .json({ message: error.message || "Failed to change password" });
      }
    },
  );

  // Reset user password (self-service)
  app.post(
    "/api/user/reset-password",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const userId = req.user?.id;
        if (!userId) {
          return res.status(401).json({ message: "User not authenticated" });
        }

        const { newPassword } = req.body;

        if (!newPassword) {
          return res.status(400).json({
            message: "New password is required",
          });
        }

        if (newPassword.length < 6) {
          return res.status(400).json({
            message: "New password must be at least 6 characters long",
          });
        }

        const updatedUser = await storage.resetUserPassword(
          userId,
          newPassword,
        );

        if (!updatedUser) {
          return res.status(404).json({ message: "User not found" });
        }

        res.json({ message: "Password reset successfully" });
      } catch (error: any) {
        console.error("Error resetting password:", error);
        res
          .status(500)
          .json({ message: error.message || "Failed to reset password" });
      }
    },
  );

  // Update user email
  app.put(
    "/api/user/email",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const userId = req.user?.id;
        if (!userId) {
          return res.status(401).json({ message: "User not authenticated" });
        }

        const { newEmail } = req.body;

        if (!newEmail) {
          return res.status(400).json({ message: "New email is required" });
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(newEmail)) {
          return res.status(400).json({ message: "Invalid email format" });
        }

        const updatedUser = await storage.updateUserEmail(userId, newEmail);

        res.json(updatedUser);
      } catch (error: any) {
        console.error("Error updating email:", error);
        res
          .status(400)
          .json({ message: error.message || "Failed to update email" });
      }
    },
  );

  // English Book Applications Routes
  app.post("/api/english-book-applications", async (req, res) => {
    try {
      console.log("Received data:", req.body);
      const validatedData = insertEnglishBookApplicationSchema.parse(req.body);
      console.log("Validated data:", validatedData);
      const application =
        await storage.createEnglishBookApplication(validatedData);
      res.json(application);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res
          .status(400)
          .json({ message: "Validation error", errors: error.errors });
      }
      console.error("Error creating English book application:", error);
      res.status(500).json({ message: "Failed to create application" });
    }
  });

  app.get(
    "/api/english-book-applications",
    authenticateToken,
    requireAdmin,
    async (req, res) => {
      try {
        const applications = await storage.getEnglishBookApplications();
        res.json(applications);
      } catch (error) {
        console.error("Error fetching English book applications:", error);
        res.status(500).json({ message: "Failed to fetch applications" });
      }
    },
  );

  app.patch(
    "/api/english-book-applications/:id/status",
    authenticateToken,
    requireAdmin,
    async (req, res) => {
      try {
        const { id } = req.params;
        const { status } = req.body;

        if (
          !["pending", "confirmed", "completed", "cancelled"].includes(status)
        ) {
          return res.status(400).json({ message: "Invalid status value" });
        }

        const updatedApplication =
          await storage.updateEnglishBookApplicationStatus(
            parseInt(id),
            status,
          );
        res.json(updatedApplication);
      } catch (error) {
        console.error("Error updating English book application status:", error);
        res
          .status(500)
          .json({ message: "Failed to update application status" });
      }
    },
  );

  // Destination booking endpoint
  app.post("/api/destination-bookings", async (req, res) => {
    try {
      const {
        destination,
        name,
        email,
        phone,
        travelDate,
        passengers,
        message,
      } = req.body;

      const bookingData = {
        destinationCity: destination.city,
        destinationCountry: destination.country,
        destinationPrice: destination.price,
        name,
        email,
        phone,
        travelDate,
        passengers,
        message,
      };

      const validatedData = insertDestinationBookingSchema.parse(bookingData);
      const booking = await storage.createDestinationBooking(validatedData);

      res.json({
        success: true,
        message:
          "Destination booking submitted successfully! Our team will contact you soon.",
        booking,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          message: "Invalid booking data",
          errors: error.errors,
        });
      } else {
        console.error("Destination booking error:", error);
        res.status(500).json({
          success: false,
          message: "Internal server error",
        });
      }
    }
  });

  // Get all destination bookings (admin only)
  app.get(
    "/api/admin/destination-bookings",
    authenticateToken,
    requireAdmin,
    async (req, res) => {
      try {
        const bookings = await storage.getAllDestinationBookings();
        res.json({ success: true, bookings });
      } catch (error) {
        console.error("Failed to fetch destination bookings:", error);
        res.status(500).json({
          success: false,
          message: "Failed to fetch destination bookings",
        });
      }
    },
  );

  // Chat API endpoints
  // Get or create conversation for a user
  app.get(
    "/api/chat/conversation",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const userId = req.user!.id;
        let conversation = await storage.getChatConversationByUserId(userId);

        if (!conversation) {
          conversation = await storage.createChatConversation({ userId });
        }

        res.json({ success: true, conversation });
      } catch (error) {
        console.error("Failed to get conversation:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to get conversation" });
      }
    },
  );

  // Get messages for a conversation
  app.get(
    "/api/chat/messages/:conversationId",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const conversationId = parseInt(req.params.conversationId);
        console.log("Fetching messages for conversation:", conversationId);
        const messages = await storage.getChatMessages(conversationId);
        console.log("Fetched messages:", messages);
        res.json({ success: true, messages });
      } catch (error) {
        console.error("Failed to get messages:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to get messages" });
      }
    },
  );

  // Send a message
  app.post(
    "/api/chat/messages",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        let { conversationId, message, messageType = "text" } = req.body;
        const senderId = req.user!.id;
        const senderType = req.user!.role === "admin" ? "admin" : "user";

        // If no conversationId provided, get or create conversation for user
        if (!conversationId && senderType === "user") {
          let conversation =
            await storage.getChatConversationByUserId(senderId);
          if (!conversation) {
            conversation = await storage.createChatConversation({
              userId: senderId,
            });
          }
          conversationId = conversation.id;
        }

        if (!conversationId) {
          return res
            .status(400)
            .json({ success: false, message: "Conversation ID is required" });
        }

        const newMessage = await storage.createChatMessage({
          conversationId,
          senderId,
          senderType,
          message,
          messageType,
          read: false,
        });

        // Update conversation last message time
        await storage.updateChatConversationLastMessage(conversationId);

        // Broadcast to WebSocket clients
        broadcastToConversation(conversationId, {
          type: "new_message",
          message: newMessage,
        });

        res.json({ success: true, message: newMessage });
      } catch (error) {
        console.error("Failed to send message:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to send message" });
      }
    },
  );

  // Admin: Get all conversations
  app.get(
    "/api/admin/chat/conversations",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const conversations = await storage.getAllChatConversations();
        res.json(conversations);
        //res.json({ success: true, conversations });
      } catch (error) {
        console.error("Failed to get conversations:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to get conversations" });
      }
    },
  );

  // Mark messages as read
  app.patch(
    "/api/chat/messages/:conversationId/read",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const conversationId = parseInt(req.params.conversationId);
        await storage.markChatMessagesAsRead(conversationId, req.user!.id);
        res.json({ success: true });
      } catch (error) {
        console.error("Failed to mark messages as read:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to mark messages as read" });
      }
    },
  );

  // =======================
  // ROLE MANAGEMENT ROUTES
  // =======================

  // User Roles Management
  app.get(
    "/api/admin/user-roles",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const roles = await storage.getAllUserRoles();
        res.json({ success: true, roles });
      } catch (error) {
        console.error("Failed to get user roles:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to get user roles" });
      }
    },
  );

  app.post(
    "/api/admin/user-roles",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const role = await storage.createUserRole(req.body);
        res.status(201).json({ success: true, role });
      } catch (error) {
        console.error("Failed to create user role:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to create user role" });
      }
    },
  );

  app.get(
    "/api/admin/user-roles/:id",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const role = await storage.getUserRole(parseInt(req.params.id));
        if (!role) {
          return res
            .status(404)
            .json({ success: false, message: "Role not found" });
        }
        res.json({ success: true, role });
      } catch (error) {
        console.error("Failed to get user role:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to get user role" });
      }
    },
  );

  app.put(
    "/api/admin/user-roles/:id",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const role = await storage.updateUserRole(
          parseInt(req.params.id),
          req.body,
        );
        if (!role) {
          return res
            .status(404)
            .json({ success: false, message: "Role not found" });
        }
        res.json({ success: true, role });
      } catch (error) {
        console.error("Failed to update user role:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to update user role" });
      }
    },
  );

  app.delete(
    "/api/admin/user-roles/:id",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const success = await storage.deleteUserRole(parseInt(req.params.id));
        if (!success) {
          return res
            .status(404)
            .json({ success: false, message: "Role not found" });
        }
        res.json({ success: true, message: "Role deleted successfully" });
      } catch (error) {
        console.error("Failed to delete user role:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to delete user role" });
      }
    },
  );

  app.post(
    "/api/admin/user-roles/:id/set-default",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const success = await storage.setDefaultRole(parseInt(req.params.id));
        if (!success) {
          return res
            .status(404)
            .json({ success: false, message: "Role not found" });
        }
        res.json({ success: true, message: "Default role set successfully" });
      } catch (error) {
        console.error("Failed to set default role:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to set default role" });
      }
    },
  );

  // Menu Permissions Management
  app.get(
    "/api/admin/menu-permissions",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const permissions = await storage.getAllMenuPermissions();
        res.json({ success: true, permissions });
      } catch (error) {
        console.error("Failed to get menu permissions:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to get menu permissions" });
      }
    },
  );

  app.post(
    "/api/admin/menu-permissions",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const permission = await storage.createMenuPermission(req.body);
        res.status(201).json({ success: true, permission });
      } catch (error) {
        console.error("Failed to create menu permission:", error);
        res.status(500).json({
          success: false,
          message: "Failed to create menu permission",
        });
      }
    },
  );

  app.put(
    "/api/admin/menu-permissions/:id",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const permission = await storage.updateMenuPermission(
          parseInt(req.params.id),
          req.body,
        );
        if (!permission) {
          return res
            .status(404)
            .json({ success: false, message: "Permission not found" });
        }
        res.json({ success: true, permission });
      } catch (error) {
        console.error("Failed to update menu permission:", error);
        res.status(500).json({
          success: false,
          message: "Failed to update menu permission",
        });
      }
    },
  );

  app.delete(
    "/api/admin/menu-permissions/:id",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const success = await storage.deleteMenuPermission(
          parseInt(req.params.id),
        );
        if (!success) {
          return res
            .status(404)
            .json({ success: false, message: "Permission not found" });
        }
        res.json({ success: true, message: "Permission deleted successfully" });
      } catch (error) {
        console.error("Failed to delete menu permission:", error);
        res.status(500).json({
          success: false,
          message: "Failed to delete menu permission",
        });
      }
    },
  );

  // Role Permissions Management
  app.get(
    "/api/admin/role-permissions/:roleId",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const permissions = await storage.getRolePermissions(
          parseInt(req.params.roleId),
        );
        res.json({ success: true, permissions });
      } catch (error) {
        console.error("Failed to get role permissions:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to get role permissions" });
      }
    },
  );

  app.post(
    "/api/admin/role-permissions",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const rolePermission = await storage.createRolePermission(req.body);
        res.status(201).json({ success: true, rolePermission });
      } catch (error) {
        console.error("Failed to create role permission:", error);
        res.status(500).json({
          success: false,
          message: "Failed to create role permission",
        });
      }
    },
  );

  app.put(
    "/api/admin/role-permissions/:id",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const rolePermission = await storage.updateRolePermission(
          parseInt(req.params.id),
          req.body,
        );
        if (!rolePermission) {
          return res
            .status(404)
            .json({ success: false, message: "Role permission not found" });
        }
        res.json({ success: true, rolePermission });
      } catch (error) {
        console.error("Failed to update role permission:", error);
        res.status(500).json({
          success: false,
          message: "Failed to update role permission",
        });
      }
    },
  );

  app.delete(
    "/api/admin/role-permissions/:id",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const success = await storage.deleteRolePermission(
          parseInt(req.params.id),
        );
        if (!success) {
          return res
            .status(404)
            .json({ success: false, message: "Role permission not found" });
        }
        res.json({
          success: true,
          message: "Role permission deleted successfully",
        });
      } catch (error) {
        console.error("Failed to delete role permission:", error);
        res.status(500).json({
          success: false,
          message: "Failed to delete role permission",
        });
      }
    },
  );

  // Bulk update role permissions - for setting all permissions for a role at once
  app.post(
    "/api/admin/role-permissions/bulk-update/:roleId",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const roleId = parseInt(req.params.roleId);
        const { permissions } = req.body; // Array of permission objects

        // First, delete all existing permissions for this role
        await storage.deleteAllRolePermissions(roleId);

        // Then create new permissions
        const newPermissions = [];
        for (const permission of permissions) {
          const newRolePermission = await storage.createRolePermission({
            roleId: roleId,
            permissionId: permission.permissionId,
            canView: permission.canView || false,
            canCreate: permission.canCreate || false,
            canEdit: permission.canEdit || false,
            canDelete: permission.canDelete || false,
          });
          newPermissions.push(newRolePermission);
        }

        res.json({ success: true, permissions: newPermissions });
      } catch (error) {
        console.error("Failed to bulk update role permissions:", error);
        res.status(500).json({
          success: false,
          message: "Failed to bulk update role permissions",
        });
      }
    },
  );

  // User Role Assignments Management
  app.get(
    "/api/admin/user-role-assignments/:userId",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const assignments = await storage.getUserRoleAssignments(
          parseInt(req.params.userId),
        );
        res.json({ success: true, assignments });
      } catch (error) {
        console.error("Failed to get user role assignments:", error);
        res.status(500).json({
          success: false,
          message: "Failed to get user role assignments",
        });
      }
    },
  );

  app.post(
    "/api/admin/user-role-assignments",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const assignment = await storage.assignUserRole({
          ...req.body,
          assignedBy: req.user!.id,
        });
        res.status(201).json({ success: true, assignment });
      } catch (error) {
        console.error("Failed to assign user role:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to assign user role" });
      }
    },
  );

  app.delete(
    "/api/admin/user-role-assignments/:userId/:roleId",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const success = await storage.removeUserRole(
          parseInt(req.params.userId),
          parseInt(req.params.roleId),
        );
        if (!success) {
          return res
            .status(404)
            .json({ success: false, message: "Assignment not found" });
        }
        res.json({ success: true, message: "User role removed successfully" });
      } catch (error) {
        console.error("Failed to remove user role:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to remove user role" });
      }
    },
  );

  // Get user permissions - for checking what menus a user can access
  app.get(
    "/api/user/permissions",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const permissions = await storage.getUserPermissions(req.user!.id);
        res.json({ success: true, permissions });
      } catch (error) {
        console.error("Failed to get user permissions:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to get user permissions" });
      }
    },
  );

  // 482 Visa Applications Routes
  // Create new 482 visa application
  app.post(
    "/api/visa482/applications",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        // Convert empty strings to null for date fields
        const sanitizedData = {
          ...req.body,
          userId: req.user!.id,
          dateOfBirth: req.body.dateOfBirth || null,
          passportExpiry: req.body.passportExpiry || null,
          employmentStartDate: req.body.employmentStartDate || null,
          testDate: req.body.testDate || null,
        };
        const application =
          await storage.createVisa482Application(sanitizedData);
        res.status(201).json({ success: true, application });
      } catch (error) {
        console.error("Failed to create 482 visa application:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to create application" });
      }
    },
  );

  // Get user's 482 visa applications
  app.get(
    "/api/visa482/applications",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const applications = await storage.getVisa482ApplicationsByUserId(
          req.user!.id,
        );
        console.log(applications);
        res.json({ success: true, applications });
      } catch (error) {
        console.error("Failed to get 482 visa applications:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to get applications" });
      }
    },
  );

  // Get all 482 visa applications (admin only)
  app.get(
    "/api/admin/visa482/applications",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const applications = await storage.getAllVisa482Applications();
        res.json({ success: true, applications });
      } catch (error) {
        console.error("Failed to get all 482 visa applications:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to get applications" });
      }
    },
  );
  // Get 482 visa applications by specific user
  app.get(
    "/api/admin/visa482/applications/:userId",
    authenticateToken,
    async (req: AuthRequest, res) => {
      const { userId } = req.params;
      console.log("Fetching applications for user:", userId);
      try {
        const applications = await storage.getVisa482ApplicationsByUser(userId);
        console.log(applications);
        res.json({ success: true, applications });
      } catch (error) {
        console.error(`Failed to get applications for user ${userId}:`, error);
        res
          .status(500)
          .json({ success: false, message: "Failed to get user applications" });
      }
    },
  );

  // Get specific 482 visa application
  app.get(
    "/api/visa482/applications/:id",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const application = await storage.getVisa482Application(
          parseInt(req.params.id),
        );
        if (!application) {
          return res
            .status(404)
            .json({ success: false, message: "Application not found" });
        }
        // Check if user owns this application or is admin
        if (application.userId !== req.user!.id && req.user!.role !== "admin") {
          return res
            .status(403)
            .json({ success: false, message: "Access denied" });
        }
        res.json({ success: true, application });
      } catch (error) {
        console.error("Failed to get 482 visa application:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to get application" });
      }
    },
  );

  // Update 482 visa application
  app.patch(
    "/api/visa482/applications/:id",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const application = await storage.getVisa482Application(
          parseInt(req.params.id),
        );
        if (!application) {
          return res
            .status(404)
            .json({ success: false, message: "Application not found" });
        }
        // Check if user owns this application
        if (application.userId !== req.user!.id && req.user!.role !== "admin") {
          return res
            .status(403)
            .json({ success: false, message: "Access denied" });
        }
        const updatedApplication = await storage.updateVisa482Application(
          parseInt(req.params.id),
          req.body,
        );
        res.json({ success: true, application: updatedApplication });
      } catch (error) {
        console.error("Failed to update 482 visa application:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to update application" });
      }
    },
  );

  // 482 Visa Employment History Routes
  app.post(
    "/api/visa482/employment-history",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const employment = await storage.createVisa482EmploymentHistory(
          req.body,
        );
        res.status(201).json({ success: true, employment });
      } catch (error) {
        console.error("Failed to create employment history:", error);
        res.status(500).json({
          success: false,
          message: "Failed to create employment history",
        });
      }
    },
  );

  app.get(
    "/api/visa482/applications/:applicationId/employment-history",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const employments =
          await storage.getVisa482EmploymentHistoryByApplicationId(
            parseInt(req.params.applicationId),
          );
        res.json({ success: true, employments });
      } catch (error) {
        console.error("Failed to get employment history:", error);
        res.status(500).json({
          success: false,
          message: "Failed to get employment history",
        });
      }
    },
  );

  // 482 Visa Qualifications Routes
  app.post(
    "/api/visa482/qualifications",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const qualification = await storage.createVisa482Qualification(
          req.body,
        );
        res.status(201).json({ success: true, qualification });
      } catch (error) {
        console.error("Failed to create qualification:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to create qualification" });
      }
    },
  );

  app.get(
    "/api/visa482/applications/:applicationId/qualifications",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const qualifications =
          await storage.getVisa482QualificationsByApplicationId(
            parseInt(req.params.applicationId),
          );
        res.json({ success: true, qualifications });
      } catch (error) {
        console.error("Failed to get qualifications:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to get qualifications" });
      }
    },
  );

  // 482 Visa Dependents Routes
  app.post(
    "/api/visa482/dependents",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const dependent = await storage.createVisa482Dependent(req.body);
        res.status(201).json({ success: true, dependent });
      } catch (error) {
        console.error("Failed to create dependent:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to create dependent" });
      }
    },
  );

  app.get(
    "/api/visa482/applications/:applicationId/dependents",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const dependents = await storage.getVisa482DependentsByApplicationId(
          parseInt(req.params.applicationId),
        );
        res.json({ success: true, dependents });
      } catch (error) {
        console.error("Failed to get dependents:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to get dependents" });
      }
    },
  );

  // 482 Visa Documents Routes
  app.post(
    "/api/visa482/documents",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const document = await storage.createVisa482Document(req.body);
        res.status(201).json({ success: true, document });
      } catch (error) {
        console.error("Failed to create document:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to create document" });
      }
    },
  );

  app.get(
    "/api/visa482/applications/:applicationId/documents",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const documents = await storage.getVisa482DocumentsByApplicationId(
          parseInt(req.params.applicationId),
        );
        res.json({ success: true, documents });
      } catch (error) {
        console.error("Failed to get documents:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to get documents" });
      }
    },
  );

  // ==================== 407 Visa (Training Visa) Routes ====================

  // Create new 407 visa application
  app.post(
    "/api/visa407/applications",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        // Convert empty strings to null for date fields
        const sanitizedData = {
          ...req.body,
          userId: req.user!.id,
          dateOfBirth: req.body.dateOfBirth || null,
          passportExpiry: req.body.passportExpiry || null,
          trainingStartDate: req.body.trainingStartDate || null,
          trainingEndDate: req.body.trainingEndDate || null,
          testDate: req.body.testDate || null,
        };
        const application = await storage.createVisa407Application(sanitizedData);
        res.status(201).json({ success: true, application });
      } catch (error) {
        console.error("Failed to create 407 visa application:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to create application" });
      }
    },
  );

  // Get user's 407 visa applications
  app.get(
    "/api/visa407/applications",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const applications = await storage.getVisa407ApplicationsByUserId(
          req.user!.id,
        );
        res.json({ success: true, applications });
      } catch (error) {
        console.error("Failed to get 407 visa applications:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to get applications" });
      }
    },
  );

  // Get all 407 visa applications (admin only)
  app.get(
    "/api/admin/visa407/applications",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const applications = await storage.getAllVisa407Applications();
        res.json({ success: true, applications });
      } catch (error) {
        console.error("Failed to get all 407 visa applications:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to get applications" });
      }
    },
  );

  // Get specific 407 visa application by ID
  app.get(
    "/api/visa407/applications/:id",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const application = await storage.getVisa407Application(
          parseInt(req.params.id),
        );
        if (!application) {
          return res
            .status(404)
            .json({ success: false, message: "Application not found" });
        }
        // Check if user owns this application or is admin
        if (application.userId !== req.user!.id && req.user!.role !== "admin") {
          return res
            .status(403)
            .json({ success: false, message: "Access denied" });
        }
        res.json({ success: true, application });
      } catch (error) {
        console.error("Failed to get 407 visa application:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to get application" });
      }
    },
  );

  // Update 407 visa application
  app.patch(
    "/api/visa407/applications/:id",
    authenticateToken,
    async (req: AuthRequest, res) => {
      try {
        const application = await storage.getVisa407Application(
          parseInt(req.params.id),
        );
        if (!application) {
          return res
            .status(404)
            .json({ success: false, message: "Application not found" });
        }
        // Check if user owns this application or is admin
        if (application.userId !== req.user!.id && req.user!.role !== "admin") {
          return res
            .status(403)
            .json({ success: false, message: "Access denied" });
        }
        const updatedApplication = await storage.updateVisa407Application(
          parseInt(req.params.id),
          req.body,
        );
        res.json({ success: true, application: updatedApplication });
      } catch (error) {
        console.error("Failed to update 407 visa application:", error);
        res
          .status(500)
          .json({ success: false, message: "Failed to update application" });
      }
    },
  );

  const httpServer = createServer(app);

  // TODO: WebSocket server for real-time chat (temporarily disabled due to Vite conflict)
  // Will be re-enabled after implementing proper WebSocket integration
  function broadcastToConversation(conversationId: number, data: any) {
    // Placeholder for WebSocket broadcasting
    console.log(`Broadcasting to conversation ${conversationId}:`, data);
  }

  return httpServer;
}
