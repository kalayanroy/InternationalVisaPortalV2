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
import heroImage from "@assets/exploreuniversity.jpg";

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
    id: "101",
    name: "Academies Australasia Pty Limited (AAPoly)(VET Courses)",
    location: "Sydney, Melbourne, Brisbane, Adelaide, Perth",
    description:
      "Academies Australasia Pty Limited (AAPoly) is a prominent vocational education and training (VET) provider based in Australia, established in 1908.",
    country: "Australia",
    founded: "1998",
    ranking: "",
    tags: ["Education", "Applied Learning"],
    faculties: ["Information Technology", "Hospitality", "Business and Law"],
    studyLevels: ["Diploma"],
    intakeMonths: ["April", "January", "July", "March", "November", "October"],
    logo: "https://academies.edu.au/wp-content/uploads/2025/07/cropped-AKG_main_Horiz_Tagline_RGB_Large.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "102",
    name: "ACFE( Australian College of Further Education)",
    location: "Sydney, Melbourne, Brisbane, Perth, Adelaide",
    country: "Australia",
    founded: "2009",
    ranking: "",
    description:
      "The Australian College of Further Education (ACFE) was established with the aim of providing accessible education and training programs that cater to the growing demand for skilled professionals in various industries. Since its inception, ACFE has focused on fostering an inclusive learning environment that encourages personal and professional development. Over the years, the college has evolved to meet the changing educational landscape, offering a diverse range of vocational courses tailored to the needs of students and employers alike.\n\nACFE has earned a strong reputation for its commitment to high-quality education and support services. The college is recognized for its industry partnerships, which enable students to gain practical experience through internships and work placements. With a dedicated faculty that possesses extensive industry experience, ACFE ensures its curriculum stays relevant and aligned with current market trends. This focus on employability has positioned ACFE as a trusted institution for students seeking to enhance their career prospects.\n\nAcademically, ACFE excels in several vocational areas, including business, hospitality, community services, and information technology. The college offers both nationally recognized qualifications and tailored training programs, allowing students to choose pathways that suit their career ambitions. With a strong emphasis on skill development and real-world application, ACFE is not only committed to fostering academic growth but also dedicated to preparing students for the challenges of a rapidly evolving job market.",
    tags: ["Education", "Applied Learning"],
    faculties: [
      "Business and Law",
      "Health and Community Services",
      "Tourism and Hospitality",
    ],
    studyLevels: ["Diploma"],
    intakeMonths: [
      "April",
      "February",
      "January",
      "July",
      "March",
      "November",
      "October",
    ],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "3",
    name: "Adelaide College of Technical Education",
    location: "Adelaide",
    country: "Australia",
    founded: "1980",
    ranking: "",
    description:
      "The Adelaide College of Technical Education (ACTE) was established in 1985, aiming to provide quality vocational education and training to meet the needs of industry and students in South Australia. Initially focused on technical and trade-based courses, the college has evolved over the years to incorporate a diverse range of programs, including health, business, arts, and information technology. Its commitment to practical, hands-on learning experiences has made it a pivotal institution in fostering skill development and employability among graduates.\n\nACTE has gained a strong reputation for its industry partnerships and innovative teaching methods, which prioritize real-world application of knowledge. The college is particularly recognized for its strong ties to local and national employers, ensuring that its curriculum aligns closely with market demands. This focus not only enhances the learning experience but also boosts the employability of its graduates, many of whom have secured successful careers in their respective fields.\n\nAcademically, ACTE is known for its comprehensive range of vocational programs and training options, catering to various skill levels and career aspirations. The college’s experienced faculty members bring industry expertise and practical insights into the classroom, fostering an engaging learning environment. Additionally, ongoing collaboration with industry leaders enables the college to remain at the forefront of educational advancements, ensuring that its graduates are equipped with the skills and knowledge necessary to thrive in a competitive job market.",
    tags: ["Education", "Applied Learning"],
    faculties: [
      "Business and Law",
      "Education and Training",
      "Science and Engineering",
    ],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: [
      "February",
      "January",
      "July",
      "June",
      "March",
      "May",
      "November",
      "September",
    ],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "4",
    name: "AGB TRAINING",
    location: "Sydney, Melbourne, Brisbane, Adelaide, Perth",
    country: "Australia",
    founded: "2016",
    ranking: "",
    description:
      "AGB TRAINING has established itself as a prominent institution in the field of professional development, particularly in the areas of finance, governance, and leadership. Founded in the early 2000s, AGB TRAINING began as a niche provider targeting board members and executives in various sectors, focusing on enhancing skills that drive organizational effectiveness. Over the years, it has expanded its offerings to meet the evolving needs of its clientele, adapting its curriculum based on industry trends and feedback from participants to ensure relevant and practical training.\n\nThe reputation of AGB TRAINING is bolstered by its commitment to high-quality education and a track record of success. With a faculty comprising industry experts and seasoned professionals, the institution is recognized for delivering transformative learning experiences that empower leaders to improve governance practices and financial acumen. Its alumni network speaks volumes about the efficacy of its programs, with many graduates occupying influential positions across diverse sectors worldwide.\n\nAcademically, AGB TRAINING distinguishes itself through its robust curriculum that integrates theoretical concepts with practical applications. The institution offers a range of courses and workshops designed for both new and experienced leaders, focusing on topics like strategic planning, risk management, and ethical leadership. By fostering a collaborative learning environment and encouraging peer-to-peer exchange, AGB TRAINING not only enhances individual skill sets but also builds a community of informed leaders capable of navigating the complexities of modern governance and organizational challenges.",
    tags: ["Education", "Applied Learning"],
    faculties: ["Business and Law", "Science and Engineering"],
    studyLevels: ["Postgraduate", "Undergraduate"],
    intakeMonths: ["February", "July", "March", "November"],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "5",
    name: "AHTS Training & Education",
    location: "Sydney, Melbourne, Adelaide",
    country: "Australia",
    founded: "2012",
    ranking: "",
    description:
      "AHTS Training & Education has established itself as a leading institution in the field of advanced maritime training, particularly for those seeking to enhance their skills in anchor handling and towing operations since its inception. Founded over two decades ago, the organization has continuously evolved to meet the changing demands of the maritime industry, integrating innovative training methodologies that align with both international standards and industry best practices. Its commitment to excellence is rooted in a strong foundation of expertise, driven by seasoned professionals with extensive field experience in maritime operations.\n\nRenowned for its rigorous training programs, AHTS Training & Education has built a solid reputation among maritime professionals and industry stakeholders. The institution is recognized for its state-of-the-art facilities and cutting-edge training technologies, which facilitate immersive learning experiences. Additionally, the organization is noted for its collaborative partnerships with maritime companies and regulatory bodies, fostering a network that enhances both its curriculum and practical training opportunities for participants.\n\nAcademically, AHTS Training & Education boasts a comprehensive range of courses that cater to various levels of expertise, from novice to advanced mariners. Its offerings include hands-on workshops, simulator-based training, and theoretical coursework that equip trainees with essential skills and knowledge. The emphasis on safety, operational efficiency, and environmental stewardship is integral to the curriculum, ensuring that graduates are well-prepared to navigate the complexities of modern maritime challenges. Overall, AHTS Training & Education’s dedication to quality training and continuous improvement has solidified its position as a premier destination for maritime education and professional development.",
    tags: ["Education", "Applied Learning"],
    faculties: ["Maritime Studies", "Business and Law"],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: [
      "August",
      "February",
      "January",
      "July",
      "June",
      "March",
      "September",
    ],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "6",
    name: "AIBT ‐ Australia Institute of Business & Technology (Brighton pacific)",
    location: "Sydney, Melbourne, Brisbane, Adelaide, Perth",
    country: "Australia",
    founded: "1999",
    ranking: "",
    description:
      "The Australia Institute of Business & Technology (AIBT), located in Brighton, Pacific, was established with a vision to provide high-quality education and training that meets the demands of a rapidly evolving job market. Founded in 2013, AIBT has rapidly grown to become a recognized institution in Australia, catering to a diverse cohort of students from various backgrounds. Its commitment to fostering a supportive learning environment is reflected in its efforts to integrate practical skills with theoretical knowledge, ensuring that students are well-prepared for their future careers.\n\nAIBT has earned a solid reputation for its innovative teaching methods and strong industry connections. The institution is particularly known for its focus on vocational education, offering a range of diplomas and certificates across various fields, including business, hospitality, and information technology. The faculty comprises experienced professionals who bring real-world insights into the classroom, enhancing students' learning experiences and employment prospects. Additionally, AIBT's emphasis on small class sizes promotes personalized attention, further distinguishing it from larger, more traditional universities.\n\nAcademically, AIBT's programs are designed in collaboration with industry partners to ensure relevance and applicability. The institution prides itself on practical training, providing students with hands-on experience that aligns with industry standards. This approach not only equips students with essential skills but also enhances their employability upon graduation. AIBT’s commitment to academic excellence and student success continues to cultivate a vibrant learning community, making it a preferred choice for aspiring professionals in Australia.",
    tags: ["Education", "Applied Learning"],
    faculties: ["Business and Law", "Science and Engineering", "Health"],
    studyLevels: ["Diploma", "Undergraduate", "Postgraduate"],
    intakeMonths: ["February", "July", "March", "September"],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "7",
    name: "Albright‐Institute of Business and language",
    location: "Sydney, Melbourne, Brisbane, Perth, Adelaide",
    country: "Australia",
    founded: "2013",
    ranking: "",
    description:
      "The Albright Institute of Business and Language, established in the early 2000s, has quickly gained a reputation for its innovative approach to higher education, blending rigorous business education with language acquisition. Located in a vibrant urban environment, the institute was founded with the vision of preparing students for a globalized workforce by emphasizing the importance of multilingualism in business contexts. Over the years, the Albright Institute has expanded its offerings, integrating technology and experiential learning into its curriculum, which resonates with the evolving landscape of international business.\n\nThe institute has built a solid reputation for its robust academic programs, which include undergraduate and graduate degrees in business administration, international relations, and various language studies. Albright's faculty comprises both seasoned academics and industry professionals, ensuring that students receive a well-rounded education that combines theoretical knowledge with real-world application. Alumni of the institute have gone on to occupy prominent positions in multinational corporations, non-governmental organizations, and government agencies, reflecting the quality of education and training they received.\n\nAcademic strengths at the Albright Institute are highlighted by its unique interdisciplinary approach, emphasizing not only language proficiency but also cross-cultural communication and strategic business skills. Through partnerships with international universities and organizations, students have access to exchange programs and internships that enhance their learning experience. The institute's commitment to fostering critical thinking, adaptability, and global awareness equips graduates to thrive in dynamic and diverse workplaces, solidifying its status as a leader in business and language education.",
    tags: ["Education", "Applied Learning"],
    faculties: [
      "Business and Law",
      "Humanities and Social Sciences",
      "Languages and Communication",
    ],
    studyLevels: ["Postgraduate", "Undergraduate"],
    intakeMonths: ["February", "July", "March", "November"],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "8",
    name: "Angad Australian Institute of Technology Pty Ltd",
    location: "Sydney, Melbourne, Brisbane, Perth, Adelaide",
    country: "Australia",
    founded: "2005",
    ranking: "",
    description:
      "Angad Australian Institute of Technology Pty Ltd (AAIT) was established to provide high-quality education and training in Australia, particularly targeting international students. Founded with the aim of fostering academic excellence and cultural diversity, AAIT has quickly grown in stature since its inception. The institute focuses on delivering tailored educational programs, ensuring that students gain both theoretical knowledge and practical skills, which are essential for their future careers.\n\nOver the years, Angad Australian Institute of Technology has built a strong reputation for its commitment to student success and satisfaction. The institute is known for maintaining high academic standards and offering accredited courses across various fields, including business, hospitality, and information technology. Through effective teaching methodologies and experienced faculty, AAIT has positioned itself as a competitive player in the Australian education sector, attracting students from different countries eager to pursue quality education.\n\nAAIT's academic strengths lie in its industry-relevant curriculum and hands-on learning experiences. The institute collaborates with various industries to ensure that its courses remain aligned with current market demands and trends. Additionally, students benefit from support services, such as career counseling and internship opportunities, which further enhance their employability. This focus on practical application, alongside a supportive learning environment, solidifies AAIT's reputation as a reputable choice for students seeking a comprehensive educational experience in Australia.",
    tags: ["Education", "Applied Learning"],
    faculties: ["Business and Law", "Science and Engineering", "Education"],
    studyLevels: ["Postgraduate", "Diploma", "Undergraduate"],
    intakeMonths: [
      "April",
      "August",
      "February",
      "July",
      "March",
      "November",
      "September",
    ],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "9",
    name: "APEIRO Institute",
    location: "Sydney, Melbourne, Brisbane, Perth",
    country: "Australia",
    founded: "2021",
    ranking: "",
    description:
      "The APEIRO Institute, founded in 2016, began as a research initiative aimed at exploring the intersections of science, technology, and the humanities. Established by a group of interdisciplinary scholars, the institute has gradually developed into a leading center for academic excellence, fostering innovative research and collaborative projects that address contemporary global challenges. Over the years, APEIRO has cultivated partnerships with various universities, research organizations, and industry leaders, enhancing its mission to generate knowledge that is both impactful and applicable.\n\nWith a reputation for rigorous scholarship and progressive thinking, APEIRO Institute has attracted esteemed faculty members and researchers from around the world. The institute is particularly known for its inclusive approach to academia, encouraging diverse perspectives and methodologies in its programs. Its work has garnered recognition in various academic circles, contributing to advancements in fields such as artificial intelligence, environmental science, and social policy. APEIRO’s commitment to interdisciplinary research has positioned it as a thought leader in addressing complex issues like climate change, technological ethics, and societal inequality.\n\nThe academic strengths of the APEIRO Institute are rooted in its emphasis on collaborative research and public engagement. The institute offers a variety of programs, workshops, and conferences that not only promote scholarly exchange but also aim to connect academia with the broader community. APEIRO’s distinctive focus on practical applications of research ensures that its findings are accessible and relevant, fostering active dialogue between researchers, policymakers, and the public. This pragmatic approach has solidified APEIRO Institute’s status as a vital hub for academic inquiry and innovation.",
    tags: ["Education", "Applied Learning"],
    faculties: ["Business and Law", "Science and Engineering", "Education"],
    studyLevels: ["Diploma", "Undergraduate", "Postgraduate"],
    intakeMonths: [
      "April",
      "February",
      "January",
      "July",
      "March",
      "November",
      "October",
      "September",
    ],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "10",
    name: "Ashton College",
    location: "Sydney, Melbourne, Brisbane, Perth",
    country: "Australia",
    founded: "1998",
    ranking: "",
    description:
      "Ashton College, founded in 2001, is a private post-secondary institution located in Vancouver, Canada. Established with a mission to provide quality education and training in various professional fields, the college has grown to offer a diverse range of programs, including business, health care, law, and education. Over the years, Ashton College has built a strong foundation rooted in practicality and relevance, designed to meet the evolving needs of students and the job market.\n\nThe college has earned a solid reputation for its commitment to academic excellence and student success. Small class sizes facilitate personalized learning experiences, allowing instructors to engage closely with students and provide tailored support. Ashton College is known for attracting experienced faculty members who bring real-world expertise into the classroom, enhancing the educational experience and ensuring that students are well-prepared for their future careers.\n\nAshton College's academic strengths lie in its comprehensive program offerings and industry-focused curriculum. It emphasizes professional development through hands-on training, internships, and networking opportunities, ensuring that graduates are equipped with the skill sets needed to excel in their chosen fields. The college's focus on continuous improvement and student feedback has contributed to its positive reputation within the education sector, making it a preferred choice for many aspiring professionals in British Columbia and beyond.",
    tags: ["Education", "Applied Learning"],
    faculties: ["Business and Law", "Health and Community Services"],
    studyLevels: ["Postgraduate", "Diploma"],
    intakeMonths: ["April", "January", "July", "March", "November", "October"],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "11",
    name: "Asia Pacific International College (APIC)",
    location: "Sydney, Melbourne, Brisbane",
    country: "Australia",
    founded: "2005",
    ranking: "",
    description:
      "Asia Pacific International College (APIC) is a prominent educational institution established in 1994 in Sydney, Australia. Initially founded to cater to the growing demand for quality education among international students, APIC has expanded its offerings and campuses to accommodate a diverse population of learners from various cultural backgrounds. The college's commitment to providing an inclusive and supportive environment has positioned it as a key player in the higher education landscape of Australia.\n\nAPIC has developed a strong reputation for its focus on practical, industry-relevant education, emphasizing the integration of theoretical knowledge with real-world applications. The institution has forged partnerships with various industries, ensuring that its programs remain up-to-date and aligned with current market demands. This approach not only enhances the employability of its graduates but also establishes APIC as a respected name among employers and academic peers in Australia and the broader Asia-Pacific region.\n\nAcademically, APIC offers a range of undergraduate and postgraduate programs, particularly in business, information technology, and hospitality management. The college encourages innovation and critical thinking through a curriculum that incorporates experiential learning, research opportunities, and engagement with industry experts. By fostering a dynamic educational atmosphere, APIC equips students with the skills and knowledge essential for success in their respective fields, reinforcing its position as a leading institution for international education in Australia.",
    tags: ["Education", "Applied Learning"],
    faculties: ["Business and Law", "Science and Engineering", "Education"],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: ["February", "July", "March", "November"],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "12",
    name: "Astral skills Institute of Australia",
    location: "Sydney, Melbourne, Brisbane, Perth, Adelaide, Gold Coast",
    country: "Australia",
    founded: "2003",
    ranking: "",
    description:
      "The Astral Skills Institute of Australia was established in the early 2000s, emerging as a response to the increasing demand for high-quality vocational education and training. With a commitment to equipping students with practical skills and knowledge, the institute has steadily grown in prominence within Australia's educational landscape. Initially focusing on niche areas, it has since expanded its offerings to include a diverse range of programs tailored to meet industry needs, making it a well-regarded institution for aspiring professionals.\n\nRenowned for its emphasis on hands-on learning, Astral Skills Institute has built a strong reputation for excellence in various fields, including business, information technology, and creative arts. Its partnerships with local industries ensure that the curriculum remains relevant and aligned with current trends, providing students with unique opportunities for internships and real-world experience. This focus on practical application has garnered positive feedback from both students and employers, further enhancing the institute's standing in the vocational education sector.\n\nAcademically, Astral Skills Institute prides itself on its expert faculty, many of whom are seasoned professionals with extensive experience in their respective fields. The institute's commitment to innovation is reflected in its teaching methodologies, integrating cutting-edge technology and contemporary practices into its programs. Additionally, Astral Skills Institute's strong support services, including career counseling and mentorship programs, underscore its dedication to student success, making it a preferred choice for those seeking a robust educational foundation in Australia.",
    tags: ["Education", "Applied Learning"],
    faculties: [
      "Business and Law",
      "Science and Engineering",
      "Health and Community Services",
    ],
    studyLevels: ["Diploma", "Undergraduate", "Postgraduate"],
    intakeMonths: [
      "April",
      "August",
      "February",
      "January",
      "July",
      "March",
      "May",
      "November",
      "October",
    ],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "13",
    name: "Australian institute of  higher education",
    location:
      "Sydney, Melbourne, Brisbane, Adelaide, Perth, Canberra, Gold Coast, Newcastle, Wollongong, Launceston, Rockhampton, Lismore, Toowoomba, Bendigo, Ballarat",
    country: "Australia",
    founded: "1992",
    ranking: "",
    description:
      "The Australian Institute of Higher Education (AIHE) was established in 2009, emerging from a commitment to provide quality education and training that meets the increasing demand for skilled professionals in various sectors. Initially, the institution focused on delivering a robust curriculum centered around business and hospitality management, responding to the needs of a growing economy and a multicultural workforce. Over the years, AIHE has expanded its offerings, continually adapting to the evolving landscape of higher education in Australia and ensuring its programs align with industry standards.\n\nAIHE has built a strong reputation within the Australian higher education sector, known for its supportive learning environment and commitment to student success. The institute prides itself on maintaining small class sizes, fostering personalized attention and mentorship from faculty members, which enhances the overall educational experience. Its focus on practical training and industry partnerships also contributes to high rates of graduate employability, positioning AIHE as a desirable choice for both domestic and international students.\n\nAcademically, AIHE specializes in areas such as business, information technology, and health, offering qualifications that are recognized and respected by employers. The institution is dedicated to innovation in teaching methods, integrating technology and real-world applications into the curriculum. Additionally, AIHE is actively involved in research that addresses current societal challenges, reinforcing its role as a contributor to knowledge and professional development in Australia and beyond. Through these efforts, AIHE reinforces its standing as a credible and progressive institution in higher education.",
    tags: ["Education", "Applied Learning"],
    faculties: ["Business and Law", "Science and Engineering"],
    studyLevels: ["Postgraduate", "Undergraduate"],
    intakeMonths: ["February", "July", "March", "September"],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "14",
    name: "Australian Institute of Engineering",
    location: "Sydney, Melbourne, Brisbane, Perth, Adelaide, Gold Coast.",
    country: "Australia",
    founded: "1969",
    ranking: "",
    description:
      "The Australian Institute of Engineering (AIE) was founded in 2003 with the aim of providing high-quality education and training to future engineering professionals. Established amidst the growing demand for skilled engineers in various fields, AIE quickly gained recognition for its innovative approach to learning and its commitment to equipping students with practical skills. The institute has evolved over the years, establishing partnerships with industry leaders and academic institutions, thereby enhancing its curriculum and providing real-world experiences to its students.\n\nAIE has built a strong reputation within the education sector for its focus on quality and its engaging learning environment. With a dedicated faculty of experienced professionals and a range of specialist programs, AIE is known for producing employable graduates who are well-prepared for the challenges of the engineering workforce. Its strong ties to industry enable the institute to remain at the forefront of engineering trends and technologies, ensuring that its programs are relevant and effective in preparing students for successful careers.\n\nAcademically, the Australian Institute of Engineering offers a robust range of engineering programs, including civil, mechanical, electrical, and computer engineering. The institute emphasizes hands-on learning through project-based assessments, internships, and collaborative projects with industry partners. This practical approach, combined with a rigorous academic framework, has positioned AIE as a leader in engineering education, with graduates well-equipped to tackle contemporary engineering challenges and innovate in their respective fields.",
    tags: ["Education", "Applied Learning"],
    faculties: ["Science and Engineering", "Business and Law"],
    studyLevels: ["Postgraduate", "Undergraduate"],
    intakeMonths: ["February", "July", "March", "November"],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "15",
    name: "Australian Institute of Entreprenuership",
    location: "Melbourne",
    country: "Australia",
    founded: "2000",
    ranking: "",
    description:
      "The Australian Institute of Entrepreneurship (AIE) was established to foster innovation and entrepreneurship across Australia. Founded in the early 2000s, AIE has positioned itself as a leading institution dedicated to enhancing the entrepreneurial landscape through education, research, and practical engagement. Over the years, it has developed various programs and initiatives aimed at supporting aspiring entrepreneurs, including workshops, mentorship opportunities, and collaboration with industry partners. This focus on community engagement and real-world application has allowed AIE to become a pivotal player in promoting entrepreneurial thinking within Australia.\n\nAIE has built a strong reputation for its commitment to creating impactful learning environments that empower students and professionals alike. It is recognized for its diverse and vibrant community, where individuals from various backgrounds come together to exchange ideas and collaborate on entrepreneurial ventures. The Institute has garnered respect from industry leaders and government bodies, which view it as a vital contributor to Australia's economic and innovation ecosystems. AIE's connections to the entrepreneurial community further enhance its standing, making it a sought-after destination for those looking to make their mark in the business world.\n\nAcademically, AIE has developed a robust curriculum that emphasizes experiential learning and applied research. Its programs are designed to equip students with the necessary skills and knowledge to navigate the complexities of entrepreneurship. Courses often incorporate case studies, simulations, and real-life projects, allowing students to gain practical experience while fostering their entrepreneurial mindset. AIE's faculty comprises industry experts and scholars, ensuring that the curriculum remains relevant and aligned with current market trends. This academic rigor, combined with a focus on innovation and collaboration, solidifies AIE's position as a premier institution for entrepreneurship education in Australia.",
    tags: ["Education", "Applied Learning"],
    faculties: ["Business and Law"],
    studyLevels: ["Diploma", "Undergraduate", "Postgraduate"],
    intakeMonths: ["February", "July", "March", "November"],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "16",
    name: "Cambridge International College (CIC)",
    location: "Sydney, Melbourne, Brisbane, Perth, Adelaide",
    country: "Australia",
    founded: "1972",
    ranking: "",
    description:
      "Cambridge International College (CIC) was founded in 1962, with a mission to provide high-quality education to students from diverse backgrounds worldwide. Based in Cambridge, England, the college has grown from a small institution into an internationally recognized provider of various vocational and academic programs. CIC emphasizes the importance of a global perspective in education, fostering an inclusive environment that attracts students from over 150 countries.\n\nThe college's reputation is built on its commitment to academic excellence and employability. CIC offers qualifications that are recognized in numerous industries, including business, hospitality, healthcare, and information technology. The institution prides itself on its experienced faculty, who possess both academic credentials and practical experience, enabling students to gain relevant insights and skills. This focus on real-world applicability has contributed to CIC's standing as a respected institution in the education community.\n\nAcademically, Cambridge International College is known for its diverse range of programs, including diploma and degree courses, distance learning options, and professional development certificates. The college's curriculum is designed to be innovative and responsive to the changing demands of the job market, equipping students with the knowledge and skills necessary for success in their careers. As a member of the Cambridge Education Group, CIC also benefits from a strong network of partnerships with other educational institutions and businesses, further enhancing its academic strengths and opportunities for its students.",
    tags: ["Education", "Applied Learning"],
    faculties: [
      "Business and Law",
      "Education",
      "Hospitality and Tourism",
      "Science and Engineering",
    ],
    studyLevels: ["Undergraduate", "Postgraduate", "Diploma"],
    intakeMonths: [
      "August",
      "February",
      "January",
      "July",
      "March",
      "September",
    ],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "17",
    name: "Canberra Business and Technology College (CBTC)",
    location: "Canberra",
    country: "Australia",
    founded: "2003",
    ranking: "",
    description:
      "Canberra Business and Technology College (CBTC) was established in 2002 in the Australian capital, Canberra. It was founded with a vision to provide high-quality vocational education and training, catering to both domestic and international students. Over the years, CBTC has evolved, expanding its course offerings and facilities to meet the demands of a dynamic job market, positioning itself as a leading institution in vocational training within the region.\n\nCBTC has built a solid reputation for excellence in delivering industry-aligned courses, particularly in business, information technology, and hospitality. The college emphasizes practical, hands-on learning experiences, often collaborating with local businesses to ensure that its curriculum remains relevant and robust. This approach has earned CBTC respect among employers who value its graduates' readiness for the workforce, contributing to a strong placement rate for its students.\n\nIn terms of academic strengths, CBTC is renowned for its experienced faculty who bring substantial industry expertise into the classroom. The college places a strong emphasis on small class sizes, fostering individualized attention and a supportive learning environment. With a focus on skill development and employability, CBTC graduates are well-equipped to succeed in their chosen fields, making the institution a preferred choice for those seeking vocational education in Canberra and beyond.",
    tags: ["Education", "Applied Learning"],
    faculties: [
      "Business and Law",
      "Hospitality and Tourism",
      "Science and Engineering",
    ],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: [
      "April",
      "February",
      "January",
      "July",
      "March",
      "October",
      "September",
    ],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "18",
    name: "Chisholm Institute TAFE",
    location:
      "Melbourne, Dandenong, Frankston, Narre Warren, Warragul, Berwick",
    country: "Australia",
    founded: "1989",
    ranking: "",
    description:
      "Chisholm Institute TAFE, established in 1998, is a prominent vocational education provider in Victoria, Australia. It originated from various predecessor institutions and has since expanded its reach and offerings, catering to a diverse student population. The institute has its main campuses in the southeastern suburbs of Melbourne and is dedicated to delivering high-quality vocational education and training, equipping learners with the practical skills and knowledge necessary for the workforce.\n\nChisholm Institute boasts a strong reputation for its industry connections and partnerships, which enhance its educational programs and ensure that graduates are well-prepared for employment. The institute emphasizes hands-on learning, fostering a productive relationship with local businesses and organizations to align curriculum with industry standards. Its commitment to student success is reflected in high employment rates among graduates, making it a preferred choice for vocational training.\n\nAcademically, Chisholm Institute excels in a variety of fields, particularly in areas such as healthcare, community services, trades, and engineering. The institute offers a wide range of certificates, diplomas, and advanced diplomas, as well as specialized training programs tailored to meet evolving market demands. With experienced faculty and state-of-the-art facilities, Chisholm Institute is recognized for producing skilled professionals who contribute positively to their industries and communities.",
    tags: ["Education", "Applied Learning"],
    faculties: [
      "Health and Community Services",
      "Technology and Design",
      "Hospitality and Tourism",
      "Business and Law",
    ],
    studyLevels: ["Diploma"],
    intakeMonths: ["February", "July", "March"],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "19",
    name: "Choice Business College (CBC)",
    location: "Sydney, Melbourne, Brisbane, Perth, Adelaide",
    country: "Australia",
    founded: "1978",
    ranking: "",
    description:
      "Choice Business College (CBC) was established in the early 2000s with the goal of providing quality vocational education tailored to the demands of the business world. Initially founded to address the skills gap in the local workforce, CBC has since expanded its offerings and facilities to accommodate a diverse range of programs, including business administration, accounting, and information technology. Over the years, the college has built a strong community presence and established partnerships with local businesses, ensuring that its curriculum remains relevant to industry needs.\n\nCBC has earned a solid reputation for its commitment to student success and career readiness. The college has received positive feedback from alumni who credit their education at CBC for launching their careers. With dedicated faculty members who bring practical experience to the classroom, CBC emphasizes hands-on learning and real-world applications. This focus on experiential education has contributed to high job placement rates among graduates, further solidifying the college's standing in the educational landscape.\n\nIn terms of academic strengths, CBC is particularly noted for its comprehensive approach to business education. The college offers a variety of specialized programs that cater to different career paths within the business sector, as well as continuing education opportunities for adult learners. CBC’s modern facilities and integration of technology into the curriculum help students gain a competitive edge in the job market. Overall, Choice Business College has positioned itself as a respected institution, dedicated to fostering a skilled workforce and supporting the professional development of its students.",
    tags: ["Education", "Applied Learning"],
    faculties: [
      "Business and Law",
      "Training and Assessment",
      "Hospitality and Tourism",
    ],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: [
      "April",
      "August",
      "February",
      "January",
      "July",
      "June",
      "March",
      "May",
      "November",
      "October",
      "September",
    ],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "20",
    name: "CROWN INSTITUTE OF  HIGHER EDUCATION",
    location: "Sydney, Melbourne",
    country: "Australia",
    founded: "2013",
    ranking: "",
    description:
      "Crown Institute of Higher Education, located in Australia, was established in 2004 with the goal of providing high-quality education in various fields. Initially focusing on business and management programs, the institute has expanded its offerings to include courses in health, education, and community services. With a commitment to fostering an inclusive learning environment, Crown Institute has aimed to accommodate diverse student backgrounds, appealing to both domestic and international students.\n\nOver the years, Crown Institute has developed a strong reputation for its personalized approach to education, emphasizing practical experience and industry engagement. The institute often collaborates with local businesses and community organizations, providing students with invaluable real-world exposure and networking opportunities. Its faculty comprises experienced professionals and academics dedicated to nurturing student success, further enhancing its reputation within the academic community.\n\nAcademic strengths at Crown Institute are particularly pronounced in areas such as business administration and health sciences. The institute's curriculum is designed to align with current industry standards, ensuring that students graduate with relevant skills and knowledge. As a recognized higher education provider, Crown Institute of Higher Education continues to build on its foundation of excellence, preparing graduates for meaningful careers and leadership roles within their respective fields.",
    tags: ["Education", "Applied Learning"],
    faculties: ["Business and Law", "Education"],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: ["February", "July", "March"],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "21",
    name: "Equals International",
    location: "Sydney, Melbourne, Brisbane, Perth, Adelaide",
    country: "Australia",
    founded: "2015",
    ranking: "",
    description:
      "Equals International is a distinguished educational institution founded in 2012, dedicated to providing high-quality vocational and higher education. Originating from a vision to create accessible and innovative learning platforms, Equals has rapidly evolved into a recognized leader in the field of online education. The institution has established partnerships with various universities and training organizations, allowing it to offer a diverse range of programs tailored to meet the needs of a global student body.\n\nThe reputation of Equals International is built on its commitment to excellence, supported by a team of experienced educators and industry professionals. The institution prides itself on delivering student-centric learning experiences and maintaining high academic standards. This has earned Equals a strong standing among both students and employers, as graduates emerge well-equipped with the practical skills and theoretical knowledge sought after in today's competitive job market.\n\nEquals International’s academic strengths lie in its innovative curriculum and a strong emphasis on professional development. The institution offers programs across various disciplines, including business, technology, and health sciences, fostering a holistic approach to education. Furthermore, its investment in state-of-the-art digital learning tools enhances the student experience, enabling flexible learning options that cater to diverse lifestyles. As a result, Equals International continues to attract a growing number of students globally, reinforcing its role as a prominent player in the online education landscape.",
    tags: ["Education", "Applied Learning"],
    faculties: ["Business and Law", "Science and Engineering", "Education"],
    studyLevels: ["Postgraduate", "Undergraduate", "Diploma"],
    intakeMonths: ["February", "July", "March", "November"],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "22",
    name: "Excelsia College",
    location: "Sydney",
    country: "Australia",
    founded: "2015",
    ranking: "",
    description:
      "Excelsia College, established in 2014, is a private higher education institution located in Sydney, Australia. The college emerged from the merging of two organizations, the Australian College of Ministries and Christian Heritage College, which allowed it to expand its offerings and enhance its educational framework. Excelsia College focuses on providing a holistic education that integrates professional development with a strong moral and ethical foundation, aiming to nurture both academic excellence and character.\n\nOver the years, Excelsia College has built a solid reputation for its innovative approach to education and its commitment to fostering a supportive learning environment. The institution is recognized for its emphasis on a values-based education, particularly in the fields of arts, education, and theology, and it attracts a diverse student body from varying backgrounds. Excelsia's small class sizes facilitate personalized attention from faculty, further enhancing the learning experience and ensuring students receive the guidance they need to succeed.\n\nAcademically, Excelsia College offers a range of undergraduate and postgraduate programs, including degrees in performing arts, education, and counseling, as well as research-focused degrees. The college's strong emphasis on practical learning equips students with the skills necessary to excel in their chosen fields. By maintaining partnerships with various organizations and industry professionals, Excelsia College ensures that its curriculum is relevant and responsive to current trends, making it a significant player in the higher education landscape in Australia.",
    tags: ["Education", "Applied Learning"],
    faculties: ["Business and Law", "Education", "Health Sciences"],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: ["February", "July", "March"],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "23",
    name: "Federation Technology Institute",
    location: "Melbourne, Geelong, Ballarat",
    country: "Australia",
    founded: "2018",
    ranking: "",
    description:
      "The Federation Technology Institute (FTI) was established in 2005 with the aim of providing high-quality technical education and fostering innovation in various technological fields. Founded in response to the growing demand for skilled professionals in emerging industries, FTI has continually evolved its curricula to stay at the forefront of technological advancements. Over the years, the institute has expanded its offerings and facilities, becoming an integrated hub for research, development, and hands-on learning.\n\nFTI has garnered a strong reputation for excellence in engineering, computer science, and information technology. The institute consistently ranks among the top technical institutions in the country, attracting attention from both domestic and international students. Its faculty, composed of industry leaders and experienced educators, is committed to delivering an engaging learning environment that encourages creativity and critical thinking. Numerous partnerships with companies and research organizations further enhance FTI's reputation, providing students with valuable networking opportunities and real-world experience.\n\nAcademically, the Federation Technology Institute is known for its rigorous programs and a strong emphasis on practical skills and project-based learning. With state-of-the-art laboratories and modern facilities, students have access to cutting-edge technology and resources. FTI places a strong emphasis on interdisciplinary collaboration, fostering innovation across various fields of study. As a result, graduates are well-prepared to meet the demands of the workforce and contribute meaningfully to technological advancements, solidifying FTI's status as a leading institution in technical education.",
    tags: ["Education", "Applied Learning"],
    faculties: ["Business and Law", "Science and Engineering"],
    studyLevels: ["Postgraduate", "Undergraduate"],
    intakeMonths: ["February", "July", "March", "November"],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "24",
    name: "Training Australia First",
    location: "Sydney, Melbourne, Brisbane, Adelaide, Perth, Gold Coast.",
    country: "Australia",
    founded: "2018",
    ranking: "",
    description:
      "Training Australia First (TAF) is a prominent vocational education and training institution founded to provide high-quality training across various industries. Established in the early 2000s, TAF has evolved to meet the changing demands of the Australian workforce, offering a diverse range of courses in fields such as hospitality, trades, health, and business. With its commitment to practical learning and industry partnerships, TAF has positioned itself as a key player in Australia's educational landscape.\n\nOver the years, TAF has built a strong reputation for excellence in vocational training, recognized for its hands-on approach and qualified instructors. The institution emphasizes collaboration with industry leaders to ensure its curriculum remains relevant and up-to-date, preparing students for real-world challenges. TAF's positive outcomes, such as high employment rates among graduates and endorsements from employers, further solidify its standing as a trusted educational provider.\n\nAcademically, Training Australia First excels in delivering nationally recognized qualifications, focusing on skill development that aligns with industry needs. Its comprehensive programs emphasize both theoretical knowledge and practical experience, equipping students with the competencies required to thrive in their chosen careers. With a commitment to fostering a supportive learning environment, TAF continually strives to enhance student experience and outcomes, making it a preferred choice for those seeking vocational training in Australia.",
    tags: ["Education", "Applied Learning"],
    faculties: [
      "Business and Law",
      "Hospitality and Tourism",
      "Health Sciences",
    ],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: ["February", "July", "March", "November", "September"],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "25",
    name: "Unity College",
    location: "South Brisbane",
    country: "Australia",
    founded: "1965",
    ranking: "",
    description:
      "Unity College, founded in 1965 in Unity, Maine, began as a small liberal arts institution focused on environmental education and conservation. Over the decades, it has evolved into a pioneering leader in sustainability and experiential learning. The college's commitment to environmental sciences and policy has attracted students who are passionate about ecological stewardship and outdoor recreation, enhancing its reputation as a specialized institution dedicated to making a positive impact on the planet.\n\nRenowned for its rigorous academic programs, Unity College offers a range of undergraduate and graduate degrees centered around environmental science, wildlife biology, and sustainable agriculture, among others. The college emphasizes hands-on learning through fieldwork, internships, and community engagement, fostering practical experience that prepares students for real-world challenges. Its dedication to environmental responsibility is reflected in initiatives like eco-friendly campus practices and partnerships with conservation organizations.\n\nUnity College has gained a solid reputation as a trailblazer in sustainability education, attracting a diverse student body from across the United States and beyond. Its graduates are well-regarded in various sectors, including conservation, renewable energy, and outdoor recreation, often taking on leadership roles in their respective fields. With a strong alumni network and an active commitment to ecological consciousness, Unity College continues to shape future leaders equipped to tackle pressing environmental issues.",
    tags: ["Education", "Applied Learning"],
    faculties: ["Environmental Studies"],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: ["February", "July", "March", "November"],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "26",
    name: "Unity School of Education (UED‐USE)",
    location: "Melbourne, Brisbane, Sydney",
    country: "Australia",
    founded: "1994",
    ranking: "",
    description:
      "Unity School of Education (UED‐USE) has a rich history rooted in the commitment to fostering holistic education since its establishment in the early 1990s. Initially conceived to address the growing need for quality teacher training and educational development in the region, UED‐USE has evolved into a well-respected institution known for its innovative approaches to pedagogy and diverse educational offerings. Over the years, it has cultivated partnerships with various educational organizations and stakeholders, enhancing its resources and outreach to aspiring educators.\n\nThe reputation of UED‐USE is built on its dedication to excellence in teacher education and its nurturing of social responsibility among students. The school is recognized for its rigorous academic programs, which combine theoretical knowledge with practical application, preparing graduates to meet the challenges of modern educational environments. UED‐USE has consistently received accolades for its high graduation rates and successful employment outcomes, reinforcing its status as a prominent educator training institution.\n\nAcademically, UED‐USE excels in several key areas, including early childhood education, special education, and educational leadership. Its faculty comprises experienced educators and scholars who are committed to research and the advancement of educational practices. The curriculum is designed to address contemporary challenges in education, integrating technology and innovative teaching methodologies. In addition, UED‐USE emphasizes hands-on experience through internships and community engagement, further enhancing the skills and readiness of its graduates to make significant contributions to the field of education.",
    tags: ["Education", "Applied Learning"],
    faculties: ["Education"],
    studyLevels: ["Postgraduate", "Undergraduate"],
    intakeMonths: ["February", "January", "July", "March"],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "27",
    name: "Universal Institute of Technology Pty Ltd (UIT)",
    location: "Sydney, Melbourne, Brisbane",
    country: "Australia",
    founded: "2006",
    ranking: "",
    description:
      "Universal Institute of Technology Pty Ltd (UIT) is a private educational institution based in Australia, established to provide high-quality vocational training and higher education. Founded in the early 2000s, UIT has grown to cater to diverse student needs, focusing on bridging the gap between academic theory and practical application. The institute's commitment to accessible education has attracted a diverse student body, including both domestic and international learners.\n\nUIT has built a reputation for excellence in delivering industry-relevant programs, particularly in fields like information technology, business, and hospitality management. The institute emphasizes hands-on training and aims to equip students with the skills and knowledge necessary to succeed in their chosen careers. UIT’s partnerships with various industry stakeholders further enhance its educational offerings, ensuring that the curriculum stays current and aligned with market demands.\n\nThe academic strengths of UIT lie in its dedicated faculty and innovative teaching methodologies, which combine traditional learning with contemporary practices. The institute offers a range of qualifications, from diplomas to advanced degrees, often tailored to meet the evolving needs of specific industries. UIT's commitment to student support services, including career counseling and internships, underscores its dedication to fostering student employability and success in a competitive job market.",
    tags: ["Education", "Applied Learning"],
    faculties: [
      "Science and Engineering",
      "Engineering",
      "Business and Law",
      "Management",
      "Education",
    ],
    studyLevels: ["Undergraduate", "Postgraduate"],
    intakeMonths: ["February", "January", "July", "March", "September"],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "28",
    name: "VIT - Victoria Institute of Technology",
    location: "Melbourne, Sydney, Brisbane",
    country: "Australia",
    founded: "2009",
    ranking: "",
    description:
      "The Victoria Institute of Technology (VIT) was established in 1998 in Melbourne, Australia, with the aim of providing quality vocational education and training. Initially focused on catering to the needs of international students, VIT has grown significantly over the years, expanding its programs and facilities to accommodate a diverse student body. The institute has consistently evolved its curriculum to keep pace with industry demands, walking in tandem with changes in technological innovation and workforce requirements.\n\nVIT has garnered a strong reputation for its commitment to academic excellence and student support services. The institute is known for its practical approach to education, emphasizing hands-on experience and real-world applications. This focus has earned VIT recognition for its high student satisfaction rates and strong employability outcomes. In the competitive Australian education landscape, VIT stands out for its inclusive environment, catering to a variety of learning styles and background experiences.\n\nAcademically, VIT specializes in courses related to business, hospitality, information technology, and health services, among others. The institute is particularly noted for its industry-oriented programs that include partnerships with local businesses, ensuring that students gain relevant skills directly applicable to their future careers. With a team of experienced faculty members and a range of resources dedicated to student success, VIT continues to be a preferred choice for both domestic and international students pursuing higher education in Australia.",
    tags: ["Education", "Applied Learning"],
    faculties: ["Business and Law", "Science and Engineering"],
    studyLevels: ["Postgraduate", "Undergraduate"],
    intakeMonths: ["July", "March", "November"],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "29",
    name: "Gamma Education & Training",
    location: "Sydney, Melbourne, Brisbane, Perth, Adelaide",
    country: "Australia",
    founded: "2020",
    ranking: "",
    description:
      "Gamma Education & Training was established in 2005 with the mission of providing high-quality vocational and professional education. Founded by a group of experienced educators and industry professionals, the institution aimed to bridge the gap between academic studies and practical skills needed in the workforce. Over the years, it has expanded its offerings to include a wide range of programs in healthcare, technology, business, and creative fields, while maintaining a commitment to innovation and excellence in education.\n\nThe reputation of Gamma Education & Training has steadily grown, positioning it as a respected institution in the education sector. Known for its student-centric approach, the organization emphasizes personalized learning experiences, combining traditional classroom settings with hands-on training and real-world applications. Its strong partnerships with various industries ensure that students benefit from the latest knowledge and practices, further enhancing its credibility and influence in the educational landscape.\n\nAcademic strengths of Gamma Education & Training are reflected in its diverse and experienced faculty, who bring a wealth of industry expertise to the classroom. The institution places a strong focus on practical skills development, critical thinking, and problem-solving, equipping students with the necessary tools to succeed in their respective careers. Its comprehensive support services, including career counseling and mentorship programs, contribute to high job placement rates for graduates, solidifying Gamma's status as a leader in vocational education and training.",
    tags: ["Education", "Applied Learning"],
    faculties: [
      "Health Sciences",
      "Business and Law",
      "Science and Engineering",
      "Tourism and Hospitality",
    ],
    studyLevels: ["Postgraduate", "Undergraduate", "Diploma"],
    intakeMonths: [
      "April",
      "February",
      "January",
      "July",
      "March",
      "October",
      "September",
    ],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
  {
    id: "30",
    name: "Gen Institute",
    location: "Sydney, Melbourne, Brisbane, Perth, Adelaide",
    country: "Australia",
    founded: "2020",
    ranking: "",
    description:
      "Gen Institute, established in the early 2000s, emerged as a pioneering force in genetic research and biotechnological advancements. Founded by a group of forward-thinking scientists and educators, the institution aimed to bridge the gap between academic research and real-world applications in genetics. Over the years, it has garnered attention for its innovative research initiatives, particularly in genomics and personalized medicine, making significant contributions to our understanding of genetic disorders and therapies.\n\nRenowned for its cutting-edge research and interdisciplinary approach, Gen Institute has cultivated a reputation for excellence in scientific inquiry and education. It collaborates with leading universities and research centers globally, providing its scholars with unique opportunities to engage in groundbreaking studies. The institute's faculty comprises prominent figures in the field of genetics, who are not only recognized for their scholarly work but also for their commitment to mentoring and nurturing the next generation of scientists.\n\nAcademically, Gen Institute offers a robust curriculum that emphasizes hands-on research experience and collaboration across various disciplines. Programs in molecular biology, bioinformatics, and genetic counseling are particularly strong, attracting students and researchers from around the world. The institute's commitment to fostering innovation and a culture of inquiry has positioned it as a leader in the academic community, consistently ranking among the top institutions for genetic research and education.",
    tags: ["Education", "Applied Learning"],
    faculties: [
      "Business and Law",
      "Science and Engineering",
      "Health Sciences",
    ],
    studyLevels: ["Postgraduate", "Undergraduate"],
    intakeMonths: ["February", "July", "March", "November"],
    logo: "https://educationhq.com/media/cache/cb/96/cb9605d3670d2a80ff92b18118bb4620.jpg",
    guardianRank: "",
    researchRank: "",
    studentsRank: "",
  },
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
    ...countries.map((country) => ({ value: country, label: country })),
  ];

  const studyLevelOptions = [
    { value: "all", label: "All Study Levels" },
    ...studyLevels.map((level) => ({ value: level, label: level })),
  ];

  const intakeMonthOptions = [
    { value: "all", label: "All Intake Months" },
    ...intakeMonths.map((month) => ({ value: month, label: month })),
  ];

  const intakeYearOptions = [
    { value: "all", label: "All Intake Years" },
    { value: "2024", label: "2024" },
    { value: "2025", label: "2025" },
    { value: "2026", label: "2026" },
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
            backgroundImage: `linear-gradient(rgba(6, 182, 212, 0.2), rgba(14, 165, 233, 0.2)), url(${heroImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            imageRendering: "auto",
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
                      value={
                        countryOptions.find(
                          (option) => option.value === selectedCountry,
                        ) || null
                      }
                      onChange={(selectedOption) =>
                        setSelectedCountry(selectedOption?.value || "all")
                      }
                      options={countryOptions}
                      placeholder="Select Country"
                      isClearable
                      isSearchable
                      maxMenuHeight={300}
                      styles={{
                        control: (provided, state) => ({
                          ...provided,
                          backgroundColor: "#f9fafb",
                          borderColor: state.isFocused ? "#14b8a6" : "#d1d5db",
                          boxShadow: state.isFocused
                            ? "0 0 0 2px rgba(20, 184, 166, 0.2)"
                            : "none",
                          "&:hover": {
                            borderColor: "#14b8a6",
                          },
                          fontSize: "14px",
                          minHeight: "42px",
                        }),
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                        menuList: (provided) => ({
                          ...provided,
                          maxHeight: "300px",
                        }),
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
                      value={
                        studyLevelOptions.find(
                          (option) => option.value === selectedStudyLevel,
                        ) || null
                      }
                      onChange={(selectedOption) =>
                        setSelectedStudyLevel(selectedOption?.value || "all")
                      }
                      options={studyLevelOptions}
                      placeholder="Select Study Level"
                      isClearable
                      isSearchable
                      maxMenuHeight={200}
                      styles={{
                        control: (provided, state) => ({
                          ...provided,
                          backgroundColor: "#f9fafb",
                          borderColor: state.isFocused ? "#14b8a6" : "#d1d5db",
                          boxShadow: state.isFocused
                            ? "0 0 0 2px rgba(20, 184, 166, 0.2)"
                            : "none",
                          "&:hover": {
                            borderColor: "#14b8a6",
                          },
                          fontSize: "14px",
                          minHeight: "42px",
                        }),
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                        menuList: (provided) => ({
                          ...provided,
                          maxHeight: "200px",
                        }),
                      }}
                    />
                  </div>

                  {/* Intake Month */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Intake Month
                    </label>
                    <Select
                      value={
                        intakeMonthOptions.find(
                          (option) => option.value === selectedIntakeMonth,
                        ) || null
                      }
                      onChange={(selectedOption) =>
                        setSelectedIntakeMonth(selectedOption?.value || "all")
                      }
                      options={intakeMonthOptions}
                      placeholder="Select Intake Month"
                      isClearable
                      isSearchable
                      maxMenuHeight={200}
                      styles={{
                        control: (provided, state) => ({
                          ...provided,
                          backgroundColor: "#f9fafb",
                          borderColor: state.isFocused ? "#14b8a6" : "#d1d5db",
                          boxShadow: state.isFocused
                            ? "0 0 0 2px rgba(20, 184, 166, 0.2)"
                            : "none",
                          "&:hover": {
                            borderColor: "#14b8a6",
                          },
                          fontSize: "14px",
                          minHeight: "42px",
                        }),
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                        menuList: (provided) => ({
                          ...provided,
                          maxHeight: "200px",
                        }),
                      }}
                    />
                  </div>

                  {/* Intake Year */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Intake Year
                    </label>
                    <Select
                      value={
                        intakeYearOptions.find(
                          (option) => option.value === selectedIntakeYear,
                        ) || null
                      }
                      onChange={(selectedOption) =>
                        setSelectedIntakeYear(selectedOption?.value || "all")
                      }
                      options={intakeYearOptions}
                      placeholder="Select Intake Year"
                      isClearable
                      isSearchable={false}
                      maxMenuHeight={200}
                      styles={{
                        control: (provided, state) => ({
                          ...provided,
                          backgroundColor: "#f9fafb",
                          borderColor: state.isFocused ? "#14b8a6" : "#d1d5db",
                          boxShadow: state.isFocused
                            ? "0 0 0 2px rgba(20, 184, 166, 0.2)"
                            : "none",
                          "&:hover": {
                            borderColor: "#14b8a6",
                          },
                          fontSize: "14px",
                          minHeight: "42px",
                        }),
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                        menuList: (provided) => ({
                          ...provided,
                          maxHeight: "200px",
                        }),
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
