import { useState } from "react";
import { useParams, Link, useLocation } from "wouter";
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
    image:
      "https://amity.uz/uploads/2118d8d7-27a6-7abe-c76d-370f478766b9_widget_122.webp",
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
    image:
      "https://images.aubcdn.com/aub/images/Openday%E2%80%94June2024_4.jpg?auto=compress&crop=focalpoint&fit=crop&fm=jpg&fp-x=0.4738&fp-y=0.4417&h=1067&q=80&w=1600",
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
    image:
      "https://valcan.co.uk/wp-content/uploads/2023/05/aston-university-unite-students-1.jpg",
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
    image:
      "https://www.bangor.ac.uk/sites/default/files/styles/16x9_1920w/public/2020-05/CB%202018%20May%20%2837%29.webp?h=41ef3158&itok=1i3uMQON",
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
    image:
      "https://static.sliit.lk/wp-content/uploads/2024/10/28075735/Birkbeck-University-of-London.jpg",
    logo: "https://upload.wikimedia.org/wikipedia/en/1/13/Birkbeck%2C_University_of_London_logo.svg",
    description:
      "Birkbeck University London is a public research university in Coventry, England. The origins of Birkbeck University London can be traced back to 1843.",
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
    image:
      "https://assets.simpleviewinc.com/simpleview/image/fetch/c_fill,h_1010,q_85,w_1500/https://midlandsdmsmedia.newmindmedia.com/wsimgs/campus_3__1631533709.JPG",
    logo: "https://upload.wikimedia.org/wikipedia/en/c/c7/Bishop_Grosseteste_University.svg",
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
    image:
      "https://www.unialliance.ac.uk/wp-content/uploads/2024/03/Birmingham-p48.jpg",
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
    image:
      "https://images.shiksha.com/mediadata/images/1411040730phpL3WRkg_g.jpg",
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
    image:
      "https://faithoverseas.com/wp-content/uploads/2024/03/brunel-university-london-1.jpg",
    //https://faithoverseas.com/wp-content/uploads/2024/03/Brunel-University-London.jpg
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
    image:
      "https://keystoneacademic-res.cloudinary.com/image/upload/c_fill,w_1920,h_636,g_auto/dpr_auto/f_auto/q_auto/v1/element/14/144176_144097_BF0958imagesGateway-banner.jpg",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/Buckinghamshire_New_University-logo.original.jpg",
    description:
      "Founded in 1891, Buckinghamshire New University is an excellent university, with a speciality in Aviation. Since obtaining university status in 2007, it has continued to expand, now enrolling over 8,000 students",
    fullDescription: `Founded in 1891, Buckinghamshire New University is an excellent university, with a speciality in Aviation. Since obtaining university status in 2007, it has continued to expand, now enrolling over 8,000 students. The institution is well known for providing a wide range of degrees, including renowned Air Transport, Commercial Pilot Training and Policing degrees.

With more than 130 years of combined teaching expertise, Buckinghamshire New University is committed to helping its students in acquiring the skills needed for their chosen fields of study. You’ll benefit from the university's close contacts with businesses, learning opportunities such as workshops and placements, and enthusiastic instructors with practical expertise in the field.`,
  },
  "11": {
    id: "11",
    name: "Canterbury Christ Church University",
    shortName: "Canterbury",
    location: "Canterbury, Kent, England",
    country: "United Kingdom",
    founded: 1966,
    image:
      "https://www.canterbury.ac.uk/image-library/maps/north-holmes-road/north-holmes-road.jpg",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/canterbury-christ-church-logo.original.webp",
    description:
      "Canterbury Christ Church University (CCCU) is a friendly and welcoming university in the historic city of Canterbury, with additional campuses in Medway and Tunbridge Wells. ",
    fullDescription: `Canterbury Christ Church University (CCCU) is a friendly and welcoming university in the historic city of Canterbury, with additional campuses in Medway and Tunbridge Wells. 

Canterbury Christ Church University’s courses include a range of undergraduate and postgraduate programmes in areas like teaching, health, business, arts, and social sciences. It’s a great choice for international students looking for a peaceful place to study.

The main campus is in Canterbury, a beautiful city known for its history and famous Canterbury Cathedral. `,
  },
  "12": {
    id: "12",
    name: "Cardiff Metropolitan University",
    shortName: "Cardiff",
    location: "Cardiff, Wales",
    country: "United Kingdom",
    founded: 1966,
    image:
      "https://appmsmunifyprod.blob.core.windows.net/docs/files/institution/dd7b2fea-9916-4639-88d9-b9f1d75709b6.jpg",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/Cardiff_Metropolitan_University-logo.original.original.webp",
    description:
      "Cardiff Metropolitan University, often called Cardiff Met, is a university located in Cardiff, the capital of Wales.",
    fullDescription: `Cardiff Metropolitan University, often called Cardiff Met, is a university located in Cardiff, the capital of Wales. It offers a variety of undergraduate and postgraduate courses, including Business, Health Sciences, Art and Design, Education, and Sports Science. The university focuses on helping students gain the skills they need for successful careers, making it a popular choice for students from the UK and around the world.

The university is based on two campuses, Llandaff and Cyncoed, which offer modern facilities and are close to Cardiff city center. Cardiff is a city full of friendly locals and culture, providing a lively environment with plenty of activities for students. `,
  },
  "13": {
    id: "13",
    name: "Coventry University",
    shortName: "Coventry",
    location: "Coventry, England",
    country: "United Kingdom",
    founded: 1966,
    image:
      "https://axostudent.co.uk/wp-content/uploads/2024/09/axo-Blog-thumbnails-1024x1024.png.webp",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/IMG-20240813-WA0027.original.original.webp",
    description:
      "Coventry University is a respected university in the city of Coventry, England, with additional campuses in London and Scarborough.",
    fullDescription: `Coventry University is a respected university in the city of Coventry, England, with additional campuses in London and Scarborough. Coventry University has courses that include a wide range of undergraduate and postgraduate courses in fields like Engineering, Business, Art and Design, Health Sciences, and Media. 

Known for its focus on innovation and employability, Coventry University provides students with hands-on learning and strong support services, making it a popular choice for students from around the world.`,
  },
  "14": {
    id: "14",
    name: "The University of Sydney",
    shortName: "USyd",
    location: "Sydney, New South Wales",
    country: "Australia",
    founded: 1850,
    image:
      "https://keystoneacademic-res.cloudinary.com/image/upload/c_fill,w_1920,h_636,g_auto/dpr_auto/f_auto/q_auto/v1/element/18/181958_181668_Main_Quadrangle_University_of_Sydney_1.jpg", // apnar pasonder URL dite paren
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1PT8W2hmo59_iOHyQVeLe3CxXQHt6LP4X8A&s", // logo URL
    description:
      "Australia’s oldest university and a member of the Group of Eight.",
    fullDescription:
      "Founded in 1850, the University of Sydney is the oldest university in Australia and Oceania. It is a public research institution located in Sydney, known for its sandstone campus, diverse faculties, and significant contributions to research and education.",
  },
  "15": {
    id: "15",
    name: "University of Tasmania",
    shortName: "UTas",
    location: "Hobart, Tasmania",
    country: "Australia",
    founded: 1890,
    image:
      "https://universityreviews.com.au/students/wp-content/uploads/2015/10/University-of-Tasmania.jpg",
    logo: "data:image/png;base64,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",
    description:
      "Fourth oldest university in Australia, with strong focus on sustainability and marine research.",
    fullDescription:
      "Established in 1890 (with Christ College from 1846), the University of Tasmania is the fourth oldest Australian university. It has campuses in Hobart, Launceston, Burnie and Sydney, and is recognized for its leadership in sustainability, climate research, and marine studies.",
  },
  "16": {
    id: "16",
    name: "Federation University Australia",
    shortName: "FedUni",
    location: "Ballarat, Victoria",
    country: "Australia",
    founded: 1994,
    image:
      "https://www.federation.edu.au/globalassets/ballaratbuilding.jpg?width=600&height=396&rxy=0.51%2C0.46&quality=85&version=19&format=webp&hmac=a864376ad10a32b5ac1e6874ecafc213eebc48069824a0f7f1662c16c7523132",
    logo: "https://www.federation.edu.au/contentassets/5de6b8829b7343528c6d662a0474eb9b/federation-uni_logo_blue-2024_rgb.png",
    description: "Dual-sector university with historic roots dating to 1870.",
    fullDescription:
      "Federation University Australia (formerly University of Ballarat) traces its origins to the School of Mines Ballarat established in 1870. Renamed in 2014, it offers both higher education and vocational training across multiple campuses including Ballarat, Churchill, Horsham, and Melbourne.",
  },
  "17": {
    id: "17",
    name: "University of New England",
    shortName: "UNE",
    location: "Armidale, New South Wales",
    country: "Australia",
    founded: 1938,
    image:
      "https://www.une.edu.au/about-une/news-and-events/news/files/2024/07/Mailchimp-banner.png",
    logo: "https://www.une.edu.au/_design/une-corporate-website/site-name-website/logo.png",
    description:
      "First Australian university established outside a state capital.",
    fullDescription:
      "Founded in 1938, the University of New England (UNE) in Armidale was the first Australian university located outside a state capital. It is a regional research university with strong student satisfaction and offers a breadth of undergraduate and postgraduate programs.",
  },
  "18": {
    id: "18",
    name: "Australian National University",
    shortName: "ANU",
    location: "Canberra, Australian Capital Territory",
    country: "Australia",
    founded: 1946,
    image:
      "https://www.anu.edu.au/files/styles/anu_full_1180_660/public/2024-10/Aerial%20of%20Kambri.jpg?h=c3635fa2&itok=OQFEK3Mk",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/5f/Australian_National_University_coat_of_arms.svg/177px-Australian_National_University_coat_of_arms.svg.png",
    description:
      "Australia's only national university, renowned for research and international rankings.",
    fullDescription:
      "The Australian National University (ANU) was founded in 1946 in Canberra as the country's only national university. It is a member of the Group of Eight and recognized globally for its research strength in politics, science, and humanities.",
  },
  "19": {
    id: "19",
    name: "Monash University",
    shortName: "Monash",
    location: "Melbourne, Victoria",
    country: "Australia",
    founded: 1958,
    image:
      "https://www.usnews.com/object/image/00000153-ec2c-d802-ab7f-feacb9230000/160406-monashu-submitted.jpg?update-time=1459956316556&size=responsiveFlow970",
    logo: "https://www.monash.edu/__data/assets/git_bridge/0006/509343/deploy/mysource_files/monash-logo-mono.svg",
    description:
      "Australia’s largest university by student numbers, member of the Group of Eight.",
    fullDescription:
      "Established in 1958, Monash University is a leading public research institution headquartered in Melbourne. With international campuses in Malaysia and partnerships across the world, Monash is known for its innovation, medical research, and large global alumni network.",
  },
  "20": {
    id: "20",
    name: "La Trobe University",
    shortName: "La Trobe",
    location: "Melbourne, Victoria",
    country: "Australia",
    founded: 1964,
    image:
      "https://onlinecourses.latrobe.edu.au/wp-content/uploads/2020/12/ltu_about_image1.jpg",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/b/be/La_Trobe_University_logo.svg/320px-La_Trobe_University_logo.svg.png",
    description:
      "Public research university with a strong reputation in humanities and life sciences.",
    fullDescription:
      "La Trobe University, established in 1964, is based in Melbourne with multiple campuses across Victoria. It is recognized for excellence in archaeology, history, nursing, and sports-related subjects.",
  },
  "21": {
    id: "21",
    name: "The University of Western Australia",
    shortName: "UWA",
    location: "Perth, Western Australia",
    country: "Australia",
    founded: 1911,
    image:
      "https://universitiesaustralia.edu.au/wp-content/uploads/2019/06/UWA-3-web-1333x1000.jpg",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/5e/The_University_of_Western_Australia_logo.svg/330px-The_University_of_Western_Australia_logo.svg.png",
    description:
      "One of Australia’s Group of Eight universities, based in Perth.",
    fullDescription:
      "Founded in 1911, the University of Western Australia (UWA) is the oldest university in Western Australia. It is a prestigious member of the Group of Eight, known for high-quality research, especially in mining, earth sciences, and medical fields.",
  },
  "22": {
    id: "22",
    name: "Queensland University of Technology",
    shortName: "QUT",
    location: "Brisbane, Queensland",
    country: "Australia",
    founded: 1989,
    image: "https://cms.qut.edu.au/__data/assets/image/0005/842270/why-qut.jpg",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/e/e7/Queensland_University_of_Technology_logo.svg/330px-Queensland_University_of_Technology_logo.svg.png",
    description:
      "Public research university known as 'a university for the real world'.",
    fullDescription:
      "Queensland University of Technology (QUT), established in 1989, is based in Brisbane. QUT emphasizes practical learning and industry connections, with notable programs in engineering, business, and creative industries.",
  },
  "23": {
    id: "23",
    name: "RMIT University",
    shortName: "RMIT",
    location: "Melbourne, Victoria",
    country: "Australia",
    founded: 1887,
    image:
      "https://www.rmit.edu.vn/content/dam/rmit/vn/en/assets-for-production/images/rmit-sgs-campus-facilities/2015-campus-photos/rmit-sgs-b2-14.jpg",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/RMIT_University_Logo.svg/330px-RMIT_University_Logo.svg.png",
    description: "Global university of technology, design and enterprise.",
    fullDescription:
      "RMIT University, founded in 1887 as the Working Men’s College, is a leading public research university in Melbourne. Known for strong industry links, it has campuses in Melbourne, Vietnam, and partnerships worldwide.",
  },
  "24": {
    id: "24",
    name: "Charles Sturt University",
    shortName: "CSU",
    location: "Regional New South Wales",
    country: "Australia",
    founded: 1989,
    image:
      "https://www.online-mba.com.au/wp-content/uploads/2018/11/Charles-Sturt-University.jpg",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/5e/Charles_Sturt_University_2019_logo.svg/247px-Charles_Sturt_University_2019_logo.svg.png",
    description:
      "Regional multi-campus public university serving inland New South Wales.",
    fullDescription:
      "Charles Sturt University (CSU) was established in 1989 and operates across multiple campuses in Bathurst, Wagga Wagga, Orange, Albury-Wodonga, and Dubbo. CSU is committed to serving regional communities with strong programs in agriculture, education, and policing.",
  },
  "25": {
    id: "25",
    name: "Bond University",
    shortName: "Bond",
    location: "Gold Coast, Queensland",
    country: "Australia",
    founded: 1987,
    image:
      "https://assets.isu.pub/document-structure/240301052034-a682ec84131d9ab9df35c3fe80a6a8bd/v1/ae3e75668d257e30a5150b35d89f1de0.jpeg",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/b/b0/Logotype_of_Bond_University.svg/189px-Logotype_of_Bond_University.svg.png",
    description: "Australia’s first private not-for-profit university.",
    fullDescription:
      "Established in 1987, Bond University is located on the Gold Coast, Queensland. It is the first private, not-for-profit university in Australia, offering small-class learning, strong law and business programs, and accelerated degrees.",
  },
  "26": {
    id: "26",
    name: "Griffith University",
    shortName: "Griffith",
    location: "Brisbane and Gold Coast, Queensland",
    country: "Australia",
    founded: 1971,
    image:
      "https://images.accommodationforstudents.com/website/university-guides/au/griffith-university/uni.jpg",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/b/bf/Griffith_University_Logo_Variant_2023.svg/330px-Griffith_University_Logo_Variant_2023.svg.png",
    description:
      "Public research university with a reputation for social and environmental research.",
    fullDescription:
      "Griffith University was founded in 1971 and has campuses in Brisbane, Logan, and the Gold Coast. It is recognized for innovation in Asian studies, environmental sciences, and social sciences.",
  },
  "27": {
    id: "27",
    name: "The University of Queensland",
    shortName: "UQ",
    location: "Brisbane, Queensland",
    country: "Australia",
    founded: 1909,
    image:
      "https://assets.isu.pub/document-structure/241028040003-67c1a006e6ea92d947fe0c7ddb8f6059/v1/fe11874d893185e2a44adc660d0035bc.jpeg",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/8/8c/Logo_of_the_University_of_Queensland.svg/381px-Logo_of_the_University_of_Queensland.svg.png",
    description:
      "A member of the Group of Eight and one of the world’s top-ranked universities.",
    fullDescription:
      "Founded in 1909, the University of Queensland (UQ) is one of Australia’s oldest and most prestigious universities. It is internationally renowned for research excellence in science, medicine, and technology, and is a member of the Group of Eight.",
  },
  "28": {
    id: "28",
    name: "The University of Melbourne",
    shortName: "Melbourne",
    location: "Melbourne, Victoria",
    country: "Australia",
    founded: 1853,
    image:
      "https://gatewayeduconnect.com/images/university/banner/University-of-Melbourne.webp",
    logo: "https://upload.wikimedia.org/wikipedia/en/a/ab/The_University_of_Melbourne_Logo.png",
    description:
      "Australia’s second-oldest university and member of the Group of Eight.",
    fullDescription:
      "Established in 1853, the University of Melbourne is Australia’s second-oldest university and a world-leading public research institution. It is consistently ranked among the top universities globally, known for teaching, research, and cultural contributions.",
  },
  "29": {
    id: "29",
    name: "The University of New South Wales",
    shortName: "UNSW",
    location: "Sydney, New South Wales",
    country: "Australia",
    founded: 1949,
    image:
      "https://images.shiksha.com/mediadata/images/1534232683phphBWBji.jpeg",
    logo: "https://upload.wikimedia.org/wikipedia/en/4/4d/University_of_New_South_Wales_Logo.png",
    description: "Leading research university and Group of Eight member.",
    fullDescription:
      "The University of New South Wales (UNSW Sydney), founded in 1949, is a research-intensive university in Sydney. It is globally recognized for programs in engineering, business, law, and technology innovation.",
  },
  "30": {
    id: "30",
    name: "University of South Australia",
    shortName: "UniSA",
    location: "Adelaide, South Australia",
    country: "Australia",
    founded: 1991,
    image:
      "https://studyenglishinaustralia.com/db/files/images/content/aa_uni344-4074029.webp",
    logo: "https://upload.wikimedia.org/wikipedia/en/c/c2/University_of_South_Australia_Logo.png",
    description:
      "Modern, innovative university focused on applied research and industry engagement.",
    fullDescription:
      "The University of South Australia (UniSA) was founded in 1991 through the merger of several institutions. With campuses across Adelaide, it is known for strong industry partnerships and practical approaches to education.",
  },
  "31": {
    id: "31",
    name: "University of Wollongong",
    shortName: "UOW",
    location: "Wollongong, New South Wales",
    country: "Australia",
    founded: 1975,
    image: "https://set-edu.com/wp-content/uploads/2023/07/UOW_1.jpg",
    logo: "https://upload.wikimedia.org/wikipedia/en/3/30/University_of_Wollongong_Logo.png",
    description:
      "A globally recognized university in New South Wales with a strong research reputation.",
    fullDescription:
      "Established in 1975, the University of Wollongong (UOW) is a leading public research university in New South Wales. It is known for its focus on engineering, information sciences, and student satisfaction.",
  },
  "32": {
    id: "32",
    name: "Western Sydney University",
    shortName: "WSU",
    location: "Sydney, New South Wales",
    country: "Australia",
    founded: 1989,
    image:
      "https://i0.wp.com/thecustodianau.com/wp-content/uploads/2023/04/Western-Sydney-University-2.jpg?resize=1536%2C1024&ssl=1",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd0Fl8zsfT18FlOtb7I8wT_H5x1puTcYi86w&s",
    description: "Public university serving Greater Western Sydney region.",
    fullDescription:
      "Western Sydney University (WSU), established in 1989, is a major public institution serving the Greater Western Sydney area. It offers diverse undergraduate and postgraduate programs with a strong focus on accessibility and community impact.",
  },

  "34": {
    id: "34",
    name: "The University of Adelaide",
    shortName: "Adelaide",
    location: "Adelaide, South Australia",
    country: "Australia",
    founded: 1874,
    image:
      "https://images.shiksha.com/mediadata/images/1507613211phpOfXXhe.jpeg",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/51/The_University_of_Adelaide_Logo.svg/330px-The_University_of_Adelaide_Logo.svg.png",
    description: "One of Australia’s oldest and Group of Eight universities.",
    fullDescription:
      "Established in 1874 in Adelaide, this public research university is a member of the Group of Eight and notable for its research in health and sciences.",
  },

  "36": {
    id: "36",
    name: "James Cook University",
    shortName: "JCU",
    location: "Townsville, Queensland",
    country: "Australia",
    founded: 1970,
    image:
      "https://universitiesaustralia.edu.au/wp-content/uploads/2019/05/JCU2_web-1333x1000.jpg",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/9/9b/Logotype_of_James_Cook_University.svg/234px-Logotype_of_James_Cook_University.svg.png",
    description: "Leading tropical research university in northern Australia.",
    fullDescription:
      "Established in 1970 in Townsville, JCU focuses on tropical research and is recognised for marine and environmental sciences.",
  },
  "37": {
    id: "37",
    name: "Central Queensland University",
    shortName: "CQU",
    location: "Rockhampton, Queensland",
    country: "Australia",
    founded: 1967,
    image:
      "https://cqu.co.id/wp-content/uploads/2024/06/TSV-Building-21_029-2-1024x655.jpg",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/c/cc/CQUniversity_Australia_logo.svg/330px-CQUniversity_Australia_logo.svg.png",
    description: "Regional multi-campus university serving Central Queensland.",
    fullDescription:
      "Founded in 1967, CQU operates across regional campuses and is part of the Regional Universities Network :contentReference[oaicite:1]{index=1}.",
  },
  "38": {
    id: "38",
    name: "The University of Notre Dame Australia",
    shortName: "Notre Dame",
    location: "Fremantle, Western Australia",
    country: "Australia",
    founded: 1989,
    image:
      "http://vnis.edu.vn/wp-content/uploads/2021/04/University-of-Notre-Dame-5.jpg",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/c/c7/The_University_of_Notre_Dame_Australia_Logo.svg/330px-The_University_of_Notre_Dame_Australia_Logo.svg.png",
    description: "Private Catholic university with multiple campuses.",
    fullDescription:
      "Established in 1989, Notre Dame is a private university with campuses in Fremantle, Sydney, and Broome.",
  },
  "Torrens University Australia": {
    id: "39",
    name: "Torrens University Australia",
    shortName: "Torrens",
    location: "Adelaide, South Australia",
    country: "Australia",
    founded: 2013,
    image:
      "https://images.shiksha.com/mediadata/images/1585549140php6U7GU0_g.jpg",
    logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/TORRENS_UNIVERSITY_AUSTRALIA_PRIMARY_LOGO_ORANGE_GREY_RGB.png",
    description:
      "Private university in the international group Laureate International.",
    fullDescription:
      "Established in 2013, Torrens University is a private institution based in Adelaide, part of the Laureate International Universities network.",
  },
  "Academies Australasia Pty Limited (AAPoly)(VET Courses)": {
    id: "40",
    name: "Academies Australasia Pty Limited (AAPoly)(VET Courses)",
    shortName: "Torrens",
    location: "Adelaide, South Australia",
    country: "Australia",
    founded: 2013,
    image:
      "https://images.shiksha.com/mediadata/images/1585549140php6U7GU0_g.jpg",
    logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/TORRENS_UNIVERSITY_AUSTRALIA_PRIMARY_LOGO_ORANGE_GREY_RGB.png",
    description:
      "Private university in the international group Laureate International.",
    fullDescription:
      "Established in 2013, Torrens University is a private institution based in Adelaide, part of the Laureate International Universities network.",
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
          annualFee: "£15,500",
          faculty: "Computer Science",
        },
        {
          name: "MBA Business Administration",
          level: "Postgraduate",
          intake: "September 2025",
          annualFee: "£18,500",
          faculty: "Business",
        },
        {
          name: "MSc Data Science",
          level: "Postgraduate",
          intake: "January 2025",
          annualFee: "£16,800",
          faculty: "Computer Science",
        },
        {
          name: "BBA International Business",
          level: "Undergraduate",
          intake: "September 2025",
          annualFee: "£14,200",
          faculty: "Business",
        },
        {
          name: "BSc Engineering",
          level: "Undergraduate",
          intake: "September 2025",
          annualFee: "£16,200",
          faculty: "Engineering",
        },
      ],
      "2": [
        {
          name: "BA Acting",
          level: "Undergraduate",
          intake: "September 2025",
          annualFee: "£15,950",
          faculty: "Performance",
        },
        {
          name: "BA Animation Production",
          level: "Undergraduate",
          intake: "September 2025",
          annualFee: "£15,950",
          faculty: "Art & Design",
        },
        {
          name: "BA Architecture Part 1 ARB RIBA",
          level: "Undergraduate",
          intake: "September 2025",
          annualFee: "£15,950",
          faculty: "Art & Design",
        },
        {
          name: "BA Commercial Photography",
          level: "Undergraduate",
          intake: "September 2025",
          annualFee: "£15,950",
          faculty: "Media & Communication",
        },
        {
          name: "BA Creative Direction",
          level: "Undergraduate",
          intake: "September 2025",
          annualFee: "£15,950",
          faculty: "Art & Design",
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

  // Filter states for programmes
  const [selectedFaculty, setSelectedFaculty] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("");
  const [selectedIntake, setSelectedIntake] = useState("");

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
  const [, setLocation] = useLocation();

  const handleLearnMoreClick = () => {
    setLocation("/consultation");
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
              <select
                className="px-3 py-2 border border-gray-300 rounded w-full focus:border-teal-500 focus:ring-teal-500"
                value={selectedFaculty}
                onChange={(e) => setSelectedFaculty(e.target.value)}
              >
                <option value="">All Faculties</option>
                <option value="Art & Design">Art & Design</option>
                <option value="Media & Communication">
                  Media & Communication
                </option>
                <option value="Performance">Performance</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Business">Business</option>
                <option value="Engineering">Engineering</option>
              </select>

              <select
                className="px-3 py-2 border border-gray-300 rounded w-full focus:border-teal-500 focus:ring-teal-500"
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
              >
                <option value="">All Study Levels</option>
                <option value="Undergraduate">Undergraduate</option>
                <option value="Postgraduate">Postgraduate</option>
                <option value="PhD">PhD</option>
                <option value="Doctorate">Doctorate</option>
                <option value="Diploma">Diploma</option>
              </select>

              <select
                className="px-3 py-2 border border-gray-300 rounded w-full focus:border-teal-500 focus:ring-teal-500"
                value={selectedIntake}
                onChange={(e) => setSelectedIntake(e.target.value)}
              >
                <option value="">All Intakes</option>
                <option value="September 2025">September 2025</option>
                <option value="January 2025">January 2025</option>
              </select>
            </div>

            {/* Programs Table - Desktop */}
            <div className="hidden md:block bg-white rounded-lg overflow-hidden">
              <div className="bg-gradient-to-r from-teal-600 to-teal-700 text-white px-4 py-3">
                <div className="grid grid-cols-4 gap-4 font-semibold">
                  <div>Course Name</div>
                  <div>Study Level</div>
                  <div>Annual Fee</div>
                  {/*<div>Intake</div>*/}
                  <div>Action</div>
                </div>
              </div>

              <div className="divide-y divide-gray-200">
                {university.programs
                  .filter((program) => {
                    return (
                      (!selectedFaculty ||
                        program.faculty === selectedFaculty) &&
                      (!selectedLevel || program.level === selectedLevel) &&
                      (!selectedIntake || program.intake === selectedIntake)
                    );
                  })
                  .map((program, index) => (
                    <div
                      key={index}
                      className="grid grid-cols-4 gap-4 px-4 py-4 hover:bg-gray-50"
                    >
                      <div className="font-medium text-gray-900">
                        {program.name}
                      </div>
                      <div className="text-gray-600">{program.level}</div>
                      <div className="text-teal-600 font-semibold">
                        {program.annualFee}
                      </div>
                      {/*<div className="text-gray-600">{program.intake}</div>*/}
                      <div>
                        <Button
                          onClick={handleLearnMoreClick}
                          size="sm"
                          className="bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white rounded-full px-4"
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
              {university.programs
                .filter((program) => {
                  return (
                    (!selectedFaculty || program.faculty === selectedFaculty) &&
                    (!selectedLevel || program.level === selectedLevel) &&
                    (!selectedIntake || program.intake === selectedIntake)
                  );
                })
                .map((program, index) => (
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
                          <span className="font-medium">Annual Fee:</span>{" "}
                          <span className="text-teal-600 font-semibold">
                            {program.annualFee}
                          </span>
                        </div>
                        <div>
                          <span className="font-medium">Intake:</span>{" "}
                          {program.intake}
                        </div>
                      </div>
                      <Button
                        onClick={handleLearnMoreClick}
                        size="sm"
                        className="w-full mt-4 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white rounded-full"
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
              {/*<Button variant="ghost" size="sm" className="w-8 h-8 p-0">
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
              </Button>*/}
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
        <div className="relative h-64 md:h-80 bg-gradient-to-r from-teal-500 to-teal-600 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={university.image || "/api/placeholder/1200/400"}
              alt={`${university.name} campus`}
              className="w-full h-full object-cover"
            />
            <div className="w-full h-full bg-gradient-to-r from-black/60 to-black/30"></div>
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
            <div className="text-white">
              <div className="flex items-center space-x-4 mb-2">
                <img
                  src={university.logo}
                  alt={`${university.name} logo`}
                  className="w-17 h-17 object-contain rounded-md"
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
