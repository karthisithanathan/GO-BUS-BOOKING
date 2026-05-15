import { useState } from 'react';
import { GlassCard } from './GlassCard';
import { BackButton } from './BackButton';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { Camera, Mic, MapPin, Send, AlertCircle, Clock, CheckCircle, Image } from 'lucide-react';

interface ComplaintsScreenProps {
  onBack?: () => void;
  darkMode?: boolean;
}

export function ComplaintsScreen({ onBack, darkMode = true }: ComplaintsScreenProps = {}) {
  const [complaintType, setComplaintType] = useState('');

  const complaintTypes = [
    { id: 'pothole', label: 'Pothole', labelTa: 'குழி' },
    { id: 'water', label: 'Water Leakage', labelTa: 'தண்ணீர் கசிவு' },
    { id: 'garbage', label: 'Garbage', labelTa: 'குப்பை' },
    { id: 'streetlight', label: 'Street Light', labelTa: 'தெரு விளக்கு' },
    { id: 'drainage', label: 'Drainage', labelTa: 'வடிகால்' },
    { id: 'corruption', label: 'Corruption', labelTa: 'ஊழல்' },
    { id: 'other', label: 'Other', labelTa: 'மற்றவை' },
  ];

  const myComplaints = [
    {
      id: 'C12345',
      type: 'Pothole',
      location: 'Anna Salai, Chennai',
      status: 'In Progress',
      date: 'May 8, 2026',
      progress: 60,
      color: 'yellow',
    },
    {
      id: 'C12344',
      type: 'Water Leakage',
      location: 'T Nagar, Chennai',
      status: 'Resolved',
      date: 'May 5, 2026',
      progress: 100,
      color: 'green',
    },
    {
      id: 'C12343',
      type: 'Street Light',
      location: 'Adyar, Chennai',
      status: 'Assigned',
      date: 'May 7, 2026',
      progress: 30,
      color: 'blue',
    },
  ];

  const handleFileComplaint = async () => {
    const loadingToast = toast.loading('Creating complaint...');

    // Simulate complaint creation
    await new Promise(resolve => setTimeout(resolve, 1500));

    toast.dismiss(loadingToast);

    const complaintId = 'C' + Math.floor(Math.random() * 90000 + 10000);

    toast.success('Complaint Filed Successfully! 📸', {
      description: `Complaint ID: ${complaintId}\nStatus tracking enabled • SMS updates sent`,
      duration: 5000,
    });
  };

  return (
    <div className="pb-24 pt-4 sm:pt-6 px-3 sm:px-4 overflow-y-auto h-full">
      {onBack && <BackButton onBack={onBack} />}

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-white mb-1">Smart Complaints</h1>
        <p className="text-gray-400">ஸ்மார்ட் புகார் அமைப்பு | AI Auto-Routing</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-6"
      >
        <GlassCard
          onClick={handleFileComplaint}
          className="relative overflow-hidden bg-gradient-to-r from-purple-600/20 to-pink-600/20 cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-white mb-2">File New Complaint</h2>
              <p className="text-gray-400 mb-3" style={{ fontSize: '12px' }}>
                Photo • Video • Voice • Location
              </p>
              <div className="flex gap-2">
                <div className="w-8 h-8 rounded-lg bg-purple-600/30 flex items-center justify-center">
                  <Camera className="w-4 h-4 text-purple-400" />
                </div>
                <div className="w-8 h-8 rounded-lg bg-pink-600/30 flex items-center justify-center">
                  <Mic className="w-4 h-4 text-pink-400" />
                </div>
                <div className="w-8 h-8 rounded-lg bg-blue-600/30 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-blue-400" />
                </div>
              </div>
            </div>
            <Send className="w-12 h-12 text-purple-400" />
          </div>
        </GlassCard>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <h3 className="text-white mb-3">Quick Complaint Types</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {complaintTypes.map((type, idx) => (
            <GlassCard
              key={type.id}
              onClick={() => {
                setComplaintType(type.id);
                handleFileComplaint();
              }}
              className="cursor-pointer"
            >
              <h4 className="text-white mb-1">{type.label}</h4>
              <p className="text-gray-400" style={{ fontSize: '11px' }}>
                {type.labelTa}
              </p>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3 className="text-white mb-3">My Complaints</h3>
        <div className="space-y-3">
          {myComplaints.map((complaint, idx) => (
            <GlassCard key={complaint.id}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-white">{complaint.type}</h4>
                    <div
                      className={`px-2 py-1 rounded-full ${
                        complaint.color === 'green'
                          ? 'bg-green-500/20 text-green-400'
                          : complaint.color === 'yellow'
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : 'bg-blue-500/20 text-blue-400'
                      }`}
                      style={{ fontSize: '10px' }}
                    >
                      {complaint.status}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 mb-1">
                    <MapPin className="w-3 h-3" />
                    <span style={{ fontSize: '11px' }}>{complaint.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Clock className="w-3 h-3" />
                    <span style={{ fontSize: '11px' }}>
                      Filed: {complaint.date}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-white mb-1">#{complaint.id}</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400" style={{ fontSize: '11px' }}>
                    Progress
                  </span>
                  <span className="text-white" style={{ fontSize: '11px' }}>
                    {complaint.progress}%
                  </span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${complaint.progress}%` }}
                    transition={{ delay: 0.5 + idx * 0.1, duration: 0.5 }}
                    className={`h-full rounded-full ${
                      complaint.color === 'green'
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                        : complaint.color === 'yellow'
                        ? 'bg-gradient-to-r from-yellow-500 to-orange-500'
                        : 'bg-gradient-to-r from-blue-500 to-cyan-500'
                    }`}
                  />
                </div>
              </div>

              <button className="w-full mt-3 bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 rounded-lg text-white hover:shadow-lg transition-shadow" style={{ fontSize: '12px' }}>
                Track Live Status
              </button>
            </GlassCard>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
