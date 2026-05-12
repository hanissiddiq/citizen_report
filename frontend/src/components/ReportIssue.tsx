import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Camera, 
  MapPin, 
  Map as MapIcon,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  AlertCircle,
  Clock,
  Send
} from 'lucide-react';
import { cn } from '../lib/utils';

const steps = [
  { id: 'category', title: 'What is the issue?', description: 'Select the category that best fits the problem.' },
  { id: 'details', title: 'Tell us more', description: 'Add a photo and description of the issue.' },
  { id: 'location', title: 'Where is it?', description: 'Pin the location on the map.' },
  { id: 'review', title: 'Review & Submit', description: 'Make sure everything looks correct.' },
];

const categories = [
  { id: 'lighting', label: 'Street Lighting', icon: '💡' },
  { id: 'roads', label: 'Roads & Pavement', icon: '🛣️' },
  { id: 'waste', label: 'Waste Management', icon: '🗑️' },
  { id: 'water', label: 'Water & Sewage', icon: '🚰' },
  { id: 'parks', label: 'Parks & Trees', icon: '🌳' },
  { id: 'other', label: 'Other', icon: '➕' },
];

const ReportIssue = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    category: '',
    description: '',
    location: '',
    urgency: 'medium',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep(s => s + 1);
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(s => s - 1);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md mx-auto py-12 text-center"
      >
        <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-emerald-500/10">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h2 className="text-3xl font-bold mb-2 text-slate-900">Report Submitted!</h2>
        <p className="text-slate-500 mb-8 px-4">Thank you for contributing to your city. We've received your report and our team will look into it shortly. Tracking ID: #CS-83921</p>
        <div className="space-y-3">
          <motion.button 
            whileTap={{ scale: 0.95 }}
            className="w-full bg-civic-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-civic-600/20"
            onClick={() => window.location.href = '/'}
          >
            Back to Dashboard
          </motion.button>
          <button className="text-civic-600 font-bold hover:underline">Track My Reports</button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <header>
        <div className="flex items-center gap-4 mb-2">
          <div className="bg-civic-100 text-civic-700 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
            {currentStep + 1}/{steps.length}
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">{steps[currentStep].title}</h1>
        </div>
        <p className="text-slate-500 ml-12">{steps[currentStep].description}</p>
      </header>

      {/* Progress Bar */}
      <div className="flex gap-2 ml-12">
        {steps.map((_, i) => (
          <div 
            key={i} 
            className={cn(
              "h-1.5 flex-1 rounded-full bg-slate-200 transition-all duration-500",
              i <= currentStep && "bg-civic-500"
            )} 
          />
        ))}
      </div>

      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-100 min-h-[400px] flex flex-col relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1"
          >
            {currentStep === 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => { setFormData({ ...formData, category: cat.id }); handleNext(); }}
                    className={cn(
                      "flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all group",
                      formData.category === cat.id 
                        ? "border-civic-500 bg-civic-50 text-civic-700 shadow-md" 
                        : "border-slate-100 bg-slate-50 hover:border-slate-300 text-slate-500 hover:bg-white"
                    )}
                  >
                    <span className="text-3xl mb-3 group-hover:scale-110 transition-transform">{cat.icon}</span>
                    <span className="font-bold text-sm">{cat.label}</span>
                  </button>
                ))}
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Add a Photo</label>
                  <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 hover:border-civic-300 transition-all cursor-pointer group">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform mb-4">
                      <Camera className="w-8 h-8 text-slate-400 group-hover:text-civic-500 transition-colors" />
                    </div>
                    <p className="text-sm font-semibold text-slate-500 text-center">Tap to take a photo or upload from gallery</p>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Description</label>
                  <textarea 
                    rows={4}
                    placeholder="Describe the issue in detail..."
                    className="w-full p-4 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-civic-500 transition-all outline-none"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                 <div className="h-64 bg-slate-100 rounded-2xl relative overflow-hidden flex items-center justify-center">
                    <img 
                      src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000" 
                      alt="Map Placeholder" 
                      className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale"
                    />
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="w-12 h-12 bg-rose-500 rounded-full flex items-center justify-center shadow-lg shadow-rose-500/40 animate-bounce">
                        <MapPin className="text-white w-6 h-6" />
                      </div>
                      <div className="mt-4 px-4 py-2 bg-white rounded-full shadow-xl text-sm font-bold">Marina Bay, Tower A</div>
                    </div>
                    <button className="absolute bottom-4 right-4 bg-white p-3 rounded-xl shadow-lg hover:bg-civic-50 transition-colors">
                      <MapIcon className="w-5 h-5 text-civic-600" />
                    </button>
                 </div>
                 <div className="flex items-center gap-3 p-4 bg-civic-50 rounded-xl border border-civic-100">
                    <MapPin className="text-civic-600" />
                    <div className="flex-1">
                      <p className="text-xs font-bold text-civic-400 uppercase tracking-tighter">Current Selection</p>
                      <p className="text-sm font-semibold text-civic-800">Marina Bay, Tower A - Level 4 North Corridor</p>
                    </div>
                    <button className="text-xs font-bold text-civic-600 hover:underline">Change</button>
                 </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Category</p>
                    <p className="font-bold flex items-center gap-2">
                      <span className="text-xl">{categories.find(c => c.id === formData.category)?.icon}</span>
                      {categories.find(c => c.id === formData.category)?.label}
                    </p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Status</p>
                    <p className="font-bold flex items-center gap-2">
                       <Clock className="w-4 h-4 text-amber-500" />
                       Ready to Submit
                    </p>
                  </div>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Issue Description</p>
                  <p className="text-slate-600 leading-relaxed text-sm">
                    {formData.description || "The street light in front of the main building has been flickering for three days, now it's completely out. It's quite dark at night, making residents feel uncomfortable."}
                  </p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-4">
                   <div className="w-12 h-12 rounded-xl bg-slate-200 flex items-center justify-center italic text-slate-400 font-bold overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=200" alt="Attachment" className="w-full h-full object-cover" />
                   </div>
                   <div className="flex-1">
                      <p className="text-sm font-bold">1 Attachment added</p>
                      <p className="text-xs text-slate-400">Captured at 2:34 PM today</p>
                   </div>
                   <button className="text-rose-500 text-xs font-bold">Remove</button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center gap-4 mt-8 pt-8 border-t border-slate-100">
          {currentStep > 0 && (
            <button 
              onClick={handleBack}
              className="flex items-center justify-center gap-2 p-4 rounded-xl text-slate-400 hover:text-slate-900 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              Back
            </button>
          )}
          
          <button 
            disabled={isSubmitting || (currentStep === 0 && !formData.category)}
            onClick={currentStep === steps.length - 1 ? handleSubmit : handleNext}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 bg-civic-600 hover:bg-civic-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-civic-600/20 disabled:opacity-50 disabled:grayscale",
              isSubmitting && "animate-pulse"
            )}
          >
            {isSubmitting ? (
              <>Processing...</>
            ) : currentStep === steps.length - 1 ? (
              <>
                <Send className="w-5 h-5" />
                Submit Report
              </>
            ) : (
              <>
                Next Step
                <ChevronRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>

        {/* Decorative flair */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-civic-500/5 rounded-full -translate-x-4 translate-y-4 blur-3xl pointer-events-none" />
      </div>

      <div className="flex items-start gap-4 p-6 rounded-2xl bg-amber-50 border border-amber-100 text-amber-800">
        <AlertCircle className="w-6 h-6 shrink-0 mt-1" />
        <div>
          <h4 className="font-bold">Important Notice</h4>
          <p className="text-sm leading-relaxed opacity-80">Reports are reviewed by city officials within 24-48 hours. For immediate emergencies, please call the local emergency hotline (911/112).</p>
        </div>
      </div>
    </div>
  );
};

export default ReportIssue;
