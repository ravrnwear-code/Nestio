import React, { useState } from 'react';
import { 
  Building2, 
  Users, 
  DollarSign, 
  TrendingUp, 
  PlusCircle, 
  CheckCircle2, 
  XCircle, 
  ShieldCheck, 
  Clock, 
  Calendar, 
  FileText, 
  Eye, 
  Trash2, 
  Edit3, 
  Check, 
  Sparkles,
  AlertTriangle,
  UserCheck
} from 'lucide-react';
import { User, PropertyListing, BookingRequest, RoommateProfile } from '../types';

interface DashboardViewProps {
  currentUser: User;
  properties: PropertyListing[];
  bookings: BookingRequest[];
  allUsers: User[];
  favoritePropertyIds: string[];
  favoriteRoommateIds: string[];
  onAddProperty: (newProp: Partial<PropertyListing>) => void;
  onUpdateBookingStatus: (bookingId: string, status: 'accepted' | 'rejected' | 'tour_scheduled') => void;
  onApproveLandlord: (userId: string) => void;
  onDeleteListing: (propId: string) => void;
  onSwitchTab: (tab: string) => void;
  onOpenVerification: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  currentUser,
  properties,
  bookings,
  allUsers,
  favoritePropertyIds,
  favoriteRoommateIds,
  onAddProperty,
  onUpdateBookingStatus,
  onApproveLandlord,
  onDeleteListing,
  onSwitchTab,
  onOpenVerification,
}) => {
  const [showAddPropertyModal, setShowAddPropertyModal] = useState(false);

  // Add Property Form State
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'Apartments' | 'Rooms' | 'Shared Housing'>('Apartments');
  const [newRent, setNewRent] = useState(1200);
  const [newCity, setNewCity] = useState('Boston / Cambridge');
  const [newAddress, setNewAddress] = useState('');
  const [newUniversity, setNewUniversity] = useState('Harvard University');
  const [newWalkTime, setNewWalkTime] = useState(5);
  const [newBedrooms, setNewBedrooms] = useState(1);
  const [newBathrooms, setNewBathrooms] = useState(1);
  const [newDescription, setNewDescription] = useState('');
  const [newPhotoUrl, setNewPhotoUrl] = useState('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80');

  const landlordProperties = properties.filter((p) => p.hostId === currentUser.id || currentUser.role === 'admin');
  const landlordInquiries = bookings.filter((b) => b.hostId === currentUser.id || currentUser.role === 'admin');
  const studentBookings = bookings.filter((b) => b.studentId === currentUser.id);

  const handleCreateProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newAddress) return;

    onAddProperty({
      title: newTitle,
      category: newCategory,
      rent: Number(newRent),
      currency: '$',
      deposit: Number(newRent),
      city: newCity,
      address: newAddress,
      lat: 42.3744,
      lng: -71.1232,
      universityName: newUniversity,
      universityDistanceKm: 0.5,
      universityWalkTimeMin: Number(newWalkTime),
      bedrooms: Number(newBedrooms),
      bathrooms: Number(newBathrooms),
      sqft: 500,
      availableDate: '2026-09-01',
      photos: [newPhotoUrl],
      amenities: ['Wi-Fi', 'Kitchen', 'Laundry', 'Air Conditioning', 'Desk'],
      rules: { smoking: false, pets: false, guests: true },
      hostId: currentUser.id,
      hostName: currentUser.name,
      hostAvatar: currentUser.avatar,
      hostVerified: currentUser.verifiedLandlord,
      hostRating: 5.0,
      ratingsCount: 1,
      isApproved: true,
    });

    setShowAddPropertyModal(false);
    setNewTitle('');
    setNewAddress('');
    setNewDescription('');
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header Profile Section */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <img src={currentUser.avatar} alt={currentUser.name} className="w-16 h-16 rounded-full object-cover ring-4 ring-rose-500 shadow-md shrink-0" />
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h1 className="font-heading font-extrabold text-2xl">{currentUser.name}</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-extrabold uppercase">
                {currentUser.role}
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1">{currentUser.email} • Joined {currentUser.joinedDate}</p>
            {currentUser.verifiedStudent && (
              <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-bold mt-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> University Student Verified
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {currentUser.role === 'landlord' && (
            <button
              onClick={() => setShowAddPropertyModal(true)}
              className="px-5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-xs shadow-lg shadow-rose-500/30 transition-all cursor-pointer flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              <span>List New Property</span>
            </button>
          )}

          <button
            onClick={onOpenVerification}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-colors cursor-pointer flex items-center gap-2"
          >
            <UserCheck className="w-4 h-4 text-emerald-400" />
            <span>Verification Portal</span>
          </button>
        </div>
      </div>

      {/* STUDENT DASHBOARD VIEW */}
      {currentUser.role === 'student' && (
        <div className="space-y-8">
          
          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <p className="text-[10px] font-extrabold uppercase text-slate-400">Saved Listings</p>
              <p className="text-2xl font-extrabold text-rose-600 dark:text-rose-400 mt-1">{favoritePropertyIds.length}</p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <p className="text-[10px] font-extrabold uppercase text-slate-400">Saved Roommates</p>
              <p className="text-2xl font-extrabold text-amber-500 mt-1">{favoriteRoommateIds.length}</p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <p className="text-[10px] font-extrabold uppercase text-slate-400">Active Requests</p>
              <p className="text-2xl font-extrabold text-blue-500 mt-1">{studentBookings.length}</p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <p className="text-[10px] font-extrabold uppercase text-slate-400">Verification</p>
              <p className="text-xs font-bold text-emerald-500 mt-2 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" /> Active .edu
              </p>
            </div>
          </div>

          {/* Student Tour & Rental Requests Pipeline */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-rose-500" />
              My Tour & Rental Requests
            </h2>

            {studentBookings.length > 0 ? (
              <div className="space-y-3">
                {studentBookings.map((b) => (
                  <div key={b.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img src={b.propertyImage} className="w-14 h-14 rounded-xl object-cover" />
                      <div>
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white">{b.propertyTitle}</h4>
                        <p className="text-xs text-slate-500">{b.propertyCity} • Requested {b.createdAt}</p>
                        <p className="text-xs text-slate-600 dark:text-slate-300 italic mt-1">"{b.message}"</p>
                      </div>
                    </div>

                    <div className="shrink-0 text-right space-y-1">
                      <span className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase ${
                        b.status === 'accepted' || b.status === 'tour_scheduled'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : b.status === 'rejected'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}>
                        {b.status === 'tour_scheduled' ? 'Tour Scheduled' : b.status}
                      </span>
                      {b.tourDateTime && (
                        <p className="text-[11px] font-bold text-slate-500">{b.tourDateTime}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic">No active property visit or rental application requests.</p>
            )}
          </div>

        </div>
      )}

      {/* LANDLORD DASHBOARD VIEW */}
      {(currentUser.role === 'landlord' || currentUser.role === 'admin') && (
        <div className="space-y-8">
          
          {/* Analytics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <p className="text-xs font-bold text-slate-400">Active Listings</p>
              <p className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">{landlordProperties.length}</p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <p className="text-xs font-bold text-slate-400">Total Inquiries</p>
              <p className="text-3xl font-extrabold text-amber-500 mt-1">{landlordInquiries.length}</p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <p className="text-xs font-bold text-slate-400">Est. Monthly Revenue</p>
              <p className="text-3xl font-extrabold text-emerald-500 mt-1">
                ${landlordProperties.reduce((acc, curr) => acc + curr.rent, 0)}
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <p className="text-xs font-bold text-slate-400">Verification Status</p>
              <p className="text-xs font-bold text-emerald-500 mt-3 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" /> Verified Partner
              </p>
            </div>
          </div>

          {/* Manage Inquiries & Booking Requests */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-rose-500" />
              Tenant Tour & Rental Inquiries
            </h2>

            {landlordInquiries.length > 0 ? (
              <div className="space-y-3">
                {landlordInquiries.map((inq) => (
                  <div key={inq.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img src={inq.studentAvatar} className="w-12 h-12 rounded-full object-cover ring-2 ring-rose-500" />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm text-slate-900 dark:text-white">{inq.studentName}</h4>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                            {inq.requestType === 'visit' ? 'Tour Request' : 'Rental Application'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500">{inq.studentEmail} • Listing: {inq.propertyTitle}</p>
                        <p className="text-xs text-slate-600 dark:text-slate-300 italic mt-1">"{inq.message}"</p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateBookingStatus(inq.id, 'tour_scheduled')}
                        className="px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs cursor-pointer shadow"
                      >
                        Approve Tour
                      </button>
                      <button
                        onClick={() => onUpdateBookingStatus(inq.id, 'accepted')}
                        className="px-3.5 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs cursor-pointer shadow"
                      >
                        Accept Rental
                      </button>
                      <button
                        onClick={() => onUpdateBookingStatus(inq.id, 'rejected')}
                        className="px-3.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 font-bold text-xs cursor-pointer"
                      >
                        Decline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic">No inquiries received yet.</p>
            )}
          </div>

          {/* Manage My Listings Table */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">
                My Listed Properties
              </h2>
              <button
                onClick={() => setShowAddPropertyModal(true)}
                className="px-4 py-2 rounded-xl bg-rose-500 text-white font-bold text-xs flex items-center gap-1.5 hover:bg-rose-600 transition-colors cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" /> Add Listing
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {landlordProperties.map((p) => (
                <div key={p.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img src={p.photos[0]} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                    <div className="min-w-0">
                      <h4 className="font-bold text-xs text-slate-900 dark:text-white truncate">{p.title}</h4>
                      <p className="text-xs font-bold text-rose-600">${p.rent}/mo • {p.city}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => onDeleteListing(p.id)}
                    className="p-2 rounded-xl hover:bg-rose-100 dark:hover:bg-rose-950 text-rose-500 cursor-pointer shrink-0"
                    title="Remove listing"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ADMIN PANEL VIEW */}
      {currentUser.role === 'admin' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-emerald-500" />
            Admin Moderation & Users Table
          </h2>

          <div className="space-y-2">
            {allUsers.map((u) => (
              <div key={u.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img src={u.avatar} className="w-8 h-8 rounded-full object-cover" />
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{u.name} ({u.email})</p>
                    <p className="text-[10px] text-slate-400 capitalize">Role: {u.role}</p>
                  </div>
                </div>

                {!u.verifiedLandlord && u.role === 'landlord' && (
                  <button
                    onClick={() => onApproveLandlord(u.id)}
                    className="px-3 py-1 rounded-lg bg-emerald-500 text-white font-bold text-[10px] cursor-pointer"
                  >
                    Approve Landlord Verification
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add New Property Modal */}
      {showAddPropertyModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-xl rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
                Create New Student Property Listing
              </h3>
              <button onClick={() => setShowAddPropertyModal(false)} className="p-1 text-slate-400">✕</button>
            </div>

            <form onSubmit={handleCreateProperty} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-600 dark:text-slate-300">Listing Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Modern Studio near Harvard Square"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-600 dark:text-slate-300">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 mt-1"
                  >
                    <option value="Apartments">Apartments</option>
                    <option value="Rooms">Rooms</option>
                    <option value="Shared Housing">Shared Housing</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-600 dark:text-slate-300">Monthly Rent ($)</label>
                  <input
                    type="number"
                    value={newRent}
                    onChange={(e) => setNewRent(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 mt-1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-600 dark:text-slate-300">City</label>
                  <input
                    type="text"
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 mt-1"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-600 dark:text-slate-300">Street Address</label>
                  <input
                    type="text"
                    required
                    placeholder="123 Campus St"
                    value={newAddress}
                    onChange={(e) => setNewAddress(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 mt-1"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-600 dark:text-slate-300">Photo URL</label>
                <input
                  type="text"
                  value={newPhotoUrl}
                  onChange={(e) => setNewPhotoUrl(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 mt-1"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddPropertyModal(false)}
                  className="px-4 py-2 rounded-xl border font-bold text-slate-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-rose-500 text-white font-bold"
                >
                  Publish Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
