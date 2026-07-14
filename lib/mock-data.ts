import { addDays, format, subDays } from "date-fns";
import type { Driver, InventoryItem, Invoice, Shipment, Vehicle } from "@/types/logistics";

const clients = [
  "Deccan Steel Processors",
  "Larsen & Toubro",
  "Tata Projects",
  "Megha Engineering",
  "Shapoorji Pallonji",
  "My Home Constructions",
  "Kalyani Steels",
  "NCC Infrastructure",
  "Aurobindo Pharma",
  "Bharat Forge"
];

const materials = [
  "JSW Steel",
  "TMT Bars",
  "Steel Coils",
  "Steel Sheets",
  "Structural Steel",
  "Iron Rods",
  "Cement",
  "Machinery Components",
  "Pipes",
  "Fabricated Steel",
  "Industrial Raw Materials",
  "Construction Materials",
  "Metal Products",
  "Industrial Equipment",
  "Customer-specific Cargo"
];

const cities = [
  "Hyderabad, Telangana",
  "Vijayawada, Andhra Pradesh",
  "Bengaluru, Karnataka",
  "Chennai, Tamil Nadu",
  "Pune, Maharashtra",
  "Bhubaneswar, Odisha",
  "Raipur, Chhattisgarh",
  "Ahmedabad, Gujarat",
  "Indore, Madhya Pradesh"
];

const driverNames = [
  "Ramesh Yadav",
  "Suresh Reddy",
  "Mahesh Naik",
  "Anil Kumar",
  "Prakash Singh",
  "Naveen Gowda",
  "Ravi Teja",
  "Kiran Pawar",
  "Santosh Patil",
  "Vijay Sharma",
  "Arjun Rao",
  "Iqbal Khan",
  "Dinesh Verma",
  "Manoj Das",
  "Harish Patel",
  "Lokesh Chavan",
  "Sameer Shaikh",
  "Gopal Sahu",
  "Narasimha Rao",
  "Ajay Rathod",
  "Bharath Kumar",
  "Karthik Nair",
  "Shiva Prasad",
  "Mohan Jadhav",
  "Rajesh Meena"
];

const statuses = ["Dispatched", "In Transit", "Delivered", "Delayed", "Pending"] as const;
const paymentStatuses = ["Paid", "Partially Paid", "Pending", "Overdue"] as const;
const priorities = ["Critical", "High", "Standard"] as const;

export const vehicles: Vehicle[] = Array.from({ length: 30 }, (_, index) => ({
  number: `${["TS", "AP", "KA", "MH", "TN", "GJ", "OD", "CG", "MP"][index % 9]}${String(7 + index).padStart(2, "0")} ${["HT", "TR", "LG"][index % 3]} ${1200 + index}`,
  type: ["Trailer", "Container Truck", "Open Body Truck", "Flatbed", "Tipper"][index % 5],
  capacity: `${18 + (index % 8) * 4} MT`,
  fuel: ["Diesel", "CNG", "EV Hybrid"][index % 3],
  driver: driverNames[index % driverNames.length],
  location: cities[index % cities.length],
  destination: cities[(index + 3) % cities.length],
  speed: index % 4 === 0 ? 0 : 42 + (index % 7) * 6,
  status: index % 11 === 0 ? "Maintenance" : index % 4 === 0 ? "Idle" : "Active",
  utilization: 58 + (index * 7) % 39,
  lat: 17.38 + (index % 9) * 1.15,
  lng: 78.48 + (index % 7) * 2.05
}));

export const drivers: Driver[] = Array.from({ length: 25 }, (_, index) => ({
  name: driverNames[index],
  phone: `+91 ${["98", "97", "96", "95", "94"][index % 5]}${String(70000000 + index * 37621).padStart(8, "0")}`,
  license: `DL-HT-${2026 + index}-${String(index + 11).padStart(4, "0")}`,
  vehicle: vehicles[index % vehicles.length].number,
  trips: 42 + (index * 9) % 128,
  rating: Number((4.1 + (index % 9) / 10).toFixed(1)),
  score: 72 + (index * 5) % 27,
  availability: index % 5 === 0 ? "Available" : index % 7 === 0 ? "Off Duty" : "On Trip"
}));

export const shipments: Shipment[] = Array.from({ length: 100 }, (_, index) => {
  const vehicle = vehicles[index % vehicles.length];
  const status = statuses[index % statuses.length];
  return {
    id: `HTL-2026-${1001 + index}`,
    client: clients[index % clients.length],
    material: materials[index % materials.length],
    category: index % 3 === 0 ? "Steel" : index % 3 === 1 ? "Construction" : "Industrial",
    weight: 8 + (index * 3) % 36,
    quantity: 10 + (index * 13) % 420,
    vehicle: vehicle.number,
    driver: drivers[index % drivers.length]?.name ?? `Driver ${index + 1}`,
    phone: drivers[index % drivers.length]?.phone ?? "+91 9700000000",
    pickup: cities[index % cities.length],
    destination: cities[(index + 4) % cities.length],
    dispatchDate: format(subDays(new Date(), index % 18), "dd MMM yyyy"),
    eta: format(addDays(new Date(), (index % 8) + 1), "dd MMM yyyy"),
    status,
    paymentStatus: paymentStatuses[index % paymentStatuses.length],
    priority: priorities[index % priorities.length],
    notes: status === "Delayed" ? "Weather and route congestion flagged by dispatch." : "On planned logistics route.",
    distanceRemaining: status === "Delivered" ? 0 : 80 + (index * 17) % 980,
    timeline: ["Created", "Scheduled", "Loaded", "Dispatched", "In Transit", "Arrived", "Delivered", "Invoice Generated", "Payment Completed"]
  };
});

