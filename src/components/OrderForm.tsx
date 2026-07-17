import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck, ChevronLeft, Upload, FileVideo, CheckCircle,
  AlertCircle, Phone, Mail, User, FileText, CreditCard, Palette, Video,
  Image, Layers, MonitorPlay, Sparkles, QrCode, ImagePlus
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { fileToBase64 } from '../hooks/usePortfolioStore';

const CATEGORIES_META = [
  { id: 'thumbnail', desc: 'YouTube & social media thumbnails', icon: Palette, color: 'from-blue-500 to-cyan-400' },
  { id: 'social', desc: 'Instagram & Facebook posts', icon: Image, color: 'from-purple-500 to-pink-500' },
  { id: 'video', desc: 'Cinematic edits & color grading', icon: Video, color: 'from-orange-500 to-red-500' },
  { id: 'brand', desc: 'Logos, style guides & visual systems', icon: Layers, color: 'from-emerald-500 to-teal-400' },
  { id: 'youtube', desc: 'Intros, outros & full videos', icon: MonitorPlay, color: 'from-red-500 to-rose-500' },
  { id: 'motion', desc: 'Animated graphics & effects', icon: Sparkles, color: 'from-indigo-500 to-purple-500' },
];

const POLICIES = [
  'All orders require at least 50% advance payment before work begins.',
  'Revisions: You get 2 free revisions per order. Additional revisions will be charged.',
  'Delivery timelines are estimates. Complex projects may require additional time.',
  'Uploaded files are kept confidential and deleted after project completion.',
  'Refund is available only if work has not started. No refund after delivery.',
  'By placing this order, you agree to our terms of service.',
];

// QR Payment only
const QR_IMAGE_URL = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=PAY_NOW_PIXELCRAFT';

type Step = 'policy' | 'category' | 'upload' | 'describe' | 'contact' | 'payment' | 'success';

const STEPS: { key: Step; label: string; num: number }[] = [
  { key: 'policy', label: 'Policy', num: 1 },
  { key: 'category', label: 'Category', num: 2 },
  { key: 'upload', label: 'Upload', num: 3 },
  { key: 'describe', label: 'Describe', num: 4 },
  { key: 'contact', label: 'Contact', num: 5 },
  { key: 'payment', label: 'Payment', num: 6 },
];

