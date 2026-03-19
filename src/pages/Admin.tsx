import { useState } from 'react';
import { motion } from 'framer-motion';
import { useBookings } from '@/contexts/BookingContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { CalendarDays, CheckCircle, Clock, Trash2 } from 'lucide-react';

const Admin = () => {
  const { bookings, updateStatus, clearAll } = useBookings();
  const { t } = useLanguage();
  const [tab, setTab] = useState<'all' | 'active' | 'completed'>('all');

  const activeCount = bookings.filter(b => b.status === 'active').length;
  const completedCount = bookings.filter(b => b.status === 'completed').length;

  const serviceLabel = (key: string) => t(`services.${key}`) || key;

  const filtered = tab === 'all' ? bookings : bookings.filter(b => b.status === tab);

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-3xl font-bold uppercase tracking-wider"
        >
          <span className="metallic-text">Admin Dashboard</span>
        </motion.h1>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          {[
            { label: 'Total Bookings', value: bookings.length, icon: CalendarDays, color: 'text-primary' },
            { label: 'Active', value: activeCount, icon: Clock, color: 'text-yellow-500' },
            { label: 'Completed', value: completedCount, icon: CheckCircle, color: 'text-green-500' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card flex items-center gap-4 rounded-xl p-5"
            >
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
              <div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mb-6 flex flex-wrap items-center gap-3">
          {(['all', 'active', 'completed'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-md px-4 py-2 text-sm font-medium capitalize transition-all ${
                tab === t ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground hover:text-foreground'
              }`}
            >
              {t}
            </button>
          ))}
          <button
            onClick={clearAll}
            className="ml-auto flex items-center gap-1 rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive hover:bg-destructive/20"
          >
            <Trash2 className="h-4 w-4" /> Clear All
          </button>
        </div>

        {filtered.length === 0 ? (
          <div className="glass-card rounded-xl p-12 text-center text-muted-foreground">
            No bookings yet. New bookings from the booking page will appear here.
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((b, i) => (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card flex flex-col gap-3 rounded-xl p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1">
                  <p className="font-semibold text-foreground">{b.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {serviceLabel(b.service)} · {b.date} · {b.time}
                  </p>
                  <p className="text-sm text-muted-foreground">{b.phone} · {b.car}</p>
                  {b.notes && <p className="text-xs text-muted-foreground/70">{b.notes}</p>}
                </div>
                <div className="flex items-center gap-2">
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                    b.status === 'active' ? 'bg-yellow-500/10 text-yellow-500' : 'bg-green-500/10 text-green-500'
                  }`}>
                    {b.status}
                  </span>
                  {b.status === 'active' && (
                    <button
                      onClick={() => updateStatus(b.id, 'completed')}
                      className="rounded-md bg-green-500/10 px-3 py-1 text-xs font-medium text-green-500 hover:bg-green-500/20"
                    >
                      Complete
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
