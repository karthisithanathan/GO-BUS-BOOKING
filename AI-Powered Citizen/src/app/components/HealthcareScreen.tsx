import { GlassCard } from './GlassCard';
import { BackButton } from './BackButton';
import { motion } from 'motion/react';
import { Heart, Calendar, Pill, Activity, MapPin, Phone, Clock, Users, Ambulance } from 'lucide-react';

interface HealthcareScreenProps {
  onBack?: () => void;
  darkMode?: boolean;
}

export function HealthcareScreen({ onBack, darkMode = true }: HealthcareScreenProps = {}) {
  const healthStats = [
    { icon: Activity, label: 'Health Score', value: '92/100', color: 'text-green-400' },
    { icon: Pill, label: 'Medications', value: '2 Active', color: 'text-blue-400' },
    { icon: Calendar, label: 'Next Visit', value: 'May 15', color: 'text-purple-400' },
    { icon: Heart, label: 'Insurance', value: '₹5L', color: 'text-red-400' },
  ];

  const upcomingAppointments = [
    { doctor: 'Dr. Rajesh Kumar', specialty: 'General Physician', hospital: 'GH Chennai', date: 'May 15, 2026', time: '10:00 AM', token: 'A12' },
    { doctor: 'Dr. Priya Sharma', specialty: 'Cardiologist', hospital: 'Stanley Medical College', date: 'May 20, 2026', time: '2:30 PM', token: 'B05' },
  ];

  const hospitals = [
    { name: 'Government General Hospital', distance: '2.3 km', queue: '45 mins', beds: '12 Available', emergency: true },
    { name: 'Stanley Medical College', distance: '3.8 km', queue: '30 mins', beds: '8 Available', emergency: true },
    { name: 'Rajiv Gandhi GH', distance: '5.1 km', queue: '60 mins', beds: '5 Available', emergency: true },
    { name: 'Kilpauk Medical College', distance: '4.2 km', queue: '40 mins', beds: '10 Available', emergency: true },
  ];

  const medicines = [
    { name: 'Metformin 500mg', dosage: '1 tablet daily', stock: '15 days left', reminder: '9:00 AM' },
    { name: 'Atorvastatin 10mg', dosage: '1 tablet at night', stock: '20 days left', reminder: '10:00 PM' },
  ];

  const services = [
    { icon: Users, title: 'Mobile Hospital Network', desc: 'Doorstep Health Check', status: 'Book Now' },
    { icon: Ambulance, title: '108 Ambulance', desc: '10-min Emergency Goal', status: 'Call Now' },
    { icon: Pill, title: 'Free Medicines', desc: 'Government Clinics', status: 'Locate' },
    { icon: Heart, title: 'Health Insurance', desc: 'Universal Coverage', status: 'View Details' },
  ];

  const handleBookAppointment = (hospital: string) => {
    alert(`Booking appointment at ${hospital}\n\nSelect:\n• Department: General/Cardiology/etc\n• Doctor: Available doctors list\n• Date & Time: Next available slots\n• Token will be generated instantly`);
  };

  const handleEmergency = (service: string) => {
    if (service === '108 Ambulance') {
      alert(`🚨 EMERGENCY CALL TO 108\n\nAmbulance dispatched!\n• Nearest ambulance: 2.3 km away\n• ETA: 8 minutes\n• Live tracking enabled\n• Emergency contacts notified`);
    }
  };

  return (
    <div className="pb-24 pt-4 sm:pt-6 px-3 sm:px-4 overflow-y-auto h-full">
      {onBack && <BackButton onBack={onBack} />}

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-white mb-1">Healthcare Portal</h1>
        <p className="text-gray-400">மருத்துவ சேவைகள் | Patient ID: TN987654</p>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        {healthStats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
            >
              <GlassCard>
                <Icon className={`w-5 h-5 ${stat.color} mb-2`} />
                <div className={`mb-1 ${stat.color}`}>{stat.value}</div>
                <div className="text-gray-400" style={{ fontSize: '11px' }}>
                  {stat.label}
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-6"
      >
        <h3 className="text-white mb-3">Upcoming Appointments</h3>
        <div className="space-y-3">
          {upcomingAppointments.map((apt, idx) => (
            <GlassCard key={idx} className="bg-gradient-to-r from-purple-600/10 to-pink-600/10">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="text-white mb-1">{apt.doctor}</h4>
                  <p className="text-purple-400 mb-2" style={{ fontSize: '12px' }}>
                    {apt.specialty}
                  </p>
                  <div className="flex items-center gap-2 text-gray-400 mb-1">
                    <MapPin className="w-3 h-3" />
                    <span style={{ fontSize: '11px' }}>{apt.hospital}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Calendar className="w-3 h-3" />
                    <span style={{ fontSize: '11px' }}>{apt.date} at {apt.time}</span>
                  </div>
                </div>
                <div className="bg-green-500/20 text-green-400 px-3 py-2 rounded-lg text-center">
                  <div style={{ fontSize: '10px' }}>Token</div>
                  <div className="font-bold">{apt.token}</div>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 px-3 py-2 rounded-lg text-white" style={{ fontSize: '11px' }}>
                  View Details
                </button>
                <button className="flex-1 bg-white/5 border border-white/10 px-3 py-2 rounded-lg text-white" style={{ fontSize: '11px' }}>
                  Reschedule
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mb-6"
      >
        <h3 className="text-white mb-3">Nearby Hospitals - Live Status</h3>
        <div className="space-y-3">
          {hospitals.map((hospital, idx) => (
            <GlassCard key={idx}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-white">{hospital.name}</h4>
                    {hospital.emergency && (
                      <div className="bg-red-500/20 text-red-400 px-2 py-1 rounded-full" style={{ fontSize: '9px' }}>
                        24/7
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 mb-1">
                    <MapPin className="w-3 h-3" />
                    <span style={{ fontSize: '11px' }}>{hospital.distance}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-yellow-400" />
                      <span className="text-yellow-400" style={{ fontSize: '11px' }}>
                        {hospital.queue}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Activity className="w-3 h-3 text-green-400" />
                      <span className="text-green-400" style={{ fontSize: '11px' }}>
                        {hospital.beds}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleBookAppointment(hospital.name)}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 px-3 py-2 rounded-lg text-white hover:shadow-lg transition-shadow"
                  style={{ fontSize: '11px' }}
                >
                  Book Appointment
                </button>
                <button
                  onClick={() => alert(`Calling ${hospital.name}...`)}
                  className="w-12 h-9 bg-green-500/20 border border-green-500/30 rounded-lg flex items-center justify-center hover:bg-green-500/30 transition-colors"
                >
                  <Phone className="w-4 h-4 text-green-400" />
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mb-6"
      >
        <h3 className="text-white mb-3">Active Medications</h3>
        <div className="space-y-3">
          {medicines.map((med, idx) => (
            <GlassCard key={idx}>
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h4 className="text-white mb-1">{med.name}</h4>
                  <p className="text-gray-400 mb-1" style={{ fontSize: '11px' }}>
                    {med.dosage}
                  </p>
                  <div className="flex items-center gap-2 text-blue-400">
                    <Clock className="w-3 h-3" />
                    <span style={{ fontSize: '11px' }}>Reminder: {med.reminder}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-yellow-400" style={{ fontSize: '11px' }}>
                    {med.stock}
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <h3 className="text-white mb-3">Health Services</h3>
        <div className="grid grid-cols-2 gap-3">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <GlassCard key={idx}>
                <Icon className="w-8 h-8 text-purple-400 mb-2" />
                <h4 className="text-white mb-1" style={{ fontSize: '12px' }}>
                  {service.title}
                </h4>
                <p className="text-gray-400 mb-3" style={{ fontSize: '10px' }}>
                  {service.desc}
                </p>
                <button
                  onClick={() => handleEmergency(service.title)}
                  className={`w-full px-2 py-2 rounded-lg text-white hover:shadow-lg transition-shadow ${
                    service.title === '108 Ambulance'
                      ? 'bg-gradient-to-r from-red-600 to-pink-600 animate-pulse'
                      : 'bg-gradient-to-r from-purple-600 to-pink-600'
                  }`}
                  style={{ fontSize: '10px' }}
                >
                  {service.status}
                </button>
              </GlassCard>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
