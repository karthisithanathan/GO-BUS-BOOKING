import { useState } from 'react';
import { GlassCard } from './GlassCard';
import { BackButton } from './BackButton';
import { Modal } from './Modal';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { Zap, Calendar, DollarSign, Download, CreditCard, AlertCircle, TrendingDown, Check, Loader2 } from 'lucide-react';

interface ElectricityScreenProps {
  darkMode?: boolean;
  onBack?: () => void;
}

export function ElectricityScreen({ onBack, darkMode = true }: ElectricityScreenProps = {}) {
  const [showPayment, setShowPayment] = useState(false);
  const [showOutage, setShowOutage] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('wallet');
  const [outageDetails, setOutageDetails] = useState('');
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const billHistory = [
    { month: 'May 2026', amount: 1234, units: 245, paid: false, dueDate: 'May 20' },
    { month: 'Apr 2026', amount: 1156, units: 230, paid: true, dueDate: 'Apr 20' },
    { month: 'Mar 2026', amount: 1289, units: 256, paid: true, dueDate: 'Mar 20' },
    { month: 'Feb 2026', amount: 1098, units: 218, paid: true, dueDate: 'Feb 20' },
  ];

  const handlePayment = async () => {
    setPaymentSuccess(true);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 1500));

    setShowPayment(false);
    setPaymentSuccess(false);

    const transactionId = 'TNE' + Math.floor(Math.random() * 1000000);

    toast.success('Payment Successful! ⚡', {
      description: `Transaction ID: ${transactionId}\nAmount: ₹1,234 paid via TN Digital Wallet`,
      duration: 5000,
    });
  };

  const handleReportOutage = async () => {
    if (!outageDetails.trim()) {
      toast.error('Please provide outage details');
      return;
    }

    const outageId = 'OUT' + Math.floor(Math.random() * 90000 + 10000);

    setShowOutage(false);
    setOutageDetails('');

    // Show loading toast
    const loadingToast = toast.loading('Reporting outage...');

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast.dismiss(loadingToast);

    toast.success('Power Outage Reported ⚡', {
      description: `Outage ID: ${outageId}\nField team notified • ETA: 2-4 hours`,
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
        <h1 className="text-white mb-1">Electricity Services</h1>
        <p className="text-gray-400">மின்சார சேவைகள் | TANGEDCO Portal</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mb-6"
      >
        <GlassCard className="relative overflow-hidden bg-gradient-to-r from-yellow-600/20 to-orange-600/20">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-gray-400 mb-1" style={{ fontSize: '12px' }}>
                Consumer Number
              </p>
              <h2 className="text-white mb-2">TN12345678</h2>
              <p className="text-gray-400" style={{ fontSize: '11px' }}>
                Karthick Kumar • Anna Nagar
              </p>
            </div>
            <Zap className="w-12 h-12 text-yellow-400" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-gray-400 mb-1" style={{ fontSize: '11px' }}>
                Current Bill
              </p>
              <p className="text-yellow-400 text-xl">₹1,234</p>
            </div>
            <div>
              <p className="text-gray-400 mb-1" style={{ fontSize: '11px' }}>
                Due Date
              </p>
              <p className="text-red-400">May 20, 2026</p>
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
        <h3 className="text-white mb-3">Current Bill Details</h3>
        <GlassCard>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Units Consumed</span>
              <span className="text-white">245 kWh</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Rate per Unit</span>
              <span className="text-white">₹5.03</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Energy Charges</span>
              <span className="text-white">₹1,232</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Fixed Charges</span>
              <span className="text-white">₹150</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Tax (CGST+SGST)</span>
              <span className="text-white">₹42</span>
            </div>
            <div className="h-px bg-white/10" />
            <div className="flex items-center justify-between">
              <span className="text-white">Total Amount</span>
              <span className="text-yellow-400 text-xl">₹1,234</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-4">
            <button
              onClick={() => setShowPayment(true)}
              className="bg-gradient-to-r from-green-600 to-emerald-600 px-4 py-3 rounded-lg text-white hover:shadow-lg transition-shadow font-medium"
            >
              Pay Now
            </button>
            <button className="bg-white/5 border border-white/10 px-4 py-3 rounded-lg text-white hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
              <Download className="w-4 h-4" />
              Download
            </button>
          </div>
        </GlassCard>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-6"
      >
        <h3 className="text-white mb-3">Bill History</h3>
        <div className="space-y-3">
          {billHistory.map((bill, idx) => (
            <GlassCard key={idx}>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <div className="text-white mb-1">{bill.month}</div>
                  <div className="text-gray-400" style={{ fontSize: '11px' }}>
                    {bill.units} kWh • Due: {bill.dueDate}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-white mb-1">₹{bill.amount}</div>
                  <div
                    className={`px-2 py-1 rounded-full ${
                      bill.paid ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                    }`}
                    style={{ fontSize: '10px' }}
                  >
                    {bill.paid ? '✓ Paid' : 'Pending'}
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
        transition={{ delay: 0.4 }}
      >
        <h3 className="text-white mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          <GlassCard
            onClick={() => setShowOutage(true)}
            className="cursor-pointer hover:bg-white/10 transition-colors"
          >
            <AlertCircle className="w-8 h-8 text-red-400 mb-2" />
            <h4 className="text-white mb-1" style={{ fontSize: '13px' }}>
              Report Outage
            </h4>
            <p className="text-gray-400" style={{ fontSize: '10px' }}>
              Power cut complaint
            </p>
          </GlassCard>

          <GlassCard className="cursor-pointer hover:bg-white/10 transition-colors">
            <TrendingDown className="w-8 h-8 text-blue-400 mb-2" />
            <h4 className="text-white mb-1" style={{ fontSize: '13px' }}>
              Usage Analytics
            </h4>
            <p className="text-gray-400" style={{ fontSize: '10px' }}>
              Track consumption
            </p>
          </GlassCard>

          <GlassCard className="cursor-pointer hover:bg-white/10 transition-colors">
            <CreditCard className="w-8 h-8 text-purple-400 mb-2" />
            <h4 className="text-white mb-1" style={{ fontSize: '13px' }}>
              Auto Pay
            </h4>
            <p className="text-gray-400" style={{ fontSize: '10px' }}>
              Set up autopay
            </p>
          </GlassCard>

          <GlassCard className="cursor-pointer hover:bg-white/10 transition-colors">
            <Calendar className="w-8 h-8 text-green-400 mb-2" />
            <h4 className="text-white mb-1" style={{ fontSize: '13px' }}>
              Bill Schedule
            </h4>
            <p className="text-gray-400" style={{ fontSize: '10px' }}>
              View cycle dates
            </p>
          </GlassCard>
        </div>
      </motion.div>

      {/* Payment Modal */}
      <Modal isOpen={showPayment} onClose={() => setShowPayment(false)} title="Pay Electricity Bill" darkMode={darkMode}>
        {!paymentSuccess ? (
          <div className="space-y-4">
            <div className="bg-yellow-600/20 border border-yellow-600/30 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400">Bill Amount</span>
                <span className="text-white text-2xl font-bold">₹1,234</span>
              </div>
              <div className="text-gray-400" style={{ fontSize: '11px' }}>
                Consumer: TN12345678 • Due: May 20, 2026
              </div>
            </div>

            <div>
              <label className="text-white mb-2 block">Payment Method</label>
              <div className="space-y-2">
                <label className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                  paymentMethod === 'wallet'
                    ? 'bg-purple-600/20 border-purple-500'
                    : 'bg-white/5 border-white/10'
                }`}>
                  <input
                    type="radio"
                    name="payment"
                    value="wallet"
                    checked={paymentMethod === 'wallet'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4"
                  />
                  <div className="flex-1">
                    <div className="text-white">TN Digital Wallet</div>
                    <div className="text-gray-400" style={{ fontSize: '11px' }}>
                      Balance: ₹12,450
                    </div>
                  </div>
                </label>

                <label className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                  paymentMethod === 'upi'
                    ? 'bg-purple-600/20 border-purple-500'
                    : 'bg-white/5 border-white/10'
                }`}>
                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={paymentMethod === 'upi'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4"
                  />
                  <div className="flex-1">
                    <div className="text-white">UPI</div>
                    <div className="text-gray-400" style={{ fontSize: '11px' }}>
                      PhonePe, GPay, Paytm
                    </div>
                  </div>
                </label>

                <label className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                  paymentMethod === 'card'
                    ? 'bg-purple-600/20 border-purple-500'
                    : 'bg-white/5 border-white/10'
                }`}>
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4"
                  />
                  <div className="flex-1">
                    <div className="text-white">Credit/Debit Card</div>
                    <div className="text-gray-400" style={{ fontSize: '11px' }}>
                      Visa, Mastercard, RuPay
                    </div>
                  </div>
                </label>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                onClick={() => setShowPayment(false)}
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handlePayment}
                className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg px-4 py-3 text-white hover:shadow-lg transition-shadow font-medium"
              >
                Pay ₹1,234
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
            <h3 className="text-white mb-2">Payment Successful!</h3>
            <p className="text-gray-400">Processing your payment...</p>
          </div>
        )}
      </Modal>

      {/* Report Outage Modal */}
      <Modal isOpen={showOutage} onClose={() => setShowOutage(false)} title="Report Power Outage" darkMode={darkMode}>
        <div className="space-y-4">
          <div className="bg-red-600/20 border border-red-600/30 rounded-lg p-4">
            <div className="flex items-center gap-2 text-white mb-2">
              <AlertCircle className="w-5 h-5 text-red-400" />
              <span className="font-medium">Power Outage</span>
            </div>
            <div className="text-gray-400" style={{ fontSize: '11px' }}>
              Location: Anna Nagar, Chennai (Auto-detected)
            </div>
          </div>

          <div>
            <label className="text-white mb-2 block">Describe the Issue</label>
            <textarea
              value={outageDetails}
              onChange={(e) => setOutageDetails(e.target.value)}
              placeholder="Complete power outage since 3 PM..."
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-400 outline-none focus:border-purple-500 h-24 resize-none"
            />
          </div>

          <div className="bg-blue-600/20 border border-blue-600/30 rounded-lg p-3">
            <p className="text-white mb-1" style={{ fontSize: '12px' }}>What happens next:</p>
            <ul className="text-gray-400 space-y-1" style={{ fontSize: '11px' }}>
              <li>• TANGEDCO field team notified</li>
              <li>• SMS updates on restoration</li>
              <li>• Expected time: 2-4 hours</li>
            </ul>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setShowOutage(false)}
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white hover:bg-white/10 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleReportOutage}
              className="flex-1 bg-gradient-to-r from-red-600 to-pink-600 rounded-lg px-4 py-3 text-white hover:shadow-lg transition-shadow"
            >
              Report Outage
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