export default function OrderForm() {
  const { addOrder, settings } = useStore();

  const [step, setStep] = useState<Step>('policy');
  const [policyAccepted, setPolicyAccepted] = useState(false);
  const [category, setCategory] = useState('');
  const [fileData, setFileData] = useState<string>('');
  const [fileName, setFileName] = useState('');
  const [details, setDetails] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [budget, setBudget] = useState('');

  const CATEGORIES = CATEGORIES_META.map(meta => {
    const setting = settings.prices.find(p => p.id === meta.id);
    return {
      ...meta,
      label: setting?.label || meta.id,
      price: setting?.price || 'Quote'
    };
  });
  
  // Payment Proof States
  const [transactionId, setTransactionId] = useState('');
  const [paymentScreenshot, setPaymentScreenshot] = useState('');
  const [screenshotName, setScreenshotName] = useState('');
  
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const screenshotRef = useRef<HTMLInputElement>(null);

  const currentStepIdx = STEPS.findIndex((s) => s.key === step);

  const handleFile = async (file: File) => {
    if (file.size > 50 * 1024 * 1024) { setError('File too large. Max 50MB.'); return; }
    setFileName(file.name);
    if (file.type.startsWith('image/')) {
      setFileData(await fileToBase64(file));
    } else {
      setFileData(`[File: ${file.name} — ${(file.size / (1024 * 1024)).toFixed(1)}MB — ${file.type}]`);
    }
    setError('');
  };

  const handleScreenshot = async (file: File) => {
    if (!file.type.startsWith('image/')) { setError('Please upload an image file (JPG/PNG).'); return; }
    if (file.size > 5 * 1024 * 1024) { setError('Screenshot too large. Max 5MB.'); return; }
    setScreenshotName(file.name);
    setPaymentScreenshot(await fileToBase64(file));
    setError('');
  };

  const nextStep = () => {
    setError('');
    if (step === 'policy' && !policyAccepted) { setError('Please accept the policy to continue.'); return; }
    if (step === 'category' && !category) { setError('Please select a category.'); return; }
    if (step === 'describe' && !details.trim()) { setError('Please describe what you need.'); return; }
    if (step === 'contact') {
      if (!name.trim()) { setError('Please enter your name.'); return; }
      if (!email.trim() || !email.includes('@')) { setError('Please enter a valid email.'); return; }
      if (!phone.trim()) { setError('Please enter your phone number.'); return; }
    }
    if (step === 'payment') {
      if (!transactionId.trim()) { setError('Please enter the Transaction ID.'); return; }
      if (!paymentScreenshot) { setError('Please upload a screenshot of your payment.'); return; }
    }

    const idx = currentStepIdx;
    if (idx < STEPS.length - 1) {
      setStep(STEPS[idx + 1].key);
    } else {
      const selectedCat = CATEGORIES.find((c) => c.id === category);
      addOrder({
        clientName: name.trim(),
        clientEmail: email.trim(),
        clientPhone: phone.trim(),
        service: selectedCat?.label || category,
        category: selectedCat?.label || category,
        status: 'Pending',
        paymentStatus: 'Unverified',
        deadline: '',
        assignedTo: '',
        details: details.trim(),
        budget: budget.trim() || selectedCat?.price || '',
        paymentMethod: 'QR Code',
        transactionId: transactionId.trim(),
        paymentScreenshot: paymentScreenshot,
        fileAttachment: fileData,
        fileName,
        policyAccepted,
      });
      setStep('success');
    }
  };

  const prevStep = () => {
    const idx = currentStepIdx;
    if (idx > 0) setStep(STEPS[idx - 1].key);
    setError('');
  };

  const inp = "w-full px-4 py-3.5 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all";

  return (
    <section id="order" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-primary/3 rounded-full blur-[150px]" />
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-accent/3 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-6">
            <QrCode className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary-light">Fast Ordering System</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-text-primary">
            Quick <span className="gradient-text">Checkout</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-text-secondary text-lg">Send your requirements and secure your project with a simple scan.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Sidebar */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:col-span-2 space-y-4">
            <div className="gradient-border p-5">
              <p className="text-xs font-heading font-bold text-text-primary mb-4 uppercase tracking-widest">Order Progress</p>
              <div className="space-y-2">
                {STEPS.map((s, i) => (
                  <div key={s.key} className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                    i < currentStepIdx ? 'text-green-400' : i === currentStepIdx ? 'bg-primary/10 text-primary' : 'text-text-muted'
                  }`}>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 shrink-0 ${
                      i < currentStepIdx ? 'border-green-400 bg-green-400/20' : i === currentStepIdx ? 'border-primary bg-primary/20' : 'border-navy-600'
                    }`}>{i < currentStepIdx ? '✓' : s.num}</div>
                    <span className="text-xs font-medium">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl bg-primary/5 border border-primary/10 p-5">
              <div className="flex items-center gap-3 mb-3"><AlertCircle className="w-5 h-5 text-primary" /><p className="text-sm font-bold text-text-primary">Need Help?</p></div>
              <p className="text-xs text-text-secondary leading-relaxed">If you have any questions before placing your order, please reach out via the contact form below or email us directly.</p>
            </div>
          </motion.div>

          {/* Form Content */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:col-span-3">
            <div className="gradient-border p-6 sm:p-8 min-h-[500px]">
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>

                  {/* ── STEP 1: Policy ── */}
                  {step === 'policy' && (
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"><ShieldCheck className="w-5 h-5 text-primary" /></div><div><h3 className="text-lg font-heading font-bold text-text-primary">Our Workflow Policy</h3><p className="text-xs text-text-muted">Accept terms to start your order</p></div></div>
                      <div className="rounded-xl bg-navy-700/30 border border-navy-600/30 p-5 space-y-3">
                        {POLICIES.map((p, i) => (<div key={i} className="flex gap-3 text-sm text-text-secondary"><span className="text-primary font-bold text-[10px] mt-1">{i + 1}.</span><span>{p}</span></div>))}
                      </div>
                      <label className="flex items-start gap-3 cursor-pointer group pt-2"><input type="checkbox" checked={policyAccepted} onChange={(e) => setPolicyAccepted(e.target.checked)} className="mt-1 w-5 h-5 rounded border-2 border-navy-600 bg-navy-700/50 checked:bg-primary accent-primary" /><span className="text-sm text-text-secondary">I understand and accept all terms of service.</span></label>
                    </div>
                  )}

                  {/* ── STEP 2: Category ── */}
                  {step === 'category' && (
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"><Palette className="w-5 h-5 text-primary" /></div><div><h3 className="text-lg font-heading font-bold text-text-primary">Project Category</h3><p className="text-xs text-text-muted">Select the type of service you need</p></div></div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {CATEGORIES.map((cat) => (
                          <button key={cat.id} onClick={() => setCategory(cat.id)} className={`p-4 rounded-xl border-2 text-left transition-all ${category === cat.id ? 'border-primary bg-primary/10 shadow-lg' : 'border-navy-600/30 bg-navy-700/20 hover:border-navy-600/60'}`}>
                            <div className="flex items-center gap-3 mb-1"><div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${cat.color} flex items-center justify-center`}><cat.icon className="w-4 h-4 text-white" /></div><p className="text-sm font-semibold text-text-primary flex-1">{cat.label}</p>{category === cat.id && <CheckCircle className="w-4 h-4 text-primary" />}</div>
                            <p className="text-[11px] text-text-muted">{cat.desc}</p>
                            <p className="text-[11px] text-primary-light font-bold mt-2">{cat.price}</p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ── STEP 3: Upload ── */}
                  {step === 'upload' && (
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"><Upload className="w-5 h-5 text-primary" /></div><div><h3 className="text-lg font-heading font-bold text-text-primary">Upload Assets</h3><p className="text-xs text-text-muted">Videos, images, or instructions</p></div></div>
                      <div onClick={() => fileRef.current?.click()} className={`rounded-2xl border-2 border-dashed cursor-pointer py-12 text-center transition-all ${fileName ? 'border-green-500/50 bg-green-500/5' : 'border-navy-600/50 bg-navy-700/20 hover:border-primary/40'}`}>
                        {fileName ? (<div className="px-6"><FileVideo className="w-10 h-10 text-green-400 mx-auto mb-3" /><p className="text-sm font-semibold text-text-primary truncate">{fileName}</p><p className="text-xs text-green-400 mt-1">Attached successfully ✓</p></div>) : (
                          <div className="px-6"><Upload className="w-10 h-10 text-primary mx-auto mb-3" /><p className="text-sm font-semibold text-text-primary">Drag & drop or Click to browse</p><p className="text-xs text-text-muted mt-2">Video, Image, PSD, PDF • Max 50MB</p></div>
                        )}
                        <input ref={fileRef} type="file" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} className="hidden" />
                      </div>
                      <p className="text-xs text-text-muted text-center italic">Optional: You can also send files later via email.</p>
                    </div>
                  )}

                  {/* ── STEP 4: Describe ── */}
                  {step === 'describe' && (
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"><FileText className="w-5 h-5 text-primary" /></div><div><h3 className="text-lg font-heading font-bold text-text-primary">Project Details</h3><p className="text-xs text-text-muted">Be specific for better results</p></div></div>
                      <div><label className="block text-xs text-text-muted mb-2 uppercase tracking-widest">Description *</label><textarea value={details} onChange={(e) => setDetails(e.target.value)} rows={6} className={inp + ' resize-none'} placeholder="Style, colors, reference links, specific cuts, text to include, etc." /></div>
                      <div>
                        <label className="block text-xs text-text-muted mb-2 uppercase tracking-widest">Select Budget Range</label>
                        <select value={budget} onChange={(e) => setBudget(e.target.value)} className={inp + ' appearance-none'}>
                           <option value="">Select budget</option>
                           <option value="$25 - $100">$25 - $100</option>
                           <option value="$100 - $500">$100 - $500</option>
                           <option value="$500 - $1,000">$500 - $1,000</option>
                           <option value="$1,000+">$1,000+</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* ── STEP 5: Contact ── */}
                  {step === 'contact' && (
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"><User className="w-5 h-5 text-primary" /></div><div><h3 className="text-lg font-heading font-bold text-text-primary">Contact Details</h3><p className="text-xs text-text-muted">Where should we reach you?</p></div></div>
                      <div className="space-y-4">
                        <div><label className="block text-xs text-text-muted mb-2 uppercase tracking-widest">Full Name</label><div className="relative"><User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" /><input type="text" value={name} onChange={(e) => setName(e.target.value)} className={inp + ' pl-11'} placeholder="John Doe" /></div></div>
                        <div><label className="block text-xs text-text-muted mb-2 uppercase tracking-widest">Email Address</label><div className="relative"><Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inp + ' pl-11'} placeholder="john@example.com" /></div></div>
                        <div><label className="block text-xs text-text-muted mb-2 uppercase tracking-widest">Phone / WhatsApp</label><div className="relative"><Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" /><input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={inp + ' pl-11'} placeholder="+1 234 567 890" /></div></div>
                      </div>
                    </div>
                  )}

                  {/* ── STEP 6: Payment ── */}
                  {step === 'payment' && (
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"><CreditCard className="w-5 h-5 text-primary" /></div><div><h3 className="text-lg font-heading font-bold text-text-primary">Scan to Pay</h3><p className="text-xs text-text-muted">Pay 50% advance to confirm order</p></div></div>
                      
                      <div className="flex flex-col md:flex-row gap-6 items-center">
                        <div className="w-48 h-48 p-3 rounded-2xl bg-white shadow-xl shadow-primary/20 shrink-0"><img src={QR_IMAGE_URL} alt="Payment QR" className="w-full h-full" /></div>
                        <div className="flex-1 space-y-4 w-full">
                          <div><label className="block text-xs text-text-muted mb-2 uppercase tracking-widest">Transaction ID / Reference *</label><input type="text" value={transactionId} onChange={(e) => setTransactionId(e.target.value)} className={inp} placeholder="Enter your payment reference ID" /></div>
                          <div><label className="block text-xs text-text-muted mb-2 uppercase tracking-widest">Proof of Payment *</label>
                            <div onClick={() => screenshotRef.current?.click()} className={`p-3 rounded-xl border-2 border-dashed text-center cursor-pointer transition-all ${paymentScreenshot ? 'border-green-500/40 bg-green-500/5' : 'border-navy-600 bg-navy-700/30'}`}>
                              {paymentScreenshot ? (<div className="flex items-center gap-2 justify-center"><CheckCircle className="w-4 h-4 text-green-400" /><span className="text-xs text-text-primary truncate max-w-[150px]">{screenshotName}</span></div>) : (<div className="flex items-center gap-2 justify-center"><ImagePlus className="w-4 h-4 text-primary" /><span className="text-xs text-text-muted">Upload screenshot</span></div>)}
                              <input ref={screenshotRef} type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleScreenshot(f); }} className="hidden" />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20"><p className="text-[11px] text-yellow-300 leading-relaxed font-medium">Scan the QR code and pay the 50% advance. Once done, enter your Transaction ID and upload the screenshot. We will verify and start work immediately.</p></div>
                    </div>
                  )}

                  {/* ── SUCCESS ── */}
                  {step === 'success' && (
                    <div className="text-center py-10"><div className="w-20 h-20 mx-auto rounded-full bg-green-500/10 flex items-center justify-center mb-6"><CheckCircle className="w-10 h-10 text-green-400" /></div><h3 className="text-2xl font-heading font-bold text-text-primary">Order Received! 🎉</h3><p className="mt-3 text-text-secondary">Thank you for choosing us! We've received your order and payment proof. Our team will verify and reach out within 24 hours.</p><button onClick={() => window.location.reload()} className="mt-8 px-8 py-3 bg-primary rounded-xl text-white font-bold hover:shadow-lg transition-all">Done</button></div>
                  )}

                </motion.div>
              </AnimatePresence>

              {error && <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 mt-6"><AlertCircle className="w-4 h-4 text-red-400" /><p className="text-xs text-red-300">{error}</p></motion.div>}

              {step !== 'success' && (
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-navy-600/30">
                  {currentStepIdx > 0 ? (<button onClick={prevStep} className="flex items-center gap-2 px-5 py-3 rounded-xl bg-navy-700/50 text-text-muted hover:text-text-primary transition-all text-sm font-medium"><ChevronLeft className="w-4 h-4" /> Back</button>) : <div />}
                  <button onClick={nextStep} className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-primary to-primary-dark rounded-xl text-white font-bold text-sm hover:shadow-lg transition-all">{currentStepIdx === STEPS.length - 1 ? 'Complete Order' : 'Next Step'}</button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
