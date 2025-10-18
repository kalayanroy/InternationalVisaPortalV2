import { pgTable, text, serial, timestamp, json, boolean, varchar, date, integer, jsonb, unique } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Universities table for comprehensive university management
export const universities = pgTable("universities", {
  id: serial("id").primaryKey(),
  countryId: varchar("country_id", { length: 50 }).notNull(), // e.g., "australia"
  name: varchar("name", { length: 255 }).notNull(),
  country: varchar("country", { length: 100 }).notNull(), // e.g., "Australia"
  flag: varchar("flag", { length: 10 }), // e.g., "🇦🇺"
  city: varchar("city", { length: 100 }),
  ranking: integer("ranking"),
  tuitionFee: varchar("tuition_fee", { length: 100 }),
  requirements: text("requirements"),
  programs: varchar("programs", { length: 100 }), // e.g., "22,000+ Programs"
  students: varchar("students", { length: 100 }), // e.g., "400K+ International Students"
  image: text("image"), // URL to university/country image
  description: text("description"),
  highlights: jsonb("highlights"), // Array of highlights like ["Work Rights", "Beautiful Cities"]
  topUniversities: jsonb("top_universities"), // Array of top university names
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertUniversitySchema = createInsertSchema(universities).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertUniversity = z.infer<typeof insertUniversitySchema>;
export type University = typeof universities.$inferSelect;

export const contactInquiries = pgTable("contact_inquiries", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  destination: text("destination"),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertContactInquirySchema = createInsertSchema(contactInquiries).omit({
  id: true,
  createdAt: true,
});

export type InsertContactInquiry = z.infer<typeof insertContactInquirySchema>;
export type ContactInquiry = typeof contactInquiries.$inferSelect;

export const students = pgTable("students", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  phone: text("phone"),
  dateOfBirth: text("date_of_birth"),
  nationality: text("nationality"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertStudentSchema = createInsertSchema(students).omit({
  id: true,
  createdAt: true,
});

export type InsertStudent = z.infer<typeof insertStudentSchema>;
export type Student = typeof students.$inferSelect;

export const appointments = pgTable("appointments", {
  id: serial("id").primaryKey(),
  studentId: serial("student_id").references(() => students.id),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  preferredDate: text("preferred_date").notNull(),
  preferredTime: text("preferred_time").notNull(),
  serviceType: text("service_type").notNull(),
  destination: text("destination"),
  message: text("message"),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertAppointmentSchema = createInsertSchema(appointments).omit({
  id: true,
  createdAt: true,
  studentId: true,
  status: true,
});

export type InsertAppointment = z.infer<typeof insertAppointmentSchema>;
export type Appointment = typeof appointments.$inferSelect;

export const applications = pgTable("applications", {
  id: serial("id").primaryKey(),
  studentId: serial("student_id").references(() => students.id),
  universityName: text("university_name").notNull(),
  program: text("program").notNull(),
  country: text("country").notNull(),
  intake: text("intake").notNull(),
  status: text("status").notNull().default("draft"),
  documents: json("documents").$type<string[]>().default([]),
  requirements: json("requirements").$type<{
    academicRequirements: string[];
    languageRequirements: string[];
    financialRequirements: string[];
    documentRequirements: string[];
  }>(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertApplicationSchema = createInsertSchema(applications).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertApplication = z.infer<typeof insertApplicationSchema>;
export type Application = typeof applications.$inferSelect;

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: varchar("username", { length: 50 }).notNull().unique(),
  email: varchar("email", { length: 100 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
  firstName: varchar("first_name", { length: 50 }),
  lastName: varchar("last_name", { length: 50 }),
  role: varchar("role", { length: 20 }).notNull().default("user"),
  isActive: boolean("is_active").default(true),
  profileImageUrl: varchar("profile_image_url", { length: 255 }),
  googleId: varchar("google_id", { length: 100 }).unique(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

export const registerSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type LoginUser = z.infer<typeof loginSchema>;
export type RegisterUser = z.infer<typeof registerSchema>;

// Student Application Form Schema
export const studentApplications = pgTable("student_applications", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  // Personal Information
  fullName: varchar("full_name", { length: 100 }).notNull(),
  gender: varchar("gender", { length: 20 }).notNull(),
  dateOfBirth: date("date_of_birth").notNull(),
  nationality: varchar("nationality", { length: 50 }).notNull(),
  maritalStatus: varchar("marital_status", { length: 30 }).notNull(),
  passportNumber: varchar("passport_number", { length: 50 }).notNull(),
  passportExpiry: date("passport_expiry").notNull(),
  nationalId: varchar("national_id", { length: 50 }),
  currentAddress: text("current_address").notNull(),
  permanentAddress: text("permanent_address").notNull(),
  contactNumber: varchar("contact_number", { length: 20 }).notNull(),
  email: varchar("email", { length: 100 }).notNull(),
  emergencyContactName: varchar("emergency_contact_name", { length: 100 }).notNull(),
  emergencyContactRelation: varchar("emergency_contact_relation", { length: 50 }).notNull(),
  emergencyContactPhone: varchar("emergency_contact_phone", { length: 20 }).notNull(),
  
  // Educational Background (JSON for multiple entries)
  educationHistory: jsonb("education_history").notNull(),
  
  // Study Abroad Preferences
  preferredCountries: text("preferred_countries").notNull(),
  preferredCity: varchar("preferred_city", { length: 100 }),
  preferredCourse: varchar("preferred_course", { length: 200 }).notNull(),
  preferredIntake: varchar("preferred_intake", { length: 50 }).notNull(),
  studyLevel: varchar("study_level", { length: 50 }).notNull(),
  budget: integer("budget").notNull(),
  budgetCurrency: varchar("budget_currency", { length: 10 }).notNull(),
  fundingSource: varchar("funding_source", { length: 100 }).notNull(),
  openToScholarships: boolean("open_to_scholarships").notNull(),
  institutionType: varchar("institution_type", { length: 100 }).notNull(),
  studyMode: varchar("study_mode", { length: 50 }).notNull(),
  
  // Language Proficiency
  hasEnglishTest: boolean("has_english_test").notNull(),
  testType: varchar("test_type", { length: 50 }),
  testDate: date("test_date"),
  overallScore: varchar("overall_score", { length: 20 }),
  listeningScore: varchar("listening_score", { length: 20 }),
  readingScore: varchar("reading_score", { length: 20 }),
  writingScore: varchar("writing_score", { length: 20 }),
  speakingScore: varchar("speaking_score", { length: 20 }),
  planningTestDate: date("planning_test_date"),
  
  // Work Experience (JSON for multiple entries)
  workExperience: jsonb("work_experience"),
  
  // Visa & Travel History
  previousStudentVisa: boolean("previous_student_visa").notNull(),
  countriesVisited: text("countries_visited"),
  visaRefusals: boolean("visa_refusals").notNull(),
  visaRefusalDetails: text("visa_refusal_details"),
  familyInDestination: boolean("family_in_destination").notNull(),
  familyRelationship: varchar("family_relationship", { length: 100 }),
  familyVisaType: varchar("family_visa_type", { length: 50 }),
  
  // Additional Information
  additionalInfo: text("additional_info"),
  
  // Document Upload Fields
  passportDocument: text("passport_document"),
  academicDocuments: text("academic_documents"),
  englishTestScore: text("english_test_score"),
  cvResume: text("cv_resume"),
  statementOfPurpose: text("statement_of_purpose"),
  experienceLetters: text("experience_letters"),
  nationalIdDoc: text("national_id_doc"),
  passportPhoto: text("passport_photo"),
  birthCertificate: text("birth_certificate"),
  financialDocuments: text("financial_documents"),
  additionalDocuments: text("additional_documents"),
  additionalDocumentsMetadata: jsonb("additional_documents_metadata"),
  
  // Declaration & Consent Fields
  dataConsent: boolean("data_consent").default(false),
  truthDeclaration: boolean("truth_declaration").default(false),
  termsAcceptance: boolean("terms_acceptance").default(false),
  digitalSignature: text("digital_signature"),
  signatureDate: text("signature_date"),
  
  // Status and Timestamps
  status: varchar("status", { length: 30 }).default("pending").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertStudentApplicationSchema = createInsertSchema(studentApplications).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertStudentApplication = z.infer<typeof insertStudentApplicationSchema>;
export type StudentApplication = typeof studentApplications.$inferSelect;

// Schools table for attachment system
export const schools = pgTable("schools", {
  id: serial("id").primaryKey(),
  universityId: integer("university_id").references(() => universities.id, { onDelete: "cascade" }).notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  tuition: varchar("tuition", { length: 100 }),
  duration: varchar("duration", { length: 100 }),
  requirements: text("requirements"),
  deadline: varchar("deadline", { length: 100 }),
  category: varchar("category", { length: 100 }), // undergraduate, graduate, medical, etc.
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertSchoolSchema = createInsertSchema(schools).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertSchool = z.infer<typeof insertSchoolSchema>;
export type School = typeof schools.$inferSelect;

// Visa Requirements table
export const visaRequirements = pgTable("visa_requirements", {
  id: serial("id").primaryKey(),
  universityId: integer("university_id").references(() => universities.id, { onDelete: "cascade" }).notNull(),
  visaType: varchar("visa_type", { length: 50 }).notNull(), // f1Visa, j1Visa
  processing: varchar("processing", { length: 100 }),
  fee: varchar("fee", { length: 50 }),
  interview: varchar("interview", { length: 50 }),
  requirements: text("requirements").array(), // array of requirements
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertVisaRequirementSchema = createInsertSchema(visaRequirements).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertVisaRequirement = z.infer<typeof insertVisaRequirementSchema>;
export type VisaRequirement = typeof visaRequirements.$inferSelect;

// Costs table
export const costs = pgTable("costs", {
  id: serial("id").primaryKey(),
  universityId: integer("university_id").references(() => universities.id, { onDelete: "cascade" }).notNull(),
  category: varchar("category", { length: 100 }).notNull(), // undergraduate, graduate
  tuition: varchar("tuition", { length: 100 }),
  fees: varchar("fees", { length: 100 }),
  roomBoard: varchar("room_board", { length: 100 }),
  books: varchar("books", { length: 100 }),
  personal: varchar("personal", { length: 100 }),
  total: varchar("total", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertCostSchema = createInsertSchema(costs).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertCost = z.infer<typeof insertCostSchema>;
export type Cost = typeof costs.$inferSelect;

// Scholarships table
export const scholarships = pgTable("scholarships", {
  id: serial("id").primaryKey(),
  universityId: integer("university_id").references(() => universities.id, { onDelete: "cascade" }).notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  amount: varchar("amount", { length: 100 }),
  criteria: text("criteria"),
  coverage: text("coverage"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertScholarshipSchema = createInsertSchema(scholarships).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertScholarship = z.infer<typeof insertScholarshipSchema>;
export type Scholarship = typeof scholarships.$inferSelect;

// Admission Timeline table
export const admissionTimeline = pgTable("admission_timeline", {
  id: serial("id").primaryKey(),
  universityId: integer("university_id").references(() => universities.id, { onDelete: "cascade" }).notNull(),
  date: varchar("date", { length: 100 }).notNull(),
  task: text("task").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertAdmissionTimelineSchema = createInsertSchema(admissionTimeline).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertAdmissionTimeline = z.infer<typeof insertAdmissionTimelineSchema>;
export type AdmissionTimeline = typeof admissionTimeline.$inferSelect;

// Notifications table for user notifications
export const notifications = pgTable("notifications", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message").notNull(),
  type: varchar("type", { length: 50 }).notNull(), // 'application_status', 'appointment', 'general'
  read: boolean("read").default(false).notNull(),
  relatedEntityId: integer("related_entity_id"), // Reference to application, appointment, etc.
  relatedEntityType: varchar("related_entity_type", { length: 50 }), // 'application', 'appointment'
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertNotificationSchema = createInsertSchema(notifications).omit({
  id: true,
  createdAt: true,
});

export type InsertNotification = z.infer<typeof insertNotificationSchema>;
export type Notification = typeof notifications.$inferSelect;

// Document Messages table for admin-user communication about documents
export const documentMessages = pgTable("document_messages", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  applicationId: integer("application_id").references(() => studentApplications.id, { onDelete: "cascade" }),
  senderId: integer("sender_id").references(() => users.id, { onDelete: "cascade" }).notNull(), // Admin or User who sent the message
  senderType: varchar("sender_type", { length: 20 }).notNull(), // 'admin' or 'user'
  messageType: varchar("message_type", { length: 50 }).notNull(), // 'document_request', 'document_upload', 'general'
  subject: varchar("subject", { length: 255 }).notNull(),
  message: text("message").notNull(),
  requestedDocuments: text("requested_documents").array(), // Array of requested document types
  attachments: text("attachments").array(), // Array of uploaded file paths/URLs
  status: varchar("status", { length: 30 }).default("pending").notNull(), // 'pending', 'completed', 'read'
  read: boolean("read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertDocumentMessageSchema = createInsertSchema(documentMessages).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertDocumentMessage = z.infer<typeof insertDocumentMessageSchema>;
export type DocumentMessage = typeof documentMessages.$inferSelect;

// Consultations table for booking system with admin meeting links
export const consultations = pgTable("consultations", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  preferredDate: varchar("preferred_date", { length: 50 }).notNull(),
  preferredTime: varchar("preferred_time", { length: 50 }).notNull(),
  consultationType: varchar("consultation_type", { length: 50 }).notNull(),
  message: text("message"),
  status: varchar("status", { length: 30 }).default("pending").notNull(), // 'pending', 'confirmed', 'completed', 'cancelled'
  meetingLink: text("meeting_link"), // Admin provided meeting link
  meetingNotes: text("meeting_notes"), // Admin notes about the consultation
  confirmedAt: timestamp("confirmed_at"),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertConsultationSchema = createInsertSchema(consultations).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  status: true,
  meetingLink: true,
  meetingNotes: true,
  confirmedAt: true,
  completedAt: true,
});

export type InsertConsultation = z.infer<typeof insertConsultationSchema>;
export type Consultation = typeof consultations.$inferSelect;

// Notices table for admin-published notices visible to all users
export const notices = pgTable("notices", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message").notNull(),
  type: varchar("type", { length: 50 }).default("info").notNull(), // 'info', 'warning', 'success', 'urgent'
  isActive: boolean("is_active").default(true).notNull(),
  publishedBy: integer("published_by").references(() => users.id, { onDelete: "cascade" }).notNull(), // Admin who published
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertNoticeSchema = createInsertSchema(notices).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertNotice = z.infer<typeof insertNoticeSchema>;
export type Notice = typeof notices.$inferSelect;

// User Notice Reads - tracks which notices each user has read
export const userNoticeReads = pgTable("user_notice_reads", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  noticeId: integer("notice_id").references(() => notices.id, { onDelete: "cascade" }).notNull(),
  readAt: timestamp("read_at").defaultNow().notNull(),
}, (table) => ({
  // Unique constraint to prevent duplicate reads
  uniqueUserNotice: unique("unique_user_notice").on(table.userId, table.noticeId),
}));

export const insertUserNoticeReadSchema = createInsertSchema(userNoticeReads).omit({
  id: true,
  readAt: true,
});

export type InsertUserNoticeRead = z.infer<typeof insertUserNoticeReadSchema>;
export type UserNoticeRead = typeof userNoticeReads.$inferSelect;

// English Book Applications table
export const englishBookApplications = pgTable("english_book_applications", {
  id: serial("id").primaryKey(),
  bookTitle: varchar("book_title").notNull(),
  testType: varchar("test_type").notNull(), // IELTS, PTE, TOEFL, Duolingo
  applicantName: varchar("applicant_name").notNull(),
  email: varchar("email").notNull(),
  phone: varchar("phone").notNull(),
  preferredDate: varchar("preferred_date").notNull(),
  studyLevel: varchar("study_level").notNull(),
  targetScore: varchar("target_score"),
  message: text("message"),
  status: varchar("status").default("pending"), // pending, confirmed, completed, cancelled
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertEnglishBookApplicationSchema = createInsertSchema(englishBookApplications).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertEnglishBookApplication = z.infer<typeof insertEnglishBookApplicationSchema>;
export type EnglishBookApplication = typeof englishBookApplications.$inferSelect;

// General Inquiries table for "Send Inquiry" form with auto-generated credentials
export const generalInquiries = pgTable("general_inquiries", {
  id: serial("id").primaryKey(),
  fullName: varchar("full_name", { length: 100 }).notNull(),
  email: varchar("email", { length: 100 }).notNull(),
  mobile: varchar("mobile", { length: 20 }).notNull(),
  countryOfInterest: varchar("country_of_interest", { length: 100 }).notNull(),
  message: text("message"),
  
  // Auto-generated credentials
  generatedUsername: varchar("generated_username", { length: 50 }).notNull().unique(),
  generatedPassword: varchar("generated_password", { length: 100 }).notNull(),
  credentialsSent: boolean("credentials_sent").default(false),
  
  // Status tracking
  status: varchar("status", { length: 30 }).default("new").notNull(), // new, contacted, in_progress, completed
  assignedTo: integer("assigned_to").references(() => users.id), // Admin user assigned to handle this inquiry
  notes: text("notes"), // Internal notes for admin
  
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertGeneralInquirySchema = createInsertSchema(generalInquiries).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  generatedUsername: true,
  generatedPassword: true,
  credentialsSent: true,
  status: true,
  assignedTo: true,
  notes: true,
});

export type InsertGeneralInquiry = z.infer<typeof insertGeneralInquirySchema>;
export type GeneralInquiry = typeof generalInquiries.$inferSelect;

// Destination Booking Table
export const destinationBookings = pgTable("destination_bookings", {
  id: serial("id").primaryKey(),
  destinationCity: varchar("destination_city", { length: 100 }).notNull(),
  destinationCountry: varchar("destination_country", { length: 100 }).notNull(),
  destinationPrice: varchar("destination_price", { length: 50 }),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 50 }).notNull(),
  travelDate: varchar("travel_date", { length: 20 }).notNull(),
  passengers: varchar("passengers", { length: 10 }).notNull(),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertDestinationBookingSchema = createInsertSchema(destinationBookings).omit({
  id: true,
  createdAt: true,
});

export type InsertDestinationBooking = z.infer<typeof insertDestinationBookingSchema>;
export type DestinationBooking = typeof destinationBookings.$inferSelect;

// Chat Conversations table - one conversation per user-admin pair
export const chatConversations = pgTable("chat_conversations", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  adminId: integer("admin_id").references(() => users.id, { onDelete: "cascade" }), // null = any admin can respond
  status: varchar("status", { length: 20 }).default("active").notNull(), // 'active', 'closed', 'archived'
  lastMessageAt: timestamp("last_message_at").defaultNow().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  // Unique constraint to prevent duplicate conversations per user
  uniqueUserConversation: unique("unique_user_conversation").on(table.userId),
}));

export const insertChatConversationSchema = createInsertSchema(chatConversations).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  lastMessageAt: true,
});

export type InsertChatConversation = z.infer<typeof insertChatConversationSchema>;
export type ChatConversation = typeof chatConversations.$inferSelect;

// Chat Messages table - individual messages within conversations
export const chatMessages = pgTable("chat_messages", {
  id: serial("id").primaryKey(),
  conversationId: integer("conversation_id").references(() => chatConversations.id, { onDelete: "cascade" }).notNull(),
  senderId: integer("sender_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  senderType: varchar("sender_type", { length: 10 }).notNull(), // 'user' or 'admin'
  message: text("message").notNull(),
  messageType: varchar("message_type", { length: 20 }).default("text").notNull(), // 'text', 'file', 'system'
  attachments: text("attachments").array(), // Array of file URLs if any
  read: boolean("read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({
  id: true,
  createdAt: true,
});

export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;
export type ChatMessage = typeof chatMessages.$inferSelect;

// User Roles table - Define custom user roles
export const userRoles = pgTable("user_roles", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 50 }).notNull().unique(),
  description: text("description"),
  isActive: boolean("is_active").default(true).notNull(),
  isDefault: boolean("is_default").default(false).notNull(), // Default role for new users
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertUserRoleSchema = createInsertSchema(userRoles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertUserRole = z.infer<typeof insertUserRoleSchema>;
export type UserRole = typeof userRoles.$inferSelect;

// Menu Permissions table - Define available menu items and permissions
export const menuPermissions = pgTable("menu_permissions", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull().unique(), // e.g., "user_management", "applications", "conversations"
  displayName: varchar("display_name", { length: 100 }).notNull(), // e.g., "User Management", "Applications", "Conversations"
  description: text("description"),
  category: varchar("category", { length: 50 }).notNull(), // e.g., "admin", "user", "general"
  icon: varchar("icon", { length: 50 }), // Lucide icon name
  path: varchar("path", { length: 200 }), // URL path or identifier
  isActive: boolean("is_active").default(true).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertMenuPermissionSchema = createInsertSchema(menuPermissions).omit({
  id: true,
  createdAt: true,
});

export type InsertMenuPermission = z.infer<typeof insertMenuPermissionSchema>;
export type MenuPermission = typeof menuPermissions.$inferSelect;

// Role Permissions table - Links roles to menu permissions
export const rolePermissions = pgTable("role_permissions", {
  id: serial("id").primaryKey(),
  roleId: integer("role_id").references(() => userRoles.id, { onDelete: "cascade" }).notNull(),
  permissionId: integer("permission_id").references(() => menuPermissions.id, { onDelete: "cascade" }).notNull(),
  canView: boolean("can_view").default(true).notNull(),
  canCreate: boolean("can_create").default(false).notNull(),
  canEdit: boolean("can_edit").default(false).notNull(),
  canDelete: boolean("can_delete").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  // Unique constraint to prevent duplicate role-permission pairs
  uniqueRolePermission: unique("unique_role_permission").on(table.roleId, table.permissionId),
}));

export const insertRolePermissionSchema = createInsertSchema(rolePermissions).omit({
  id: true,
  createdAt: true,
});

export type InsertRolePermission = z.infer<typeof insertRolePermissionSchema>;
export type RolePermission = typeof rolePermissions.$inferSelect;

// User Role Assignments table - Assigns roles to users (many-to-many)
export const userRoleAssignments = pgTable("user_role_assignments", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  roleId: integer("role_id").references(() => userRoles.id, { onDelete: "cascade" }).notNull(),
  assignedBy: integer("assigned_by").references(() => users.id, { onDelete: "set null" }),
  assignedAt: timestamp("assigned_at").defaultNow().notNull(),
}, (table) => ({
  // Unique constraint to prevent duplicate user-role assignments
  uniqueUserRole: unique("unique_user_role").on(table.userId, table.roleId),
}));

export const insertUserRoleAssignmentSchema = createInsertSchema(userRoleAssignments).omit({
  id: true,
  assignedAt: true,
});

export type InsertUserRoleAssignment = z.infer<typeof insertUserRoleAssignmentSchema>;
export type UserRoleAssignment = typeof userRoleAssignments.$inferSelect;

// 482 Visa Applications (Skills in Demand Visa) - Main Application Table
export const visa482Applications = pgTable("visa_482_applications", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id, { onDelete: "cascade" }),
  
  // Personal Information
  firstName: varchar("first_name", { length: 100 }).notNull(),
  lastName: varchar("last_name", { length: 100 }).notNull(),
  email: varchar("email", { length: 100 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  dateOfBirth: date("date_of_birth").notNull(),
  nationality: varchar("nationality", { length: 100 }).notNull(),
  passportNumber: varchar("passport_number", { length: 50 }).notNull(),
  passportExpiry: date("passport_expiry").notNull(),
  currentAddress: text("current_address").notNull(),
  
  // Employment Information
  visaStream: varchar("visa_stream", { length: 50 }).notNull(), // 'core_skills', 'specialist_skills', 'labour_agreement', 'subsequent_entrant'
  employerName: varchar("employer_name", { length: 200 }).notNull(),
  employerABN: varchar("employer_abn", { length: 20 }),
  jobTitle: varchar("job_title", { length: 200 }).notNull(),
  occupationCode: varchar("occupation_code", { length: 10 }), // ANZSCO code
  annualSalary: integer("annual_salary").notNull(),
  employmentStartDate: date("employment_start_date"),
  jobLocation: varchar("job_location", { length: 200 }),
  
  // English Language Test
  hasEnglishTest: boolean("has_english_test").default(false),
  testType: varchar("test_type", { length: 50 }), // 'IELTS', 'PTE', 'TOEFL', etc.
  testDate: date("test_date"),
  overallScore: varchar("overall_score", { length: 20 }),
  listeningScore: varchar("listening_score", { length: 20 }),
  readingScore: varchar("reading_score", { length: 20 }),
  writingScore: varchar("writing_score", { length: 20 }),
  speakingScore: varchar("speaking_score", { length: 20 }),
  
  // Additional Information
  hasDependents: boolean("has_dependents").default(false),
  additionalInfo: text("additional_info"),
  
  // Status and Admin Fields
  status: varchar("status", { length: 30 }).default("draft").notNull(), // 'draft', 'submitted', 'under_review', 'approved', 'rejected'
  submittedAt: timestamp("submitted_at"),
  reviewedBy: integer("reviewed_by").references(() => users.id),
  reviewedAt: timestamp("reviewed_at"),
  adminNotes: text("admin_notes"),
  
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertVisa482ApplicationSchema = createInsertSchema(visa482Applications).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  status: true,
  submittedAt: true,
  reviewedBy: true,
  reviewedAt: true,
  adminNotes: true,
});

export type InsertVisa482Application = z.infer<typeof insertVisa482ApplicationSchema>;
export type Visa482Application = typeof visa482Applications.$inferSelect;

// 482 Visa Employment History
export const visa482EmploymentHistory = pgTable("visa_482_employment_history", {
  id: serial("id").primaryKey(),
  applicationId: integer("application_id").references(() => visa482Applications.id, { onDelete: "cascade" }).notNull(),
  employer: varchar("employer", { length: 200 }).notNull(),
  jobTitle: varchar("job_title", { length: 200 }).notNull(),
  startDate: date("start_date").notNull(),
  endDate: date("end_date"),
  isCurrent: boolean("is_current").default(false),
  responsibilities: text("responsibilities"),
  country: varchar("country", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertVisa482EmploymentHistorySchema = createInsertSchema(visa482EmploymentHistory).omit({
  id: true,
  createdAt: true,
});

export type InsertVisa482EmploymentHistory = z.infer<typeof insertVisa482EmploymentHistorySchema>;
export type Visa482EmploymentHistory = typeof visa482EmploymentHistory.$inferSelect;

// 482 Visa Qualifications
export const visa482Qualifications = pgTable("visa_482_qualifications", {
  id: serial("id").primaryKey(),
  applicationId: integer("application_id").references(() => visa482Applications.id, { onDelete: "cascade" }).notNull(),
  qualificationType: varchar("qualification_type", { length: 100 }).notNull(), // 'bachelor', 'master', 'diploma', 'certificate', etc.
  institutionName: varchar("institution_name", { length: 200 }).notNull(),
  fieldOfStudy: varchar("field_of_study", { length: 200 }),
  completionYear: integer("completion_year"),
  country: varchar("country", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertVisa482QualificationSchema = createInsertSchema(visa482Qualifications).omit({
  id: true,
  createdAt: true,
});

export type InsertVisa482Qualification = z.infer<typeof insertVisa482QualificationSchema>;
export type Visa482Qualification = typeof visa482Qualifications.$inferSelect;

// 482 Visa Dependents/Family Members
export const visa482Dependents = pgTable("visa_482_dependents", {
  id: serial("id").primaryKey(),
  applicationId: integer("application_id").references(() => visa482Applications.id, { onDelete: "cascade" }).notNull(),
  relationship: varchar("relationship", { length: 50 }).notNull(), // 'spouse', 'partner', 'child'
  firstName: varchar("first_name", { length: 100 }).notNull(),
  lastName: varchar("last_name", { length: 100 }).notNull(),
  dateOfBirth: date("date_of_birth").notNull(),
  nationality: varchar("nationality", { length: 100 }),
  passportNumber: varchar("passport_number", { length: 50 }),
  includeInApplication: boolean("include_in_application").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertVisa482DependentSchema = createInsertSchema(visa482Dependents).omit({
  id: true,
  createdAt: true,
});

export type InsertVisa482Dependent = z.infer<typeof insertVisa482DependentSchema>;
export type Visa482Dependent = typeof visa482Dependents.$inferSelect;

// 482 Visa Documents
export const visa482Documents = pgTable("visa_482_documents", {
  id: serial("id").primaryKey(),
  applicationId: integer("application_id").references(() => visa482Applications.id, { onDelete: "cascade" }).notNull(),
  documentType: varchar("document_type", { length: 100 }).notNull(), // 'passport', 'cv', 'qualification', 'english_test', 'employment_reference', etc.
  fileName: varchar("file_name", { length: 255 }).notNull(),
  filePath: text("file_path").notNull(),
  fileSize: integer("file_size"),
  mimeType: varchar("mime_type", { length: 100 }),
  uploadedAt: timestamp("uploaded_at").defaultNow().notNull(),
});

export const insertVisa482DocumentSchema = createInsertSchema(visa482Documents).omit({
  id: true,
  uploadedAt: true,
});

export type InsertVisa482Document = z.infer<typeof insertVisa482DocumentSchema>;
export type Visa482Document = typeof visa482Documents.$inferSelect;

// 407 Visa Applications (Training Visa) - Main Application Table
export const visa407Applications = pgTable("visa_407_applications", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id, { onDelete: "cascade" }),
  
  // Personal Information
  firstName: varchar("first_name", { length: 100 }).notNull(),
  lastName: varchar("last_name", { length: 100 }).notNull(),
  email: varchar("email", { length: 100 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  dateOfBirth: date("date_of_birth").notNull(),
  nationality: varchar("nationality", { length: 100 }).notNull(),
  passportNumber: varchar("passport_number", { length: 50 }).notNull(),
  passportExpiry: date("passport_expiry").notNull(),
  currentAddress: text("current_address").notNull(),
  
  // Training Program Information
  trainingProgramName: varchar("training_program_name", { length: 200 }).notNull(),
  trainingField: varchar("training_field", { length: 200 }).notNull(),
  trainingDuration: integer("training_duration").notNull(), // in months
  trainingStartDate: date("training_start_date"),
  trainingEndDate: date("training_end_date"),
  programObjectives: text("program_objectives"),
  
  // Sponsor/Host Organization Information
  sponsorName: varchar("sponsor_name", { length: 200 }).notNull(),
  sponsorABN: varchar("sponsor_abn", { length: 20 }),
  sponsorAddress: text("sponsor_address"),
  sponsorContactPerson: varchar("sponsor_contact_person", { length: 100 }),
  sponsorContactEmail: varchar("sponsor_contact_email", { length: 100 }),
  sponsorContactPhone: varchar("sponsor_contact_phone", { length: 20 }),
  
  // Current Occupation/Study Information
  currentOccupation: varchar("current_occupation", { length: 200 }),
  currentEmployer: varchar("current_employer", { length: 200 }),
  highestQualification: varchar("highest_qualification", { length: 200 }),
  
  // English Language Test
  hasEnglishTest: boolean("has_english_test").default(false),
  testType: varchar("test_type", { length: 50 }), // 'IELTS', 'PTE', 'TOEFL', etc.
  testDate: date("test_date"),
  overallScore: varchar("overall_score", { length: 20 }),
  listeningScore: varchar("listening_score", { length: 20 }),
  readingScore: varchar("reading_score", { length: 20 }),
  writingScore: varchar("writing_score", { length: 20 }),
  speakingScore: varchar("speaking_score", { length: 20 }),
  
  // Additional Information
  hasDependents: boolean("has_dependents").default(false),
  additionalInfo: text("additional_info"),
  
  // Status and Admin Fields
  status: varchar("status", { length: 30 }).default("pending").notNull(), // 'pending', 'under_review', 'approved', 'rejected'
  submittedAt: timestamp("submitted_at").defaultNow(),
  reviewedBy: integer("reviewed_by").references(() => users.id),
  reviewedAt: timestamp("reviewed_at"),
  adminNotes: text("admin_notes"),
  
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertVisa407ApplicationSchema = createInsertSchema(visa407Applications).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  submittedAt: true,
  reviewedBy: true,
  reviewedAt: true,
  adminNotes: true,
});

export type InsertVisa407Application = z.infer<typeof insertVisa407ApplicationSchema>;
export type Visa407Application = typeof visa407Applications.$inferSelect;
