import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Booking {
  id: string;
  service: string;
  date: string;
  time: string;
  car: string;
  name: string;
  phone: string;
  notes: string;
  status: 'active' | 'completed';
  createdAt: string;
}

interface BookingContextType {
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, 'id' | 'status' | 'createdAt'>) => void;
  updateStatus: (id: string, status: 'active' | 'completed') => void;
  clearAll: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const stored = localStorage.getItem('vnv-bookings');
      return stored ? JSON.parse(stored) : [];
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('vnv-bookings', JSON.stringify(bookings));
  }, [bookings]);

  const addBooking = (data: Omit<Booking, 'id' | 'status' | 'createdAt'>) => {
    const newBooking: Booking = {
      ...data,
      id: crypto.randomUUID(),
      status: 'active',
      createdAt: new Date().toISOString(),
    };
    setBookings(prev => [newBooking, ...prev]);
  };

  const updateStatus = (id: string, status: 'active' | 'completed') => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
  };

  const clearAll = () => setBookings([]);

  return (
    <BookingContext.Provider value={{ bookings, addBooking, updateStatus, clearAll }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBookings = () => {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBookings must be used within BookingProvider');
  return ctx;
};
