import { useState } from 'react';
import { GlassCard } from './GlassCard';
import { BackButton } from './BackButton';
import { Modal } from './Modal';
import { motion } from 'motion/react';
import { ShoppingBag, MapPin, Package, Users, CheckCircle, Clock, Check } from 'lucide-react';

interface RationScreenProps {
  darkMode?: boolean;
  onBack?: () => void;
}

export function RationScreen({ onBack, darkMode = true }: RationScreenProps = {}) {
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [cardType, setCardType] = useState('');
  const [familyMembers, setFamilyMembers] = useState('');
  const [success, setSuccess] = useState(false);

  const myCard = {
    number: 'TN-CHN-123456',
    type: 'Priority Household',
    members: 4,
    status: 'Active',
    validTill: 'Dec 2026',
  };

  const monthlyQuota = [
    { item: 'Rice', quota: '20 kg', collected: '20 kg', status: 'Collected' },
    { item: 'Wheat', quota: '5 kg', collected: '0 kg', status: 'Pending' },
    { item: 'Sugar', quota: '2 kg', collected: '2 kg', status: 'Collected' },
    { item: 'Kerosene', quota: '3 L', collected: '0 L', status: 'Pending' },
  ];

  const nearbyShops = [
    { name: 'PDS Shop - Anna Nagar', distance: '0.8 km', stock: 'Available', timing: '9 AM - 5 PM' },
    { name: 'PDS Shop - Kilpauk', distance: '2.1 km', stock: 'Available', timing: '9 AM - 5 PM' },
  ];

  const handleApplyCard = () => {
    if (!cardType || !familyMembers) {
      alert('Please fill all fields');
      return;
    }
    setSuccess(true);
    setTimeout(() => {
      setShowApplyModal(false);
      setSuccess(false);
      const appId = 'RC' + Math.floor(Math.random() * 90000 + 10000);
      alert(`✅ Application Submitted!\n\nApplication ID: ${appId}\nCard Type: ${cardType}\nFamily Members: ${familyMembers}\n\n• Document verification pending\n• Inspection scheduled\n• Card issued in 15-30 days\n• SMS updates enabled`);
      setCardType('');
      setFamilyMembers('');
    }, 1500);
  };

  return (
    <div className="pb-24 pt-4 sm:pt-6 px-3 sm:px-4 overflow-y-auto h-full">
      {onBack && <BackButton onBack={onBack} />}

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-white mb-1">Ration Services</h1>
        <p className="text-gray-400">ரேஷன் சேவைகள் | PDS Tamil Nadu</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mb-6"
      >
        <GlassCard className="bg-gradient-to-r from-green-600/20 to-emerald-600/20">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-gray-400 mb-1" style={{ fontSize: '12px' }}>Ration Card Number</p>
              <h2 className="text-white mb-2">{myCard.number}</h2>
              <p className="text-gray-400" style={{ fontSize: '11px' }}>{myCard.type}</p>
            </div>
            <ShoppingBag className="w-12 h-12 text-green-400" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-gray-400 mb-1" style={{ fontSize: '11px' }}>Family Members</p>
              <p className="text-white">{myCard.members}</p>
            </div>
            <div>
              <p className="text-gray-400 mb-1" style={{ fontSize: '11px' }}>Valid Till</p>
              <p className="text-green-400">{myCard.validTill}</p>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <h3 className="text-white mb-3">May 2026 Quota</h3>
        <div className="space-y-3">
          {monthlyQuota.map((item, idx) => (
            <GlassCard key={idx}>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h4 className="text-white mb-1">{item.item}</h4>
                  <p className="text-gray-400" style={{ fontSize: '11px' }}>
                    Quota: {item.quota} • Collected: {item.collected}
                  </p>
                </div>
                <div className={`px-3 py-1 rounded-full ${
                  item.status === 'Collected' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                }`} style={{ fontSize: '10px' }}>
                  {item.status}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-6"
      >
        <h3 className="text-white mb-3">Nearby PDS Shops</h3>
        <div className="space-y-3">
          {nearbyShops.map((shop, idx) => (
            <GlassCard key={idx}>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="text-white mb-1">{shop.name}</h4>
                  <div className="flex items-center gap-2 text-gray-400 mb-1">
                    <MapPin className="w-3 h-3" />
                    <span style={{ fontSize: '11px' }}>{shop.distance}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Clock className="w-3 h-3" />
                    <span style={{ fontSize: '11px' }}>{shop.timing}</span>
                  </div>
                </div>
                <div className="bg-green-500/20 text-green-400 px-2 py-1 rounded-full" style={{ fontSize: '10px' }}>
                  {shop.stock}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3 className="text-white mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          <GlassCard onClick={() => setShowApplyModal(true)} className="cursor-pointer hover:bg-white/10 transition-colors">
            <Package className="w-8 h-8 text-purple-400 mb-2" />
            <h4 className="text-white mb-1" style={{ fontSize: '13px' }}>Apply New Card</h4>
            <p className="text-gray-400" style={{ fontSize: '10px' }}>New application</p>
          </GlassCard>

          <GlassCard className="cursor-pointer hover:bg-white/10 transition-colors">
            <Users className="w-8 h-8 text-blue-400 mb-2" />
            <h4 className="text-white mb-1" style={{ fontSize: '13px' }}>Update Members</h4>
            <p className="text-gray-400" style={{ fontSize: '10px' }}>Add/Remove</p>
          </GlassCard>

          <GlassCard className="cursor-pointer hover:bg-white/10 transition-colors">
            <MapPin className="w-8 h-8 text-green-400 mb-2" />
            <h4 className="text-white mb-1" style={{ fontSize: '13px' }}>Transfer Card</h4>
            <p className="text-gray-400" style={{ fontSize: '10px' }}>Change location</p>
          </GlassCard>

          <GlassCard className="cursor-pointer hover:bg-white/10 transition-colors">
            <CheckCircle className="w-8 h-8 text-yellow-400 mb-2" />
            <h4 className="text-white mb-1" style={{ fontSize: '13px' }}>Card Status</h4>
            <p className="text-gray-400" style={{ fontSize: '10px' }}>Check application</p>
          </GlassCard>
        </div>
      </motion.div>

      {/* Apply New Card Modal */}
      <Modal isOpen={showApplyModal} onClose={() => setShowApplyModal(false)} title="Apply for Ration Card">
        {!success ? (
          <div className="space-y-4">
            <div className="bg-green-600/20 border border-green-600/30 rounded-lg p-4">
              <div className="flex items-center gap-2 text-white mb-2">
                <ShoppingBag className="w-5 h-5 text-green-400" />
                <span className="font-medium">New Ration Card Application</span>
              </div>
            </div>

            <div>
              <label className="text-white mb-2 block">Card Type</label>
              <select
                value={cardType}
                onChange={(e) => setCardType(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500"
              >
                <option value="">Select card type</option>
                <option value="Antyodaya Anna Yojana">Antyodaya Anna Yojana</option>
                <option value="Priority Household">Priority Household</option>
                <option value="Non-Priority Household">Non-Priority Household</option>
              </select>
            </div>

            <div>
              <label className="text-white mb-2 block">Number of Family Members</label>
              <input
                type="number"
                value={familyMembers}
                onChange={(e) => setFamilyMembers(e.target.value)}
                placeholder="4"
                min="1"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-400 outline-none focus:border-purple-500"
              />
            </div>

            <div className="bg-blue-600/20 border border-blue-600/30 rounded-lg p-3">
              <p className="text-white mb-1" style={{ fontSize: '12px' }}>Required Documents:</p>
              <ul className="text-gray-400 space-y-1" style={{ fontSize: '11px' }}>
                <li>• Aadhaar card (all members)</li>
                <li>• Address proof</li>
                <li>• Income certificate</li>
                <li>• Family photo</li>
              </ul>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowApplyModal(false)}
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleApplyCard}
                className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg px-4 py-3 text-white hover:shadow-lg transition-shadow font-medium"
              >
                Submit Application
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <Check className="w-12 h-12 text-white" />
            </motion.div>
            <h3 className="text-white mb-2">Application Submitted!</h3>
            <p className="text-gray-400">Processing...</p>
          </div>
        )}
      </Modal>
    </div>
  );
}
