// src/pages/AddVitals.tsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Button from '../components/Button';
import Input from '../components/Input';
import { FaWeight } from 'react-icons/fa';
import { FiHeart, FiActivity, FiArrowLeft } from 'react-icons/fi';

const AddVitals = () => {
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [pulse, setPulse] = useState('');
  const [sugar, setSugar] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [notes, setNotes] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    setTimeout(() => {
      setIsSaving(false);
      setIsSuccess(true);
      setTimeout(() => navigate('/dashboard'), 1400);
    }, 1100);
  };

  const resetForm = () => {
    setSystolic('');
    setDiastolic('');
    setPulse('');
    setSugar('');
    setWeight('');
    setHeight('');
    setNotes('');
    setIsSuccess(false);
  };

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Navbar isAuth={true} />
      <Sidebar />

      <main className="px-4 pt-16 pb-24 md:px-8 md:ml-64">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <button
              onClick={() => navigate('/dashboard')}
              className="mb-4 inline-flex items-center text-[var(--primary)] hover:opacity-90"
            >
              <FiArrowLeft className="mr-2" />
              Back to Dashboard
            </button>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Add Vitals</h1>
            <p className="mt-1 text-slate-600 dark:text-slate-300">
              Quick entry for your latest readings. You can edit or add more later.
            </p>
          </motion.div>

          {/* Two-column layout */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Form */}
            <div className="lg:col-span-2 rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-sm p-6 md:p-8">
              {isSuccess ? (
                <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[color-mix(in_oklab,var(--secondary)_18%,transparent)]">
                    <FiActivity className="text-[var(--secondary)] text-2xl" />
                  </div>
                  <h2 className="text-xl font-bold">Vitals saved</h2>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">Your timeline has been updated.</p>
                  <div className="flex justify-center gap-3 mt-6">
                    <Button onClick={resetForm} variant="outline">Add Another</Button>
                    <Button onClick={() => navigate('/dashboard')}>Go to Dashboard</Button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Row 1 */}
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
                      <h3 className="mb-3 text-lg font-semibold">Blood Pressure</h3>
                      <div className="space-y-4">
                        <Input
                          type="number"
                          placeholder="Systolic (e.g., 120)"
                          value={systolic}
                          onChange={(e) => setSystolic(e.target.value)}
                          icon={<FiActivity />}
                          label="Systolic"
                        />
                        <Input
                          type="number"
                          placeholder="Diastolic (e.g., 80)"
                          value={diastolic}
                          onChange={(e) => setDiastolic(e.target.value)}
                          icon={<FiActivity />}
                          label="Diastolic"
                        />
                      </div>
                    </div>

                    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
                      <h3 className="mb-3 text-lg font-semibold">Heart Rate</h3>
                      <Input
                        type="number"
                        placeholder="Beats per minute (e.g., 72)"
                        value={pulse}
                        onChange={(e) => setPulse(e.target.value)}
                        icon={<FiHeart />}
                        label="Pulse"
                      />
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
                      <h3 className="mb-3 text-lg font-semibold">Blood Sugar</h3>
                      <Input
                        type="number"
                        placeholder="mg/dL (e.g., 100)"
                        value={sugar}
                        onChange={(e) => setSugar(e.target.value)}
                        icon={<FiActivity />}
                        label="Blood Sugar Level"
                      />
                    </div>

                    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
                      <h3 className="mb-3 text-lg font-semibold">Body Measurements</h3>
                      <div className="space-y-4">
                        <Input
                          type="number"
                          placeholder="kg (e.g., 70)"
                          value={weight}
                          onChange={(e) => setWeight(e.target.value)}
                          icon={<FaWeight />}
                          label="Weight"
                        />
                        <Input
                          type="number"
                          placeholder="cm (e.g., 175)"
                          value={height}
                          onChange={(e) => setHeight(e.target.value)}
                          icon={<FaWeight />}
                          label="Height"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <h3 className="mb-2 text-lg font-semibold">Notes (optional)</h3>
                    <textarea
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 dark:placeholder:text-slate-400"
                      rows={4}
                      placeholder="Anything else you’d like to record (symptoms, medication, timing, etc.)"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>

                  <div className="flex justify-end">
                    <Button type="submit" disabled={isSaving} loading={isSaving}>
                      {isSaving ? 'Saving…' : 'Save Vitals'}
                    </Button>
                  </div>
                </form>
              )}
            </div>

            {/* Side Tips / Help */}
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-sm p-6 md:p-7">
              <h3 className="text-lg font-semibold">Tips for accurate readings</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                <li>• Measure BP seated, feet flat, arm at heart level.</li>
                <li>• Check sugar fasting or 2 hours post-meal (note which).</li>
                <li>• Record time of day for consistency.</li>
              </ul>
              <div className="mt-6 rounded-xl bg-[color-mix(in_oklab,var(--primary)_8%,transparent)] p-4">
                <p className="text-sm">
                  Pro tip: add notes like “after walk” or “post-breakfast” for better trends.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AddVitals;