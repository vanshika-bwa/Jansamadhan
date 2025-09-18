import { useState, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { IssueCard } from "@/components/IssueCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useUser } from "@/contexts/UserContext";
import { Issue } from "@/types";
import { mockIssues, mockUsers } from "@/data/mockData";
import { Wrench, Clock, AlertCircle, CheckCircle, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const WorkerDashboard = () => {
  const { user, login } = useUser();
  const { toast } = useToast();
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Auto-login as worker for demo purposes
    if (!user || user.role !== "worker") {
      login(mockUsers[1]);
    }

    // Simulate loading worker's assigned issues
    setTimeout(() => {
      // Filter issues by ward number and category (worker can only see their assigned area/category)
      const workerIssues = mockIssues.filter(issue => 
        issue.wardNumber === 15 && (issue.category === "roads" || issue.category === "water")
      );
      setIssues(workerIssues);
      setLoading(false);
    }, 500);
  }, [user, login]);

  const handleStatusUpdate = (issueId: string, newStatus: Issue["status"]) => {
    setIssues(prevIssues => 
      prevIssues.map(issue => 
        issue.id === issueId 
          ? { ...issue, status: newStatus, updatedAt: new Date().toISOString() }
          : issue
      )
    );

    toast({
      title: "Status Updated",
      description: `Issue has been marked as ${newStatus.replace("-", " ")}.`,
    });
  };

  const getStatusStats = () => {
    const pending = issues.filter(i => i.status === "pending").length;
    const inProgress = issues.filter(i => i.status === "in-progress").length;
    const resolved = issues.filter(i => i.status === "resolved").length;
    return { pending, inProgress, resolved, total: issues.length };
  };

  const stats = getStatusStats();

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center h-96">
          <div className="animate-pulse text-muted-foreground">Loading work queue...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground">Work Queue</h1>
            <p className="text-muted-foreground mt-1">Manage civic issues in your assigned area</p>
            
            {user && (
              <div className="flex flex-wrap items-center gap-3 mt-4">
                <Badge variant="outline" className="flex items-center space-x-1">
                  <MapPin size={14} />
                  <span>Ward {user.wardNumber}</span>
                </Badge>
                <Badge variant="outline" className="capitalize">
                  {user.category} Department
                </Badge>
                <Badge variant="outline">
                  Worker ID: {user.workerId}
                </Badge>
              </div>
            )}
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Assigned</CardTitle>
                <Wrench className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.total}</div>
                <p className="text-xs text-muted-foreground">In your queue</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">New Issues</CardTitle>
                <Clock className="h-4 w-4 text-warning" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-warning">{stats.pending}</div>
                <p className="text-xs text-muted-foreground">Need attention</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Work</CardTitle>
                <AlertCircle className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">{stats.inProgress}</div>
                <p className="text-xs text-muted-foreground">In progress</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Completed</CardTitle>
                <CheckCircle className="h-4 w-4 text-success" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-success">{stats.resolved}</div>
                <p className="text-xs text-muted-foreground">This period</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Issues List with Tabs */}
        <Tabs defaultValue="pending" className="w-full">
          <TabsList>
            <TabsTrigger value="pending">New Issues ({stats.pending})</TabsTrigger>
            <TabsTrigger value="in-progress">In Progress ({stats.inProgress})</TabsTrigger>
            <TabsTrigger value="resolved">Completed ({stats.resolved})</TabsTrigger>
            <TabsTrigger value="all">All ({stats.total})</TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-6">
            {issues.filter(i => i.status === "pending").length > 0 ? (
              <div className="grid gap-6">
                {issues.filter(i => i.status === "pending").map((issue) => (
                  <IssueCard 
                    key={issue.id} 
                    issue={issue} 
                    showActions={true}
                    onStatusUpdate={handleStatusUpdate}
                  />
                ))}
              </div>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle>No New Issues</CardTitle>
                  <CardDescription>
                    All issues in your queue have been addressed. Great work!
                  </CardDescription>
                </CardHeader>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="in-progress" className="space-y-6">
            <div className="grid gap-6">
              {issues.filter(i => i.status === "in-progress").map((issue) => (
                <IssueCard 
                  key={issue.id} 
                  issue={issue} 
                  showActions={true}
                  onStatusUpdate={handleStatusUpdate}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="resolved" className="space-y-6">
            <div className="grid gap-6">
              {issues.filter(i => i.status === "resolved").map((issue) => (
                <IssueCard key={issue.id} issue={issue} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="all" className="space-y-6">
            <div className="grid gap-6">
              {issues.map((issue) => (
                <IssueCard 
                  key={issue.id} 
                  issue={issue} 
                  showActions={issue.status !== "resolved"}
                  onStatusUpdate={handleStatusUpdate}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default WorkerDashboard;