import { GlassCard } from './GlassCard';
import { BackButton } from './BackButton';
import { motion } from 'motion/react';
import { Wallet, TrendingUp, DollarSign, Gift, Zap, Droplet, Bus, GraduationCap, ArrowUpRight, ArrowDownLeft, CreditCard, Plus } from 'lucide-react';

interface WalletScreenProps {
  onBack?: () => void;
  darkMode?: boolean;
}

export function WalletScreen({ onBack, darkMode = true }: WalletScreenProps = {}) {
  const walletStats = [
    { icon: Wallet, label: 'Balance', value: '₹12,450', color: 'text-green-400' },
    { icon: Gift, label: 'Subsidies', value: '₹8,200', color: 'text-purple-400' },
    { icon: TrendingUp, label: 'This Month', value: '+₹3,500', color: 'text-blue-400' },
  ];

  const transactions = [
    { type: 'credit', title: 'Women Assistance - May', amount: '+₹1,500', date: 'May 1, 2026', icon: Gift, color: 'green' },
    { type: 'debit', title: 'EB Bill Payment', amount: '-₹1,234', date: 'Apr 28, 2026', icon: Zap, color: 'red' },
    { type: 'credit', title: 'Student Scholarship', amount: '+₹1,200', date: 'Apr 25, 2026', icon: GraduationCap, color: 'green' },
    { type: 'debit', title: 'Water Bill', amount: '-₹156', date: 'Apr 20, 2026', icon: Droplet, color: 'red' },
    { type: 'credit', title: 'Senior Citizen Pension', amount: '+₹2,000', date: 'Apr 15, 2026', icon: Gift, color: 'green' },
    { type: 'debit', title: 'Bus Pass Recharge', amount: '-₹500', date: 'Apr 10, 2026', icon: Bus, color: 'red' },
    { type: 'credit', title: 'Farmer Support Scheme', amount: '+₹3,500', date: 'Apr 5, 2026', icon: Gift, color: 'green' },
  ];

  const quickPay = [
    { icon: Zap, title: 'Electricity', color: 'from-yellow-600 to-orange-600' },
    { icon: Droplet, title: 'Water', color: 'from-blue-600 to-cyan-600' },
    { icon: Bus, title: 'Transport', color: 'from-indigo-600 to-purple-600' },
    { icon: GraduationCap, title: 'Fees', color: 'from-green-600 to-emerald-600' },
  ];

  const subsidiesReceived = [
    { name: 'Women Assistance Scheme', amount: '₹1,500', frequency: 'Monthly', status: 'Active' },
    { name: 'Student Scholarship', amount: '₹1,200', frequency: 'Monthly', status: 'Active' },
    { name: 'Senior Citizen Pension', amount: '₹2,000', frequency: 'Monthly', status: 'Active' },
    { name: 'Farmer Support Scheme', amount: '₹3,500', frequency: 'Quarterly', status: 'Active' },
  ];

  const handleQuickPay = (service: string) => {
    alert(`Pay ${service} Bill\n\nSelect:\n• Consumer Number\n• Bill Amount: Auto-fetched\n• Pay via: Wallet/UPI/Card\n• Instant receipt generation`);
  };

  const handleAddMoney = () => {
    alert(`Add Money to Wallet\n\nOptions:\n• UPI Transfer\n• Bank Account\n• Debit/Credit Card\n\nMin: ₹100 | Max: ₹10,000`);
  };

  return (
    <div className="pb-24 pt-4 sm:pt-6 px-3 sm:px-4 overflow-y-auto h-full">
      {onBack && <BackButton onBack={onBack} />}

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-white mb-1">TN Digital Wallet</h1>
        <p className="text-gray-400">தமிழ்நாடு டிஜிட்டல் பணப்பை | Future TN</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-6"
      >
        <GlassCard className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 via-pink-600/20 to-purple-600/30" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-gray-400 mb-1" style={{ fontSize: '12px' }}>
                  Total Balance
                </p>
                <h2 className="text-white">₹12,450</h2>
              </div>
              <button
                onClick={handleAddMoney}
                className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center hover:scale-110 transition-transform"
              >
                <Plus className="w-6 h-6 text-white" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-400 mb-1" style={{ fontSize: '11px' }}>
                  Account Number
                </p>
                <p className="text-white" style={{ fontSize: '13px' }}>
                  TN-9876-5432-1234
                </p>
              </div>
              <div>
                <p className="text-gray-400 mb-1" style={{ fontSize: '11px' }}>
                  Aadhaar Linked
                </p>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full" />
                  <p className="text-green-400" style={{ fontSize: '13px' }}>
                    Verified
                  </p>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {walletStats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + idx * 0.1 }}
            >
              <GlassCard>
                <Icon className={`w-5 h-5 ${stat.color} mb-2`} />
                <div className={`mb-1 ${stat.color}`} style={{ fontSize: '13px' }}>
                  {stat.value}
                </div>
                <div className="text-gray-400" style={{ fontSize: '10px' }}>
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
        transition={{ delay: 0.4 }}
        className="mb-6"
      >
        <h3 className="text-white mb-3">Quick Pay</h3>
        <div className="grid grid-cols-4 gap-3">
          {quickPay.map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={idx}
                onClick={() => handleQuickPay(item.title)}
                className="text-center"
              >
                <div className={`w-14 h-14 mx-auto mb-2 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-gray-400" style={{ fontSize: '10px' }}>
                  {item.title}
                </p>
              </button>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mb-6"
      >
        <h3 className="text-white mb-3">Active Subsidies</h3>
        <div className="space-y-3">
          {subsidiesReceived.map((subsidy, idx) => (
            <GlassCard key={idx}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="text-white mb-1">{subsidy.name}</h4>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-3 h-3 text-purple-400" />
                      <span className="text-purple-400" style={{ fontSize: '12px' }}>
                        {subsidy.amount}
                      </span>
                    </div>
                    <span className="text-gray-400" style={{ fontSize: '11px' }}>
                      {subsidy.frequency}
                    </span>
                  </div>
                </div>
                <div className="bg-green-500/20 text-green-400 px-2 py-1 rounded-full" style={{ fontSize: '10px' }}>
                  {subsidy.status}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <h3 className="text-white mb-3">Recent Transactions</h3>
        <div className="space-y-3">
          {transactions.map((txn, idx) => {
            const Icon = txn.icon;
            return (
              <GlassCard key={idx}>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${
                    txn.color === 'green' ? 'from-green-600/20 to-emerald-600/20' : 'from-red-600/20 to-pink-600/20'
                  } flex items-center justify-center`}>
                    {txn.type === 'credit' ? (
                      <ArrowDownLeft className={`w-5 h-5 ${txn.color === 'green' ? 'text-green-400' : 'text-red-400'}`} />
                    ) : (
                      <ArrowUpRight className={`w-5 h-5 ${txn.color === 'green' ? 'text-green-400' : 'text-red-400'}`} />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white mb-1" style={{ fontSize: '13px' }}>
                      {txn.title}
                    </h4>
                    <p className="text-gray-400" style={{ fontSize: '11px' }}>
                      {txn.date}
                    </p>
                  </div>
                  <div className={`${txn.color === 'green' ? 'text-green-400' : 'text-red-400'}`}>
                    {txn.amount}
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
