export type PriorityLevel = "Green" | "Yellow" | "Orange" | "Red";

export type IncidentStatus =
  | "New"
  | "Under Investigation"
  | "Dispatched"
  | "Resolved"
  | "False Alarm";

export type UserRole =
  | "Railway Police"
  | "Station Master"
  | "Security Officer"
  | "Administrator";

export interface BoundingBox {
  id: string;
  label: string; // e.g. "Person #TRK-204", "Backpack", "Weapon", "Fire"
  type:
    | "Person"
    | "Bag"
    | "Suitcase"
    | "Backpack"
    | "Trolley Bag"
    | "Handbag"
    | "Weapon"
    | "Knife"
    | "Fire"
    | "Smoke"
    | "Suspicious Movement";
  confidence: number;
  x: number; // percentage 0-100
  y: number;
  w: number;
  h: number;
  suspiciousActivity?: string; // e.g. "Pickpocket behaviour", "Loitering"
  color?: string;
  trackPath?: { x: number; y: number }[];
}

export interface CameraFeed {
  id: string;
  name: string;
  location: string;
  platform: string;
  type: "IP Camera" | "RTSP Stream" | "USB Camera" | "Railway CCTV Network" | "Webcam";
  status: "Online" | "Offline" | "Maintenance" | "Degraded";
  fps: number;
  latencyMs: number;
  resolution: string;
  bitrateKbps: number;
  streamUrl?: string;
  previewImage: string;
  boxes: BoundingBox[];
  activeAlertCount: number;
  mapCoordinates: { x: number; y: number; angle: number };
}

export interface Incident {
  id: string;
  timestamp: string;
  cameraId: string;
  cameraName: string;
  location: string;
  type:
    | "Pickpocket Behaviour"
    | "Bag Snatching"
    | "Fighting"
    | "Panic Running"
    | "Restricted Area Trespass"
    | "Vandalism"
    | "Loitering"
    | "Abandoned Luggage"
    | "Crowd Stampede Risk"
    | "Unauthorized Platform Crossing";
  priority: PriorityLevel;
  confidence: number;
  evidenceSnapshot: string;
  videoTimestamp: string;
  detectedObjects: string[];
  aiSummary: string;
  status: IncidentStatus;
  assignedOfficer: string;
  responseTimeMinutes?: number;
  officerNotes?: string;
  watchlistMatch?: WatchlistMatch;
}

export interface WatchlistMatch {
  id: string;
  policeRefId: string;
  subjectName: string;
  similarityScore: number;
  referenceImage: string;
  detectedImage: string;
  lastKnownInfo: string;
  riskCategory: "High Risk" | "Medium Risk" | "Watchlist";
  verifiedStatus: "Pending Human Verification" | "Confirmed Match" | "Rejected Match";
}

export interface CrowdMetrics {
  totalPeople: number;
  densityPercentage: number;
  crowdStatus: "Low" | "Moderate" | "High" | "Critical Congestion";
  passengerFlowRatePerHour: number;
  congestionZones: string[];
  platformOccupancy: {
    platform: string;
    count: number;
    capacity: number;
    percentage: number;
    trend: "increasing" | "stable" | "decreasing";
  }[];
}

export interface SystemHealth {
  activeCameras: number;
  totalCameras: number;
  processingFps: number;
  gpuUtilization: number;
  detectionAccuracy: number;
  activeAlertsCount: number;
  todayIncidentsCount: number;
  cameraStatusList: { name: string; status: "Online" | "Offline" | "Degraded" }[];
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  role: UserRole;
  action: string;
  target: string;
  ipAddress: string;
  status: "Success" | "Flagged" | "Blocked";
}
