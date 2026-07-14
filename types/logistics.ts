export type ShipmentStatus = "Dispatched" | "In Transit" | "Delivered" | "Delayed" | "Pending";
export type PaymentStatus = "Paid" | "Partially Paid" | "Pending" | "Overdue";
export type Priority = "Critical" | "High" | "Standard";

export type Shipment = {
  id: string;
  client: string;
  material: string;
  category: string;
  weight: number;
  quantity: number;
  vehicle: string;
  driver: string;
  phone: string;
  pickup: string;
  destination: string;
  dispatchDate: string;
  eta: string;
  status: ShipmentStatus;
  paymentStatus: PaymentStatus;
  priority: Priority;
  notes: string;
  distanceRemaining: number;
  timeline: string[];
};

export type Vehicle = {
  number: string;
  type: string;
  capacity: string;
  fuel: string;
  driver: string;
  location: string;
  destination: string;
  speed: number;
  status: "Active" | "Idle" | "Maintenance";
  utilization: number;
  lat: number;
  lng: number;
};

export type Driver = {
  name: string;
  phone: string;
  license: string;
  vehicle: string;
  trips: number;
  rating: number;
  score: number;
  availability: "Available" | "On Trip" | "Off Duty";
};

export type InventoryItem = {
  material: string;
  category: string;
  available: number;
  reserved: number;
  warehouse: string;
  supplier: string;
  value: number;
  minimum: number;
};

export type Invoice = {
  invoice: string;
  shipment: string;
  client: string;
  charges: number;
  gst: number;
  total: number;
  paid: number;
  dueDate: string;
  status: PaymentStatus;
};
