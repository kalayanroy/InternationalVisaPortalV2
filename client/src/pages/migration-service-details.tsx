import { useEffect, useState } from "react";
import { Link, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  Clock,
  MapPin,
  Users,
  Calendar,
  BookOpen,
  CheckCircle,
  Phone,
  Mail,
  User,
  FileText,
  Shield,
  Scale,
  DollarSign,
} from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { useToast } from "@/hooks/use-toast";

const preferredOptions = [
  { value: "morning", label: "Morning (9:00 AM - 12:00 PM)" },
  { value: "afternoon", label: "Afternoon (1:00 PM - 5:00 PM)" },
  { value: "evening", label: "Evening (6:00 PM - 9:00 PM)" },
];
const migrationDetails = {
  "employer-nomination-scheme": {
    name: "Employer Nomination Scheme (Subclass 186)",
    category: "Permanent Visa",
    badges: ["POPULAR", "PERMANENT VISA"],
    description:
      "The Employer Nomination Scheme (ENS) is a permanent visa for skilled workers who have an Australian employer sponsor them for a specific position.",
    processingTime: "8-12 months",
    cost: "$4,640",
    streams: [
      {
        name: "Direct Entry Stream",
        description:
          "This stream is designed for skilled workers whose occupations are on the eligible skilled occupation list.",
        requirements: [
          "At least 3 years of relevant work experience",
          "Skills assessment (unless exempt)",
          "English language proficiency",
          "Meet age requirements (under 45)",
        ],
        benefits: [
          "Permanent residency with no time limit",
          "Work and study indefinitely",
          "Sponsor family members",
          "Pathway to Australian citizenship",
        ],
        color: "blue",
      },
      {
        name: "Labour Agreement Stream",
        description:
          "This stream supports workers employed under a labour agreement tailored to specific workforce shortages.",
        requirements: [
          "Meet age, skills, and English requirements in agreement",
          "Employed under a labour agreement",
          "Health and character requirements",
          "Employer sponsorship",
        ],
        benefits: [
          "Permanent residency",
          "Flexibility for niche industries",
          "Tailored to specific roles",
          "Direct employer pathway",
        ],
        color: "green",
      },
      {
        name: "Transition Stream",
        description:
          "For temporary skilled workers already in Australia who want to transition to permanent residency.",
        requirements: [
          "Worked for sponsoring employer for at least 3 years",
          "On a temporary visa",
          "Health and character requirements",
          "English language proficiency",
        ],
        benefits: [
          "Permanent residency",
          "Smooth transition from temporary status",
          "Established in Australia",
          "Employer continuity",
        ],
        color: "purple",
      },
    ],
    eligibilityRequirements: [
      "Australian employer sponsorship",
      "Relevant skills and qualifications",
      "Meet health and character requirements",
      "Age requirements (under 45 for most streams)",
      "English language proficiency",
    ],
    additionalCosts: [],
  },
  "national-innovation-visa": {
    name: "National Innovation Visa (Subclass 858)",
    category: "Permanent Visa",
    badges: ["INNOVATION", "ENTREPRENEUR"],
    description:
      "A permanent visa for exceptional individuals who will be of benefit to Australia through their innovative work in any field.",
    processingTime: "6-9 months",
    cost: "$4,640",
    streams: [
      {
        name: "Exceptional Talent Stream",
        description:
          "For individuals with exceptional talent in specific sectors to contribute to Australia's economy.",
        requirements: [
          "Internationally recognized record of exceptional achievement",
          "Nomination by Australian organization or citizen",
          "Evidence of exceptional talent",
          "Health and character requirements",
        ],
        benefits: [
          "Permanent residency immediately",
          "No employer sponsorship required",
          "Include family members",
          "Fast track to citizenship",
        ],
        color: "blue",
      },
    ],
    eligibilityRequirements: [
      "Exceptional talent in your field",
      "International recognition",
      "Nomination by Australian organization",
      "Meet health and character requirements",
      "Evidence of achievements",
    ],
    additionalCosts: [],
  },
  "labour-agreement": {
    name: "Labour Agreement",
    category: "Employer Program",
    badges: ["FLEXIBLE", "INDUSTRY SPECIFIC"],
    description:
      "Formal agreements between Australian employers and the government to recruit workers when no Australian workers are available.",
    processingTime: "12-18 months",
    cost: "Variable",
    streams: [
      {
        name: "Company Specific Agreement",
        description:
          "Tailored agreement for individual companies with specific workforce needs.",
        requirements: [
          "Demonstrate genuine need for overseas workers",
          "Labor market testing conducted",
          "Training benchmarks met",
          "Industry consultation completed",
        ],
        benefits: [
          "Access to overseas workers",
          "Flexible visa conditions",
          "Long-term workforce planning",
          "Industry-specific solutions",
        ],
        color: "green",
      },
      {
        name: "Industry Labour Agreement",
        description:
          "Agreements covering entire industries or regions facing consistent labor shortages.",
        requirements: [
          "Industry-wide labor shortage",
          "Training commitments",
          "Australian worker priorities",
          "Regional development focus",
        ],
        benefits: [
          "Multiple employer access",
          "Regional development support",
          "Industry transformation",
          "Skills development programs",
        ],
        color: "purple",
      },
    ],
    eligibilityRequirements: [
      "Demonstrated labor market need",
      "Training benchmarks compliance",
      "Australian worker prioritization",
      "Industry consultation requirements",
      "Regional or industry focus",
    ],
    additionalCosts: [],
  },
  "subclass-494-visa": {
    name: "Skilled Employer Sponsored Regional (Subclass 494) Visa",
    category: "Provisional Visa",
    badges: ["REGIONAL", "5 YEAR VISA"],
    description:
      "A 5-year provisional visa for skilled workers nominated by an approved Australian employer in designated regional areas.",
    processingTime: "6-9 months",
    cost: "$4,640",
    streams: [
      {
        name: "Employer Sponsored Stream",
        description:
          "For skilled workers sponsored by an approved employer in designated regional areas.",
        requirements: [
          "Employer nomination in designated regional area",
          "Relevant skills and experience",
          "Age under 45 years",
          "English language proficiency",
          "Health and character requirements",
        ],
        benefits: [
          "5-year work rights in regional areas",
          "Include family members",
          "Study rights",
          "Pathway to permanent residency (subclass 191)",
        ],
        color: "blue",
      },
    ],
    eligibilityRequirements: [
      "Employer nomination in regional area",
      "Relevant occupation on skilled occupation list",
      "Skills assessment",
      "Age under 45 years",
      "Competent English or higher",
    ],
    additionalCosts: [],
  },
  "subclass-400-visa": {
    name: "Temporary Work (Short Stay Specialist) Visa (Subclass 400)",
    category: "Temporary Visa",
    badges: ["SHORT TERM", "SPECIALIST"],
    description:
      "A short-term visa for people who want to work in Australia for up to 6 months in highly specialized, non-ongoing work.",
    processingTime: "17-25 days",
    cost: "$315",
    streams: [
      {
        name: "Short Stay Specialist Stream",
        description:
          "For highly specialized work that cannot be done by an Australian worker.",
        requirements: [
          "Invitation or contract for highly specialized work",
          "Skills not available in Australian labor market",
          "Work period up to 6 months",
          "Health and character requirements",
        ],
        benefits: [
          "Quick processing times",
          "Flexible work arrangements",
          "Specialist expertise recognition",
          "Short-term commitment",
        ],
        color: "orange",
      },
    ],
    eligibilityRequirements: [
      "Highly specialized skills",
      "Work cannot be done by Australian",
      "Maximum 6 months duration",
      "Health insurance requirements",
      "Character requirements",
    ],
    additionalCosts: [],
  },
  "subclass-407-visa": {
    name: "Training Visa (Subclass 407)",
    category: "Temporary Visa",
    badges: ["TRAINING", "SKILLS DEVELOPMENT"],
    description:
      "A temporary visa that lets you take part in workplace-based training, professional development, or structured workplace training in Australia.",
    processingTime: "26-42 days",
    cost: "$315",
    streams: [
      {
        name: "Occupational Training Stream",
        description:
          "For structured workplace training to enhance skills in your occupation.",
        requirements: [
          "Sponsor approval for training program",
          "Training plan approved by Department",
          "Health and character requirements",
          "English language requirements",
        ],
        benefits: [
          "Up to 2 years training",
          "Professional skill development",
          "Australian work experience",
          "Include family members",
        ],
        color: "blue",
      },
      {
        name: "Professional Development Stream",
        description:
          "For professional development activities to improve skills in your field.",
        requirements: [
          "Sponsor nomination",
          "Professional development program",
          "Relevant qualifications",
          "Health and character clearance",
        ],
        benefits: [
          "Professional network building",
          "Industry knowledge enhancement",
          "Cultural exchange",
          "Career advancement",
        ],
        color: "green",
      },
    ],
    eligibilityRequirements: [
      "Sponsor nomination required",
      "Approved training program",
      "Relevant qualifications or experience",
      "English language proficiency",
      "Health and character requirements",
    ],
    additionalCosts: [],
  },
  "subclass-482-visa": {
    name: "Skills in Demand Visa (Subclass 482)",
    category: "SID Visa",
    badges: ["SKILLS SHORTAGE", "EMPLOYER SPONSORED"],
    description:
      "The Subclass 482 Skills in Demand (SID) visa is a temporary work visa that allows Australian employers to sponsor overseas skilled workers when no suitably skilled Australian worker is available. Formerly known as the Temporary Skill Shortage (TSS) visa, it was rebranded and updated on December 7, 2024, under Australia's new Migration Strategy.",
    processingTime: "2-5 months",
    cost: "$1,330-$2,770",
    streams: [
      {
        name: "Short-term Stream",
        description:
          "For occupations on the Short-term Skilled Occupation List (STSOL).",
        requirements: [
          "Occupation on STSOL",
          "At least 2 years relevant work experience",
          "Employer sponsorship",
          "English language proficiency",
        ],
        benefits: [
          "Up to 2 years work rights",
          "Include family members",
          "Multiple entry visa",
          "Work for approved sponsor",
        ],
        color: "orange",
      },
      {
        name: "Medium-term Stream",
        description:
          "For occupations on the Medium and Long-term Strategic Skills List (MLTSSL).",
        requirements: [
          "Occupation on MLTSSL",
          "At least 2 years relevant work experience",
          "Skills assessment",
          "English language proficiency",
        ],
        benefits: [
          "Up to 4 years work rights",
          "Pathway to permanent residency",
          "Include family members",
          "Renewable visa",
        ],
        color: "blue",
      },
      {
        name: "Labour Agreement Stream",
        description:
          "For workers under a labour agreement between employer and government.",
        requirements: [
          "Employer has labour agreement",
          "Meet agreement requirements",
          "Skills and experience as specified",
          "Health and character requirements",
        ],
        benefits: [
          "Flexible conditions per agreement",
          "Industry-specific arrangements",
          "Long-term planning",
          "Specialized worker access",
        ],
        color: "purple",
      },
    ],
    eligibilityRequirements: [
      "Employer sponsorship required",
      "Relevant work experience",
      "Skills assessment (for some streams)",
      "English language proficiency",
      "Health and character requirements",
    ],
    additionalCosts: [],
  },
  "general-skilled-migration": {
    name: "General Skilled Migration",
    category: "Points-based System",
    badges: ["INDEPENDENT", "POINTS TESTED"],
    description:
      "A points-based system for skilled workers who want to live and work in Australia permanently without employer sponsorship.",
    processingTime: "6-12 months",
    cost: "$4,640",
    streams: [
      {
        name: "Independent Assessment",
        description:
          "Self-assessment based on skills, qualifications, and experience points.",
        requirements: [
          "Occupation on skilled occupation list",
          "Skills assessment completed",
          "Age under 45 years",
          "Competent English or higher",
        ],
        benefits: [
          "No employer sponsorship required",
          "Freedom to work anywhere in Australia",
          "Include family members",
          "Permanent residency pathway",
        ],
        color: "blue",
      },
    ],
    eligibilityRequirements: [
      "Skilled occupation on relevant list",
      "Positive skills assessment",
      "Age under 45 years",
      "Competent English minimum",
      "Meet points requirement",
    ],
    additionalCosts: [],
  },
  "subclass-190-visa": {
    name: "Skilled Nominated Visa (Subclass 190)",
    category: "Permanent Visa",
    badges: ["STATE NOMINATED", "PERMANENT"],
    description:
      "A permanent visa for skilled workers nominated by an Australian state or territory government.",
    processingTime: "8-11 months",
    cost: "$4,640",
    streams: [
      {
        name: "State Nomination Stream",
        description:
          "Skilled workers nominated by state or territory government based on their skills and regional needs.",
        requirements: [
          "State or territory nomination",
          "Occupation on relevant skilled list",
          "Skills assessment completed",
          "Competent English or higher",
        ],
        benefits: [
          "Permanent residency immediately",
          "Live and work in nominating state",
          "Include family members",
          "Access to Medicare and social services",
        ],
        color: "green",
      },
    ],
    eligibilityRequirements: [
      "State or territory nomination",
      "Skilled occupation on list",
      "Skills assessment",
      "Age under 45 years",
      "Competent English minimum",
    ],
    additionalCosts: [],
  },
  "subclass-491-visa": {
    name: "Skilled Work Regional (Provisional) Visa (Subclass 491)",
    category: "Provisional Visa",
    badges: ["REGIONAL", "5 YEAR VISA"],
    description:
      "A 5-year provisional visa for skilled workers nominated by a state or territory government or sponsored by an eligible relative.",
    processingTime: "8-11 months",
    cost: "$4,640",
    streams: [
      {
        name: "State or Territory Nominated",
        description:
          "For skilled workers nominated by a state or territory government for regional areas.",
        requirements: [
          "State or territory nomination for regional area",
          "Skilled occupation on relevant list",
          "Skills assessment",
          "Competent English or higher",
        ],
        benefits: [
          "5 years live, work, study in regional Australia",
          "Include family members",
          "Pathway to permanent residence (subclass 191)",
          "Regional area development",
        ],
        color: "blue",
      },
      {
        name: "Family Sponsored",
        description:
          "For skilled workers sponsored by an eligible relative living in designated regional Australia.",
        requirements: [
          "Eligible relative sponsorship",
          "Relative living in designated regional area",
          "Skills assessment completed",
          "Meet points requirements",
        ],
        benefits: [
          "Family connection support",
          "Regional community integration",
          "5-year visa validity",
          "Permanent residency pathway",
        ],
        color: "purple",
      },
    ],
    eligibilityRequirements: [
      "State nomination or family sponsorship",
      "Skilled occupation on list",
      "Skills assessment",
      "Age under 45 years",
      "Competent English minimum",
    ],
    additionalCosts: [],
  },
  "subclass-189-visa": {
    name: "Skilled Independent Visa (Subclass 189)",
    category: "Permanent Visa",
    badges: ["INDEPENDENT", "POINTS TESTED"],
    description:
      "A permanent visa for skilled workers who are not sponsored by an employer, state or territory, or family member.",
    processingTime: "8-11 months",
    cost: "$4,640",
    streams: [
      {
        name: "Points-tested Stream",
        description:
          "Based on a points test measuring factors like age, English language, work experience, and education.",
        requirements: [
          "Occupation on Medium and Long-term Strategic Skills List",
          "Skills assessment completed",
          "Age under 45 years",
          "Competent English or higher",
          "Meet minimum points requirement",
        ],
        benefits: [
          "Permanent residency immediately",
          "Live and work anywhere in Australia",
          "No sponsorship required",
          "Include family members",
        ],
        color: "blue",
      },
    ],
    eligibilityRequirements: [
      "Skilled occupation on MLTSSL",
      "Positive skills assessment",
      "Age under 45 years",
      "Competent English minimum",
      "Meet points threshold (65+ points)",
    ],
    additionalCosts: [],
  },
  "adoption-visa": {
    name: "Adoption (Subclass 102) visa",
    category: "Permanent Visa",
    badges: [],
    description:
      "The Adoption Visa (Subclass 102) allows Australian citizens, permanent residents, or eligible New Zealand citizens to bring an adopted child from overseas to live permanently in Australia.",
    processingTime: "Varies based on case",
    cost: "AUD 3,140",
    streams: [
      {
        name: "Adopted Child",
        description:
          "For children under 18 who have been adopted or are in the process of adoption, living outside Australia.",
        requirements: [
          "Under 18 years of age at application and decision time",
          "Adopted or in the process of being adopted",
          "Must be outside Australia during application and decision",
        ],
        benefits: [
          "Permanent residency status",
          "Access to Medicare",
          "Pathway to Australian citizenship",
          "Education and work opportunities in Australia",
        ],
        color: "blue",
      },
      {
        name: "Adoptive Parents",
        description:
          "For sponsors who are Australian citizens, permanent residents, or eligible New Zealand citizens who have adopted a child through an approved process.",
        requirements: [
          "At least 18 years old",
          "Australian citizen, permanent resident, or eligible New Zealand citizen",
          "Adoption through an approved Australian state or territory process",
        ],
        benefits: [
          "Ability to bring the adopted child to live permanently in Australia",
          "Supports legal and safe adoption arrangements",
        ],
        color: "green",
      },
    ],
    eligibilityRequirements: [
      "Child under 18 years",
      "Child adopted or in adoption process",
      "Child outside Australia at application and decision",
      "Sponsor is Australian citizen, permanent resident, or eligible New Zealand citizen",
      "Sponsor is at least 18 years old",
      "Adoption through approved Australian process",
      "Health and character requirements met",
    ],
    additionalCosts: [
      "Health examinations",
      "Police certificates for children over 16",
      "Biometric collection fees",
    ],
  },
  "child-visa-101": {
    name: "Child Visa (Subclass 101)",
    category: "Permanent Visa",
    badges: [],
    description:
      "The Child Visa (Subclass 101) allows Australian citizens, permanent residents, or eligible New Zealand citizens to bring their child living outside Australia to live permanently in Australia.",
    processingTime: "Around 8 months on average",
    cost: "AUD 3,140 for the main applicant",
    streams: [
      {
        name: "Child Applicant",
        description:
          "For children under 18 or dependent children who want to join their parents in Australia.",
        requirements: [
          "Under 18 years of age or full-time student aged 18-25 or dependent with disability",
          "Financial dependence on the sponsoring parent",
          "Must be living outside Australia at the time of application",
        ],
        benefits: [
          "Permanent residency with indefinite stay",
          "Work and study rights",
          "Access to Medicare",
          "Pathway to Australian citizenship",
          "Sponsorship rights for eligible family members",
          "Travel flexibility for 5 years after visa grant",
        ],
        color: "blue",
      },
      {
        name: "Sponsoring Parent",
        description:
          "An eligible parent sponsoring their child for permanent residency in Australia.",
        requirements: [
          "Australian citizen, permanent resident, or eligible New Zealand citizen",
          "At least 18 years old",
          "Parental responsibility and written consent if other legal guardians exist",
        ],
        benefits: [
          "Ability to reunite family in Australia",
          "Legal sponsorship of child’s permanent residency",
        ],
        color: "green",
      },
    ],
    eligibilityRequirements: [
      "Child is under 18 or full-time student 18-25 or dependent with disability",
      "Child is financially dependent on the sponsoring parent",
      "Child living outside Australia at application time",
      "Parent is Australian citizen, permanent resident or eligible New Zealand citizen",
      "Parent is at least 18 years old",
      "Parental consent from other guardians if applicable",
      "Health and character requirements met",
    ],
    additionalCosts: [
      "Health assessments",
      "Police checks for children over 16",
      "Biometric fees where applicable",
    ],
  },
  "child-visa-802": {
    name: "Child Visa (Subclass 802)",
    category: "Permanent Visa",
    badges: [],
    description:
      "The Child Visa (Subclass 802) allows children already in Australia who are children of Australian citizens, permanent residents, or eligible New Zealand citizens to live permanently in Australia.",
    processingTime: "10-12 months on average",
    cost: "AUD 3,140 for the primary applicant",
    streams: [
      {
        name: "Child Applicant in Australia",
        description:
          "For children living in Australia who want to join their family permanently.",
        requirements: [
          "Under 18 years old and financially dependent on the sponsoring parent",
          "18-25 years old full-time student financially dependent on parent",
          "Over 18 with a disability affecting ability to work and financially dependent",
          "Must be in Australia at application and decision time",
        ],
        benefits: [
          "Permanent residency with indefinite stay",
          "Access to Medicare and education",
          "Pathway to citizenship",
          "Work and study rights",
          "Travel freedom for 5 years after visa grant",
          "Future sponsorship opportunities for eligible family members",
        ],
        color: "blue",
      },
      {
        name: "Sponsoring Parent",
        description:
          "An Australian citizen, permanent resident, or eligible New Zealand citizen sponsoring their child.",
        requirements: [
          "Must be at least 18 years old",
          "Must show capacity to provide appropriate care and support",
          "Can be parent, spouse, de facto partner, step-parent or adoptive parent in some cases",
        ],
        benefits: [
          "Legal sponsorship to reunite family",
          "Support in providing care for the child in Australia",
        ],
        color: "green",
      },
    ],
    eligibilityRequirements: [
      "Child under 18, or full-time student 18-25, or dependent with disability",
      "Child financially dependent on sponsoring parent",
      "Child physically present in Australia during application and decision",
      "Sponsoring parent is Australian citizen, permanent resident, or eligible New Zealand citizen",
      "Parent at least 18 years old",
      "Parental responsibility and care ability demonstrated",
      "Parental consent from other guardians if child under 18",
      "Health and character requirements met",
    ],
    additionalCosts: [
      "Health assessments",
      "Police certificates for children over 16",
      "Biometric fees as required",
    ],
  },
  "dependent-child-visa-445": {
    name: "Dependent Child Visa (Subclass 445)",
    category: "Temporary Visa",
    badges: ["TEMPORARY VISA"],
    description:
      "A temporary visa that allows children to stay, work, and study in Australia while their parent’s Partner visa application is being processed.",
    processingTime: "15-20 months on average",
    cost: "AUD 3,140 for the main applicant",
    streams: [
      {
        name: "Dependent Child",
        description:
          "For children under 18 (or older if financially/emotionally dependent) of parents applying for or holding a Partner visa.",
        requirements: [
          "Must be biological, adopted, or stepchild of Partner visa applicant or holder",
          "Usually under 18 years old; exceptions for financially dependent over 18",
          "Must be outside Australia when application is lodged and granted",
          "Meet health and character requirements",
          "Financial support assurance",
        ],
        benefits: [
          "Stay in Australia while waiting for Partner visa decision",
          "Work and study rights during this period",
          "Travel flexibility to and from Australia",
          "Pathway to permanent residency once parent’s Partner visa is granted",
          "Family reunification support",
        ],
        color: "orange",
      },
    ],
    eligibilityRequirements: [
      "Child dependent on Partner visa applicant or holder",
      "Sponsorship by same sponsor",
      "Meet health and character standards",
      "No prior visa refusal or cancellation in Australia",
      "Financial or emotional dependency if over 18",
    ],
    additionalCosts: [
      "Health assessments",
      "Police certificates for children over 16",
      "Biometric fees where applicable",
    ],
  },
  "orphan-relative-visa-117": {
    name: "Orphan Relative Visa (Subclass 117)",
    category: "Permanent Visa",
    badges: [],
    description:
      "Allows children under 18 who have no parents able to care for them to live permanently in Australia with a relative.",
    processingTime: "Varies based on application volume",
    cost: "AUD 1,920",
    streams: [
      {
        name: "Orphan Child",
        description:
          "For children under 18 who have lost both parents, cannot be cared for by their parents, and have a relative in Australia.",
        requirements: [
          "Under 18 years old and single",
          "No parents available to care for the child",
          "Have a relative in Australia who is a permanent resident, citizen, or eligible New Zealand citizen",
          "Child must be outside Australia at application and decision time",
        ],
        benefits: [
          "Permanent residency with indefinite stay",
          "Access to Medicare and education",
          "Pathway to citizenship",
          "Family reunification and stability",
        ],
        color: "blue",
      },
    ],
    eligibilityRequirements: [
      "Child under 18 and single",
      "No parents able to care for the child",
      "Relative in Australia is settled citizen, resident, or eligible New Zealand citizen",
      "Child outside Australia at application and decision",
      "Meets health and character requirements",
    ],
    additionalCosts: [
      "Health assessments",
      "Police clearance certificates if applicable",
      "Biometric fees as required",
    ],
  },
  "orphan-relative-visa-837": {
    name: "Orphan Relative Visa (Subclass 837)",
    category: "Temporary Visa",
    badges: ["TEMPORARY VISA"],
    description:
      "A temporary visa for orphaned children to enter and stay in Australia while waiting for a permanent visa application decision.",
    processingTime: "Varies",
    cost: "Refer to official fees",
    streams: [
      {
        name: "Orphan Child Temporary Stay",
        description:
          "For orphaned children outside Australia needing temporary stay while permanent visa application is processed.",
        requirements: [
          "Must meet orphan criteria similar to subclass 117",
          "Identified relative in Australia to provide care",
          "Meet temporary visa health and character conditions",
        ],
        benefits: [
          "Temporary stay with family in Australia",
          "Access to healthcare and education during visa period",
          "Opportunity to transition to permanent visa",
        ],
        color: "orange",
      },
    ],
    eligibilityRequirements: [
      "Orphan child criteria met",
      "Temporary visa health and character standards",
      "Relative in Australia to provide care",
    ],
    additionalCosts: [
      "Health checks and assessments",
      "Police clearances as needed",
      "Biometric fees",
    ],
  },
  "aged-parent-visa-804": {
    name: "Aged Parent Visa (Subclass 804)",
    category: "Permanent Visa",
    badges: [],
    description:
      "Allows pension-age parents of Australian citizens, permanent residents, or eligible New Zealand citizens to live permanently in Australia.",
    processingTime: "Several years due to high demand and capping",
    cost: "From AUD 5,125",
    streams: [
      {
        name: "Pension Age Parent",
        description:
          "For parents who meet the pension age and balance of family test to join their children in Australia permanently.",
        requirements: [
          "Child sponsor must be settled Australian citizen, permanent resident, or eligible New Zealand citizen",
          "Applicant must meet the pension age (typically 67 years and over)",
          "Balance of family test met",
          "Health and character requirements satisfied",
          "Assurance of Support provided",
        ],
        benefits: [
          "Permanent residency with indefinite stay",
          "Access to Medicare",
          "Right to work and study",
          "Ability to sponsor eligible family members",
          "Pathway to citizenship",
        ],
        color: "blue",
      },
    ],
    eligibilityRequirements: [
      "Child sponsor status",
      "Age at or above pension age",
      "Balance of family test satisfied",
      "Health and character clearance",
      "Assurance of Support provided",
    ],
    additionalCosts: ["Health checks", "Police certificates", "Biometric fees"],
  },
  "contributory-aged-parent-temporary-visa-884": {
    name: "Contributory Aged Parent (Temporary) Visa (Subclass 884)",
    category: "Temporary Visa",
    badges: ["TEMPORARY VISA"],
    description:
      "A two-year temporary visa for aged parents of settled Australians, leading to the ability to apply for permanent residency.",
    processingTime: "Varies; generally faster than standard parent visas",
    cost: "Initial fee around AUD 34,025 plus a second instalment payable before visa grant",
    streams: [
      {
        name: "Temporary Aged Parent",
        description:
          "Allows aged parents to stay temporarily with their Australian citizen or permanent resident child while preparing for permanent residency.",
        requirements: [
          "At or above age pension age",
          "Sponsorship by child or eligible sponsor",
          "Balance of family test met",
          "Health and character requirements",
          "Assurance of Support",
        ],
        benefits: [
          "Temporary stay for up to two years",
          "Work and study rights",
          "Access to Medicare",
          "Pathway to permanent residency via Subclass 864",
          "Include family members on the visa",
        ],
        color: "orange",
      },
    ],
    eligibilityRequirements: [
      "Age pension age met",
      "Child or eligible sponsor",
      "Balance of family test satisfied",
      "Health and character clearance",
      "Assurance of Support provided",
    ],
    additionalCosts: ["Health checks", "Police certificates", "Biometric fees"],
  },
  "partner-visa": {
    name: "Partner Visa (Subclasses 309/100 and 820/801)",
    category: "Temporary & Permanent Visas",
    badges: [],
    description:
      "Grants temporary and permanent residency to partners of Australian citizens, permanent residents, or eligible New Zealand citizens through a two-stage process.",
    processingTime:
      "Temporary visas: 9–13 months (309), 12–26 months (820); Permanent visas: 13–32 months (100), 11–30 months (801)",
    cost: "Approx. AUD 8,850",
    streams: [
      {
        name: "Temporary Partner Visa Offshore (309)",
        description:
          "Allows partners living outside Australia to enter and stay temporarily while applying for permanent residency.",
        requirements: [
          "Genuine and ongoing relationship with Australian sponsor",
          "Sponsorship by eligible Australian citizen, permanent resident, or eligible New Zealand citizen",
          "Meet health and character requirements",
        ],
        benefits: [
          "Live, work, and study in Australia temporarily",
          "Access to Medicare",
          "Travel in and out of Australia",
          "Pathway to permanent Partner Visa (Subclass 100)",
        ],
        color: "blue",
      },
      {
        name: "Permanent Partner Visa Offshore (100)",
        description:
          "Granted following the 309 visa, providing permanent residency.",
        requirements: [
          "Sustained genuine relationship for at least two years",
          "Continued sponsorship and eligibility",
          "Meet health and character checks",
        ],
        benefits: [
          "Permanent residence with no time limit",
          "Full rights to work, study, and access services",
          "Pathway to citizenship",
        ],
        color: "green",
      },
      {
        name: "Temporary Partner Visa Onshore (820)",
        description:
          "Allows partners who are in Australia to stay temporarily while their permanent application is processed.",
        requirements: [
          "Genuine relationship with sponsor",
          "Sponsorship by eligible individual",
          "Health and character requirements",
        ],
        benefits: [
          "Stay, work, and study in Australia temporarily",
          "Access to Medicare",
          "Pathway to permanent Partner Visa (Subclass 801)",
        ],
        color: "purple",
      },
      {
        name: "Permanent Partner Visa Onshore (801)",
        description:
          "Permanent residency visa granted following 820 visa after relationship assessment.",
        requirements: [
          "Genuine and continuing relationship",
          "Sponsorship and health clearance",
        ],
        benefits: [
          "Permanent residency with full rights",
          "Pathway to Australian citizenship",
        ],
        color: "teal",
      },
    ],
    eligibilityRequirements: [
      "Genuine and ongoing relationship with sponsor",
      "Approved sponsor status",
      "Health and character clearances",
      "Two-stage process: temporary then permanent visa",
    ],
    additionalCosts: [
      "Visa application fees",
      "Health examinations",
      "Police clearances",
      "Biometric fees",
    ],
  },
  "family-visa": {
    name: "Family Visa",
    category: "Various Visa Types",
    badges: [],
    description:
      "A broad category encompassing visas that allow family members to join or remain with their relatives in Australia, including Partner Visas, Parent Visas, Child Visas, and other family visas.",
    processingTime: "Varies depending on visa subclass and circumstances",
    cost: "Varies by visa type and subclass",
    streams: [
      {
        name: "Partner Visas",
        description:
          "Visas for individuals in genuine relationships with Australian citizens or residents, including temporary and permanent options.",
        requirements: [
          "Genuine and ongoing relationship with Australian partner",
          "Health and character clearances",
          "Sponsorship by eligible Australian citizen, permanent resident, or eligible New Zealand citizen",
        ],
        benefits: [
          "Work and study rights",
          "Permanent residency pathway",
          "Access to Medicare",
        ],
        color: "blue",
      },
      {
        name: "Parent Visas",
        description:
          "Visas for parents of Australian citizens, permanent residents, or eligible New Zealand citizens, both permanent and temporary options.",
        requirements: [
          "Balance of family test satisfaction",
          "Health and character requirements met",
          "Sponsorship by eligible child",
          "Age requirements depending on subclass",
        ],
        benefits: [
          "Permanent or temporary stay options",
          "Pathway to citizenship",
          "Access to Medicare for permanent visas",
        ],
        color: "green",
      },
      {
        name: "Child Visas",
        description:
          "Visas for dependent children of Australian citizens, permanent residents, or eligible New Zealand citizens, including adoption and dependent temporary visas.",
        requirements: [
          "Child must be dependent or adopted",
          "Health and character requirements met",
          "Sponsorship by eligible parent or guardian",
        ],
        benefits: [
          "Permanent residency for most child visas",
          "Work and study access",
          "Medicare eligibility",
        ],
        color: "purple",
      },
      {
        name: "Other Family Visas",
        description:
          "Visas for other relatives including carers, remaining relatives, and aged dependents.",
        requirements: [
          "Relationship to Australian sponsor declared and proven",
          "Health and character clearance",
          "Meet visa-specific conditions",
        ],
        benefits: [
          "Family reunification",
          "Access to healthcare and work rights where applicable",
        ],
        color: "orange",
      },
    ],
    eligibilityRequirements: [
      "Accurate relationship evidence",
      "Health and character clearances",
      "Sponsorship by eligible Australian citizen, permanent resident, or eligible New Zealand citizen",
      "Meet visa-specific criteria",
    ],
    additionalCosts: [
      "Visa application fees based on subclass",
      "Health assessments",
      "Police clearances",
      "Biometric fees if required",
    ],
  },
  "sponsored-parent-temporary-visa-870": {
    name: "Sponsored Parent (Temporary) Visa (Subclass 870)",
    category: "Temporary Visa",
    badges: ["TEMPORARY VISA"],
    description:
      "Allows parents of Australian citizens, permanent residents, or eligible New Zealand citizens to stay in Australia for up to 3 or 5 years, with options to extend stays up to 10 years.",
    processingTime: "Varies; generally processed within months",
    cost: "AUD 5,895 for 3-year visa; AUD 11,785 for 5-year visa (fees paid in two instalments)",
    streams: [
      {
        name: "3-Year Temporary Stay",
        description:
          "Stay in Australia for up to 3 years with no work rights, eligible for renewal up to 10 years in total.",
        requirements: [
          "Biological, adoptive, or step-parent of sponsor",
          "At least 18 years old",
          "Have valid private health insurance for entire stay",
          "Meet health and character requirements",
          "Prove financial stability",
          "Sponsor must be Australian citizen, permanent resident, or eligible New Zealand citizen living in Australia for at least 4 years",
          "Sponsor must meet minimum taxable income of AUD 83,454.80",
        ],
        benefits: [
          "Extended stay with family up to 3 years",
          "Travel flexibility in and out of Australia",
          "No Balance of Family test required",
          "Option to reapply to stay up to total 10 years",
        ],
        color: "blue",
      },
      {
        name: "5-Year Temporary Stay",
        description:
          "Stay in Australia for up to 5 years with no work rights, eligible for renewal up to 10 years in total.",
        requirements: [
          "Same as 3-year stream",
          "Higher visa application fee applies",
        ],
        benefits: [
          "Longer stay with family up to 5 years",
          "Travel flexibility in and out of Australia",
          "No Balance of Family test required",
          "Option to reapply to stay up to total 10 years",
        ],
        color: "green",
      },
    ],
    eligibilityRequirements: [
      "Parent must be biological, adoptive, step-parent, or parent-in-law of sponsor",
      "Parent aged 18 or over",
      "Sponsor must be Australian citizen, permanent resident, or eligible New Zealand citizen with 4+ years residence in Australia",
      "Sponsor meets minimum income threshold",
      "Parent has valid private health insurance",
      "Parent meets health and character requirements",
    ],
    additionalCosts: [
      "Health assessments",
      "Police certificates",
      "Biometric fees",
    ],
  },
  "permanent-residency-citizenship": {
    name: "Permanent Residency & Citizenship",
    category: "Immigration Pathway",
    badges: [],
    description:
      "Provides the right to live, work, and study indefinitely in Australia. Citizenship offers additional rights such as voting and passports. CIA Lawyers guide applicants through eligibility assessments and application processes.",
    processingTime: "Varies by visa",
    cost: "Varies by visa type",
    streams: [
      {
        name: "Permanent Residency",
        description:
          "A visa status granting indefinite stay in Australia with rights similar to citizens except voting and passport.",
        requirements: [
          "Meet eligibility criteria based on education, age, skills or family relationships",
          "Pass health and character requirements",
          "Submit a complete and accurate application",
        ],
        benefits: [
          "Live, work, and study permanently in Australia",
          "Travel in and out of Australia for up to 5 years",
          "Access Medicare, social security benefits, and education",
          "Pathway to Australian citizenship",
        ],
        color: "blue",
      },
      {
        name: "Australian Citizenship",
        description:
          "Final step in immigration allowing full rights including voting and Australian passport.",
        requirements: [
          "Permanent resident for at least 4 years",
          "Physical presence of at least 12 months in last 4 years",
          "Pass citizenship test on Australian values and language",
          "Be of good character",
        ],
        benefits: [
          "Right to vote in Australian elections",
          "Australian passport and consular protection",
          "Unrestricted work and stay rights",
        ],
        color: "green",
      },
    ],
    eligibilityRequirements: [
      "Meet health and character standards",
      "Hold appropriate provisional or permanent visa",
      "Meet residence requirements",
      "Pass citizenship test for citizenship applicants",
    ],
    additionalCosts: [
      "Visa application fees",
      "Citizenship application fees",
      "Medical and police check fees",
    ],
  },
  "student-visa-500": {
    name: "Student Visa (Subclass 500)",
    category: "Temporary Visa",
    badges: [],
    description:
      "Allows international students to undertake full-time study at Australian educational institutions with options for part-time work and bringing dependents.",
    processingTime: "4 to 8 weeks generally",
    cost: "Base fee AUD 1,650 for main applicant",
    streams: [
      {
        name: "Full-time Student",
        description:
          "For students enrolled full-time in primary, secondary, vocational, higher education or English language courses.",
        requirements: [
          "Enrolment in a registered full-time course",
          "Demonstrate Genuine Temporary Entrant intention",
          "Have sufficient financial capacity",
          "Meet English language proficiency",
          "Have Overseas Student Health Cover",
        ],
        benefits: [
          "Study full-time in Australia",
          "Work up to 48 hours per fortnight during course",
          "Bring eligible family members",
          "Multi-entry travel while visa is valid",
        ],
        color: "blue",
      },
    ],
    eligibilityRequirements: [
      "Acceptance at an Australian educational institution",
      "Proof of financial capacity",
      "English language proficiency as required",
      "Adequate health insurance coverage",
      "Meet health and character requirements",
    ],
    additionalCosts: [
      "Medical examinations",
      "Police certificates",
      "Health insurance premiums",
    ],
  },
  "temporary-graduate-visa-485": {
    name: "Temporary Graduate Visa (Subclass 485)",
    category: "Temporary Visa",
    badges: [],
    description:
      "Allows international students who have recently graduated from Australian institutions to live, work, and study temporarily in Australia.",
    processingTime: "Approximately 21 calendar days",
    cost: "Visa application fee varies",
    streams: [
      {
        name: "Post-Study Work Stream",
        description:
          "For graduates with higher education degrees giving 2 to 4 years temporary stay.",
        requirements: [
          "Completed eligible CRICOS-registered qualification",
          "Be aged under 50",
          "Meet English language proficiency",
          "Meet health and character requirements",
        ],
        benefits: [
          "Live and work in Australia temporarily",
          "Gain work experience relevant to degree",
          "Pathway to permanent residency through skilled visas",
        ],
        color: "blue",
      },
      {
        name: "Graduate Work Stream",
        description:
          "For graduates with qualifications related to occupations on the skilled occupation list.",
        requirements: [
          "Completed eligible qualification",
          "Occupation on Skilled Occupation List",
          "Be aged under 50",
          "Health and character requirements met",
        ],
        benefits: [
          "Temporary stay to gain skilled work experience",
          "Work and study rights",
        ],
        color: "green",
      },
    ],
    eligibilityRequirements: [
      "Completion of a CRICOS-registered course",
      "Apply within 6 months of qualification",
      "Adequate English and health standard",
      "Meet age and other specified criteria",
    ],
    additionalCosts: [
      "Application fees",
      "Health examinations",
      "Police checks",
    ],
  },
  "visitor-visa-600": {
    name: "Visitor Visa (Subclass 600)",
    category: "Temporary Visa",
    badges: [],
    description:
      "Allows visitors to travel to Australia for tourism, family visits, or business activities with different streams to suit various purposes and applicant locations.",
    processingTime: {
      "Tourist Stream": "20 to 33 days",
      "Business Visitor Stream": "9 to 20 days",
      "Sponsored Family Stream": "50 to 70 days",
      "Frequent Traveller Stream": "5 to 18 days",
      "Approved Destination Status": "2 to 5 days",
    },
    cost: {
      "Tourist Stream (apply outside Australia)": "Around AUD 195",
      "Tourist Stream (apply in Australia)": "Around AUD 490",
      "Business Visitor Stream": "Around AUD 195",
      "Approved Destination Status Stream": "Around AUD 195",
      "Frequent Traveller Stream": "Around AUD 1,435",
      "Sponsored Family Stream": "Around AUD 195",
    },
    streams: [
      {
        name: "Tourist Stream (Apply in Australia)",
        description:
          "For visitors in Australia wanting to extend their stay for leisure or family visits.",
        requirements: [
          "Genuine visitor intent",
          "Sufficient funds to support stay",
          "Meet health and character requirements",
        ],
        benefits: [
          "Stay up to 12 months",
          "Extend stay without leaving Australia",
        ],
        color: "blue",
      },
      {
        name: "Tourist Stream (Apply outside Australia)",
        description:
          "Standard tourist visa for visitors outside Australia for leisure or family visits.",
        requirements: [
          "Genuine visitor intent",
          "Proof of funds",
          "Meet health and character requirements",
        ],
        benefits: ["Stay up to 12 months", "Multiple entries allowed"],
        color: "green",
      },
      {
        name: "Sponsored Family Stream",
        description:
          "For visitors sponsored by close family members in Australia.",
        requirements: [
          "Sponsorship by eligible Australian family",
          "Genuine family visit intent",
          "Sponsor meets income and eligibility criteria",
          "Meet health and character requirements",
        ],
        benefits: ["Stay up to 12 months", "Sponsor support during stay"],
        color: "purple",
      },
      {
        name: "Business Visitor Stream",
        description:
          "For short-term business visits such as meetings and conferences without work.",
        requirements: [
          "Business purpose visit",
          "Relevant professional background",
          "Sufficient funds",
          "Meet health and character requirements",
        ],
        benefits: ["Stay up to 3 months", "Attend business-related activities"],
        color: "orange",
      },
      {
        name: "Approved Destination Status Stream",
        description:
          "For Chinese nationals travelling as part of an approved tour group.",
        requirements: [
          "Participation in recognised tour group",
          "Tourism purpose only",
          "Proof of financial capacity",
          "Meet health and character requirements",
        ],
        benefits: [
          "Streamlined group processing",
          "Stay duration per tour itinerary",
        ],
        color: "red",
      },
      {
        name: "Frequent Traveller Stream",
        description:
          "For frequent Chinese travellers visiting for personal or business reasons.",
        requirements: [
          "Frequent travel history",
          "Genuine short-term visits",
          "Financial capacity proof",
          "Meet health and character requirements",
        ],
        benefits: [
          "Multiple entries over longer term",
          "Convenient travel management",
        ],
        color: "cyan",
      },
    ],
    eligibilityRequirements: [
      "Genuine visitor intent",
      "Health and character clearances",
      "Adequate financial resources",
      "Valid sponsorship where applicable",
    ],
    additionalCosts: [
      "Medical examinations (if required)",
      "Police clearances",
      "Biometric collection fees",
    ],
  },
  "visitor-visa-601": {
    name: "Visitor Visa (Subclass 601) - Electronic Travel Authority (ETA)",
    category: "Temporary Visa",
    badges: ["ELECTRONIC VISA"],
    description:
      "An electronic visa allowing passport holders of eligible countries to stay in Australia for tourism or business for up to 3 months per visit within 12 months.",
    processingTime: "Usually processed within one business day",
    cost: "AUD 20 processing charge",
    streams: [
      {
        name: "Electronic Travel Authority",
        description:
          "Allows multiple short visits for tourism or business activities without paid work.",
        requirements: [
          "Passport holder from eligible countries",
          "Apply outside Australia",
          "Genuine visitor intent",
          "Meet health and character requirements",
        ],
        benefits: [
          "Quick and easy electronic application",
          "Stay up to 3 months per visit",
          "Multiple entries allowed within 12 months",
        ],
        color: "blue",
      },
    ],
    eligibilityRequirements: [
      "Hold valid passport from eligible country",
      "Be outside Australia when applying",
      "Under 75 years old",
      "Meet health and character requirements",
      "Genuine intent to visit temporarily",
    ],
    additionalCosts: [],
  },
  "visitor-visa-651": {
    name: "Visitor Visa (Subclass 651) - eVisitor",
    category: "Temporary Visa",
    badges: ["ELECTRONIC VISA"],
    description:
      "An electronic visa for citizens of eligible European countries to visit Australia for tourism or business for up to 3 months per visit within 12 months.",
    processingTime: "Usually processed within one business day",
    cost: "Free to apply",
    streams: [
      {
        name: "eVisitor",
        description:
          "Suitable for eligible European passport holders visiting for tourism or business without paid work.",
        requirements: [
          "Citizen of eligible European country",
          "Apply outside Australia",
          "Genuine visitor purpose",
          "Meet health and character standards",
        ],
        benefits: [
          "Free and rapid online application",
          "Stay up to 3 months per visit",
          "Multiple entries allowed within 12 months",
        ],
        color: "green",
      },
    ],
    eligibilityRequirements: [
      "Eligible nationality",
      "Apply from outside Australia",
      "Health and character compliance",
      "Genuine short-term visit intent",
    ],
    additionalCosts: [],
  },
};

