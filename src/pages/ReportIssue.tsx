import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Camera, MapPin, Send } from "lucide-react";

const ReportIssue = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [location, setLocation] = useState<{ latitude?: number; longitude?: number; address?: string }>({});
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    wardNumber: "",
    image: null as File | null,
  });

  const categories = [
    { value: "roads", label: "Roads & Infrastructure" },
    { value: "garbage", label: "Garbage & Waste" },
    { value: "streetlights", label: "Street Lights" },
    { value: "water", label: "Water Supply" },
    { value: "sewage", label: "Sewage & Drainage" },
    { value: "parks", label: "Parks & Recreation" },
    { value: "other", label: "Other" },
  ];

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation({ 
            latitude, 
            longitude, 
            address: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}` 
          });
          toast({
            title: "Location detected",
            description: "Your current location has been captured successfully.",
          });
        },
        (error) => {
          toast({
            title: "Location Error",
            description: "Could not get your location. Please enable location services.",
            variant: "destructive",
          });
        }
      );
    } else {
      toast({
        title: "Not Supported",
        description: "Geolocation is not supported by this browser.",
        variant: "destructive",
      });
    }
  };

  const handleImageCapture = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFormData({ ...formData, image: file });
      toast({
        title: "Image captured",
        description: "Photo has been added to your report.",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate form
    if (!formData.title || !formData.description || !formData.category || !formData.wardNumber) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Issue Reported Successfully!",
        description: "Your civic issue has been submitted and will be reviewed by the concerned department.",
      });
      
      setIsSubmitting(false);
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Report Civic Issue</h1>
          <p className="text-muted-foreground mt-1">
            Help improve your community by reporting civic issues that need attention.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Issue Details</CardTitle>
            <CardDescription>
              Provide clear and detailed information about the civic issue you want to report.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <Label htmlFor="title">Issue Title *</Label>
                  <Input
                    id="title"
                    placeholder="Brief description of the issue"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="description">Detailed Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Provide detailed information about the issue, its location, and impact"
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="category">Issue Category *</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="ward">Ward Number *</Label>
                  <Input
                    id="ward"
                    type="number"
                    placeholder="Enter ward number"
                    min="1"
                    max="100"
                    value={formData.wardNumber}
                    onChange={(e) => setFormData({ ...formData, wardNumber: e.target.value })}
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <Label>Location</Label>
                  <div className="flex flex-col sm:flex-row gap-3 mt-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleGetLocation}
                      className="flex items-center space-x-2"
                    >
                      <MapPin size={16} />
                      <span>Get Current Location</span>
                    </Button>
                    {location.address && (
                      <div className="flex items-center text-sm text-muted-foreground bg-muted px-3 py-2 rounded-md">
                        <MapPin size={14} className="mr-2" />
                        {location.address}
                      </div>
                    )}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="image">Photo Evidence</Label>
                  <div className="mt-2">
                    <Input
                      id="image"
                      type="file"
                      accept="image/*"
                      capture="environment"
                      onChange={handleImageCapture}
                      className="hidden"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => document.getElementById("image")?.click()}
                      className="flex items-center space-x-2"
                    >
                      <Camera size={16} />
                      <span>{formData.image ? "Photo captured" : "Take Photo"}</span>
                    </Button>
                    {formData.image && (
                      <p className="text-sm text-muted-foreground mt-2">
                        Photo: {formData.image.name}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-gradient-civic hover:opacity-90 flex-1 sm:flex-initial"
                >
                  {isSubmitting ? (
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Submitting...</span>
                    </div>
                  ) : (
                    <>
                      <Send size={16} className="mr-2" />
                      Submit Report
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/dashboard")}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Helper Info */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-lg">Reporting Guidelines</CardTitle>
          </CardHeader>
          <CardContent className="text-sm space-y-2">
            <p>• Be specific and descriptive about the issue location and nature</p>
            <p>• Take clear photos that show the problem clearly</p>
            <p>• Include landmark references for better identification</p>
            <p>• Ensure the issue falls within your ward boundaries</p>
            <p>• Allow 24-48 hours for initial response from authorities</p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default ReportIssue;