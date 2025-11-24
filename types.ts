export enum ActivityType {
  SIGHTSEEING = 'SIGHTSEEING',
  FOOD = 'FOOD',
  SHOPPING = 'SHOPPING',
  TRANSPORT = 'TRANSPORT',
  ACCOMMODATION = 'ACCOMMODATION',
  OTHER = 'OTHER'
}

export interface Activity {
  id: string;
  time: string; // e.g., "上午", "09:00"
  title: string;
  description?: string;
  location: string;
  type: ActivityType;
  tags?: string[]; // e.g., "Must Eat", "Photo Spot"
  notes?: string; // AI generated or static notes
}

export interface DaySchedule {
  id: string;
  date: string; // "6月1日"
  dayOfWeek: string; // "日", "一"
  title: string;
  weather?: {
    temp: number;
    condition: 'Sunny' | 'Cloudy' | 'Rainy';
  };
  activities: Activity[];
}

export interface Expense {
  id: string;
  category: string;
  amount: number;
  note: string;
  date: string;
}

export interface FlightInfo {
  type: 'DEPARTURE' | 'RETURN';
  date: string;
  airport: string;
  terminal?: string;
  flightNumber?: string;
  time?: string;
}

export interface Accommodation {
  name: string;
  address: string;
  checkIn?: string;
  checkOut?: string;
}