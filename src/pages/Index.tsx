import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navigation } from "@/components/Navigation";
import { 
  FileText, 
  Users, 
  MapPin, 
  Clock, 
  CheckCircle, 
  Camera,
  Smartphone,
  Shield,
  ArrowRight
} from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: Camera,
      title: "Photo Reporting",
      description: "Capture issues directly with your camera for clear documentation"
    },
    {
      icon: MapPin,
      title: "Location Tracking", 
      description: "GPS location helps authorities find and fix issues faster"
    },
    {
      icon: Clock,
      title: "Real-time Updates",
      description: "Track your reported issues from submission to resolution"
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Join thousands of citizens improving their neighborhoods"
    }
  ];

  const stats = [
    { label: "Issues Resolved", value: "12,500+", icon: CheckCircle },
    { label: "Active Users", value: "25,000+", icon: Users },
    { label: "Wards Covered", value: "150+", icon: MapPin },
    { label: "Response Time", value: "24hrs", icon: Clock },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-civic">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center">
            <Badge className="bg-white/10 text-white border-white/20 mb-6">
              Empowering Citizens • Building Better Communities
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Report. Track. Improve.
              <br />
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Your Community
              </span>
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
              Jansamadhan connects citizens with local authorities to report and resolve civic issues. 
              From potholes to street lights, help make your neighborhood better with just a few taps.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 shadow-civic">
                <Link to="/dashboard">
                  <FileText size={20} className="mr-2" />
                  Start Reporting
                  <ArrowRight size={16} className="ml-2" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                <Link to="/worker">
                  <Shield size={20} className="mr-2" />
                  Worker Portal
                </Link>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white/5 rounded-full blur-xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How Jansamadhan Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Simple, fast, and effective civic issue reporting that gets results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="shadow-card hover:shadow-civic transition-all duration-300 border-0">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-gradient-civic rounded-lg flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Simple 3-Step Process
            </h2>
            <p className="text-xl text-muted-foreground">
              Report civic issues in minutes and track them to completion
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-civic rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-2xl font-semibold mb-4">Report Issue</h3>
              <p className="text-muted-foreground leading-relaxed">
                Take a photo, add description, and location. Submit your civic issue report in under 2 minutes.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-civic rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-2xl font-semibold mb-4">Track Progress</h3>
              <p className="text-muted-foreground leading-relaxed">
                Receive real-time updates as local workers are assigned and begin addressing your reported issue.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-civic rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-2xl font-semibold mb-4">See Results</h3>
              <p className="text-muted-foreground leading-relaxed">
                Get notified when the issue is resolved and see the positive impact on your community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Join thousands of citizens who are actively improving their communities. 
            Every report counts, every voice matters.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-gradient-civic hover:opacity-90 shadow-civic">
              <Link to="/report">
                <Smartphone size={20} className="mr-2" />
                Report Your First Issue
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/dashboard">
                View Dashboard
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">J</span>
                </div>
                <span className="text-xl font-bold">Jansamadhan</span>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Empowering citizens to build better communities through transparent civic issue reporting and resolution.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <Link to="/dashboard" className="block text-muted-foreground hover:text-foreground transition-smooth">
                  Citizen Dashboard
                </Link>
                <Link to="/worker" className="block text-muted-foreground hover:text-foreground transition-smooth">
                  Worker Portal
                </Link>
                <Link to="/report" className="block text-muted-foreground hover:text-foreground transition-smooth">
                  Report Issue
                </Link>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-muted-foreground">
                <p>Email: support@jansamadhan.gov.in</p>
                <p>Phone: 1800-XXX-XXXX</p>
                <p>Available: 24/7 for urgent issues</p>
              </div>
            </div>
          </div>

          <div className="border-t mt-12 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Jansamadhan. Built for the people, by the people.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