export const inventory: InventoryItem[] = materials.map((material, index) => ({
  material,
  category: index % 2 === 0 ? "Steel" : "Industrial",
  available: 120 + (index * 91) % 1800,
  reserved: 40 + (index * 47) % 640,
  warehouse: ["Hyderabad Central", "Vijayawada Yard", "Bengaluru Hub", "Pune Depot"][index % 4],
  supplier: clients[index % clients.length],
  value: 450000 + index * 185000,
  minimum: 180 + (index % 5) * 60
}));

export const invoices: Invoice[] = Array.from({ length: 100 }, (_, index) => {
  const charges = 42000 + (index * 9311) % 240000;
  const gst = Math.round(charges * 0.18);
  const paid = index % 3 === 0 ? charges + gst : index % 4 === 0 ? Math.round((charges + gst) * 0.45) : 0;
  return {
    invoice: `INV-HTL-${24001 + index}`,
    shipment: shipments[index].id,
    client: shipments[index].client,
    charges,
    gst,
    total: charges + gst,
    paid,
    dueDate: format(addDays(new Date(), (index % 21) - 8), "dd MMM yyyy"),
    status: paid === charges + gst ? "Paid" : paid > 0 ? "Partially Paid" : index % 5 === 0 ? "Overdue" : "Pending"
  };
});

export const chartData = Array.from({ length: 8 }, (_, index) => ({
  name: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Next"][index],
  deliveries: 24 + (index * 7) % 31,
  revenue: 8.4 + (index * 2.7) % 18,
  delayed: 2 + (index % 4),
  inventory: 64 + (index * 6) % 24
}));

export const notifications = [
  "Shipment HT-1024 dispatched from Hyderabad Central.",
  "Payment received from JSW Steel Ltd.",
  "Vehicle TS09HT1200 requires fitness renewal review.",
  "Low stock indicator triggered for Steel Coils.",
  "Driver 8 completed maximum deliveries this week.",
  "Delayed shipment HT-1046 escalated to operations desk."
];

const extraFaqs = [
  "Where is shipment HTL-2026-1001?",
  "How many deliveries today?",
  "How many deliveries this week?",
  "Which vehicles are idle?",
  "Which drivers are available?",
  "Which shipments are delayed?",
  "Which invoices are unpaid?",
  "Which client has pending payment?",
  "Show revenue this month.",
  "Show weekly report.",
  "How much JSW Steel material is in stock?",
  "Show Karnataka shipments.",
  "Show Telangana deliveries.",
  "Show Maharashtra shipments.",
  "Generate inventory report.",
  "Show active fleet.",
  "Who completed maximum deliveries?",
  "Which warehouse has low stock?",
  "Show steel shipments.",
  "Show pending dispatches.",
  "Which client generated highest revenue?",
  "Generate payment summary.",
  "Generate fleet report.",
  "Show today's dispatches.",
  "Show overdue invoices.",
  "Show available vehicles.",
  "Show available drivers.",
  "Show shipment timeline.",
  `Display GPS of vehicle ${vehicles[1].number}.`,
  "Show driver contact.",
  "Generate transport summary.",
  "Create delivery analytics."
];

export const faqs = Array.from({ length: 100 }, (_, index) => {
  const base = extraFaqs[index % extraFaqs.length];
  return {
    q: index < extraFaqs.length ? base : `${base} for route batch ${index + 1}`,
    a: `HyperTron Logistics Pvt. Ltd. demo result: ${shipments[index % shipments.length].id} is ${shipments[index % shipments.length].status.toLowerCase()}, carrying ${shipments[index % shipments.length].material} from ${shipments[index % shipments.length].pickup} to ${shipments[index % shipments.length].destination}. Vehicle ${shipments[index % shipments.length].vehicle} has ${shipments[index % shipments.length].distanceRemaining} km remaining.`
  };
});

export const clientsData = clients.map((client, index) => ({
  company: client,
  gst: `36AAACH${2100 + index}P1Z${index % 9}`,
  phone: `+91 40 ${40000000 + index * 9111}`,
  email: `logistics${index + 1}@${client.toLowerCase().replace(/[^a-z]/g, "")}.com`,
  outstanding: invoices.filter((invoice) => invoice.client === client && invoice.status !== "Paid").reduce((sum, invoice) => sum + invoice.total - invoice.paid, 0),
  revenue: invoices.filter((invoice) => invoice.client === client).reduce((sum, invoice) => sum + invoice.total, 0)
}));
