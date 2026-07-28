import React, { useState, useEffect } from 'react';
import { 
  loadInitialData, 
  saveToStorage, 
  STORAGE_KEYS 
} from './services/store';
import { 
  PropertyListing, 
  RoommateProfile, 
  BookingRequest, 
  ChatConversation, 
  ChatMessage, 
  Review, 
  AppNotification, 
  User, 
  UserRole 
} from './types';

// Components
import { Header } from './components/Header';
import { HomeScreen } from './components/HomeScreen';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { RoommateFinder } from './components/RoommateFinder';
import { RoommateDetailModal } from './components/RoommateDetailModal';
import { MapView } from './components/MapView';
import { FavoritesView } from './components/FavoritesView';
import { ChatView } from './components/ChatView';
import { DashboardView } from './components/DashboardView';
import { BookingModal } from './components/BookingModal';
import { VerificationModal } from './components/VerificationModal';
import { AuthModal } from './components/AuthModal';
import { OnboardingModal } from './components/OnboardingModal';
import { NotificationDrawer } from './components/NotificationDrawer';

export default function App() {
  const initial = loadInitialData();

  // Primary State
  const [theme, setTheme] = useState<'light' | 'dark'>(initial.theme);
  const [currentUser, setCurrentUser] = useState<User>(initial.currentUser);
  const [allUsers, setAllUsers] = useState<User[]>(initial.users);
  const [properties, setProperties] = useState<PropertyListing[]>(initial.properties);
  const [roommates, setRoommates] = useState<RoommateProfile[]>(initial.roommates);
  const [favoritePropertyIds, setFavoritePropertyIds] = useState<string[]>(initial.favoritePropertyIds);
  const [favoriteRoommateIds, setFavoriteRoommateIds] = useState<string[]>(initial.favoriteRoommateIds);
  const [bookings, setBookings] = useState<BookingRequest[]>(initial.bookings);
  const [chats, setChats] = useState<ChatConversation[]>(initial.chats);
  const [messages, setMessages] = useState<Record<string, ChatMessage[]>>(initial.messages);
  const [reviews, setReviews] = useState<Review[]>(initial.reviews);
  const [notifications, setNotifications] = useState<AppNotification[]>(initial.notifications);

  // View Controls & Modals
  const [activeTab, setActiveTab] = useState<string>('explore');
  const [isMobileFrame, setIsMobileFrame] = useState<boolean>(false);
  
  const [selectedProperty, setSelectedProperty] = useState<PropertyListing | null>(null);
  const [selectedRoommate, setSelectedRoommate] = useState<RoommateProfile | null>(null);
  
  const [bookingProperty, setBookingProperty] = useState<PropertyListing | null>(null);
  const [bookingType, setBookingType] = useState<'visit' | 'rental'>('visit');

  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [showVerificationModal, setShowVerificationModal] = useState<boolean>(false);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(false);
  const [showNotifications, setShowNotifications] = useState<boolean>(false);

  // Check if onboarding seen
  useEffect(() => {
    const seen = localStorage.getItem('nestio_onboarding_seen');
    if (!seen) {
      setShowOnboarding(true);
      localStorage.setItem('nestio_onboarding_seen', 'true');
    }
  }, []);

  // Theme Class Toggle
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    saveToStorage(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  // Persist State Updates
  useEffect(() => { saveToStorage(STORAGE_KEYS.PROPERTIES, properties); }, [properties]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.ROOMMATES, roommates); }, [roommates]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.FAVORITE_PROPERTIES, favoritePropertyIds); }, [favoritePropertyIds]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.FAVORITE_ROOMMATES, favoriteRoommateIds); }, [favoriteRoommateIds]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.BOOKINGS, bookings); }, [bookings]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.CHATS, chats); }, [chats]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.MESSAGES, messages); }, [messages]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.NOTIFICATIONS, notifications); }, [notifications]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.CURRENT_USER, currentUser); }, [currentUser]);

  // Favorite Handlers
  const toggleFavoriteProperty = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavoritePropertyIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleFavoriteRoommate = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavoriteRoommateIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  // Chat Actions
  const handleStartChatWithHost = (property: PropertyListing) => {
    setSelectedProperty(null);
    let existing = chats.find((c) => c.participantId === property.hostId);
    if (!existing) {
      const newChat: ChatConversation = {
        id: `chat_${Date.now()}`,
        participantId: property.hostId,
        participantName: property.hostName,
        participantAvatar: property.hostAvatar,
        participantRole: 'Landlord',
        lastMessage: `Inquiring about ${property.title}`,
        lastMessageTime: 'Just now',
        unreadCount: 0,
        propertyId: property.id,
        propertyTitle: property.title,
      };
      setChats((prev) => [newChat, ...prev]);
      setMessages((prev) => ({
        ...prev,
        [newChat.id]: [
          {
            id: `msg_${Date.now()}`,
            conversationId: newChat.id,
            senderId: currentUser.id,
            senderName: currentUser.name,
            senderAvatar: currentUser.avatar,
            text: `Hi ${property.hostName}! I am interested in your listing: "${property.title}". Is it available?`,
            timestamp: 'Just now',
            isRead: true,
          }
        ]
      }));
    }
    setActiveTab('chat');
  };

  const handleStartChatWithRoommate = (roommate: RoommateProfile) => {
    setSelectedRoommate(null);
    let existing = chats.find((c) => c.participantId === roommate.userId || c.participantName === roommate.name);
    if (!existing) {
      const newChat: ChatConversation = {
        id: `chat_${Date.now()}`,
        participantId: roommate.userId,
        participantName: roommate.name,
        participantAvatar: roommate.avatar,
        participantRole: 'Student Roommate',
        lastMessage: 'Let\'s connect about housing!',
        lastMessageTime: 'Just now',
        unreadCount: 0,
      };
      setChats((prev) => [newChat, ...prev]);
      setMessages((prev) => ({
        ...prev,
        [newChat.id]: [
          {
            id: `msg_${Date.now()}`,
            conversationId: newChat.id,
            senderId: currentUser.id,
            senderName: currentUser.name,
            senderAvatar: currentUser.avatar,
            text: `Hi ${roommate.name}! Saw your roommate profile on Nestio with a ${roommate.compatibilityScore}% match. Are you looking for flats near ${roommate.university}?`,
            timestamp: 'Just now',
            isRead: true,
          }
        ]
      }));
    }
    setActiveTab('chat');
  };

  const handleSendMessage = (conversationId: string, text: string, imageUrl?: string) => {
    const newMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      conversationId,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderAvatar: currentUser.avatar,
      text,
      imageUrl,
      timestamp: 'Just now',
      isRead: true,
    };

    setMessages((prev) => ({
      ...prev,
      [conversationId]: [...(prev[conversationId] || []), newMsg]
    }));

    setChats((prev) =>
      prev.map((c) =>
        c.id === conversationId
          ? { ...c, lastMessage: text || 'Photo attached', lastMessageTime: 'Just now' }
          : c
      )
    );
  };

  // Booking Submit
  const handleSubmitBooking = (
    property: PropertyListing,
    type: 'visit' | 'rental',
    moveInDate: string,
    leaseMonths: number,
    message: string,
    tourDateTime?: string
  ) => {
    const newBooking: BookingRequest = {
      id: `book_${Date.now()}`,
      propertyId: property.id,
      propertyTitle: property.title,
      propertyImage: property.photos[0],
      propertyCity: property.city,
      studentId: currentUser.id,
      studentName: currentUser.name,
      studentEmail: currentUser.email,
      studentAvatar: currentUser.avatar,
      hostId: property.hostId,
      moveInDate,
      leaseDurationMonths: leaseMonths,
      status: type === 'visit' ? 'tour_scheduled' : 'pending',
      requestType: type,
      message,
      tourDateTime,
      createdAt: new Date().toISOString().split('T')[0],
    };

    setBookings((prev) => [newBooking, ...prev]);

    // Send Notification
    const notif: AppNotification = {
      id: `notif_${Date.now()}`,
      userId: currentUser.id,
      title: type === 'visit' ? 'Tour Scheduled' : 'Rental Request Submitted',
      message: `Your request for ${property.title} was submitted to ${property.hostName}.`,
      type: 'booking',
      read: false,
      timestamp: 'Just now',
      linkTab: 'dashboard',
    };
    setNotifications((prev) => [notif, ...prev]);
  };

  // Landlord Actions
  const handleAddProperty = (newProp: Partial<PropertyListing>) => {
    const fullProp: PropertyListing = {
      id: `prop_${Date.now()}`,
      title: newProp.title || 'Student Apartment',
      category: newProp.category || 'Apartments',
      description: 'Modern student accommodation.',
      rent: newProp.rent || 1200,
      currency: '$',
      deposit: newProp.rent || 1200,
      city: newProp.city || 'Boston / Cambridge',
      address: newProp.address || 'Campus Street',
      lat: 42.3744,
      lng: -71.1232,
      universityName: newProp.universityName || 'Harvard University',
      universityDistanceKm: 0.4,
      universityWalkTimeMin: 5,
      bedrooms: newProp.bedrooms || 1,
      bathrooms: newProp.bathrooms || 1,
      sqft: 500,
      availableDate: '2026-09-01',
      photos: newProp.photos || ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80'],
      amenities: ['Wi-Fi', 'Kitchen', 'Laundry', 'Desk'],
      rules: { smoking: false, pets: false, guests: true },
      hostId: currentUser.id,
      hostName: currentUser.name,
      hostAvatar: currentUser.avatar,
      hostVerified: true,
      hostRating: 5.0,
      ratingsCount: 1,
      isApproved: true,
    };

    setProperties((prev) => [fullProp, ...prev]);
  };

  const handleUpdateBookingStatus = (bookingId: string, status: 'accepted' | 'rejected' | 'tour_scheduled') => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
    );
  };

  const handleApproveLandlord = (userId: string) => {
    setAllUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, verifiedLandlord: true } : u))
    );
  };

  const handleDeleteListing = (propId: string) => {
    setProperties((prev) => prev.filter((p) => p.id !== propId));
  };

  // Verification
  const handleVerifyStudent = (email: string) => {
    const updatedUser = { ...currentUser, verifiedStudent: true, email };
    setCurrentUser(updatedUser);
    setAllUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updatedUser : u)));
  };

  const handleVerifyLandlord = () => {
    const updatedUser = { ...currentUser, verifiedLandlord: true };
    setCurrentUser(updatedUser);
    setAllUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updatedUser : u)));
  };

  // Unread badge counts
  const unreadMessagesCount = chats.reduce((acc, c) => acc + c.unreadCount, 0);
  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  return (
    <div className={`min-h-screen transition-colors duration-200 ${theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* Phone Frame Simulator Container OR Desktop Fluid Layout */}
      <div className={isMobileFrame ? 'max-w-[420px] mx-auto my-6 border-[10px] border-slate-800 rounded-[48px] shadow-2xl overflow-hidden bg-white dark:bg-slate-900 min-h-[850px] relative' : 'w-full'}>
        
        {/* Top App Bar */}
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          currentUser={currentUser}
          setCurrentUser={setCurrentUser}
          allUsers={allUsers}
          notifications={notifications}
          onOpenNotifications={() => setShowNotifications(true)}
          theme={theme}
          toggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          onOpenAuth={() => setShowAuthModal(true)}
          onOpenVerification={() => setShowVerificationModal(true)}
          isMobileFrame={isMobileFrame}
          setIsMobileFrame={setIsMobileFrame}
          unreadMessagesCount={unreadMessagesCount}
          unreadNotificationsCount={unreadNotificationsCount}
        />

        {/* Main Content Router View */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          
          {activeTab === 'explore' && (
            <HomeScreen
              properties={properties}
              roommates={roommates}
              favoritePropertyIds={favoritePropertyIds}
              onToggleFavoriteProperty={toggleFavoriteProperty}
              onSelectProperty={(p) => setSelectedProperty(p)}
              onSelectRoommate={(r) => setSelectedRoommate(r)}
              onSwitchTab={setActiveTab}
            />
          )}

          {activeTab === 'roommates' && (
            <RoommateFinder
              roommates={roommates}
              favoriteRoommateIds={favoriteRoommateIds}
              currentUser={currentUser}
              onToggleFavoriteRoommate={toggleFavoriteRoommate}
              onSelectRoommate={(r) => setSelectedRoommate(r)}
              onStartChatWithRoommate={handleStartChatWithRoommate}
              onCreateProfile={() => setShowVerificationModal(true)}
            />
          )}

          {activeTab === 'map' && (
            <MapView
              properties={properties}
              favoritePropertyIds={favoritePropertyIds}
              onToggleFavoriteProperty={toggleFavoriteProperty}
              onSelectProperty={(p) => setSelectedProperty(p)}
            />
          )}

          {activeTab === 'favorites' && (
            <FavoritesView
              properties={properties}
              roommates={roommates}
              favoritePropertyIds={favoritePropertyIds}
              favoriteRoommateIds={favoriteRoommateIds}
              onToggleFavoriteProperty={toggleFavoriteProperty}
              onToggleFavoriteRoommate={toggleFavoriteRoommate}
              onSelectProperty={(p) => setSelectedProperty(p)}
              onSelectRoommate={(r) => setSelectedRoommate(r)}
              onSwitchTab={setActiveTab}
            />
          )}

          {activeTab === 'chat' && (
            <ChatView
              conversations={chats}
              messages={messages}
              currentUser={currentUser}
              properties={properties}
              onSendMessage={handleSendMessage}
              onSelectProperty={(p) => setSelectedProperty(p)}
            />
          )}

          {activeTab === 'dashboard' && (
            <DashboardView
              currentUser={currentUser}
              properties={properties}
              bookings={bookings}
              allUsers={allUsers}
              favoritePropertyIds={favoritePropertyIds}
              favoriteRoommateIds={favoriteRoommateIds}
              onAddProperty={handleAddProperty}
              onUpdateBookingStatus={handleUpdateBookingStatus}
              onApproveLandlord={handleApproveLandlord}
              onDeleteListing={handleDeleteListing}
              onSwitchTab={setActiveTab}
              onOpenVerification={() => setShowVerificationModal(true)}
            />
          )}

        </main>
      </div>

      {/* MODALS */}
      {selectedProperty && (
        <PropertyDetailModal
          property={selectedProperty}
          reviews={reviews}
          isFavorite={favoritePropertyIds.includes(selectedProperty.id)}
          onToggleFavorite={toggleFavoriteProperty}
          onClose={() => setSelectedProperty(null)}
          onOpenBooking={(prop, type) => {
            setBookingProperty(prop);
            setBookingType(type);
            setSelectedProperty(null);
          }}
          onStartChat={handleStartChatWithHost}
        />
      )}

      {selectedRoommate && (
        <RoommateDetailModal
          roommate={selectedRoommate}
          isFavorite={favoriteRoommateIds.includes(selectedRoommate.id)}
          onToggleFavorite={toggleFavoriteRoommate}
          onClose={() => setSelectedRoommate(null)}
          onStartChat={handleStartChatWithRoommate}
        />
      )}

      {bookingProperty && (
        <BookingModal
          property={bookingProperty}
          requestType={bookingType}
          currentUser={currentUser}
          onClose={() => setBookingProperty(null)}
          onSubmitBooking={handleSubmitBooking}
        />
      )}

      {showVerificationModal && (
        <VerificationModal
          currentUser={currentUser}
          onClose={() => setShowVerificationModal(false)}
          onVerifyStudent={handleVerifyStudent}
          onVerifyLandlord={handleVerifyLandlord}
        />
      )}

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onLoginSuccess={(name, email, role, university) => {
            const newUser: User = {
              id: `user_${Date.now()}`,
              name,
              email,
              avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
              role,
              verifiedStudent: email.includes('.edu') || email.includes('.ac.uk'),
              verifiedLandlord: role === 'landlord',
              university,
              joinedDate: new Date().toISOString().split('T')[0],
            };
            setCurrentUser(newUser);
            setAllUsers((prev) => [newUser, ...prev]);
          }}
        />
      )}

      {showOnboarding && (
        <OnboardingModal
          onClose={() => setShowOnboarding(false)}
          onSelectIntent={setActiveTab}
        />
      )}

      {showNotifications && (
        <NotificationDrawer
          notifications={notifications}
          onClose={() => setShowNotifications(false)}
          onMarkAllRead={() => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))}
          onNotificationClick={(notif) => {
            if (notif.linkTab) setActiveTab(notif.linkTab);
          }}
        />
      )}

    </div>
  );
}
