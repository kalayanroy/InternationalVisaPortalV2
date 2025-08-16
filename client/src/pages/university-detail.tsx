import { useState } from "react";
import { useParams, Link } from "wouter";
import { useEffect } from "react";
import {
  ArrowLeft,
  MapPin,
  Star,
  Calendar,
  Users,
  GraduationCap,
  Building,
  Phone,
  Mail,
  Globe,
  Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import Header from "@/components/header";
import Footer from "@/components/footer";
// University database - matches the universities from find-courses page
const universityDatabase = {
  "1": {
    id: "1",
    name: "Amity University London",
    shortName: "AMITY",
    location: "London, UK",
    country: "United Kingdom",
    founded: 2010,
    image: "/api/placeholder/1200/400",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/amity-london-logo.original.jpg",
    description:
      "Amity University London offers a unique educational experience with modern facilities and expert faculty in the heart of London.",
    fullDescription: `Amity University London offers a unique educational experience tailored to the needs of both local and international students.The university specialises in areas such as Business, Cyber Security, Computing, and Management, and focuses on delivering well designed, industry-relevant courses that help to prepare students for today’s competitive job market.Located in the heart of London, Amity University London offers a range of undergraduate and postgraduate programs with a strong emphasis on practical learning. With courses in Business Management, Cyber Security, Computing, and Media, students benefit from a balance of excellent teaching and real-world experience.`,
  },
  "2": {
    id: "2",
    name: "Arts University Bournemouth",
    shortName: "AUB",
    location: "Poole, England",
    country: "United Kingdom",
    founded: 1880,
    image: "/api/placeholder/1200/400",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/Arts_University_Bournemouth-logo.original.jpg",
    description:
      "Arts University Bournemouth (AUB) is one of the top specialist universities for Art and Design in the UK. Known for its high-quality education in creative subjects.",
    fullDescription: `Arts University Bournemouth (AUB) in the UK is one of the top specialist universities for Art and Design in the UK. Known for its high-quality education in creative subjects, it is the perfect university for someone who wants to pursue a career in a creative industry.Located in the beautiful southern town of Bournemouth, students will still be able to enjoy the excitement of a famously student-friendly city in combination with the laid back lifestyle of.Arts University Bournemouth is a fantastic choice for any creative students looking to study in a supportive, well-equipped environment. With its excellent reputation in the Arts and Design fields, strong industry links, and high employability rates, AUB offers a great foundation for students looking to build successful careers in creative industries.
`,
  },
  "3": {
    id: "3",
    name: "Aston University Birmingham",
    shortName: "Aston",
    location: "Birmingham, England",
    country: "United Kingdom",
    founded: 1890,
    image: "/api/placeholder/1200/400",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/aston-university-logo.original.jpg",
    description:
      "Aston University, located in the bustling city of Birmingham, is known for its focus on employability and real-world learning.",
    fullDescription: `Aston University, located in the bustling city of Birmingham, is known for its focus on employability and real-world learning. Offering a variety of courses, including Business, Healthcare Management, Law, and Engineering, Aston provides students with the practical skills and knowledge they need to succeed in their chosen careers. 
Smaller class sizes and interactive learning environments allow students to engage closely with their lecturers and classmates. Located in the heart of Birmingham, Aston has a friendly campus atmosphere, whilst giving students access to a big and exciting city.`,
  },
  "4": {
    id: "4",
    name: "Bangor University",
    shortName: "Bangor",
    location: "Bangor, Gwynedd, Wales",
    country: "United Kingdom",
    founded: 1838,
    image: "/api/placeholder/1200/400",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/bangor-logo.original.jpg",
    description:
      "Bangor University, located in the beautiful region of North West Wales, is known for its welcoming community and strong academic reputation. Founded in 1884, Bangor offers a wide variety of courses across subjects such as Law, Business, Environmental Science, Arts, and Health Sciences.",
    fullDescription: `Bangor University, located in the beautiful region of North West Wales, is known for its welcoming community and strong academic reputation. Founded in 1884, Bangor offers a wide variety of courses across subjects such as Law, Business, Environmental Science, Arts, and Health Sciences. With a focus on providing a friendly and supportive environment, Bangor helps students succeed both in their studies and personal lives.Bangor University is a research-led institution, which means it uses the latest knowledge to teach its students. The university’s smaller class sizes help students get more personal attention from their lecturers. This allows for more interaction and discussion, making it easier for students to understand their courses and feel supported throughout their studies.`,
  },
  "5": {
    id: "5",
    name: "Birkbeck University London",
    shortName: "Birkbeck",
    location: "London, England, United Kingdom",
    country: "United Kingdom",
    founded: 1843,
    image: "/api/placeholder/1200/400",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/Birkbeck-logo.original.original.webp",
    description:
      "Coventry University is a public research university in Coventry, England. The origins of Coventry University can be traced back to 1843.",
    fullDescription: `Birkbeck, University of London, found in the centre of London, is known for its distinctive approach to higher education. As part of the prestigious University of London, Birkbeck offers a combination of flexibility and excellent tuition, especially in subjects such as Philosophy, English, Communications and Media, Arts and Humanities and Psychology.

Founded in 1823, Birkbeck is well known as a brilliant choice for evening and part-time students. Its commitment to accessible and flexible learning makes it an fantastic option for students who want to balance their learning with their professional and personal lives. Birkbeck's research-intensive teaching also makes sure that students benefit from the latest knowledge in their chosen fields.

Its Central London location provides students access to one of the most exciting cities in the world, while giving them the flexibility needed to balance their other commitments. The university also supports career development through Birkbeck Talent, its own professional recruitment service that connects students with top employers.
 `,
  },
  "6": {
    id: "6",
    name: "Bishop Grosseteste University",
    shortName: "Bishop",
    location: "Lincoln, Lincolnshire, England.",
    country: "United Kingdom",
    founded: 1966,
    image: "/api/placeholder/1200/400",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/Bishop_Groseteste_University-logo.original.original.webp",
    description:
      "Bishop Grosseteste University (BGU) is located in the historic city of Lincoln. Established in 1862, BGU has a long tradition of providing excellent education, with a focus on creating a close-knit, supportive community",
    fullDescription: `Bishop Grosseteste University (BGU) is located in the historic city of Lincoln. Established in 1862, BGU has a long tradition of providing excellent education, with a focus on creating a close-knit, supportive community. It offers a range of undergraduate and postgraduate courses, including Education, Psychology, Business, History, and Health and Social Care, and prides itself on its commitment to student wellbeing and personal development.

BGU is a small university with a friendly, welcoming atmosphere, where students are treated as individuals and given the support they need to succeed. The university is known for its strong focus on teaching quality and close student-staff relationships. 
The university’s commitment to inclusion and diversity means it supports students from all backgrounds, ensuring that everyone feels welcome and valued.`,
  },
  "7": {
    id: "7",
    name: "Birmingham City University",
    shortName: "Birmingham",
    location: "Birmingham B4 7BD, United Kingdom.",
    country: "United Kingdom",
    founded: 1966,
    image: "/api/placeholder/1200/400",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/birmingham-city-logo.original.original.webp",
    description:
      "Birmingham City University (BCU) is located in Birmingham, the UK’s second-largest city. Established in 1843, BCU focuses on preparing students for careers by building strong connections with relevant industries.",
    fullDescription: `Birmingham City University (BCU) is located in Birmingham, the UK’s second-largest city. Established in 1843, BCU focuses on preparing students for careers by building strong connections with relevant industries.

The university offers a wide variety of courses, including Business, Media, Health, and The Arts, with strengths in fields like Architecture, Performing Arts, and Fashion.
Birmingham City University offers a fantastic educational experience, combining practical learning with a focus on employability. Located in the busy, diverse city of Birmingham, BCU provides cutting-edge facilities and a lot of opportunities for students to gain real-world experience. `,
  },
  "8": {
    id: "8",
    name: "BPP University",
    shortName: "Birmingham",
    location: "London W12 8AA, United Kingdom",
    country: "United Kingdom",
    founded: 1966,
    image: "/api/placeholder/1200/400",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/BPP_University_-logo.original.jpg",
    description:
      "Founded in 1976 by Alan Brierley, Richard Price, and Charles Prior, BPP University started as a training ground for accountancy students under the name Brierley Price Prior. It earned degree-awarding powers in 2007 and became a university in 2013.",
    fullDescription: `Founded in 1976 by Alan Brierley, Richard Price, and Charles Prior, BPP University started as a training ground for accountancy students under the name Brierley Price Prior. It earned degree-awarding powers in 2007 and became a university in 2013. The institution now educates over 38,000 students and has study centers across the UK, including six in London.

BPP's campuses are well equipped with modern resources and technology. The University offers undergraduate and postgraduate programmes with courses in accountancy, finance, law, data and analytics, digital marketing, business, and nursing. To make sure that its students meet industry needs, the school collaborates with leading employers and professional bodies to design the courses that they offer.`,
  },
  "9": {
    id: "9",
    name: "Brunel University London",
    shortName: "Birmingham",
    location: "Uxbridge area of London, England",
    country: "United Kingdom",
    founded: 1966,
    image: "/api/placeholder/1200/400",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/brunel-logo.original.original.webp",
    description:
      "Brunel University London, located in Uxbridge, West London, is an established university with a strong emphasis on research and practical learning.",
    fullDescription: `Brunel University London, located in Uxbridge, West London, is an established university with a strong emphasis on research and practical learning. Founded in 1966, Brunel is known for combining academic knowledge with real-world experience. With over 13,000 students from more than 150 countries, Brunel has a very international environment, making it a great choice for students from abroad.
Brunel University London offers a modern and supportive educational environment, blending academic excellence with real-world experience. Its strong links to industry, diverse student community, and fantastic location make it an excellent choice for students seeking to advance in their chosen field.`,
  },
  "10": {
    id: "10",
    name: "Buckinghamshire New University",
    shortName: "Buckinghamshire",
    location: "Buckinghamshire, England",
    country: "United Kingdom",
    founded: 1966,
    image: "/api/placeholder/1200/400",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/Buckinghamshire_New_University-logo.original.jpg",
    description:
      "Founded in 1891, Buckinghamshire New University is an excellent university, with a speciality in Aviation. Since obtaining university status in 2007, it has continued to expand, now enrolling over 8,000 students",
    fullDescription: `Founded in 1891, Buckinghamshire New University is an excellent university, with a speciality in Aviation. Since obtaining university status in 2007, it has continued to expand, now enrolling over 8,000 students. The institution is well known for providing a wide range of degrees, including renowned Air Transport, Commercial Pilot Training and Policing degrees.

With more than 130 years of combined teaching expertise, Buckinghamshire New University is committed to helping its students in acquiring the skills needed for their chosen fields of study. You’ll benefit from the university's close contacts with businesses, learning opportunities such as workshops and placements, and enthusiastic instructors with practical expertise in the field.`,
  },
};

// Mock university data - would normally come from API
const getUniversityData = (id: string) => {
  const university = universityDatabase[id as keyof typeof universityDatabase];

  if (!university) {
    // Default fallback to Arts University Bournemouth
    return universityDatabase["2"];
  }

  // Generate dynamic data based on university
  const generateUniversityStats = (uni: any) => {
    const statsMap: Record<string, any> = {
      "1": {
        foundingYear: "2010",
        guardiankings: "#983",
        worldRanking: "THE: 1862",
        ukRanking: "QS: #1001",
        graduateAvailable: "95%",
      },
      "2": {
        foundingYear: "1880",
        guardiankings: "#100",
        worldRanking: "Not Rated",
        ukRanking: "Not Rated",
        graduateAvailable: "DA",
      },
      "3": {
        foundingYear: "1890",
        guardiankings: "#67",
        worldRanking: "THE: 601-800",
        ukRanking: "QS: #701-750",
        graduateAvailable: "92%",
      },
      "4": {
        foundingYear: "1838",
        guardiankings: "#35",
        worldRanking: "THE: 401-500",
        ukRanking: "QS: #651-700",
        graduateAvailable: "89%",
      },
      "5": {
        foundingYear: "1843",
        guardiankings: "#25",
        worldRanking: "THE: 351-400",
        ukRanking: "QS: #511-520",
        graduateAvailable: "94%",
      },
      "6": {
        foundingYear: "1966",
        guardiankings: "#45",
        worldRanking: "THE: 501-600",
        ukRanking: "QS: #801-1000",
        graduateAvailable: "88%",
      },
    };
    return statsMap[uni.id] || statsMap["2"];
  };

  const generatePrograms = (uni: any) => {
    const programsMap: Record<string, any[]> = {
      "1": [
        {
          name: "BSc Computer Science",
          level: "Undergraduate",
          intake: "September 2025",
        },
        {
          name: "MBA Business Administration",
          level: "Postgraduate",
          intake: "September 2025",
        },
        {
          name: "MSc Data Science",
          level: "Postgraduate",
          intake: "January 2025",
        },
        {
          name: "BBA International Business",
          level: "Undergraduate",
          intake: "September 2025",
        },
        {
          name: "BSc Engineering",
          level: "Undergraduate",
          intake: "September 2025",
        },
      ],
      "2": [
        { name: "BA Acting", level: "Undergraduate", intake: "September 2025" },
        {
          name: "BA Animation Production",
          level: "Undergraduate",
          intake: "September 2025",
        },
        {
          name: "BA Architecture Part 1 ARB RIBA",
          level: "Undergraduate",
          intake: "September 2025",
        },
        {
          name: "BA Commercial Photography",
          level: "Undergraduate",
          intake: "September 2025",
        },
        {
          name: "BA Creative Direction",
          level: "Undergraduate",
          intake: "September 2025",
        },
      ],
      "3": [
        {
          name: "BSc Business Management",
          level: "Undergraduate",
          intake: "September 2025",
        },
        {
          name: "MSc Maritime Studies",
          level: "Postgraduate",
          intake: "September 2025",
        },
        {
          name: "BA Architecture",
          level: "Undergraduate",
          intake: "September 2025",
        },
        {
          name: "BSc Computing",
          level: "Undergraduate",
          intake: "January 2025",
        },
        {
          name: "MA Creative Writing",
          level: "Postgraduate",
          intake: "September 2025",
        },
      ],
      "4": [
        {
          name: "BA Media Communications",
          level: "Undergraduate",
          intake: "September 2025",
        },
        {
          name: "MSc Computer Science",
          level: "Postgraduate",
          intake: "September 2025",
        },
        {
          name: "BA Fashion Design",
          level: "Undergraduate",
          intake: "September 2025",
        },
        {
          name: "MBA Global Business",
          level: "Postgraduate",
          intake: "January 2025",
        },
        {
          name: "BSc Psychology",
          level: "Undergraduate",
          intake: "September 2025",
        },
      ],
      "5": [
        {
          name: "BEng Automotive Engineering",
          level: "Undergraduate",
          intake: "September 2025",
        },
        {
          name: "MSc International Business",
          level: "Postgraduate",
          intake: "September 2025",
        },
        {
          name: "BSc Nursing",
          level: "Undergraduate",
          intake: "September 2025",
        },
        {
          name: "BA Art and Design",
          level: "Undergraduate",
          intake: "January 2025",
        },
        {
          name: "MSc Engineering Management",
          level: "Postgraduate",
          intake: "September 2025",
        },
      ],
      "6": [
        {
          name: "BSc Pharmacy",
          level: "Undergraduate",
          intake: "September 2025",
        },
        {
          name: "MSc Management",
          level: "Postgraduate",
          intake: "September 2025",
        },
        {
          name: "BEng Civil Engineering",
          level: "Undergraduate",
          intake: "September 2025",
        },
        {
          name: "BSc Optometry",
          level: "Undergraduate",
          intake: "September 2025",
        },
        {
          name: "MA Peace Studies",
          level: "Postgraduate",
          intake: "January 2025",
        },
      ],
    };
    return programsMap[uni.id] || programsMap["2"];
  };

  return {
    ...university,

    // Rankings and stats
    stats: generateUniversityStats(university),

    rankings: {
      guardian: `${generateUniversityStats(university).guardiankings} | The World Rankings, Year 2024 - ${generateUniversityStats(university).worldRanking} | QS World Rankings, Year 2024 - ${generateUniversityStats(university).ukRanking}`,
    },

    // Programs
    programs: generatePrograms(university),

    // Services
    services: {
      facilities: `Studying at ${university.name} gives students access to excellent modern facilities and services designed to support academic success. The university provides state-of-the-art learning spaces, laboratories, libraries, and specialized facilities relevant to their programs.`,
      support:
        "The university provides comprehensive student support services including mental health support, financial advice, career counselling, and academic guidance.",
    },

    // Student Life
    studentLife: {
      community: `${university.name} has a diverse and vibrant community where students from different backgrounds come together to learn, collaborate, and grow together.`,
      location: `Located in ${university.location}, students enjoy access to a dynamic environment that combines academic excellence with rich cultural and social opportunities.`,
      transport: `The area offers excellent transport links making it easy to explore surrounding areas and connect with major cities. Students have access to various entertainment, dining, and recreational facilities.`,
      activities:
        "Students can participate in a wide variety of clubs, societies, and extracurricular activities, making it easy to meet new people, develop new skills, and explore diverse interests.",
    },

    // Accommodation
    accommodation: `${university.name} offers various accommodation options for students. The university provides on-campus residence halls and assists students in finding suitable private accommodation. First-year students are given priority for university-managed housing, and the accommodation services team is available to help all students find appropriate housing solutions.`,

    faculties: ["Art & Design", "Media & Communication", "Performance"],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: ["September", "January"],
  };
};

export default function UniversityDetail() {
  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);

  const { id } = useParams<{ id: string }>();
  const [activeSection, setActiveSection] = useState("overview");
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);

  // Form states for contact form
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    countryOfResidence: "",
    inUKNow: "",
    typeOfStudy: "",
    subjectInterested: "",
    privacy: false,
  });

  if (!id) return <div>University not found</div>;

  const university = getUniversityData(id);

  const sidebarSections = [
    { id: "overview", label: "University Overview", icon: Building },
    { id: "programmes", label: "University Programmes", icon: GraduationCap },
    { id: "rankings", label: "University Rankings", icon: Star },
    { id: "services", label: "Services", icon: Users },
    { id: "student-life", label: "Student Life", icon: Users },
    { id: "accommodation", label: "Accommodation", icon: Building },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission
  };

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Overview
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                <Link href="#" className="text-blue-600 hover:underline">
                  {university.name}
                </Link>{" "}
                {university.description}
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                {university.fullDescription}
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                {university.name} offers excellent facilities and comprehensive
                programs designed to prepare students for successful careers in
                their chosen fields...
              </p>
              <Button variant="link" className="text-blue-600 p-0">
                Read More
              </Button>
            </div>

            {/* Video Section */}
            <div className="bg-gray-900 rounded-lg overflow-hidden aspect-video relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="w-0 h-0 border-l-8 border-l-white border-t-4 border-t-transparent border-b-4 border-b-transparent ml-1"></div>
                  </div>
                  <p className="text-lg font-semibold">
                    {university.shortName} | This is {university.shortName}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case "programmes":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {university.name} Programmes
            </h2>

            {/* Filter Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Faculties" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="art-design">Art & Design</SelectItem>
                  <SelectItem value="media">Media & Communication</SelectItem>
                  <SelectItem value="performance">Performance</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Study Levels" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="undergraduate">Undergraduate</SelectItem>
                  <SelectItem value="postgraduate">Postgraduate</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Intakes" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="september">September</SelectItem>
                  <SelectItem value="january">January</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Programs Table - Desktop */}
            <div className="hidden md:block bg-white rounded-lg overflow-hidden">
              <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-4 py-3">
                <div className="grid grid-cols-4 gap-4 font-semibold">
                  <div>Course Name</div>
                  <div>Study Level</div>
                  <div>Intake</div>
                  <div>Action</div>
                </div>
              </div>

              <div className="divide-y divide-gray-200">
                {university.programs.map((program, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-4 gap-4 px-4 py-4 hover:bg-gray-50"
                  >
                    <div className="font-medium text-gray-900">
                      {program.name}
                    </div>
                    <div className="text-gray-600">{program.level}</div>
                    <div className="text-gray-600">{program.intake}</div>
                    <div>
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white rounded-full px-4"
                      >
                        Learn More
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Programs Cards - Mobile */}
            <div className="md:hidden space-y-4">
              {university.programs.map((program, index) => (
                <Card key={index} className="border border-gray-200">
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {program.name}
                    </h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>
                        <span className="font-medium">Level:</span>{" "}
                        {program.level}
                      </div>
                      <div>
                        <span className="font-medium">Intake:</span>{" "}
                        {program.intake}
                      </div>
                    </div>
                    <Button
                      size="sm"
                      className="w-full mt-4 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white rounded-full"
                    >
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center py-4 space-x-2">
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
                ‹
              </Button>
              <Button
                variant="default"
                size="sm"
                className="w-8 h-8 p-0 bg-blue-600"
              >
                1
              </Button>
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
                2
              </Button>
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
                3
              </Button>
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
                4
              </Button>
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
                5
              </Button>
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
                ›
              </Button>
            </div>
          </div>
        );

      case "rankings":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              University Rankings
            </h2>

            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700 mb-4">
                <strong>Guardian Ranking:</strong> #100 | The World Rankings,
                Year 2024 - #909009 | QS World Rankings, Year 2024 - #909009
              </p>
            </div>

            <div className="prose prose-gray max-w-none">
              <p>
                In regard to rankings, Arts University Bournemouth (AUB) is
                consistently recognised for its excellence in creative
                education. It has been ranked as one of the top specialist
                universities in the UK for art and design by the{" "}
                <Link href="#" className="text-blue-600 hover:underline">
                  Sunday Times Good University Guide 2025
                </Link>{" "}
                and is also listed in the top 100 UK universities by the{" "}
                <Link href="#" className="text-blue-600 hover:underline">
                  Complete University Guide
                </Link>
                .
              </p>
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Services</h3>
              <div className="prose prose-gray max-w-none">
                <p className="mb-4">{university.services.facilities}</p>
                <p>{university.services.support}</p>
              </div>

              <div className="mt-8 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-lg text-center">
                <p className="text-lg font-semibold">
                  Can't find your dream university? Click here to explore more
                  top UK universities chosen just for you!
                </p>
              </div>
            </div>
          </div>
        );

      case "services":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Services</h2>
            <div className="prose prose-gray max-w-none">
              <p className="mb-4">{university.services.facilities}</p>
              <p>{university.services.support}</p>
            </div>
          </div>
        );

      case "student-life":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Student Life
            </h2>
            <div className="prose prose-gray max-w-none space-y-4">
              <p>{university.studentLife.community}</p>
              <p>{university.studentLife.location}</p>
              <p>{university.studentLife.transport}</p>
              <p>{university.studentLife.activities}</p>
            </div>
          </div>
        );

      case "accommodation":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Accommodation
            </h2>
            <div className="prose prose-gray max-w-none">
              <p>{university.accommodation}</p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <Link href="/" className="hover:text-gray-700">
                🏠 Home
              </Link>
              <span>›</span>
              <Link href="/universities" className="hover:text-gray-700">
                Universities
              </Link>
              <span>›</span>
              <span className="text-gray-900">{university.name}</span>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="relative h-64 md:h-80 bg-gradient-to-r from-orange-400 to-orange-600 overflow-hidden">
          <div className="absolute inset-0">
            <div className="w-full h-full bg-gradient-to-r from-black/50 to-transparent"></div>
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
            <div className="text-white">
              <div className="flex items-center space-x-4 mb-2">
                <img
                  src={university.logo}
                  alt={`${university.name} logo`}
                  className="w-18 h-18 object-contain rounded-md"
                />
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold">
                    {university.name}
                  </h1>
                  <div className="flex items-center text-white/90 mt-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span>Location: {university.location}</span>
                  </div>
                </div>
              </div>
              {/*<div className="flex flex-wrap gap-4 mt-4">
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  Enquire Now
                </Button>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-gray-900"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>*/}
            </div>
          </div>

          {/* Stats Cards */}
          <div className="absolute bottom-4 right-4 hidden lg:block">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 min-w-80">
              <div className="grid grid-cols-5 gap-4 text-white text-center">
                <div>
                  <Building className="h-6 w-6 mx-auto mb-1" />
                  <div className="text-lg font-bold">
                    {university.stats.foundingYear}
                  </div>
                  <div className="text-xs opacity-90">Founding Year</div>
                </div>
                <div>
                  <Star className="h-6 w-6 mx-auto mb-1" />
                  <div className="text-lg font-bold">
                    {university.stats.guardiankings}
                  </div>
                  <div className="text-xs opacity-90">Guardian Ranking</div>
                </div>
                <div>
                  <Globe className="h-6 w-6 mx-auto mb-1" />
                  <div className="text-lg font-bold">
                    {university.stats.worldRanking}
                  </div>
                  <div className="text-xs opacity-90">QS World Ranking</div>
                </div>
                <div>
                  <Users className="h-6 w-6 mx-auto mb-1" />
                  <div className="text-lg font-bold">
                    {university.stats.ukRanking}
                  </div>
                  <div className="text-xs opacity-90">UK Ranking</div>
                </div>
                <div>
                  <GraduationCap className="h-6 w-6 mx-auto mb-1" />
                  <div className="text-lg font-bold">
                    {university.stats.graduateAvailable}
                  </div>
                  <div className="text-xs opacity-90">Graduate Available</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="lg:grid lg:grid-cols-4 lg:gap-8">
            {/* Mobile Navigation */}
            <div className="lg:hidden mb-6">
              <Select value={activeSection} onValueChange={setActiveSection}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select Section" />
                </SelectTrigger>
                <SelectContent>
                  {sidebarSections.map((section) => {
                    const Icon = section.icon;
                    return (
                      <SelectItem key={section.id} value={section.id}>
                        <div className="flex items-center">
                          <Icon className="h-4 w-4 mr-2" />
                          {section.label}
                        </div>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>

            {/* Desktop Sidebar */}
            <div className="hidden lg:block lg:col-span-1">
              <Card className="sticky top-4">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg">Navigation</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <nav className="space-y-1">
                    {sidebarSections.map((section) => {
                      const Icon = section.icon;
                      return (
                        <button
                          key={section.id}
                          onClick={() => setActiveSection(section.id)}
                          className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                            activeSection === section.id
                              ? "bg-blue-600 text-white"
                              : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                          }`}
                        >
                          <Icon className="h-4 w-4 mr-3" />
                          {section.label}
                        </button>
                      );
                    })}
                  </nav>
                </CardContent>
              </Card>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-3 mt-8 lg:mt-0">
              <Card>
                <CardContent className="p-6">{renderContent()}</CardContent>
              </Card>

              {/* Contact Form Section */}
              {/*<Card className="mt-8">
                <CardHeader>
                  <CardTitle className="text-center text-2xl text-blue-900">
                    Talk to our Experts
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          placeholder="Enter the first name"
                          value={formData.firstName}
                          onChange={(e) =>
                            handleInputChange("firstName", e.target.value)
                          }
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          placeholder="Enter the last name"
                          value={formData.lastName}
                          onChange={(e) =>
                            handleInputChange("lastName", e.target.value)
                          }
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter email address"
                          value={formData.email}
                          onChange={(e) =>
                            handleInputChange("email", e.target.value)
                          }
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="mobile">Mobile *</Label>
                        <div className="flex">
                          <Select defaultValue="91">
                            <SelectTrigger className="w-20">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="91">🇮🇳 +91</SelectItem>
                              <SelectItem value="44">🇬🇧 +44</SelectItem>
                              <SelectItem value="1">🇺🇸 +1</SelectItem>
                            </SelectContent>
                          </Select>
                          <Input
                            id="mobile"
                            placeholder="+44"
                            className="flex-1 ml-2"
                            value={formData.mobile}
                            onChange={(e) =>
                              handleInputChange("mobile", e.target.value)
                            }
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="country">Country Of Residence *</Label>
                        <Select
                          onValueChange={(value) =>
                            handleInputChange("countryOfResidence", value)
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select Country" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="india">India</SelectItem>
                            <SelectItem value="uk">United Kingdom</SelectItem>
                            <SelectItem value="usa">United States</SelectItem>
                            <SelectItem value="canada">Canada</SelectItem>
                            <SelectItem value="australia">Australia</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Are you in UK right now? *</Label>
                        <div className="flex space-x-4 mt-2">
                          <label className="flex items-center">
                            <input
                              type="radio"
                              name="inUKNow"
                              value="yes"
                              onChange={(e) =>
                                handleInputChange("inUKNow", e.target.value)
                              }
                              className="mr-2"
                            />
                            Yes
                          </label>
                          <label className="flex items-center">
                            <input
                              type="radio"
                              name="inUKNow"
                              value="no"
                              onChange={(e) =>
                                handleInputChange("inUKNow", e.target.value)
                              }
                              className="mr-2"
                            />
                            No
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="typeOfStudy">Type of Study *</Label>
                        <Select
                          onValueChange={(value) =>
                            handleInputChange("typeOfStudy", value)
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Please select" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="undergraduate">
                              Undergraduate
                            </SelectItem>
                            <SelectItem value="postgraduate">
                              Postgraduate
                            </SelectItem>
                            <SelectItem value="phd">PhD</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="subject">Subject Interested *</Label>
                        <Select
                          onValueChange={(value) =>
                            handleInputChange("subjectInterested", value)
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Please select" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="art-design">
                              Art & Design
                            </SelectItem>
                            <SelectItem value="business">Business</SelectItem>
                            <SelectItem value="engineering">
                              Engineering
                            </SelectItem>
                            <SelectItem value="medicine">Medicine</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="privacy"
                        checked={formData.privacy}
                        onCheckedChange={(checked) =>
                          handleInputChange("privacy", checked.toString())
                        }
                      />
                      <Label
                        htmlFor="privacy"
                        className="text-sm text-gray-600 leading-relaxed"
                      >
                        I hereby certify that, to the best of my knowledge, the
                        provided information is true and accurate. The documents
                        provided are genuine and the applicant named above is a
                        genuine student and intends to fulfil their student visa
                        in its entirety.{" "}
                        <Link
                          href="/privacy-policy"
                          className="text-blue-600 hover:underline"
                        >
                          Privacy Policy
                        </Link>{" "}
                        *
                      </Label>
                    </div>

                    <div className="text-center">
                      <Button
                        type="submit"
                        className="bg-gradient-to-r from-blue-900 to-purple-800 hover:from-blue-800 hover:to-purple-700 text-white px-8 py-3 text-lg"
                        disabled={!formData.privacy}
                      >
                        Submit
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card> */}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