export default function MigrationServiceDetails() {
  const { serviceType } = useParams();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    serviceType: "",
    preferredDate: "",
    preferredTime: "",
    message: "",
  });

  const [isMobile, setIsMobile] = useState(false);
  const [backgroundStyles, setBackgroundStyles] = useState({});

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Set responsive background styles for optimal viewing
    const updateBackgroundStyles = () => {
      const width = window.innerWidth;
      const mobile = width <= 768;
      setIsMobile(mobile);

      if (mobile) {
        // Mobile: Use contain to show full image without cropping
        setBackgroundStyles({
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "scroll",
        });
      } else {
        // Desktop: Use cover for cinematic effect
        setBackgroundStyles({
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "scroll",
        });
      }
    };

    updateBackgroundStyles();
    window.addEventListener("resize", updateBackgroundStyles);

    return () => window.removeEventListener("resize", updateBackgroundStyles);
  }, []);

  const service =
    migrationDetails[serviceType as keyof typeof migrationDetails];

  if (!service) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gray-50 pt-16 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Service Not Found
            </h1>
            <Link href="/migration-service">
              <Button>Back to Migration Services</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Consultation Request Submitted",
      description: `Your ${service.name} consultation request has been submitted. We'll contact you within 24 hours.`,
    });
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      serviceType: "",
      preferredDate: "",
      preferredTime: "",
      message: "",
    });
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50 pt-12 lg:pt-8">
        {/* Breadcrumb */}
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center space-x-2 text-sm">
              <Link
                href="/migration-service"
                className="text-teal-600 hover:text-teal-700"
              >
                Migration Services
              </Link>
              <span className="text-gray-400">/</span>
              <span className="text-gray-900">{service.name}</span>
            </div>
          </div>
        </div>

        {/* Header Section */}
        <div
          className="relative bg-gradient-to-r from-blue-50 to-indigo-50 flex items-center"
          style={{
            minHeight: isMobile ? "45vh" : "40vh",
            paddingTop: isMobile ? "4rem" : "3rem", // navbar height offset
            ...backgroundStyles,
          }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8 h-full flex items-center">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              {/* Left Content */}
              <div className="flex flex-col space-y-4 text-center lg:text-left">
                {/* Badges */}
                <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                  {service.badges.map((badge, index) => (
                    <Badge
                      key={index}
                      className={`${
                        index === 0
                          ? "bg-blue-100 text-blue-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {badge}
                    </Badge>
                  ))}
                </div>

                {/* Title */}
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  {service.name}
                </h1>

                {/* Description */}
                <p className="text-base sm:text-lg text-gray-600 max-w-xl mx-auto lg:mx-0">
                  {service.description}
                </p>

                {/* Back Button (mobile bottom) */}
                <div className="lg:hidden">
                  <Link href="/migration-service">
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-sm transform transition-transform duration-200 hover:scale-105"
                    >
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Back to Services
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Back Button (desktop right) */}
              <div className="hidden lg:block self-start">
                <Link href="/migration-service">
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-sm transform transition-transform duration-200 hover:scale-105"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Services
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content - Left Side */}
            <div className="lg:col-span-2 space-y-6">
              {/* Service Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl text-teal-700 flex items-center">
                    <BookOpen className="h-5 w-5 mr-2" />
                    Service Overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-justify space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-blue-600" />
                      <div>
                        <span className="font-medium">Processing Time:</span>
                        <span className="text-gray-600 ml-2">
                          {service.processingTime}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <DollarSign className="h-5 w-5 text-green-600" />
                      <div>
                        <span className="font-medium">Cost:</span>
                        <span className="text-gray-600 ml-2">
                          {service.cost}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Shield className="h-5 w-5 text-purple-600" />
                      <div>
                        <span className="font-medium">Category:</span>
                        <span className="text-gray-600 ml-2">
                          {service.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Service Streams/Options */}
              {service.streams &&
                service.streams.map((stream, index) => (
                  <Card key={index} className={`border-${stream.color}-200`}>
                    <CardHeader className={`bg-${stream.color}-50`}>
                      <CardTitle
                        className={`text-xl font-bold text-${stream.color}-600 flex items-center`}
                      >
                        <span
                          className={`bg-${stream.color}-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm mr-3`}
                        >
                          {index + 1}
                        </span>
                        {stream.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-justify py-6">
                      <p className="text-gray-700 mb-6">{stream.description}</p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Requirements */}
                        <div>
                          <h4
                            className={`font-semibold text-${stream.color}-600 mb-3 flex items-center`}
                          >
                            <FileText className="h-4 w-4 mr-2" />
                            Requirements
                          </h4>
                          <ul className="space-y-2">
                            {stream.requirements.map((req, reqIndex) => (
                              <li
                                key={reqIndex}
                                className="flex items-start space-x-2"
                              >
                                <CheckCircle
                                  className={`h-4 w-4 text-${stream.color}-600 mt-0.5 flex-shrink-0`}
                                />
                                <span className="text-sm text-gray-700">
                                  {req}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Benefits */}
                        <div>
                          <h4
                            className={`font-semibold text-${stream.color}-600 mb-3 flex items-center`}
                          >
                            <Users className="h-4 w-4 mr-2" />
                            Benefits
                          </h4>
                          <ul className="space-y-2">
                            {stream.benefits.map((benefit, benefitIndex) => (
                              <li
                                key={benefitIndex}
                                className="flex items-start space-x-2"
                              >
                                <CheckCircle
                                  className={`h-4 w-4 text-green-600 mt-0.5 flex-shrink-0`}
                                />
                                <span className="text-sm text-gray-700">
                                  {benefit}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

              {/* Eligibility Requirements */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl text-teal-700 flex items-center">
                    <Scale className="h-5 w-5 mr-2" />
                    Eligibility Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-justify">
                  <div className="space-y-3">
                    {service.eligibilityRequirements.map(
                      (requirement, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{requirement}</span>
                        </div>
                      ),
                    )}
                  </div>
                </CardContent>
              </Card>
              {/* Additional Costs*/}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl text-teal-700 flex items-center">
                    <DollarSign className="h-5 w-5 mr-2" />
                    Additional Costs
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-justify">
                  <div className="space-y-3">
                    {service.additionalCosts.map((cost, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{cost}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar - Right Side */}
            <div className="lg:sticky lg:top-8 h-fit">
              <Card className="border-teal-200">
                <CardHeader className="bg-teal-50">
                  <CardTitle className="text-xl text-teal-700 flex items-center">
                    <Calendar className="h-5 w-5 mr-2" />
                    Book Free Consultation
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-6">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label
                        htmlFor="fullName"
                        className="flex items-center text-sm font-medium text-gray-700"
                      >
                        <User className="h-4 w-4 mr-2" />
                        Full Name *
                      </Label>
                      <Input
                        id="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={(e) =>
                          handleInputChange("fullName", e.target.value)
                        }
                        placeholder="Enter your full name"
                        required
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="email"
                        className="flex items-center text-sm font-medium text-gray-700"
                      >
                        <Mail className="h-4 w-4 mr-2" />
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                        placeholder="your.email@example.com"
                        required
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="phone"
                        className="flex items-center text-sm font-medium text-gray-700"
                      >
                        <Phone className="h-4 w-4 mr-2" />
                        Phone Number *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          handleInputChange("phone", e.target.value)
                        }
                        placeholder="+61 400 000 000"
                        required
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="preferredDate"
                        className="flex items-center text-sm font-medium text-gray-700"
                      >
                        <Calendar className="h-4 w-4 mr-2" />
                        Preferred Date
                      </Label>
                      <Input
                        id="preferredDate"
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) =>
                          handleInputChange("preferredDate", e.target.value)
                        }
                        className="mt-1"
                        min={new Date().toISOString().split("T")[0]}
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="preferredTime"
                        className="flex items-center text-sm font-medium text-gray-700"
                      >
                        <Clock className="h-4 w-4 mr-2" />
                        Preferred Time
                      </Label>
                      <select
                        className="border border-gray-300 rounded w-full rounded-l-md px-3 py-2 bg-gray-50 text-sm"
                        value={formData.preferredTime}
                        onChange={(e) =>
                          handleInputChange("preferredTime", e.target.value)
                        }
                      >
                        <option value="morning">
                          Morning (9:00 AM - 12:00 PM)
                        </option>
                        <option value="afternoon">
                          Afternoon (1:00 PM - 5:00 PM)
                        </option>
                        <option value="evening">
                          Evening (6:00 PM - 9:00 PM)
                        </option>
                      </select>
                    </div>

                    <div>
                      <Label
                        htmlFor="message"
                        className="text-sm font-medium text-gray-700"
                      >
                        Message (Optional)
                      </Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) =>
                          handleInputChange("message", e.target.value)
                        }
                        placeholder="Tell us about your migration goals..."
                        className="mt-1"
                        rows={3}
                      />
                    </div>

                    <div className="pt-4 border-t">
                      <Button
                        type="submit"
                        className="w-full bg-teal-600 hover:bg-teal-700 text-white"
                      >
                        Submit Consultation Request
                      </Button>
                      <p className="text-xs text-gray-600 mt-2 text-center">
                        We'll contact you within 24 hours
                      </p>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
