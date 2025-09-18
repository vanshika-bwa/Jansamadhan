import { Issue, Worker } from "@/types";

export const mockUsers = [
  {
    id: "1",
    name: "Priya Sharma",
    email: "priya@example.com",
    role: "citizen" as const,
  },
  {
    id: "2",
    name: "Rajesh Kumar",
    email: "rajesh@worker.gov.in",
    role: "worker" as const,
    workerId: "W001",
    wardNumber: 15,
    category: "roads" as const,
  },
];

export const mockWorkers: Worker[] = [
  {
    id: "w1",
    name: "Rajesh Kumar",
    workerId: "W001",
    wardNumber: 15,
    category: "roads",
    email: "rajesh@worker.gov.in",
  },
  {
    id: "w2", 
    name: "Sunita Devi",
    workerId: "W002",
    wardNumber: 15,
    category: "garbage",
    email: "sunita@worker.gov.in",
  },
  {
    id: "w3",
    name: "Mohammad Ali",
    workerId: "W003", 
    wardNumber: 12,
    category: "streetlights",
    email: "ali@worker.gov.in",
  },
];

export const mockIssues: Issue[] = [
  {
    id: "1",
    title: "Large pothole on MG Road junction",
    description: "There is a big pothole near the MG Road traffic signal that is causing accidents and vehicle damage. The hole is approximately 2 feet deep and 4 feet wide.",
    category: "roads",
    wardNumber: 15,
    location: {
      latitude: 28.6139,
      longitude: 77.2090,
      address: "MG Road Junction, Connaught Place"
    },
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop",
    status: "pending",
    createdBy: "Priya Sharma",
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "2", 
    title: "Overflowing garbage bin near school",
    description: "The garbage bin outside Delhi Public School has been overflowing for 3 days. It's creating hygiene issues and attracting stray animals.",
    category: "garbage",
    wardNumber: 15,
    location: {
      latitude: 28.6129,
      longitude: 77.2295,
      address: "Outside Delhi Public School, Lodhi Road"
    },
    status: "in-progress",
    createdBy: "Amit Singh", 
    createdAt: "2024-01-14T14:20:00Z",
    updatedAt: "2024-01-15T09:15:00Z",
    assignedWorker: "w2",
    workerNotes: "Cleaning crew has been dispatched. Will be resolved by evening."
  },
  {
    id: "3",
    title: "Street light not working",
    description: "The street light pole #45 on Nehru Place main road has not been working for over a week. This area gets very dark at night making it unsafe.",
    category: "streetlights", 
    wardNumber: 12,
    location: {
      latitude: 28.5503,
      longitude: 77.2519,
      address: "Nehru Place Main Road, near Metro Station"
    },
    status: "resolved",
    createdBy: "Meena Gupta",
    createdAt: "2024-01-10T18:45:00Z", 
    updatedAt: "2024-01-13T16:30:00Z",
    assignedWorker: "w3",
    workerNotes: "Faulty bulb replaced. Light is now working properly."
  },
  {
    id: "4",
    title: "Water leakage from main pipeline",
    description: "There's a major water leak from the main pipeline on Janpath Road. Water is being wasted and the road is getting flooded.",
    category: "water",
    wardNumber: 15, 
    location: {
      latitude: 28.6195,
      longitude: 77.2131,
      address: "Janpath Road, near Hotel Janpath"
    },
    status: "pending",
    createdBy: "Suresh Mehta",
    createdAt: "2024-01-16T07:30:00Z",
    updatedAt: "2024-01-16T07:30:00Z",
  }
];