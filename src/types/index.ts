export type IssueStatus = "pending" | "in-progress" | "resolved";
export type IssueCategory = "roads" | "garbage" | "streetlights" | "water" | "sewage" | "parks" | "other";

export interface Issue {
  id: string;
  title: string;
  description: string;
  category: IssueCategory;
  wardNumber: number;
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  imageUrl?: string;
  status: IssueStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  assignedWorker?: string;
  workerNotes?: string;
}

export interface Worker {
  id: string;
  name: string;
  workerId: string;
  wardNumber: number;
  category: IssueCategory;
  email: string;
}