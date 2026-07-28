import { PropertyListing, RoommateProfile, BookingRequest, ChatConversation, ChatMessage, Review, AppNotification, User } from '../types';
import { INITIAL_PROPERTIES, INITIAL_ROOMMATES, INITIAL_REVIEWS, INITIAL_NOTIFICATIONS, INITIAL_CHATS, INITIAL_MESSAGES, INITIAL_USERS } from '../mockData';

const STORAGE_KEYS = {
  USERS: 'nestio_users_v1',
  CURRENT_USER: 'nestio_current_user_v1',
  PROPERTIES: 'nestio_properties_v1',
  ROOMMATES: 'nestio_roommates_v1',
  FAVORITE_PROPERTIES: 'nestio_fav_props_v1',
  FAVORITE_ROOMMATES: 'nestio_fav_roomies_v1',
  BOOKINGS: 'nestio_bookings_v1',
  CHATS: 'nestio_chats_v1',
  MESSAGES: 'nestio_messages_v1',
  REVIEWS: 'nestio_reviews_v1',
  NOTIFICATIONS: 'nestio_notifications_v1',
  THEME: 'nestio_theme_v1',
};

export function loadInitialData() {
  const getStored = <T>(key: string, fallback: T): T => {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch (e) {
      return fallback;
    }
  };

  return {
    users: getStored<User[]>(STORAGE_KEYS.USERS, INITIAL_USERS),
    currentUser: getStored<User>(STORAGE_KEYS.CURRENT_USER, INITIAL_USERS[0]),
    properties: getStored<PropertyListing[]>(STORAGE_KEYS.PROPERTIES, INITIAL_PROPERTIES),
    roommates: getStored<RoommateProfile[]>(STORAGE_KEYS.ROOMMATES, INITIAL_ROOMMATES),
    favoritePropertyIds: getStored<string[]>(STORAGE_KEYS.FAVORITE_PROPERTIES, ['prop_1', 'prop_3']),
    favoriteRoommateIds: getStored<string[]>(STORAGE_KEYS.FAVORITE_ROOMMATES, ['roomie_1']),
    bookings: getStored<BookingRequest[]>(STORAGE_KEYS.BOOKINGS, [
      {
        id: 'book_1',
        propertyId: 'prop_1',
        propertyTitle: 'Modern Harvard Square Studio',
        propertyImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80',
        propertyCity: 'Boston / Cambridge',
        studentId: 'user_student_1',
        studentName: 'Alex Rivera',
        studentEmail: 'alex.rivera@harvard.edu',
        studentAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
        hostId: 'user_landlord_1',
        moveInDate: '2026-09-01',
        leaseDurationMonths: 12,
        status: 'tour_scheduled',
        requestType: 'visit',
        message: 'Looking forward to seeing the studio in person!',
        tourDateTime: '2026-08-01 at 3:00 PM',
        createdAt: '2026-07-27',
      }
    ]),
    chats: getStored<ChatConversation[]>(STORAGE_KEYS.CHATS, INITIAL_CHATS),
    messages: getStored<Record<string, ChatMessage[]>>(STORAGE_KEYS.MESSAGES, INITIAL_MESSAGES),
    reviews: getStored<Review[]>(STORAGE_KEYS.REVIEWS, INITIAL_REVIEWS),
    notifications: getStored<AppNotification[]>(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS),
    theme: getStored<'light' | 'dark'>(STORAGE_KEYS.THEME, 'light'),
  };
}

export function saveToStorage<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('Failed to persist state to localStorage', e);
  }
}

export { STORAGE_KEYS };
