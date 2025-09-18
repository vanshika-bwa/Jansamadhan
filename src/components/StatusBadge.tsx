import { Badge } from "@/components/ui/badge";
import { IssueStatus } from "@/types";
import { Clock, Play, CheckCircle } from "lucide-react";

interface StatusBadgeProps {
  status: IssueStatus;
  showIcon?: boolean;
}

export const StatusBadge = ({ status, showIcon = true }: StatusBadgeProps) => {
  const getStatusConfig = (status: IssueStatus) => {
    switch (status) {
      case "pending":
        return {
          label: "Pending",
          className: "bg-warning text-warning-foreground",
          icon: Clock,
        };
      case "in-progress":
        return {
          label: "In Progress",
          className: "bg-status-progress text-white",
          icon: Play,
        };
      case "resolved":
        return {
          label: "Resolved",
          className: "bg-success text-success-foreground",
          icon: CheckCircle,
        };
    }
  };

  const config = getStatusConfig(status);
  const Icon = config.icon;

  return (
    <Badge className={`${config.className} flex items-center space-x-1`}>
      {showIcon && <Icon size={12} />}
      <span>{config.label}</span>
    </Badge>
  );
};