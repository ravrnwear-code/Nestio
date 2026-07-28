export type UserRole = 'student' | 'landlord' | 'admin';

export type VerificationStatus = 'unverified' | 'pending' | 'verified';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  verifiedStudent: boolean;
  verifiedLandlord: boolean;
  university?: string;
  degree?: string;
  bio?: string;
  phone?: string;
  joinedDate: string;
}

export type PropertyCategory = 'Apartments' | 'Rooms' | 'Shared Housing' | 'Roommates';

export interface PropertyListing {
  id: string;
  title: string;
  category: PropertyCategory;
  description: string;
  rent: number;
  currency: string;
  deposit: number;
  city: string;
  address: string;
  lat: number;
  lng: number;
  universityName: string;
  universityDistanceKm: number;
  universityWalkTimeMin: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  availableDate: string;
  photos: string[];
  amenities: string[]; // 'Wi-Fi', 'Kitchen', 'Parking', 'Laundry', 'Air Conditioning', 'Gym', 'Desk'
  rules: {
    smoking: boolean;
    pets: boolean;
    guests: boolean;
    quietHours?: string;
  };
  hostId: string;
  hostName: string;
  hostAvatar: string;
  hostVerified: boolean;
  hostRating: number;
  ratingsCount: number;
  isFeatured?: boolean;
  isApproved?: boolean;
}

export interface RoommateProfile {
  id: string;
  userId: string;
  name: string;
  avatar: string;
  university: string;
  major: string;
  year: string;
  budget: number;
  genderPref: 'Any' | 'Female' | 'Male' | 'Non-binary';
  gender: string;
  languages: string[];
  sleepingHabits: 'Early Bird' | 'Night Owl' | 'Flexible';
  smokingPref: 'Non-Smoker' | 'Outside Only' | 'Smoker';
  cleanliness: number; // 1 to 5
  hobbies: string[];
  moveInDate: string;
  bio: string;
  verifiedStudent: boolean;
  compatibilityScore?: number; // calculated percentage
}

export type BookingStatus = 'pending' | 'accepted' | 'rejected' | 'tour_scheduled';
export type RequestType = 'visit' | 'rental';

export interface BookingRequest {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyImage: string;
  propertyCity: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  studentAvatar: string;
  hostId: string;
  moveInDate: string;
  leaseDurationMonths: number;
  status: BookingStatus;
  requestType: RequestType;
  message: string;
  tourDateTime?: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  imageUrl?: string;
  timestamp: string;
  isRead: boolean;
}

export interface ChatConversation {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar: string;
  participantRole: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  propertyId?: string;
  propertyTitle?: string;
}

export interface Review {
  id: string;
  targetId: string; // landlordId, tenantId, or roommateId
  targetType: 'landlord' | 'tenant' | 'roommate';
  authorId: string;
  authorName: string;
  authorAvatar: string;
  rating: number; // 1 to 5
  categories?: {
    cleanliness?: number;
    communication?: number;
    accuracy?: number;
    location?: number;
  };
  comment: string;
  createdAt: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'chat' | 'match' | 'favorite' | 'booking' | 'verification';
  read: boolean;
  timestamp: string;
  linkTab?: string;
  linkId?: string;
}
