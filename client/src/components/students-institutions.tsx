import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Clock, BookOpen, GraduationCap } from "lucide-react";

const expertTeam = [
  {
    id: 1,
    name: "Dr. Sarah Mitchell",
    role: "Senior Education Consultant",
    avatar: "SM",
    avatarColor: "bg-blue-600",
    experience: "University Selection Expert",
    duration: "4:45 min",
    description: "With 15 years of experience in international education, I'll guide you through the university selection process and help you find the perfect match for your academic goals.",
    specialty: "University Selection Expert",
    videoThumbnail: "bg-gradient-to-br from-blue-500 to-purple-600"
  },
  {
    id: 2,
    name: "Michael Johnson",
    role: "Visa & Immigration Specialist",
    avatar: "MJ",
    avatarColor: "bg-emerald-600",
    experience: "Visa Success Expert",
    duration: "6:12 min",
    description: "Visa applications can be complex, but with the right guidance, success is achievable. I've helped thousands navigate the visa process successfully.",
    specialty: "Visa Success Expert",
    videoThumbnail: "bg-gradient-to-br from-emerald-500 to-teal-600"
  }
];

const successStories = [
  {
    id: 1,
    name: "Ananya Patel",
    university: "Harvard University, USA",
    avatar: "AP",
    avatarColor: "bg-purple-600",
    duration: "5:23 min",
    description: "From a small town in India to Harvard University - DTR Consultation made my impossible dream come true. Here's my complete journey and tips for future students.",
    field: "Computer Science",
    videoThumbnail: "bg-gradient-to-br from-purple-500 to-pink-600"
  },
  {
    id: 2,
    name: "James Liu",
    university: "University of Toronto, Canada",
    avatar: "JL",
    avatarColor: "bg-red-600",
    duration: "4:51 min",
    description: "The visa process seemed overwhelming, but DTR's step-by-step guidance made it smooth. Now I'm studying engineering in Toronto and loving every moment!",
    field: "Mechanical Engineering",
    videoThumbnail: "bg-gradient-to-br from-red-500 to-orange-600"
  }
];

export default function StudentsInstitutions() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const VideoCard = ({ item, type }: { item: any; type: 'expert' | 'student' }) => (
    <div 
      className="group cursor-pointer"
      onMouseEnter={() => setHoveredCard(`${type}-${item.id}`)}
      onMouseLeave={() => setHoveredCard(null)}
    >
      <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
        {/* Video Thumbnail */}
        <div className={`relative h-48 ${item.videoThumbnail} flex items-center justify-center`}>
          <div className={`
            w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center
            transition-all duration-300 group-hover:scale-110 group-hover:bg-white/30
            ${hoveredCard === `${type}-${item.id}` ? 'animate-pulse' : ''}
          `}>
            <Play className="w-6 h-6 text-white ml-1" />
          </div>
          <div className="absolute top-4 left-4 text-white text-sm font-medium">
            Click to Play Video
          </div>
          <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 text-white text-sm flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {item.duration}
          </div>
        </div>

        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            {/* Avatar */}
            <div className={`
              w-12 h-12 ${item.avatarColor} rounded-full flex items-center justify-center 
              text-white font-bold text-sm flex-shrink-0
              transition-transform duration-300 group-hover:scale-110
            `}>
              {item.avatar}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-lg text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                {item.name}
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                {type === 'expert' ? item.role : item.university}
              </p>
              
              <p className="text-sm text-gray-700 mb-3 leading-relaxed">
                {item.description}
              </p>

              <div className="flex items-center gap-3 text-xs text-gray-500">
                {type === 'expert' ? (
                  <>
                    <div className="flex items-center gap-1">
                      <GraduationCap className="w-3 h-3" />
                      <span>{item.specialty}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-3 h-3" />
                      <span>{item.field}</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <section className="py-24 md:py-32 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Students Say and Institutions
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Hear directly from our expert team and successful students
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Our Expert Team */}
          <div>
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Our Expert Team
              </h3>
            </div>
            
            <div className="space-y-6">
              {expertTeam.map((expert) => (
                <VideoCard key={expert.id} item={expert} type="expert" />
              ))}
            </div>
          </div>

          {/* Student Success Stories */}
          <div>
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Student Success Stories
              </h3>
            </div>
            
            <div className="space-y-6">
              {successStories.map((story) => (
                <VideoCard key={story.id} item={story} type="student" />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-8 bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">500+</div>
              <div className="text-sm text-gray-600">Video Testimonials</div>
            </div>
            <div className="w-px h-12 bg-gray-200"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600">15+</div>
              <div className="text-sm text-gray-600">Expert Consultants</div>
            </div>
            <div className="w-px h-12 bg-gray-200"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">98%</div>
              <div className="text-sm text-gray-600">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}