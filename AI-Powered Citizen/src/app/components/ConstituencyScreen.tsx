import { useState } from 'react';
import { GlassCard } from './GlassCard';
import { BackButton } from './BackButton';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { Search, MapPin, TrendingUp, DollarSign, Construction, User, CheckCircle, ChevronRight, Star } from 'lucide-react';
import { constituencies } from '../data/constituencies';

interface ConstituencyScreenProps {
  onBack?: () => void;
  darkMode?: boolean;
}

export function ConstituencyScreen({ onBack, darkMode = true }: ConstituencyScreenProps = {}) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConstituencies = constituencies.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.mla.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleViewDetails = (constituencyName: string) => {
    toast.info(`${constituencyName} Development Report`, {
      description: 'Viewing projects, budget allocation, and public feedback',
      duration: 3000,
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
        <h1 className="text-white mb-1">234 Constituencies</h1>
        <p className="text-gray-400">தொகுதி மேம்பாடு கண்காணிப்பு | Transparency Dashboard</p>

        <div className="mt-4 backdrop-blur-xl bg-white/5 border border-white/10 rounded-full px-4 py-3 flex items-center gap-2">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search constituency, MLA, district..."
            className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none"
          />
        </div>
      </motion.div>

      <div className="mb-6">
        <GlassCard className="bg-gradient-to-r from-purple-600/20 to-pink-600/20">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-purple-400 mb-1">234</div>
              <div className="text-gray-400" style={{ fontSize: '11px' }}>
                Total
              </div>
            </div>
            <div>
              <div className="text-green-400 mb-1">1,247</div>
              <div className="text-gray-400" style={{ fontSize: '11px' }}>
                Projects
              </div>
            </div>
            <div>
              <div className="text-yellow-400 mb-1">₹3.8K Cr</div>
              <div className="text-gray-400" style={{ fontSize: '11px' }}>
                Budget
              </div>
            </div>
          </div>
        </GlassCard>
      </div>

      <div className="space-y-3">
        {filteredConstituencies.slice(0, 50).map((constituency, idx) => {
          const spendPercent = Math.round((constituency.spent / constituency.budget) * 100);
          return (
            <motion.div
              key={constituency.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.02 }}
            >
              <GlassCard>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-white mb-1">{constituency.name}</h3>
                    <div className="flex items-center gap-2 text-gray-400 mb-2">
                      <MapPin className="w-3 h-3" />
                      <span style={{ fontSize: '12px' }}>{constituency.district}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 mb-3">
                      <User className="w-3 h-3" />
                      <span style={{ fontSize: '12px' }}>MLA: {constituency.mla}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <DollarSign className="w-3 h-3 text-purple-400" />
                      <span className="text-purple-400" style={{ fontSize: '11px' }}>₹{constituency.budget}Cr</span>
                    </div>
                    <div className="text-gray-400" style={{ fontSize: '10px' }}>Budget</div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <TrendingUp className="w-3 h-3 text-green-400" />
                      <span className="text-green-400" style={{ fontSize: '11px' }}>₹{constituency.spent}Cr</span>
                    </div>
                    <div className="text-gray-400" style={{ fontSize: '10px' }}>Spent</div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <Construction className="w-3 h-3 text-blue-400" />
                      <span className="text-blue-400" style={{ fontSize: '11px' }}>{constituency.projects}</span>
                    </div>
                    <div className="text-gray-400" style={{ fontSize: '10px' }}>Projects</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400" style={{ fontSize: '11px' }}>Fund Utilization</span>
                    <span className="text-white" style={{ fontSize: '11px' }}>{spendPercent}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${spendPercent}%` }}
                      transition={{ delay: idx * 0.02 + 0.3, duration: 0.5 }}
                      className={`h-full rounded-full ${
                        spendPercent >= 80 ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                        spendPercent >= 60 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                        'bg-gradient-to-r from-red-500 to-pink-500'
                      }`}
                    />
                  </div>
                </div>

                <button
                  onClick={() => handleViewDetails(constituency.name)}
                  className="w-full mt-3 bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 rounded-lg text-white flex items-center justify-center gap-2 hover:shadow-lg transition-shadow"
                  style={{ fontSize: '12px' }}
                >
                  View Development Report
                  <ChevronRight className="w-4 h-4" />
                </button>
              </GlassCard>
            </motion.div>
          );
        })}

        {filteredConstituencies.length > 50 && (
          <GlassCard className="text-center">
            <p className="text-gray-400">
              Showing 50 of {filteredConstituencies.length} constituencies
            </p>
            <p className="text-gray-500 mt-1" style={{ fontSize: '12px' }}>
              Use search to find specific constituency
            </p>
          </GlassCard>
        )}

        {filteredConstituencies.length === 0 && (
          <GlassCard className="text-center">
            <p className="text-gray-400">No constituencies found</p>
          </GlassCard>
        )}
      </div>
    </div>
  );
}
