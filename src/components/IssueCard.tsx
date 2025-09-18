import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Issue } from "@/types";
import { StatusBadge } from "./StatusBadge";
import { MapPin, Calendar, Camera, User } from "lucide-react";

interface IssueCardProps {
  issue: Issue;
  showActions?: boolean;
  onStatusUpdate?: (issueId: string, newStatus: Issue["status"]) => void;
}

export const IssueCard = ({ issue, showActions = false, onStatusUpdate }: IssueCardProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      roads: "bg-orange-100 text-orange-800",
      garbage: "bg-green-100 text-green-800",
      streetlights: "bg-yellow-100 text-yellow-800",
      water: "bg-blue-100 text-blue-800",
      sewage: "bg-purple-100 text-purple-800",
      parks: "bg-emerald-100 text-emerald-800",
      other: "bg-gray-100 text-gray-800",
    };
    return colors[category as keyof typeof colors] || colors.other;
  };

  const handleStatusUpdate = (newStatus: Issue["status"]) => {
    if (onStatusUpdate) {
      onStatusUpdate(issue.id, newStatus);
    }
  };

  return (
    <Card className="shadow-card hover:shadow-civic transition-all duration-300 border-l-4 border-l-primary">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <h3 className="font-semibold text-lg leading-tight">{issue.title}</h3>
            <div className="flex items-center space-x-2">
              <StatusBadge status={issue.status} />
              <Badge className={`${getCategoryColor(issue.category)} capitalize`}>
                {issue.category}
              </Badge>
            </div>
          </div>
          {issue.imageUrl && (
            <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden bg-muted">
              <img 
                src={issue.imageUrl} 
                alt="Issue" 
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <p className="text-muted-foreground mb-4 line-clamp-2">{issue.description}</p>
        
        <div className="space-y-2 text-sm">
          <div className="flex items-center space-x-2 text-muted-foreground">
            <MapPin size={14} />
            <span>Ward {issue.wardNumber} • {issue.location.address}</span>
          </div>
          
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Calendar size={14} />
            <span>Reported: {formatDate(issue.createdAt)}</span>
          </div>

          <div className="flex items-center space-x-2 text-muted-foreground">
            <User size={14} />
            <span>By: {issue.createdBy}</span>
          </div>

          {issue.workerNotes && (
            <div className="bg-muted p-3 rounded-md mt-3">
              <p className="text-sm">
                <strong>Worker Notes:</strong> {issue.workerNotes}
              </p>
            </div>
          )}
        </div>
      </CardContent>

      {showActions && (
        <CardFooter className="pt-0">
          <div className="flex flex-wrap gap-2 w-full">
            {issue.status === "pending" && (
              <Button
                size="sm"
                onClick={() => handleStatusUpdate("in-progress")}
                className="bg-status-progress hover:bg-status-progress/90"
              >
                Start Work
              </Button>
            )}
            {issue.status === "in-progress" && (
              <Button
                size="sm"
                onClick={() => handleStatusUpdate("resolved")}
                className="bg-success hover:bg-success/90"
              >
                Mark Resolved
              </Button>
            )}
            {issue.status === "resolved" && (
              <Button
                size="sm"
                onClick={() => handleStatusUpdate("in-progress")}
                variant="outline"
              >
                Reopen Issue
              </Button>
            )}
          </div>
        </CardFooter>
      )}
    </Card>
  );
};