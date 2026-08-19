export type AccountStatus = 'ACTIVE' | 'SUSPENDED' | 'PENDING';
export type UserType = 'ATTENDEE' | 'ORGANIZER' | 'ADMIN';
export type EventStatus = 'UPCOMING' | 'ONGOING' | 'COMPLETED' | 'CANCELLED';
export type PaymentStatus = 'PAID' | 'PENDING' | 'CANCELLED' | 'REFUNDED';
export type NotificationStatus = 'UNREAD' | 'READ';

export interface Attendee {
  attendeeId: number;
  name: string;
  email: string;
  phone: string;
  accountStatus: AccountStatus;
  createdAt: string;
}

export interface Organizer {
  organizerId: number;
  name: string;
  email: string;
  phone: string;
  organizationName: string;
  accountStatus: AccountStatus;
  createdAt: string;
}

export interface Admin {
  adminId: number;
  name: string;
  email: string;
  role: string;
}

export interface Event {
  eventId: number;
  title: string;
  description: string;
  eventType: string;
  location: string;
  startDate: string;
  endDate: string;
  capacity: number;
  price: number;
  status: EventStatus;
  organizer: Organizer;
  imageUrl?: string;
  registeredCount?: number;
}

export interface Registration {
  registrationId: number;
  event: Event;
  attendee: Attendee;
  registrationDate: string;
  paymentStatus: PaymentStatus;
  ticketNumber: string;
}

export interface Feedback {
  feedbackId: number;
  event: Event;
  attendee: Attendee;
  rating: number;
  reviewText: string;
  submittedAt: string;
}

export interface Notification {
  notificationId: number;
  userId: number;
  userType: UserType;
  message: string;
  sentAt: string;
  status: NotificationStatus;
}

export interface UserSession {
  id: number;
  name: string;
  email: string;
  role: UserType;
  token?: string;
  accountStatus?: AccountStatus;
  organizationName?: string;
  avatar?: string;
}

export interface AuthResponse {
  user: UserSession;
  token: string;
  message?: string;
}

export interface PlatformStats {
  totalUsers: number;
  totalOrganizers: number;
  totalEvents: number;
  totalRegistrations: number;
  totalRevenue: number;
  activeEvents: number;
}
