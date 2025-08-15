import { useState } from 'react';
import { useParams, Link } from 'wouter';
import { ArrowLeft, MapPin, Star, Calendar, Users, GraduationCap, Building, Phone, Mail, Globe, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';

// Mock university data - would normally come from API
const getUniversityData = (id: string) => {
  return {
    id,
    name: 'Arts University Bournemouth',
    shortName: 'AUB',
    location: 'Poole, England',
    country: 'United Kingdom',
    founded: 1880,
    image: '/api/placeholder/1200/400',
    logo: 'AUB',
    description: 'Arts University Bournemouth (AUB) in the UK is one of the top specialist universities for Art and Design in the UK. Known for its high-quality education in creative subjects, it is the perfect university for someone who wants to pursue a career in a creative industry.',
    fullDescription: `Located in the beautiful southern town of Bournemouth, students will still be able to enjoy the excitement of a famously student-friendly city in combination with the laid-back lifestyle of a seaside town.

Arts University Bournemouth is a fantastic choice for any creative students looking to study in a supportive, well-equipped environment. With its excellent facilities, expert teaching staff, and strong industry connections, AUB provides students with the skills and knowledge they need to succeed in their chosen creative field.`,
    
    // Rankings and stats
    stats: {
      foundingYear: '1880',
      guardiankings: '#100',
      worldRanking: 'Not Rated',
      ukRanking: 'Not Rated',
      graduateAvailable: 'DA'
    },
    
    rankings: {
      guardian: '#100 | The World Rankings, Year 2024 - #909009 | QS World Rankings, Year 2024 - #909009'
    },
    
    // Programs
    programs: [
      { name: 'BA Acting', level: 'Undergraduate', intake: 'September 2025' },
      { name: 'BA Animation Production', level: 'Undergraduate', intake: 'September 2025' },
      { name: 'BA Architecture Part 1 ARB RIBA', level: 'Undergraduate', intake: 'September 2025' },
      { name: 'BA Business of Games', level: 'Undergraduate', intake: 'September 2025' },
      { name: 'BA Commercial Photography', level: 'Undergraduate', intake: 'September 2025' },
      { name: 'BA Communication Design and Strategy', level: 'Undergraduate', intake: 'September 2025' },
      { name: 'BA Costume', level: 'Undergraduate', intake: 'September 2025' },
      { name: 'BA Creative Direction', level: 'Undergraduate', intake: 'September 2025' },
      { name: 'BA Creative Writing', level: 'Undergraduate', intake: 'September 2025' },
      { name: 'BA Creative Writing Online', level: 'Undergraduate', intake: 'September 2025' }
    ],
    
    // Services
    services: {
      facilities: 'Studying at Arts University Bournemouth (AUB) also gives students access to excellent services and facilities focused on creative disciplines, including state-of-the-art studios, workshops, and digital labs specialised for art, design, media, and performance.',
      support: 'The university also provides mental health support, financial advice and counselling.'
    },
    
    // Student Life
    studentLife: {
      community: 'AUB has a friendly and creative community, where students can express themselves and collaborate together on different projects.',
      location: 'Bournemouth is a fantastic place to study, offering a mix of city life and coastal scenery. With its beaches, green parks, and lively arts scene students can enjoy a relaxed and inspiring environment.',
      transport: 'The town has an exciting atmosphere thanks to its large student population, and offers plenty of entertainment, including cafes, restaurants, nightlife and shops. Bournemouth\'s excellent public transport links also make it easy to explore the surrounding areas or visit nearby cities like London.',
      activities: 'Students can choose from a wide variety of clubs and societies to join, including Animation Club, Climbing Club and Jazz House Fusion Society, making it much easier to meet new people and explore different interests.'
    },
    
    // Accommodation
    accommodation: 'The university offers several accommodation options for students. For first-year undergraduates, Madeira Road halls provide a number of rooms with great access to transport. Other options include live on-campus halls and Home Park halls, which are available for foundation and first-year undergraduate students. AUB\'s accommodation service is also available to help students find private accommodation if needed.',
    
    faculties: ['Art & Design', 'Media & Communication', 'Performance'],
    studyLevels: ['Undergraduate', 'Postgraduate'],
    intakeMonths: ['September', 'January']
  };
};

export default function UniversityDetail() {
  const { id } = useParams<{ id: string }>();
  const [activeSection, setActiveSection] = useState('overview');
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);
  
  // Form states for contact form
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    countryOfResidence: '',
    inUKNow: '',
    typeOfStudy: '',
    subjectInterested: '',
    privacy: false
  });

  if (!id) return <div>University not found</div>;
  
  const university = getUniversityData(id);
  
  const sidebarSections = [
    { id: 'overview', label: 'University Overview', icon: Building },
    { id: 'programmes', label: 'University Programmes', icon: GraduationCap },
    { id: 'rankings', label: 'University Rankings', icon: Star },
    { id: 'services', label: 'Services', icon: Users },
    { id: 'student-life', label: 'Student Life', icon: Users },
    { id: 'accommodation', label: 'Accommodation', icon: Building }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                <Link href="#" className="text-blue-600 hover:underline">Arts University Bournemouth (AUB)</Link> in the UK is one of the top specialist universities for Art and Design in the UK. Known for its high-quality education in creative subjects, it is the perfect university for someone who wants to pursue a career in a creative industry.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Located in the beautiful southern town of Bournemouth, students will still be able to enjoy the excitement of a famously student-friendly city in combination with the laid back lifestyle of coastal scenery.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                Arts University Bournemouth is a fantastic choice for any creative students looking to study in a supportive, well-equipped environment. With its excellent...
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
                  <p className="text-lg font-semibold">AUB | This is AUB</p>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'programmes':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Arts University Bournemouth Programmes</h2>
            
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
                  <div key={index} className="grid grid-cols-4 gap-4 px-4 py-4 hover:bg-gray-50">
                    <div className="font-medium text-gray-900">{program.name}</div>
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
                    <h3 className="font-semibold text-gray-900 mb-2">{program.name}</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div><span className="font-medium">Level:</span> {program.level}</div>
                      <div><span className="font-medium">Intake:</span> {program.intake}</div>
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
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0">‹</Button>
              <Button variant="default" size="sm" className="w-8 h-8 p-0 bg-blue-600">1</Button>
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0">2</Button>
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0">3</Button>
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0">4</Button>
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0">5</Button>
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0">›</Button>
            </div>
          </div>
        );
      
      case 'rankings':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">University Rankings</h2>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700 mb-4">
                <strong>Guardian Ranking:</strong> #100 | The World Rankings, Year 2024 - #909009 | QS World Rankings, Year 2024 - #909009
              </p>
            </div>
            
            <div className="prose prose-gray max-w-none">
              <p>
                In regard to rankings, Arts University Bournemouth (AUB) is consistently recognised for its excellence in creative education. It has been ranked as one of the top specialist universities in the UK for art and design by the{' '}
                <Link href="#" className="text-blue-600 hover:underline">Sunday Times Good University Guide 2025</Link> and is also listed in the top 100 UK universities by the{' '}
                <Link href="#" className="text-blue-600 hover:underline">Complete University Guide</Link>.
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
                  Can't find your dream university? Click here to explore more top UK universities chosen just for you!
                </p>
              </div>
            </div>
          </div>
        );
      
      case 'services':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Services</h2>
            <div className="prose prose-gray max-w-none">
              <p className="mb-4">{university.services.facilities}</p>
              <p>{university.services.support}</p>
            </div>
          </div>
        );
      
      case 'student-life':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Student Life</h2>
            <div className="prose prose-gray max-w-none space-y-4">
              <p>{university.studentLife.community}</p>
              <p>{university.studentLife.location}</p>
              <p>{university.studentLife.transport}</p>
              <p>{university.studentLife.activities}</p>
            </div>
          </div>
        );
      
      case 'accommodation':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Accommodation</h2>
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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <Link href="/" className="hover:text-gray-700">🏠 Home</Link>
            <span>›</span>
            <Link href="/universities" className="hover:text-gray-700">Universities</Link>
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
            <div className="flex items-center space-x-4 mb-4">
              <Link href="/find-courses" className="inline-flex items-center text-white/90 hover:text-white transition-colors">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Search
              </Link>
            </div>
            <div className="flex items-center space-x-4 mb-2">
              <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">{university.logo}</span>
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold">{university.name}</h1>
                <div className="flex items-center text-white/90 mt-2">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>Location: {university.location}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 mt-4">
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                Enquire Now
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>
        
        {/* Stats Cards */}
        <div className="absolute bottom-4 right-4 hidden lg:block">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 min-w-80">
            <div className="grid grid-cols-5 gap-4 text-white text-center">
              <div>
                <Building className="h-6 w-6 mx-auto mb-1" />
                <div className="text-lg font-bold">{university.stats.foundingYear}</div>
                <div className="text-xs opacity-90">Founding Year</div>
              </div>
              <div>
                <Star className="h-6 w-6 mx-auto mb-1" />
                <div className="text-lg font-bold">{university.stats.guardiankings}</div>
                <div className="text-xs opacity-90">Guardian Ranking</div>
              </div>
              <div>
                <Globe className="h-6 w-6 mx-auto mb-1" />
                <div className="text-lg font-bold">{university.stats.worldRanking}</div>
                <div className="text-xs opacity-90">QS World Ranking</div>
              </div>
              <div>
                <Users className="h-6 w-6 mx-auto mb-1" />
                <div className="text-lg font-bold">{university.stats.ukRanking}</div>
                <div className="text-xs opacity-90">UK Ranking</div>
              </div>
              <div>
                <GraduationCap className="h-6 w-6 mx-auto mb-1" />
                <div className="text-lg font-bold">{university.stats.graduateAvailable}</div>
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
                            ? 'bg-blue-600 text-white'
                            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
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
              <CardContent className="p-6">
                {renderContent()}
              </CardContent>
            </Card>

            {/* Contact Form Section */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle className="text-center text-2xl text-blue-900">Talk to our Experts</CardTitle>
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
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        placeholder="Enter the last name"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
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
                        onChange={(e) => handleInputChange('email', e.target.value)}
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
                          onChange={(e) => handleInputChange('mobile', e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="country">Country Of Residence *</Label>
                      <Select onValueChange={(value) => handleInputChange('countryOfResidence', value)}>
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
                            onChange={(e) => handleInputChange('inUKNow', e.target.value)}
                            className="mr-2"
                          />
                          Yes
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="inUKNow"
                            value="no"
                            onChange={(e) => handleInputChange('inUKNow', e.target.value)}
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
                      <Select onValueChange={(value) => handleInputChange('typeOfStudy', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Please select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="undergraduate">Undergraduate</SelectItem>
                          <SelectItem value="postgraduate">Postgraduate</SelectItem>
                          <SelectItem value="phd">PhD</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="subject">Subject Interested *</Label>
                      <Select onValueChange={(value) => handleInputChange('subjectInterested', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Please select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="art-design">Art & Design</SelectItem>
                          <SelectItem value="business">Business</SelectItem>
                          <SelectItem value="engineering">Engineering</SelectItem>
                          <SelectItem value="medicine">Medicine</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="privacy"
                      checked={formData.privacy}
                      onCheckedChange={(checked) => handleInputChange('privacy', checked.toString())}
                    />
                    <Label htmlFor="privacy" className="text-sm text-gray-600 leading-relaxed">
                      I hereby certify that, to the best of my knowledge, the provided information is true and accurate. The documents provided are 
                      genuine and the applicant named above is a genuine student and intends to fulfil their student visa in its entirety.{' '}
                      <Link href="/privacy-policy" className="text-blue-600 hover:underline">Privacy Policy</Link> *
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
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}