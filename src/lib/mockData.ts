export interface ParkingLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  lat: number;
  lng: number;
  totalSlots: number;
  availableSlots: number;
  pricePerHour: number;
  pricePerDay: number;
  openingTime: string;
  closingTime: string;
  amenities: string[];
  rating: number;
  totalReviews: number;
  isActive: boolean;
  image: string;
}

export interface ParkingSlot {
  id: string;
  locationId: string;
  slotNumber: string;
  floor: string;
  slotType: 'standard' | 'compact' | 'ev' | 'handicapped' | 'truck';
  status: 'available' | 'occupied' | 'reserved' | 'maintenance';
  sensorId: string;
}

export interface Booking {
  id: string;
  bookingRef: string;
  locationName: string;
  slotNumber: string;
  vehicleNumber: string;
  startTime: string;
  endTime: string;
  totalAmount: number;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  bookingStatus: 'confirmed' | 'active' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export const parkingLocations: ParkingLocation[] = [
  {
    id: '1',
    name: 'Connaught Place Parking',
    address: 'Block A, Connaught Place',
    city: 'New Delhi',
    state: 'Delhi',
    lat: 28.6315,
    lng: 77.2167,
    totalSlots: 120,
    availableSlots: 34,
    pricePerHour: 60,
    pricePerDay: 500,
    openingTime: '06:00',
    closingTime: '23:00',
    amenities: ['EV Charging', 'CCTV', 'Security Guard', 'Covered', 'Valet'],
    rating: 4.5,
    totalReviews: 328,
    isActive: true,
    image: '',
  },
  {
    id: '2',
    name: 'BKC Smart Parking',
    address: 'Bandra Kurla Complex, G Block',
    city: 'Mumbai',
    state: 'Maharashtra',
    lat: 19.0660,
    lng: 72.8677,
    totalSlots: 200,
    availableSlots: 67,
    pricePerHour: 80,
    pricePerDay: 700,
    openingTime: '00:00',
    closingTime: '23:59',
    amenities: ['EV Charging', 'CCTV', 'Security Guard', 'Covered', 'Car Wash'],
    rating: 4.7,
    totalReviews: 512,
    isActive: true,
    image: '',
  },
  {
    id: '3',
    name: 'MG Road Parking Hub',
    address: 'MG Road, Near Trinity Circle',
    city: 'Bangalore',
    state: 'Karnataka',
    lat: 12.9716,
    lng: 77.5946,
    totalSlots: 90,
    availableSlots: 12,
    pricePerHour: 50,
    pricePerDay: 400,
    openingTime: '06:00',
    closingTime: '22:00',
    amenities: ['CCTV', 'Security Guard', 'Covered'],
    rating: 4.2,
    totalReviews: 189,
    isActive: true,
    image: '',
  },
  {
    id: '4',
    name: 'Anna Salai Parking Complex',
    address: 'Anna Salai, Near Gemini Flyover',
    city: 'Chennai',
    state: 'Tamil Nadu',
    lat: 13.0604,
    lng: 80.2496,
    totalSlots: 100,
    availableSlots: 45,
    pricePerHour: 40,
    pricePerDay: 350,
    openingTime: '06:00',
    closingTime: '22:00',
    amenities: ['CCTV', 'Security Guard', 'EV Charging'],
    rating: 4.0,
    totalReviews: 156,
    isActive: true,
    image: '',
  },
  {
    id: '5',
    name: 'Salt Lake Sector V Parking',
    address: 'Sector V, Salt Lake City',
    city: 'Kolkata',
    state: 'West Bengal',
    lat: 22.5726,
    lng: 88.4312,
    totalSlots: 80,
    availableSlots: 28,
    pricePerHour: 30,
    pricePerDay: 250,
    openingTime: '07:00',
    closingTime: '21:00',
    amenities: ['CCTV', 'Security Guard'],
    rating: 3.8,
    totalReviews: 98,
    isActive: true,
    image: '',
  },
  {
    id: '6',
    name: 'Jubilee Hills Smart Parking',
    address: 'Road No. 36, Jubilee Hills',
    city: 'Hyderabad',
    state: 'Telangana',
    lat: 17.4239,
    lng: 78.4738,
    totalSlots: 110,
    availableSlots: 52,
    pricePerHour: 40,
    pricePerDay: 350,
    openingTime: '06:00',
    closingTime: '23:00',
    amenities: ['EV Charging', 'CCTV', 'Security Guard', 'Covered', 'Valet'],
    rating: 4.6,
    totalReviews: 276,
    isActive: true,
    image: '',
  },
  {
    id: '7',
    name: 'CG Road Parking Zone',
    address: 'CG Road, Near Swastik Cross Roads',
    city: 'Ahmedabad',
    state: 'Gujarat',
    lat: 23.0225,
    lng: 72.5714,
    totalSlots: 70,
    availableSlots: 8,
    pricePerHour: 30,
    pricePerDay: 250,
    openingTime: '07:00',
    closingTime: '22:00',
    amenities: ['CCTV', 'Covered'],
    rating: 3.9,
    totalReviews: 87,
    isActive: true,
    image: '',
  },
  {
    id: '8',
    name: 'FC Road Parking Hub',
    address: 'Fergusson College Road',
    city: 'Pune',
    state: 'Maharashtra',
    lat: 18.5204,
    lng: 73.8567,
    totalSlots: 85,
    availableSlots: 31,
    pricePerHour: 40,
    pricePerDay: 300,
    openingTime: '06:00',
    closingTime: '22:00',
    amenities: ['CCTV', 'Security Guard', 'EV Charging'],
    rating: 4.3,
    totalReviews: 203,
    isActive: true,
    image: '',
  },
];

export function generateSlots(locationId: string, totalSlots: number): ParkingSlot[] {
  const slots: ParkingSlot[] = [];
  const floors = ['Ground', 'Level 1', 'Level 2'];
  const types: ParkingSlot['slotType'][] = ['standard', 'compact', 'ev', 'handicapped', 'truck'];
  const typeWeights = [0.6, 0.2, 0.1, 0.05, 0.05];
  const statuses: ParkingSlot['status'][] = ['available', 'occupied', 'reserved', 'maintenance'];
  
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  
  for (let i = 0; i < totalSlots; i++) {
    const floorIndex = Math.floor(i / (totalSlots / floors.length));
    const floor = floors[Math.min(floorIndex, floors.length - 1)];
    const letter = letters[i % 26];
    const num = Math.floor(i / 26) + 1;
    const slotNumber = `${letter}${num}`;
    
    const rand = Math.random();
    let cumulative = 0;
    let typeIndex = 0;
    for (let t = 0; t < typeWeights.length; t++) {
      cumulative += typeWeights[t];
      if (rand <= cumulative) { typeIndex = t; break; }
    }
    
    const statusRand = Math.random();
    let status: ParkingSlot['status'] = 'available';
    if (statusRand > 0.95) status = 'maintenance';
    else if (statusRand > 0.7) status = 'reserved';
    else if (statusRand > 0.4) status = 'occupied';
    
    slots.push({
      id: `${locationId}-slot-${i}`,
      locationId,
      slotNumber,
      floor,
      slotType: types[typeIndex],
      status,
      sensorId: `SENSOR-${locationId}-${slotNumber}`,
    });
  }
  return slots;
}

export const sampleBookings: Booking[] = [
  {
    id: 'b1',
    bookingRef: 'PKG-20260305-A1B2C',
    locationName: 'Connaught Place Parking',
    slotNumber: 'A1',
    vehicleNumber: 'DL-01-AB-1234',
    startTime: '2026-03-07T10:00:00',
    endTime: '2026-03-07T14:00:00',
    totalAmount: 283.2,
    paymentStatus: 'paid',
    bookingStatus: 'active',
    createdAt: '2026-03-05T08:30:00',
  },
  {
    id: 'b2',
    bookingRef: 'PKG-20260304-D3E4F',
    locationName: 'BKC Smart Parking',
    slotNumber: 'B3',
    vehicleNumber: 'MH-02-CD-5678',
    startTime: '2026-03-06T09:00:00',
    endTime: '2026-03-06T18:00:00',
    totalAmount: 848.4,
    paymentStatus: 'paid',
    bookingStatus: 'completed',
    createdAt: '2026-03-04T12:15:00',
  },
  {
    id: 'b3',
    bookingRef: 'PKG-20260307-G5H6I',
    locationName: 'MG Road Parking Hub',
    slotNumber: 'C5',
    vehicleNumber: 'KA-01-EF-9012',
    startTime: '2026-03-08T08:00:00',
    endTime: '2026-03-08T12:00:00',
    totalAmount: 236.0,
    paymentStatus: 'pending',
    bookingStatus: 'confirmed',
    createdAt: '2026-03-07T06:00:00',
  },
];

export const sampleReviews: Review[] = [
  { id: 'r1', userName: 'Rahul Sharma', rating: 5, comment: 'Excellent parking facility! Clean, well-lit, and very secure. EV charging worked perfectly.', createdAt: '2026-03-01' },
  { id: 'r2', userName: 'Priya Patel', rating: 4, comment: 'Good parking space, easy to find via the app. Slightly crowded during peak hours.', createdAt: '2026-02-28' },
  { id: 'r3', userName: 'Amit Kumar', rating: 5, comment: 'Best parking experience! The QR-based entry was seamless. Highly recommend.', createdAt: '2026-02-25' },
  { id: 'r4', userName: 'Sneha Reddy', rating: 3, comment: 'Decent parking. Navigation inside could be better. Staff was helpful though.', createdAt: '2026-02-20' },
  { id: 'r5', userName: 'Vikram Singh', rating: 4, comment: 'Very convenient location. Pricing is fair for the area. Will use again.', createdAt: '2026-02-18' },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

export function getAvailabilityColor(available: number, total: number): 'success' | 'warning' | 'destructive' {
  const ratio = available / total;
  if (ratio > 0.3) return 'success';
  if (ratio > 0.1) return 'warning';
  return 'destructive';
}
