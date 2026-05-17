'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart3, Users, Car, Map, PhoneCall, TrendingUp, DollarSign, Calendar, Plus, 
  Trash2, Edit, Save, X, Search, Check, AlertCircle, Settings, Mail 
} from 'lucide-react';
import { vehicles as initialVehicles, Vehicle } from '@/data/vehicles';
import { packages as initialPackages, TourPackage } from '@/data/packages';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'Bookings' | 'Vehicles' | 'Packages' | 'Inquiries'>('Bookings');
  const [vehicles, setVehicles] = useState<Vehicle[]>(initialVehicles);
  const [packages, setPackages] = useState<TourPackage[]>(initialPackages);
  
  // Search state
  const [search, setSearch] = useState('');

  // Live CRUD States
  const [editingVehicleId, setEditingVehicleId] = useState<string | null>(null);
  const [editingPrice, setEditingPrice] = useState<number>(0);
  const [editingAvailability, setEditingAvailability] = useState<boolean>(true);

  const [editingPkgId, setEditingPkgId] = useState<string | null>(null);
  const [editingPkgPrice, setEditingPkgPrice] = useState<number>(0);

  // Mock Bookings list
  const [bookings, setBookings] = useState([
    { id: 'B101', name: 'Sophia Miller', vehicle: 'Toyota Land Cruiser Prado', dates: 'May 20 - May 27', status: 'Confirmed', price: 665 },
    { id: 'B102', name: 'David Kowalski', vehicle: 'Mercedes-Benz E-Class', dates: 'May 24 - May 26', status: 'Pending Approval', price: 240 },
    { id: 'B103', name: 'Elena Rostova', vehicle: 'Land Rover Defender Safari', dates: 'Jun 02 - Jun 08', status: 'Confirmed', price: 660 },
    { id: 'B104', name: 'Marc & Chloe', vehicle: 'Toyota KDH Super GL', dates: 'Jun 15 - Jun 22', status: 'Deposit Paid', price: 525 }
  ]);

  // Mock Inquiries
  const [inquiries, setInquiries] = useState([
    { id: 'Q301', name: 'Aiden Carter', email: 'aiden@mail.com', interest: 'Tour Packages', message: 'Planning 8 days honeymoon in Ella', status: 'New' },
    { id: 'Q302', name: 'Clara Oswald', email: 'clara@outlook.com', interest: 'Safari Bookings', message: 'Need 4x4 open roof Defender for Yala', status: 'Replied' }
  ]);

  // CRUD actions: Vehicles
  const saveVehicleEdits = (id: string) => {
    setVehicles(vehicles.map(v => v.id === id ? { ...v, pricePerDay: editingPrice, available: editingAvailability } : v));
    setEditingVehicleId(null);
  };

  const deleteVehicle = (id: string) => {
    if (confirm('Are you sure you want to remove this vehicle from fleet catalog?')) {
      setVehicles(vehicles.filter(v => v.id !== id));
    }
  };

  // CRUD actions: Packages
  const savePkgEdits = (id: string) => {
    setPackages(packages.map(p => p.id === id ? { ...p, price: editingPkgPrice } : p));
    setEditingPkgId(null);
  };

  const deletePackage = (id: string) => {
    if (confirm('Are you sure you want to delete this tour package?')) {
      setPackages(packages.filter(p => p.id !== id));
    }
  };

  // Booking updates
  const approveBooking = (id: string) => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status: 'Confirmed' } : b));
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col gap-10">
      
      {/* 1. DASHBOARD OVERVIEW HEADER BAR */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white rounded-3xl p-6.5 border border-slate-100 shadow-xs">
        <div className="flex items-center gap-3">
          <span className="h-10 w-10 rounded-xl bg-sky-100 flex items-center justify-center text-sky-500 shrink-0 border border-sky-200/30">
            <Settings className="w-5.5 h-5.5 animate-spin-slow" />
          </span>
          <div>
            <h1 className="font-heading font-extrabold text-xl sm:text-2xl text-navy-text">CeylonPremium Console</h1>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest">Admin Control Panel</span>
          </div>
        </div>

        {/* Live Metrics Tickers */}
        <div className="flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100/50 text-[10px] font-extrabold text-emerald-600 shadow-2xs">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>System Health: Operational</span>
        </div>
      </div>

      {/* 2. ANALYTICS CARD GRID (REVENUE, BOOKINGS COUNT) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Rev Counter */}
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Gross Revenue</span>
            <span className="h-8 w-8 bg-sky-50 rounded-lg flex items-center justify-center text-sky-500">
              <DollarSign className="w-4.5 h-4.5" />
            </span>
          </div>
          <span className="font-heading font-extrabold text-2xl text-navy-text mt-1">$4,850</span>
          <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-extrabold mt-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+14.2% Monthly</span>
          </div>
        </div>

        {/* Active bookings */}
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Active Bookings</span>
            <span className="h-8 w-8 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-500">
              <Calendar className="w-4.5 h-4.5" />
            </span>
          </div>
          <span className="font-heading font-extrabold text-2xl text-navy-text mt-1">{bookings.length}</span>
          <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold mt-1">
            <span>2 Pending Action</span>
          </div>
        </div>

        {/* Fleet Count */}
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Total Fleet</span>
            <span className="h-8 w-8 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-500">
              <Car className="w-4.5 h-4.5" />
            </span>
          </div>
          <span className="font-heading font-extrabold text-2xl text-navy-text mt-1">{vehicles.length}</span>
          <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-extrabold mt-1">
            <span>{vehicles.filter(v => v.available).length} Live Active</span>
          </div>
        </div>

        {/* Inquiries */}
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Direct Inquiries</span>
            <span className="h-8 w-8 bg-amber-50 rounded-lg flex items-center justify-center text-amber-500">
              <PhoneCall className="w-4.5 h-4.5" />
            </span>
          </div>
          <span className="font-heading font-extrabold text-2xl text-navy-text mt-1">{inquiries.length}</span>
          <div className="flex items-center gap-1 text-[10px] text-amber-600 font-extrabold mt-1">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Needs Reply</span>
          </div>
        </div>

      </div>

      {/* 3. SIDEBAR TABS & WORKSPACE PANEL */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Navigation Sidebar Drawer - 3 cols */}
        <div className="lg:col-span-3 bg-white rounded-3xl p-5 border border-slate-100 shadow-xs flex flex-col gap-1.5">
          <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest px-3 mb-2">Workspace</span>
          
          {(['Bookings', 'Vehicles', 'Packages', 'Inquiries'] as const).map((tab) => {
            const isActive = activeTab === tab;
            
            return (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setSearch('');
                }}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
                  isActive
                    ? 'bg-sky-50 text-ocean-blue'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-ocean-blue'
                }`}
              >
                <span>{tab} Directory</span>
                {isActive && <span className="h-2 w-2 rounded-full bg-sky-400" />}
              </button>
            );
          })}
        </div>

        {/* Central Workspace Canvas panel - 9 cols */}
        <div className="lg:col-span-9 bg-white rounded-3xl p-6.5 sm:p-8 border border-slate-100 shadow-xs flex flex-col gap-6">
          
          {/* Header & Search */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4.5 border-b border-slate-100">
            <h3 className="font-heading font-extrabold text-lg text-navy-text">
              Active {activeTab} Listing
            </h3>
            
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder={`Search ${activeTab.toLowerCase()}...`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-4 py-2 pl-9 rounded-xl border border-slate-200 focus:border-sky-300 focus:outline-hidden text-xs font-semibold text-slate-800"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Directory Content views */}
          <div className="overflow-x-auto">
            <AnimatePresence mode="wait">
              
              {/* BOOKINGS TABLE */}
              {activeTab === 'Bookings' && (
                <motion.table
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full text-left text-xs font-semibold text-slate-500 border-collapse"
                >
                  <thead>
                    <tr className="border-b border-slate-100 text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">
                      <th className="pb-3.5">ID</th>
                      <th className="pb-3.5">Guest</th>
                      <th className="pb-3.5">Vehicle Choice</th>
                      <th className="pb-3.5">Dates</th>
                      <th className="pb-3.5">Price</th>
                      <th className="pb-3.5">Status</th>
                      <th className="pb-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings
                      .filter(b => b.name.toLowerCase().includes(search.toLowerCase()))
                      .map((book) => (
                        <tr key={book.id} className="border-b border-slate-100/50 hover:bg-slate-50/50 transition-colors">
                          <td className="py-4 font-bold text-slate-900">{book.id}</td>
                          <td className="py-4 text-slate-800 font-bold">{book.name}</td>
                          <td className="py-4">{book.vehicle}</td>
                          <td className="py-4">{book.dates}</td>
                          <td className="py-4 font-extrabold text-slate-800">${book.price}</td>
                          <td className="py-4">
                            <span className={`px-2.5 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-wide border ${
                              book.status === 'Confirmed'
                                ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                                : book.status === 'Deposit Paid'
                                ? 'bg-sky-50 text-sky-600 border-sky-100'
                                : 'bg-amber-50 text-amber-600 border-amber-100 animate-pulse'
                            }`}>
                              {book.status}
                            </span>
                          </td>
                          <td className="py-4 text-right">
                            {book.status === 'Pending Approval' ? (
                              <button
                                onClick={() => approveBooking(book.id)}
                                className="px-3 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-400 text-sky-500 hover:text-white font-extrabold text-[10px] transition-colors border border-sky-100 hover:border-sky-400 flex items-center gap-1 ml-auto"
                              >
                                <Check className="w-3.5 h-3.5" /> Approve
                              </button>
                            ) : (
                              <span className="text-[10px] font-bold text-slate-400 italic">No Action</span>
                            )}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </motion.table>
              )}

              {/* VEHICLES CRUD LIST */}
              {activeTab === 'Vehicles' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-4"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] text-slate-400 font-bold">Catalog Management ({vehicles.length} total)</span>
                    <button className="inline-flex items-center gap-1.5 bg-linear-to-r from-sky-400 to-ocean-blue text-white px-3.5 py-2 rounded-xl text-xs font-bold shadow-xs hover:shadow-md cursor-pointer">
                      <Plus className="w-4 h-4" /> Add Vehicle
                    </button>
                  </div>

                  <table className="w-full text-left text-xs font-semibold text-slate-500 border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">
                        <th className="pb-3.5">Vehicle</th>
                        <th className="pb-3.5">Category</th>
                        <th className="pb-3.5">Specs</th>
                        <th className="pb-3.5">Daily rate</th>
                        <th className="pb-3.5">Live Availability</th>
                        <th className="pb-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {vehicles
                        .filter(v => v.name.toLowerCase().includes(search.toLowerCase()))
                        .map((v) => {
                          const isEditing = editingVehicleId === v.id;
                          
                          return (
                            <tr key={v.id} className="border-b border-slate-100/50 hover:bg-slate-50/50 transition-colors">
                              <td className="py-4">
                                <div className="flex items-center gap-3">
                                  <img src={v.image} alt={v.name} className="h-10 w-16 object-cover rounded-md border border-slate-100" />
                                  <span className="font-extrabold text-slate-900">{v.name}</span>
                                </div>
                              </td>
                              <td className="py-4 font-bold">{v.type}</td>
                              <td className="py-4 text-slate-400">{v.seats} Seats • {v.transmission}</td>
                              <td className="py-4">
                                {isEditing ? (
                                  <input
                                    type="number"
                                    value={editingPrice}
                                    onChange={(e) => setEditingPrice(Number(e.target.value))}
                                    className="w-18 px-2 py-1 rounded-md border border-slate-300 text-slate-800 text-xs font-bold"
                                  />
                                ) : (
                                  <span className="font-extrabold text-slate-850">${v.pricePerDay}/day</span>
                                )}
                              </td>
                              <td className="py-4">
                                {isEditing ? (
                                  <select
                                    value={editingAvailability ? 'true' : 'false'}
                                    onChange={(e) => setEditingAvailability(e.target.value === 'true')}
                                    className="px-2 py-1 rounded-md border border-slate-300 text-slate-800 text-xs font-bold"
                                  >
                                    <option value="true">Available</option>
                                    <option value="false">Booked Out</option>
                                  </select>
                                ) : (
                                  <span className={`px-2.5 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-wide border ${
                                    v.available
                                      ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                                      : 'bg-slate-100 text-slate-500 border-slate-200/50'
                                  }`}>
                                    {v.available ? 'Available' : 'Booked Out'}
                                  </span>
                                )}
                              </td>
                              <td className="py-4 text-right">
                                <div className="flex items-center gap-2 justify-end">
                                  {isEditing ? (
                                    <>
                                      <button
                                        onClick={() => saveVehicleEdits(v.id)}
                                        className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-400 text-emerald-500 hover:text-white border border-emerald-100 transition-colors"
                                      >
                                        <Save className="w-4 h-4" />
                                      </button>
                                      <button
                                        onClick={() => setEditingVehicleId(null)}
                                        className="p-1.5 rounded-lg bg-slate-50 hover:bg-slate-200 text-slate-400 transition-colors"
                                      >
                                        <X className="w-4 h-4" />
                                      </button>
                                    </>
                                  ) : (
                                    <>
                                      <button
                                        onClick={() => {
                                          setEditingVehicleId(v.id);
                                          setEditingPrice(v.pricePerDay);
                                          setEditingAvailability(v.available);
                                        }}
                                        className="p-1.5 rounded-lg bg-sky-50 hover:bg-sky-400 text-sky-500 hover:text-white border border-sky-100 transition-colors"
                                      >
                                        <Edit className="w-4 h-4" />
                                      </button>
                                      <button
                                        onClick={() => deleteVehicle(v.id)}
                                        className="p-1.5 rounded-lg bg-red-50 hover:bg-red-400 text-red-500 hover:text-white border border-red-100 transition-colors"
                                      >
                                        <Trash2 className="w-4 h-4" />
                                      </button>
                                    </>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </motion.div>
              )}

              {/* PACKAGES CRUD LIST */}
              {activeTab === 'Packages' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-4"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] text-slate-400 font-bold">Tour Paths ({packages.length} active)</span>
                    <button className="inline-flex items-center gap-1.5 bg-linear-to-r from-sky-400 to-ocean-blue text-white px-3.5 py-2 rounded-xl text-xs font-bold shadow-xs hover:shadow-md cursor-pointer">
                      <Plus className="w-4 h-4" /> Add Package
                    </button>
                  </div>

                  <table className="w-full text-left text-xs font-semibold text-slate-500 border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">
                        <th className="pb-3.5">Tour Name</th>
                        <th className="pb-3.5">Category</th>
                        <th className="pb-3.5">Duration</th>
                        <th className="pb-3.5">Price</th>
                        <th className="pb-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {packages
                        .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
                        .map((pkg) => {
                          const isEditing = editingPkgId === pkg.id;
                          
                          return (
                            <tr key={pkg.id} className="border-b border-slate-100/50 hover:bg-slate-50/50 transition-colors">
                              <td className="py-4">
                                <div className="flex items-center gap-3">
                                  <img src={pkg.image} alt={pkg.name} className="h-10 w-16 object-cover rounded-md border border-slate-100" />
                                  <span className="font-extrabold text-slate-900">{pkg.name}</span>
                                </div>
                              </td>
                              <td className="py-4 font-bold">{pkg.type}</td>
                              <td className="py-4">{pkg.duration}</td>
                              <td className="py-4">
                                {isEditing ? (
                                  <input
                                    type="number"
                                    value={editingPkgPrice}
                                    onChange={(e) => setEditingPkgPrice(Number(e.target.value))}
                                    className="w-18 px-2 py-1 rounded-md border border-slate-300 text-slate-800 text-xs font-bold"
                                  />
                                ) : (
                                  <span className="font-extrabold text-slate-850">${pkg.price}</span>
                                )}
                              </td>
                              <td className="py-4 text-right">
                                <div className="flex items-center gap-2 justify-end">
                                  {isEditing ? (
                                    <>
                                      <button
                                        onClick={() => savePkgEdits(pkg.id)}
                                        className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-400 text-emerald-500 hover:text-white border border-emerald-100 transition-colors"
                                      >
                                        <Save className="w-4 h-4" />
                                      </button>
                                      <button
                                        onClick={() => setEditingPkgId(null)}
                                        className="p-1.5 rounded-lg bg-slate-50 hover:bg-slate-200 text-slate-400 transition-colors"
                                      >
                                        <X className="w-4 h-4" />
                                      </button>
                                    </>
                                  ) : (
                                    <>
                                      <button
                                        onClick={() => {
                                          setEditingPkgId(pkg.id);
                                          setEditingPkgPrice(pkg.price);
                                        }}
                                        className="p-1.5 rounded-lg bg-sky-50 hover:bg-sky-400 text-sky-500 hover:text-white border border-sky-100 transition-colors"
                                      >
                                        <Edit className="w-4 h-4" />
                                      </button>
                                      <button
                                        onClick={() => deletePackage(pkg.id)}
                                        className="p-1.5 rounded-lg bg-red-50 hover:bg-red-400 text-red-500 hover:text-white border border-red-100 transition-colors"
                                      >
                                        <Trash2 className="w-4 h-4" />
                                      </button>
                                    </>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </motion.div>
              )}

              {/* INQUIRIES LIST */}
              {activeTab === 'Inquiries' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-4"
                >
                  {inquiries.map((inq) => (
                    <div key={inq.id} className="bg-slate-50/50 rounded-2xl p-5 border border-slate-100 flex flex-col gap-3">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-heading font-extrabold text-navy-text text-sm">{inq.name}</span>
                          <span className="text-[10px] text-slate-400 font-bold">({inq.email})</span>
                        </div>
                        <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wide border ${
                          inq.status === 'New'
                            ? 'bg-amber-50 text-amber-600 border-amber-100 animate-pulse'
                            : 'bg-slate-100 text-slate-500 border-slate-200/50'
                        }`}>
                          {inq.status}
                        </span>
                      </div>
                      
                      <div className="bg-white/60 p-3.5 rounded-xl border border-slate-200/40 text-xs font-semibold text-slate-500 leading-relaxed">
                        <span className="text-[9px] font-extrabold uppercase tracking-wider text-sky-500 block mb-1">Inquiry Description</span>
                        "{inq.message}"
                      </div>

                      <div className="flex items-center justify-between text-xs font-semibold pt-1">
                        <span className="text-[10px] text-slate-400 font-bold uppercase bg-slate-100 px-2 py-0.5 rounded-md">
                          🧭 Interest: {inq.interest}
                        </span>
                        
                        <a
                          href={`mailto:${inq.email}?subject=CeylonPremium Inquiry Confirmation`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-ocean-blue hover:text-sky-500 transition-colors"
                        >
                          <Mail className="w-4 h-4" />
                          <span>Reply via Email</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>

      </div>

    </div>
  );
}
