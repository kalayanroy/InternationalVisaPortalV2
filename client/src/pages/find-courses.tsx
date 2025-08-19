import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { useEffect } from "react";


import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Select from "react-select";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Search,
  MapPin,
  Calendar,
  Users,
  Star,
  Filter,
  ChevronDown,
} from "lucide-react";
import { Link, useLocation, useSearch } from "wouter";

interface University {
  id: string;
  name: string;
  location: string;
  country?: string;
  logo: string;
  founded: string;
  guardianRank?: string;
  ranking?: string;
  studentsRank?: string;
  researchRank?: string;
  description: string;
  tags: string[];
  faculties: string[];
  studyLevels: string[];
  intakeMonths: string[];
}

const universities: University[] = [
  {
    id: "1",
    name: "Amity University London",
    location: "London, UK",
    country: "United Kingdom",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/amity-london-logo.original.jpg",
    founded: "2010",
    guardianRank: "983",
    ranking: "THE: 1862",
    studentsRank: "QS: #1001",
    description:
      "Amity University London offers a unique educational experience with modern facilities and expert faculty.",
    tags: ["Business", "Management", "Engineering"],
    faculties: ["Business and Management", "Engineering", "Computing"],
    studyLevels: ["Undergraduate", "Masters", "PhD Doctorate"],
    intakeMonths: ["January", "September", "May"],
  },
  {
    id: "2",
    name: "Arts University Bournemouth",
    location: "Bournemouth, UK",
    country: "United Kingdom",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/Arts_University_Bournemouth-logo.original.jpg",
    founded: "1885",
    guardianRank: "65",
    ranking: "THE: Not Ranked",
    studentsRank: "QS: Not Ranked",
    description:
      "The Arts University Bournemouth is a specialist university offering creative and performance courses.",
    tags: ["Arts", "Design", "Media"],
    faculties: ["Business and Management", "Computing"],
    studyLevels: ["Undergraduate", "Masters", "Foundation"],
    intakeMonths: ["September", "January", "May"],
  },
  {
    id: "3",
    name: "University of Greenwich",
    location: "London, UK",
    country: "United Kingdom",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/aston-university-logo.original.jpg",
    founded: "1890",
    guardianRank: "67",
    ranking: "THE: #601-800",
    studentsRank: "QS: #701-750",
    description:
      "University of Greenwich is a public university located in London and Kent, United Kingdom.",
    tags: ["Business", "Engineering", "Health Sciences"],
    faculties: [
      "Business and Management",
      "Engineering",
      "Medicine and Dentistry",
    ],
    studyLevels: ["Undergraduate", "Masters", "PhD Doctorate"],
    intakeMonths: ["September", "January"],
  },
  {
    id: "4",
    name: "University of Westminster",
    location: "London, UK",
    country: "United Kingdom",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/bangor-logo.original.jpg",
    founded: "1838",
    guardianRank: "35",
    ranking: "THE: #401-500",
    studentsRank: "QS: #651-700",
    description:
      "University of Westminster is a public university based in London, United Kingdom.",
    tags: ["Media", "Business", "Architecture"],
    faculties: ["Allied Health", "Law", "Medicine and Dentistry"],
    studyLevels: ["Undergraduate", "Masters", "PhD Doctorate", "Foundation"],
    intakeMonths: ["September", "January", "June"],
  },
  {
    id: "5",
    name: "Birkbeck University London",
    location: "London, England, United Kingdom",
    country: "United Kingdom",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/1/13/Birkbeck%2C_University_of_London_logo.svg/1920px-Birkbeck%2C_University_of_London_logo.svg.png",
    founded: "1843",
    guardianRank: "25",
    ranking: "THE: #351-400",
    studentsRank: "QS: #511-520",
    description:
      "Birkbeck University London is a public research university in Coventry, England.",
    tags: ["Engineering", "Business", "Health"],
    faculties: ["Law", "Business and Management", "Computing"],
    studyLevels: ["Masters", "PhD Doctorate", "Top-up Degree"],
    intakeMonths: ["September", "January", "June"],
  },
  {
    id: "6",
    name: "Bishop Grosseteste University",
    location: "Lincoln, Lincolnshire, England.",
    country: "United Kingdom",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/Bishop_Groseteste_University-logo.original.original.webp",
    founded: "1966",
    guardianRank: "45",
    ranking: "THE: #501-600",
    studentsRank: "QS: #801-1000",
    description:
      "Bishop Grosseteste University (BGU) is located in the historic city of Lincoln.",
    tags: ["Engineering", "Management", "Health"],
    faculties: ["Nursing and Midwifery", "Allied Health"],
    studyLevels: ["Undergraduate", "Foundation", "Top-up Degree"],
    intakeMonths: ["September", "February"],
  },
  {
    id: "7",
    name: "Birmingham City University",
    location: "Birmingham B4 7BD, United Kingdom.",
    country: "United Kingdom",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/birmingham-city-logo.original.original.webp",
    founded: "1827",
    guardianRank: "18",
    ranking: "THE: #21",
    studentsRank: "QS: #21",
    description:
      "Birmingham City University (BCU) is located in Birmingham, the UK’s second-largest city.",
    tags: ["Research", "Medicine", "Engineering"],
    faculties: [
      "Medicine and Dentistry",
      "Engineering",
      "Business and Management",
    ],
    studyLevels: ["Undergraduate", "Masters", "PhD Doctorate"],
    intakeMonths: ["September", "January"],
  },
  {
    id: "8",
    name: "BPP University",
    location: "London W12 8AA, United Kingdom",
    country: "United Kingdom",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/BPP_University_-logo.original.jpg",
    founded: "1853",
    guardianRank: "14",
    ranking: "THE: #37",
    studentsRank: "QS: #13",
    description:
      "BPP University started as a training ground for accountancy students under the name Brierley Price Prior.",
    tags: ["Research", "Medicine", "Sciences"],
    faculties: ["Medicine and Dentistry", "Engineering", "Law"],
    studyLevels: ["Undergraduate", "Masters", "PhD Doctorate"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "9",
    name: "Brunel University London",
    location: "Uxbridge area of London, England",
    country: "United Kingdom",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/brunel-logo.original.original.webp",
    founded: "1862",
    guardianRank: "Not Ranked",
    ranking: "THE: Not Ranked",
    studentsRank: "QS: #701",
    description:
      "Birmingham City University (BCU) is a small public university offering specialized programs.",
    tags: ["Education", "Teacher Training", "Theology"],
    faculties: ["Nursing and Midwifery", "Allied Health"],
    studyLevels: ["Undergraduate", "Foundation", "Top-up Degree"],
    intakeMonths: ["September", "February"],
  },
  {
    id: "10",
    name: "Buckinghamshire New University",
    location: " Buckinghamshire, England",
    country: "United Kingdom",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/Buckinghamshire_New_University-logo.original.jpg",
    founded: "1862",
    guardianRank: "Not Ranked",
    ranking: "THE: Not Ranked",
    studentsRank: "QS: #701",
    description:
      "Birmingham City University (BCU) is a small public university offering specialized programs.",
    tags: ["Education", "Teacher Training", "Theology"],
    faculties: ["Nursing and Midwifery", "Allied Health"],
    studyLevels: ["Undergraduate", "Foundation", "Top-up Degree"],
    intakeMonths: ["September", "February"],
  },
  {
    id: "11",
    name: "Canterbury Christ Church University",
    location: "Canterbury, Kent, England",
    country: "United Kingdom",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/canterbury-christ-church-logo.original.webp",
    founded: "1862",
    guardianRank: "Not Ranked",
    ranking: "THE: Not Ranked",
    studentsRank: "QS: #701",
    description:
      "Canterbury Christ Church University (CCCU) is a friendly and welcoming university in the historic city of Canterbury, with additional campuses in Medway and Tunbridge Wells. ",
    tags: ["Education", "Teacher Training", "Theology"],
    faculties: ["Nursing and Midwifery", "Allied Health"],
    studyLevels: ["Undergraduate", "Foundation", "Top-up Degree"],
    intakeMonths: ["September", "February"],
  },
  {
    id: "12",
    name: "Cardiff Metropolitan University",
    location: "Cardiff, Wales",
    country: "United Kingdom",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/Cardiff_Metropolitan_University-logo.original.original.webp",
    founded: "1862",
    guardianRank: "Not Ranked",
    ranking: "THE: Not Ranked",
    studentsRank: "QS: #701",
    description:
      "Cardiff Metropolitan University, often called Cardiff Met, is a university located in Cardiff, the capital of Wales. It offers a variety of undergraduate and postgraduate courses, including Business, Health Sciences, Art and Design, Education, and Sports Science. ",
    tags: ["Education", "Teacher Training", "Theology"],
    faculties: ["Nursing and Midwifery", "Allied Health"],
    studyLevels: ["Undergraduate", "Foundation", "Top-up Degree"],
    intakeMonths: ["September", "February"],
  },
  {
    id: "13",
    name: "Coventry University",
    location: "Coventry, England",
    country: "United Kingdom",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/IMG-20240813-WA0027.original.original.webp",
    founded: "1862",
    guardianRank: "Not Ranked",
    ranking: "THE: Not Ranked",
    studentsRank: "QS: #701",
    description:
      "Coventry University is a respected university in the city of Coventry, England, with additional campuses in London and Scarborough. Coventry University has courses that include a wide range of undergraduate and postgraduate courses in fields like Engineering, Business, Art and Design, Health Sciences, and Media. ",
    tags: ["Education", "Teacher Training", "Theology"],
    faculties: ["Nursing and Midwifery", "Allied Health"],
    studyLevels: ["Undergraduate", "Foundation", "Top-up Degree"],
    intakeMonths: ["September", "February"],
  },
  {
    id: "14",
    name: "The University of Sydney",
    location: "Sydney, New South Wales",
    country: "Australia",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1PT8W2hmo59_iOHyQVeLe3CxXQHt6LP4X8A&s",
    founded: "1850",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description:
      "Australia’s oldest public research university; Group of Eight member.",
    tags: ["Education", "Research University"],
    faculties: [
      "Arts & Humanities",
      "Science & Engineering",
      "Business & Economics",
      "Health & Medicine",
    ],
    studyLevels: ["Undergraduate", "Postgraduate", "Research"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "15",
    name: "University of Tasmania",
    location: "Hobart, Tasmania",
    country: "Australia",
    logo: "data:image/png;base64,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",
    founded: "1890",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description:
      "Fourth-oldest Australian university with strengths in sustainability and marine studies.",
    tags: ["Education", "Research University"],
    faculties: [
      "Arts & Humanities",
      "Science & Engineering",
      "Business & Economics",
      "Health & Medicine",
    ],
    studyLevels: ["Undergraduate", "Postgraduate", "Research"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "16",
    name: "Federation University Australia",
    location: "Ballarat, Victoria",
    country: "Australia",
    logo: "https://www.federation.edu.au/contentassets/5de6b8829b7343528c6d662a0474eb9b/federation-uni_logo_blue-2024_rgb.png",
    founded: "1994",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description:
      "Dual-sector university with roots back to 1870; regional focus.",
    tags: ["Education", "Regional", "Applied Learning"],
    faculties: [
      "Arts & Humanities",
      "Science & Engineering",
      "Business & Economics",
      "Health & Medicine",
    ],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "17",
    name: "University of New England",
    location: "Armidale, New South Wales",
    country: "Australia",
    logo: "https://www.une.edu.au/_design/une-corporate-website/site-name-website/logo.png",
    founded: "1938",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description:
      "First Australian university established outside a state capital.",
    tags: ["Education", "Regional"],
    faculties: [
      "Arts & Humanities",
      "Science & Engineering",
      "Business & Economics",
      "Health & Medicine",
    ],
    studyLevels: ["Undergraduate", "Postgraduate", "Research"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "18",
    name: "Australian National University",
    location: "Canberra, Australian Capital Territory",
    country: "Australia",
    logo: "https://d1blp3aor2iuhp.cloudfront.net/images/logos/logo-ANU-black.svg",
    founded: "1946",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description:
      "Australia’s national university; Group of Eight; research-intensive.",
    tags: ["Education", "Research University", "Go8"],
    faculties: [
      "Arts & Humanities",
      "Science & Engineering",
      "Business & Economics",
    ],
    studyLevels: ["Undergraduate", "Postgraduate", "Research"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "19",
    name: "Monash University",
    location: "Melbourne, Victoria",
    country: "Australia",
    logo: "https://www.monash.edu/__data/assets/git_bridge/0006/509343/deploy/mysource_files/monash-logo-mono.svg",
    founded: "1958",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description: "Large research university with global campuses; Go8 member.",
    tags: ["Education", "Research University", "Go8"],
    faculties: [
      "Arts & Humanities",
      "Science & Engineering",
      "Business & Economics",
      "Health & Medicine",
    ],
    studyLevels: ["Undergraduate", "Postgraduate", "Research"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "20",
    name: "La Trobe University",
    location: "Melbourne, Victoria",
    country: "Australia",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/b/be/La_Trobe_University_logo.svg/1920px-La_Trobe_University_logo.svg.png",
    founded: "1964",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description:
      "Public research university with strengths in life sciences and humanities.",
    tags: ["Education", "Research University"],
    faculties: [
      "Arts & Humanities",
      "Science & Engineering",
      "Health & Medicine",
    ],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "21",
    name: "The University of Western Australia",
    location: "Perth, Western Australia",
    country: "Australia",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/5e/The_University_of_Western_Australia_logo.svg/1920px-The_University_of_Western_Australia_logo.svg.png",
    founded: "1911",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description:
      "Oldest WA university; strong in earth and medical sciences; Go8.",
    tags: ["Education", "Research University", "Go8"],
    faculties: [
      "Arts & Humanities",
      "Science & Engineering",
      "Health & Medicine",
      "Business & Economics",
    ],
    studyLevels: ["Undergraduate", "Postgraduate", "Research"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "22",
    name: "Queensland University of Technology",
    location: "Brisbane, Queensland",
    country: "Australia",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/e/e7/Queensland_University_of_Technology_logo.svg/1920px-Queensland_University_of_Technology_logo.svg.png",
    founded: "1989",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description: "Applied, industry-connected public university.",
    tags: ["Education", "Technology", "Applied Learning"],
    faculties: [
      "Creative Industries",
      "Science & Engineering",
      "Business & Economics",
      "Health & Medicine",
    ],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "23",
    name: "RMIT University",
    location: "Melbourne, Victoria",
    country: "Australia",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/RMIT_University_Logo.svg/1920px-RMIT_University_Logo.svg.png",
    founded: "1887",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description: "Global university of technology, design and enterprise.",
    tags: ["Education", "Technology", "Design"],
    faculties: [
      "Design & Social Context",
      "Science & Engineering",
      "Business & Economics",
    ],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "24",
    name: "Charles Sturt University",
    location: "Regional New South Wales",
    country: "Australia",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/5e/Charles_Sturt_University_2019_logo.svg/1920px-Charles_Sturt_University_2019_logo.svg.png",
    founded: "1989",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description: "Regional multi-campus public university.",
    tags: ["Education", "Regional"],
    faculties: [
      "Arts & Education",
      "Science & Engineering",
      "Business",
      "Health & Medicine",
    ],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "25",
    name: "Bond University",
    location: "Gold Coast, Queensland",
    country: "Australia",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/b/b0/Logotype_of_Bond_University.svg/1920px-Logotype_of_Bond_University.svg.png",
    founded: "1987",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description:
      "Australia’s first private not-for-profit university with small-class teaching.",
    tags: ["Education", "Private"],
    faculties: ["Business & Economics", "Law", "Health & Medicine"],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: ["January", "May", "September"],
  },
  {
    id: "26",
    name: "Griffith University",
    location: "Brisbane & Gold Coast, Queensland",
    country: "Australia",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/a/a9/Griffith_University_Logo_Variant_2022.svg/1024px-Griffith_University_Logo_Variant_2022.svg.png",
    founded: "1971",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description:
      "Innovative public university strong in environment and social sciences.",
    tags: ["Education", "Research University"],
    faculties: [
      "Arts & Humanities",
      "Business & Economics",
      "Health & Medicine",
      "Science & Engineering",
    ],
    studyLevels: ["Undergraduate", "Postgraduate", "Research"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "27",
    name: "The University of Queensland",
    location: "Brisbane, Queensland",
    country: "Australia",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/8/8c/Logo_of_the_University_of_Queensland.svg/1920px-Logo_of_the_University_of_Queensland.svg.png",
    founded: "1909",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description: "Prestigious research university; Group of Eight.",
    tags: ["Education", "Research University", "Go8"],
    faculties: [
      "Arts & Humanities",
      "Science & Engineering",
      "Business & Economics",
      "Health & Medicine",
    ],
    studyLevels: ["Undergraduate", "Postgraduate", "Research"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "28",
    name: "The University of Melbourne",
    location: "Melbourne, Victoria",
    country: "Australia",
    logo: "https://upload.wikimedia.org/wikipedia/en/a/ab/The_University_of_Melbourne_Logo.png",
    founded: "1853",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description: "Second-oldest Australian university; globally ranked; Go8.",
    tags: ["Education", "Research University", "Go8"],
    faculties: [
      "Arts & Humanities",
      "Science & Engineering",
      "Business & Economics",
      "Health & Medicine",
    ],
    studyLevels: ["Undergraduate", "Postgraduate", "Research"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "29",
    name: "The University of New South Wales",
    location: "Sydney, New South Wales",
    country: "Australia",
    logo: "https://upload.wikimedia.org/wikipedia/en/4/4d/University_of_New_South_Wales_Logo.png",
    founded: "1949",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description: "Research-intensive public university; Group of Eight.",
    tags: ["Education", "Research University", "Go8"],
    faculties: [
      "Arts & Humanities",
      "Science & Engineering",
      "Business & Economics",
      "Law",
    ],
    studyLevels: ["Undergraduate", "Postgraduate", "Research"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "30",
    name: "University of South Australia",
    location: "Adelaide, South Australia",
    country: "Australia",
    logo: "https://upload.wikimedia.org/wikipedia/en/c/c2/University_of_South_Australia_Logo.png",
    founded: "1991",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description: "Modern, industry-engaged public university.",
    tags: ["Education", "Applied Learning"],
    faculties: [
      "Arts & Social Sciences",
      "Business",
      "IT & Engineering",
      "Health & Medical Sciences",
    ],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "31",
    name: "University of Wollongong",
    location: "Wollongong, New South Wales",
    country: "Australia",
    logo: "https://upload.wikimedia.org/wikipedia/en/3/30/University_of_Wollongong_Logo.png",
    founded: "1975",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description: "Public research university known for engineering and ICT.",
    tags: ["Education", "Research University"],
    faculties: [
      "Engineering & Information Sciences",
      "Business",
      "Arts & Social Sciences",
      "Health & Medicine",
    ],
    studyLevels: ["Undergraduate", "Postgraduate", "Research"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "32",
    name: "Western Sydney University",
    location: "Greater Western Sydney, New South Wales",
    country: "Australia",
    logo: "https://upload.wikimedia.org/wikipedia/en/b/bd/Logo_of_Western_Sydney_University.png",
    founded: "1989",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description: "Public university serving the Western Sydney region.",
    tags: ["Education", "Regional"],
    faculties: [
      "Arts & Humanities",
      "Business",
      "Science & Engineering",
      "Health & Medicine",
    ],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "33",
    name: "Australian National University",
    location: "Canberra, Australian Capital Territory",
    country: "Australia",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/4/4c/Australian_National_University_%28emblem%29.svg/1920px-Australian_National_University_%28emblem%29.svg.png",
    founded: "1946",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description:
      "Australia’s only national university, renowned for research excellence.",
    tags: ["Education", "Research University", "Go8"],
    faculties: [
      "Arts & Humanities",
      "Science & Engineering",
      "Business & Economics",
      "Health & Medicine",
    ],
    studyLevels: ["Undergraduate", "Postgraduate", "Research"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "34",
    name: "The University of Adelaide",
    location: "Adelaide, South Australia",
    country: "Australia",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/51/The_University_of_Adelaide_Logo.svg/1920px-The_University_of_Adelaide_Logo.svg.png",
    founded: "1874",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description: "One of Australia’s oldest and Group of Eight universities.",
    tags: ["Education", "Research University", "Go8"],
    faculties: [
      "Arts & Humanities",
      "Science & Engineering",
      "Business & Economics",
      "Health & Medicine",
    ],
    studyLevels: ["Undergraduate", "Postgraduate", "Research"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "35",
    name: "The University of New South Wales",
    location: "Sydney, New South Wales",
    country: "Australia",
    logo: "https://upload.wikimedia.org/wikipedia/en/4/4d/University_of_New_South_Wales_Logo.png",
    founded: "1949",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description:
      "Major research-intensive university and Group of Eight member.",
    tags: ["Education", "Research University", "Go8"],
    faculties: [
      "Arts & Humanities",
      "Science & Engineering",
      "Business & Economics",
      "Health & Medicine",
    ],
    studyLevels: ["Undergraduate", "Postgraduate", "Research"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "36",
    name: "James Cook University",
    location: "Townsville & Cairns, Queensland",
    country: "Australia",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/9/9b/Logotype_of_James_Cook_University.svg/1920px-Logotype_of_James_Cook_University.svg.png",
    founded: "1970",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description:
      "Tropical research university strong in marine and environmental sciences.",
    tags: ["Education", "Research University", "Tropical"],
    faculties: [
      "Science & Engineering",
      "Medicine & Dentistry",
      "Arts & Social Sciences",
      "Business",
    ],
    studyLevels: ["Undergraduate", "Postgraduate", "Research"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "37",
    name: "Central Queensland University",
    location: "Rockhampton (multi-campus), Queensland",
    country: "Australia",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/c/cc/CQUniversity_Australia_logo.svg/1920px-CQUniversity_Australia_logo.svg.png",
    founded: "1967",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description: "Regional multi-campus university with applied focus.",
    tags: ["Education", "Regional", "Applied Learning"],
    faculties: [
      "Education & Arts",
      "Business & Law",
      "Engineering & Technology",
      "Health & Medical Sciences",
    ],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "38",
    name: "The University of Notre Dame Australia",
    location: "Fremantle, Sydney & Broome",
    country: "Australia",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/c/c7/The_University_of_Notre_Dame_Australia_Logo.svg/1920px-The_University_of_Notre_Dame_Australia_Logo.svg.png",
    founded: "1989",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description: "Private Catholic university with strong teaching focus.",
    tags: ["Education", "Private", "Catholic"],
    faculties: [
      "Arts & Sciences",
      "Business & Law",
      "Health Sciences",
      "Philosophy & Theology",
    ],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: ["February", "July"],
  },
  {
    id: "39",
    name: "Torrens University Australia",
    location: "Adelaide (national network), South Australia",
    country: "Australia",
    logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/TORRENS_UNIVERSITY_AUSTRALIA_PRIMARY_LOGO_ORANGE_GREY_RGB.png",
    founded: "2013",
    guardianRank: "Not Ranked",
    ranking: "",
    studentsRank: "",
    description:
      "Modern private university with flexible, industry-aligned programs.",
    tags: ["Education", "Private", "Applied Learning"],
    faculties: [
      "Business",
      "Design & Creative Technology",
      "Health",
      "Hospitality & Tourism",
    ],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: ["February", "June", "September"],
  },
];

const faculties = [
  "Business and Management",
  "Computing",
  "Engineering",
  "Law",
  "Nursing and Midwifery",
  "Allied Health",
  "Medicine and Dentistry",
];

const studyLevels = [
  "Undergraduate",
  "Postgraduate",
  "Masters",
  "Foundation",
  "Top-up Degree",
  "PhD",
  "PhD Doctorate",
  "Certificate",
  "Diploma",
];

const intakeMonths = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const countries = [
  "Australia",
  "China",
  "Canada",
  "Denmark",
  "Dubai",
  "France",
  "Germany",
  "Hungary",
  "India",
  "Japan",
  "Malaysia",
  "New Zealand",
  "Norway",
  "Poland",
  "Qatar",
  "South Korea",
  "Sweden",
  "United Kingdom",
  "United States",
];

export default function FindCourses() {
  const [location] = useLocation();
  const search = useSearch(); // 👈 query string part

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);

  // State for filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFaculties, setSelectedFaculties] = useState<string[]>([]);
  const [selectedStudyLevel, setSelectedStudyLevel] = useState("");
  const [selectedIntakeMonth, setSelectedIntakeMonth] = useState("");
  const [selectedIntakeYear, setSelectedIntakeYear] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  // Options for react-select dropdowns
  const countryOptions = [
    { value: "all", label: "All Countries" },
    ...countries.map(country => ({ value: country, label: country }))
  ];

  const studyLevelOptions = [
    { value: "all", label: "All Study Levels" },
    ...studyLevels.map(level => ({ value: level, label: level }))
  ];

  const intakeMonthOptions = [
    { value: "all", label: "All Intake Months" },
    ...intakeMonths.map(month => ({ value: month, label: month }))
  ];

  const intakeYearOptions = [
    { value: "all", label: "All Intake Years" },
    { value: "2024", label: "2024" },
    { value: "2025", label: "2025" },
    { value: "2026", label: "2026" }
  ];

  // Handle URL parameters for automatic filtering
  useEffect(() => {
    //const urlParams = new URLSearchParams(window.location.search);
    const urlParams = new URLSearchParams(search);
    const countryParam = urlParams.get("country");
    const levelParam = urlParams.get("level");

    if (countryParam) {
      const decodedCountry = decodeURIComponent(countryParam);
      // Check if the country exists in our countries list
      if (countries.includes(decodedCountry)) {
        setSelectedCountry(decodedCountry);
      }
    }

    if (levelParam) {
      const decodedLevel = decodeURIComponent(levelParam);
      // Check if the study level exists in ours study levels list
      if (studyLevels.includes(decodedLevel)) {
        setSelectedStudyLevel(decodedLevel);
      }
    }
  }, [search]);

  const handleFacultyChange = (faculty: string, checked: boolean) => {
    if (checked) {
      setSelectedFaculties([...selectedFaculties, faculty]);
    } else {
      setSelectedFaculties(selectedFaculties.filter((f) => f !== faculty));
    }
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedFaculties([]);
    setSelectedStudyLevel("");
    setSelectedIntakeMonth("");
    setSelectedIntakeYear("");
    setSelectedCountry("");
  };

  const filteredUniversities = universities.filter((uni) => {
    // Search query filter
    const matchesSearch =
      !searchQuery ||
      uni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      uni.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      uni.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (uni.country &&
        uni.country.toLowerCase().includes(searchQuery.toLowerCase()));

    // Faculty filter
    const matchesFaculty =
      selectedFaculties.length === 0 ||
      selectedFaculties.some((faculty) => uni.faculties.includes(faculty));

    // Study level filter
    const matchesStudyLevel =
      !selectedStudyLevel ||
      selectedStudyLevel === "all" ||
      uni.studyLevels.includes(selectedStudyLevel);

    // Intake month filter
    const matchesIntakeMonth =
      !selectedIntakeMonth ||
      selectedIntakeMonth === "all" ||
      uni.intakeMonths.includes(selectedIntakeMonth);

    // Country filter
    const matchesCountry =
      !selectedCountry ||
      selectedCountry === "all" ||
      (uni.country && uni.country === selectedCountry);

    return (
      matchesSearch &&
      matchesFaculty &&
      matchesStudyLevel &&
      matchesIntakeMonth &&
      matchesCountry
    );
  });

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div
          className="relative bg-gradient-to-r from-teal-600 via-teal-700 to-green-600 py-16 px-4"
          style={{
            backgroundImage: `linear-gradient(rgba(20, 184, 166, 0.8), rgba(5, 150, 105, 0.8)), url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400"><rect width="1200" height="400" fill="%2314b8a6"/><circle cx="200" cy="100" r="50" fill="rgba(255,255,255,0.1)"/><circle cx="800" cy="300" r="80" fill="rgba(255,255,255,0.05)"/><circle cx="1000" cy="150" r="60" fill="rgba(255,255,255,0.1)"/></svg>')`,
          }}
        >
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Explore Universities
            </h1>
            <p className="text-lg md:text-xl text-teal-50 mb-8 max-w-4xl mx-auto leading-relaxed">
              Discover top UK universities and explore everything they offer
              including their academic programs, rankings, student services,
              campus life, and accommodation options. Get detailed insights into
              each institution to find the best match for your education and
              career aspirations.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Filters Sidebar */}
            <div className="lg:w-80 flex-shrink-0">
              <div className="bg-white rounded-lg shadow-sm border p-4 lg:p-6 lg:sticky lg:top-24 lg:max-h-[calc(100vh-8rem)] overflow-hidden">
                {/* Mobile Filter Toggle */}
                <div className="lg:hidden mb-4">
                  <Button
                    variant="outline"
                    onClick={() => setShowFilters(!showFilters)}
                    className="w-full justify-between"
                  >
                    <span className="flex items-center gap-2">
                      <Filter className="h-4 w-4" />
                      Filters
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${showFilters ? "rotate-180" : ""}`}
                    />
                  </Button>
                </div>

                <div
                  className={`${showFilters ? "block" : "hidden"} lg:block space-y-4 lg:space-y-6 overflow-y-auto max-h-[60vh] lg:max-h-[calc(100vh-12rem)] scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 hover:scrollbar-thumb-gray-400 pr-1`}
                >
                  <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
                    Filters
                    <Button
                      variant="link"
                      className="text-sm text-teal-600 float-right p-0 h-auto hover:text-teal-700"
                      onClick={resetFilters}
                    >
                      Reset
                    </Button>
                  </h2>

                  {/* University Search */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      University
                    </label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        type="text"
                        placeholder="Search University"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  {/* Country Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Country
                    </label>
                    <Select
                      value={countryOptions.find(option => option.value === selectedCountry) || null}
                      onChange={(selectedOption) => setSelectedCountry(selectedOption?.value || "all")}
                      options={countryOptions}
                      placeholder="Select Country"
                      isClearable
                      isSearchable
                      maxMenuHeight={300}
                      styles={{
                        control: (provided, state) => ({
                          ...provided,
                          backgroundColor: '#f9fafb',
                          borderColor: state.isFocused ? '#14b8a6' : '#d1d5db',
                          boxShadow: state.isFocused ? '0 0 0 2px rgba(20, 184, 166, 0.2)' : 'none',
                          '&:hover': {
                            borderColor: '#14b8a6',
                          },
                          fontSize: '14px',
                          minHeight: '42px'
                        }),
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999
                        }),
                        menuList: (provided) => ({
                          ...provided,
                          maxHeight: '300px'
                        })
                      }}
                    />
                  </div>

                  {/* Faculty Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Faculty
                    </label>
                    <div className="space-y-2 overflow-y-auto scrollbar-thin scrollbar-thumb-teal-300 scrollbar-track-gray-100 hover:scrollbar-thumb-teal-400 pr-2">
                      {faculties.map((faculty) => (
                        <div
                          key={faculty}
                          className="flex items-center space-x-3 py-1"
                        >
                          <Checkbox
                            id={faculty}
                            checked={selectedFaculties.includes(faculty)}
                            onCheckedChange={(checked) =>
                              handleFacultyChange(faculty, checked as boolean)
                            }
                          />
                          <label
                            htmlFor={faculty}
                            className="text-sm text-gray-600 cursor-pointer flex-1 select-none"
                          >
                            {faculty}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Study Level */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Study Level
                    </label>
                    <Select
                      value={studyLevelOptions.find(option => option.value === selectedStudyLevel) || null}
                      onChange={(selectedOption) => setSelectedStudyLevel(selectedOption?.value || "all")}
                      options={studyLevelOptions}
                      placeholder="Select Study Level"
                      isClearable
                      isSearchable
                      maxMenuHeight={200}
                      styles={{
                        control: (provided, state) => ({
                          ...provided,
                          backgroundColor: '#f9fafb',
                          borderColor: state.isFocused ? '#14b8a6' : '#d1d5db',
                          boxShadow: state.isFocused ? '0 0 0 2px rgba(20, 184, 166, 0.2)' : 'none',
                          '&:hover': {
                            borderColor: '#14b8a6',
                          },
                          fontSize: '14px',
                          minHeight: '42px'
                        }),
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999
                        }),
                        menuList: (provided) => ({
                          ...provided,
                          maxHeight: '200px'
                        })
                      }}
                    />
                  </div>

                  {/* Intake Month */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Intake Month
                    </label>
                    <Select
                      value={intakeMonthOptions.find(option => option.value === selectedIntakeMonth) || null}
                      onChange={(selectedOption) => setSelectedIntakeMonth(selectedOption?.value || "all")}
                      options={intakeMonthOptions}
                      placeholder="Select Intake Month"
                      isClearable
                      isSearchable
                      maxMenuHeight={200}
                      styles={{
                        control: (provided, state) => ({
                          ...provided,
                          backgroundColor: '#f9fafb',
                          borderColor: state.isFocused ? '#14b8a6' : '#d1d5db',
                          boxShadow: state.isFocused ? '0 0 0 2px rgba(20, 184, 166, 0.2)' : 'none',
                          '&:hover': {
                            borderColor: '#14b8a6',
                          },
                          fontSize: '14px',
                          minHeight: '42px'
                        }),
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999
                        }),
                        menuList: (provided) => ({
                          ...provided,
                          maxHeight: '200px'
                        })
                      }}
                    />
                  </div>

                  {/* Intake Year */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Intake Year
                    </label>
                    <Select
                      value={intakeYearOptions.find(option => option.value === selectedIntakeYear) || null}
                      onChange={(selectedOption) => setSelectedIntakeYear(selectedOption?.value || "all")}
                      options={intakeYearOptions}
                      placeholder="Select Intake Year"
                      isClearable
                      isSearchable={false}
                      maxMenuHeight={200}
                      styles={{
                        control: (provided, state) => ({
                          ...provided,
                          backgroundColor: '#f9fafb',
                          borderColor: state.isFocused ? '#14b8a6' : '#d1d5db',
                          boxShadow: state.isFocused ? '0 0 0 2px rgba(20, 184, 166, 0.2)' : 'none',
                          '&:hover': {
                            borderColor: '#14b8a6',
                          },
                          fontSize: '14px',
                          minHeight: '42px'
                        }),
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999
                        }),
                        menuList: (provided) => ({
                          ...provided,
                          maxHeight: '200px'
                        })
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Results Section */}
            <div className="flex-1">
              <div className="flex flex-col space-y-4 mb-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Available Universities
                    <span className="text-sm font-normal text-gray-500 ml-2">
                      ({filteredUniversities.length} Results)
                    </span>
                  </h2>
                </div>

                {/* Active Filters Display */}
                {(searchQuery ||
                  selectedFaculties.length > 0 ||
                  (selectedStudyLevel && selectedStudyLevel !== "all") ||
                  (selectedIntakeMonth && selectedIntakeMonth !== "all") ||
                  (selectedCountry && selectedCountry !== "all")) && (
                  <div className="flex flex-wrap gap-2">
                    <span className="text-sm text-gray-600">
                      Active filters:
                    </span>
                    {searchQuery && (
                      <Badge
                        variant="secondary"
                        className="bg-blue-50 text-blue-700 border-blue-200"
                      >
                        Search: "{searchQuery}"
                      </Badge>
                    )}
                    {selectedFaculties.map((faculty) => (
                      <Badge
                        key={faculty}
                        variant="secondary"
                        className="bg-green-50 text-green-700 border-green-200"
                      >
                        Faculty: {faculty}
                      </Badge>
                    ))}
                    {selectedStudyLevel && selectedStudyLevel !== "all" && (
                      <Badge
                        variant="secondary"
                        className="bg-purple-50 text-purple-700 border-purple-200"
                      >
                        Level: {selectedStudyLevel}
                      </Badge>
                    )}
                    {selectedIntakeMonth && selectedIntakeMonth !== "all" && (
                      <Badge
                        variant="secondary"
                        className="bg-orange-50 text-orange-700 border-orange-200"
                      >
                        Intake: {selectedIntakeMonth}
                      </Badge>
                    )}
                    {selectedCountry && selectedCountry !== "all" && (
                      <Badge
                        variant="secondary"
                        className="bg-blue-50 text-blue-700 border-blue-200"
                      >
                        Country: {selectedCountry}
                      </Badge>
                    )}
                    <Button
                      variant="link"
                      size="sm"
                      onClick={resetFilters}
                      className="text-xs text-teal-600 hover:text-teal-700 p-0 h-auto"
                    >
                      Clear all
                    </Button>
                  </div>
                )}

                {/* No Results Message */}
                {filteredUniversities.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <div className="text-lg mb-2">No universities found</div>
                    <div className="text-sm">
                      Try adjusting your search criteria or clearing some
                      filters
                    </div>
                  </div>
                )}
              </div>

              {/* University Cards Grid */}
              {filteredUniversities.length > 0 && (
                <div className="grid gap-6 md:grid-cols-2">
                  {filteredUniversities.map((university) => (
                    <Card
                      key={university.id}
                      className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-teal-500 flex flex-col h-full"
                    >
                      <CardHeader className="pb-4">
                        <div className="flex items-start gap-4">
                          {/* Fixed Logo Container */}
                          <div className="flex-shrink-0">
                            <div className="w-16 h-16 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-center overflow-hidden">
                              <img
                                src={university.logo}
                                alt={`${university.name} logo`}
                                className="w-full h-full object-contain p-1"
                              />
                            </div>
                          </div>

                          {/* University Info */}
                          <div className="flex-1 min-w-0">
                            <CardTitle className="text-lg font-semibold text-gray-900 leading-tight mb-2 line-clamp-2">
                              {university.name}
                            </CardTitle>
                            <div className="flex items-center text-sm text-gray-500 mb-2">
                              <MapPin className="h-3 w-3 mr-1 flex-shrink-0" />
                              <span className="truncate">
                                {university.location}
                              </span>
                            </div>
                            {university.country && (
                              <span className="inline-block px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full border border-blue-200">
                                {university.country}
                              </span>
                            )}
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent className="pt-0 flex-1 flex flex-col">
                        <p className="text-sm text-gray-600 mb-4 line-clamp-3 flex-grow">
                          {university.description}
                        </p>

                        {/* University Stats */}
                        <div className="grid grid-cols-2 gap-3 mb-4">
                          <div className="flex items-center text-xs text-gray-500">
                            <Calendar className="h-3 w-3 mr-1 text-teal-600 flex-shrink-0" />
                            <span className="truncate">
                              Founded {university.founded}
                            </span>
                          </div>
                          {university.guardianRank &&
                            university.guardianRank !== "Not Ranked" && (
                              <div className="flex items-center text-xs text-gray-500">
                                <Star className="h-3 w-3 mr-1 text-yellow-500 flex-shrink-0" />
                                <span className="truncate">
                                  Guardian: {university.guardianRank}
                                </span>
                              </div>
                            )}
                        </div>

                        {/* Rankings */}
                        {(university.ranking || university.studentsRank) && (
                          <div className="space-y-1 mb-4">
                            {university.ranking &&
                              university.ranking !== "THE: Not Ranked" && (
                                <div className="text-xs text-gray-600 truncate">
                                  {university.ranking}
                                </div>
                              )}
                            {university.studentsRank &&
                              university.studentsRank !== "QS: #701" && (
                                <div className="text-xs text-gray-600 truncate">
                                  {university.studentsRank}
                                </div>
                              )}
                          </div>
                        )}

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1 mb-6">
                          {university.tags.slice(0, 2).map((tag) => (
                            <Badge
                              key={tag}
                              variant="outline"
                              className="text-xs px-2 py-1 border-teal-200 text-teal-700 bg-teal-50"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        {/* Button at bottom */}
                        <div className="mt-auto">
                          <Link href={`/university/${university.id}`}>
                            <Button
                              className="w-full bg-gradient-to-r from-teal-600 to-green-600 hover:from-teal-700 hover:to-green-700 text-white"
                              size="sm"
                            >
                              View Details
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {/* Load More Button */}
              {/*{filteredUniversities.length > 6 && (
                <div className="text-center mt-8">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-teal-200 text-teal-700 hover:bg-teal-50 hover:text-black"
                  >
                    Load More Universities
                  </Button>
                </div>
              )}*/}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
