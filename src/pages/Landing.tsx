// src/pages/Landing.tsx
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Button from '../components/Button';
import { FiCheck, FiShield, FiGlobe, FiUser, FiUploadCloud } from 'react-icons/fi';

const Landing = () => {
  const features = [
    { icon: FiCheck,  title: 'AI Summary',        description: 'Instant, plain-language summaries of lab results and scans.' },
    { icon: FiGlobe,  title: 'Bilingual Reports', description: 'English + Roman Urdu for better family understanding.' },
    { icon: FiUser,   title: 'Doctor Questions',  description: 'Smart questions to ask at your next appointment.' },
    { icon: FiShield, title: 'Secure & Private',  description: 'Your data stays encrypted and confidential—always.' },
  ];

  const steps = [
    { step: '1', title: 'Upload',  text: 'Add a photo or PDF of your lab report or scan.' },
    { step: '2', title: 'Summarize', text: 'Our AI extracts key values and explains them clearly.' },
    { step: '3', title: 'Follow-up', text: 'Get questions & reminders to discuss with your doctor.' },
  ];

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Navbar />

      {/* HERO: split layout */}
      <section className="relative py-12 overflow-hidden md:py-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute right-[-7rem] top-[-7rem] h-80 w-80 rounded-full blur-3xl opacity-25"
               style={{ background: 'radial-gradient(closest-side, var(--primary), transparent)' }} />
          <div className="absolute left-[-7rem] bottom-[-7rem] h-80 w-80 rounded-full blur-3xl opacity-25"
               style={{ background: 'radial-gradient(closest-side, var(--secondary), transparent)' }} />
        </div>

        <div className="container px-4 mx-auto sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
                Make sense of your<br className="hidden sm:block"/> medical reports
                <span className="block bg-clip-text text-transparent bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]">
                  in minutes
                </span>
              </h1>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
                Upload a report and get an instant AI explanation, key insights, and doctor-ready questions—available in English and Roman Urdu.
              </p>
              <div className="flex flex-col gap-3 mt-8 sm:flex-row">
                <Link to="/signup">
                  <Button size="lg" className="w-full px-8 py-4 sm:w-auto">
                    Get Started
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="outline" size="lg" className="w-full px-8 py-4 sm:w-auto">
                    Login
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-2 mt-6 text-sm text-slate-600 dark:text-slate-300">
                <FiShield className="text-[var(--primary)]" />
                <span>Privacy-first. Your files are encrypted.</span>
              </div>
            </motion.div>

            {/* Visual Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-lg mx-auto"
            >
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-sm p-6 md:p-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[color-mix(in_oklab,var(--primary)_18%,transparent)]">
                      <FiUploadCloud className="text-[var(--primary)]" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Demo</p>
                      <h3 className="font-semibold">Lab Report.pdf</h3>
                    </div>
                  </div>
                  <span className="rounded-full bg-[color-mix(in_oklab,var(--secondary)_18%,transparent)] px-3 py-1 text-xs font-medium text-[var(--secondary)]">
                    Summarized
                  </span>
                </div>
                <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    <span className="font-semibold">Summary:</span> CBC is within normal limits except for slightly elevated LDL. Consider diet adjustments and a follow-up lipid panel in 3 months.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-4 text-sm">
                  <div className="rounded-lg bg-[color-mix(in_oklab,var(--primary)_8%,transparent)] p-3">
                    <p className="font-medium">Highlights</p>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">Key values & flags</p>
                  </div>
                  <div className="rounded-lg bg-[color-mix(in_oklab,var(--secondary)_10%,transparent)] p-3">
                    <p className="font-medium">Ask your doctor</p>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">Auto-generated Qs</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-12 md:py-16">
        <div className="container px-4 mx-auto sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">Why HealthMate</h2>
            <p className="max-w-2xl mx-auto mt-3 text-slate-600 dark:text-slate-300">
              Clear explanations, helpful context, and steps you can act on.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="group flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm hover:shadow-md"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[color-mix(in_oklab,var(--primary)_18%,transparent)]">
                  <f.icon className="text-[var(--primary)] text-xl" />
                </div>
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-12 md:py-16">
        <div className="container px-4 mx-auto sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold md:text-3xl">How it works</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 text-center"
              >
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[color-mix(in_oklab,var(--secondary)_18%,transparent)] font-semibold text-[var(--secondary)]">
                  {s.step}
                </div>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-16">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] opacity-90" />
        <div className="container px-4 mx-auto sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center text-white">
            <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl font-bold md:text-4xl">
              Ready to take control of your health?
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }} className="max-w-2xl mx-auto mt-3 text-blue-50">
              Join people who understand their reports faster with HealthMate.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="mt-8">
              <Link to="/signup">
                <Button size="lg" variant="secondary" className="px-8 py-4">Sign Up for Free</Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
{/* FOOTER (clean & balanced) */}
<footer className="bg-[#0b1220] text-slate-300">
  <div className="container px-4 py-12 mx-auto max-w-7xl sm:px-6 lg:px-8">
    {/* top: brand + link columns */}
    <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
      {/* brand */}
      <div className="flex flex-col items-center md:items-start">
        <div className="flex items-center gap-3 mb-4">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)]">
            <span className="text-xl font-bold leading-none text-white">H</span>
          </div>
          <span className="text-xl font-bold leading-none text-white">HealthMate</span>
        </div>
        <p className="max-w-xs text-sm text-center text-slate-400 md:text-left">
          Making health reports understandable for everyone.
        </p>
      </div>

      {/* product */}
      <nav aria-label="Product" className="text-center md:text-left">
        <p className="mb-3 text-xs font-semibold tracking-wide uppercase text-slate-400">Product</p>
        <ul className="space-y-2">
          <li><a href="#" className="text-sm transition-colors hover:text-white">Features</a></li>
          <li><a href="#" className="text-sm transition-colors hover:text-white">Pricing</a></li>
          <li><a href="#" className="text-sm transition-colors hover:text-white">FAQs</a></li>
        </ul>
      </nav>

      {/* company */}
      <nav aria-label="Company" className="text-center md:text-left">
        <p className="mb-3 text-xs font-semibold tracking-wide uppercase text-slate-400">Company</p>
        <ul className="space-y-2">
          <li><a href="#" className="text-sm transition-colors hover:text-white">About</a></li>
          <li><a href="#" className="text-sm transition-colors hover:text-white">Contact</a></li>
          <li><a href="#" className="text-sm transition-colors hover:text-white">Careers</a></li>
        </ul>
      </nav>

      {/* legal */}
      <nav aria-label="Legal" className="text-center md:text-left">
        <p className="mb-3 text-xs font-semibold tracking-wide uppercase text-slate-400">Legal</p>
        <ul className="space-y-2">
          <li><a href="#" className="text-sm transition-colors hover:text-white">Terms</a></li>
          <li><a href="#" className="text-sm transition-colors hover:text-white">Privacy</a></li>
          <li><a href="#" className="text-sm transition-colors hover:text-white">Security</a></li>
        </ul>
      </nav>
    </div>

    {/* bottom bar */}
    <div className="pt-6 mt-10 border-t border-slate-800">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} HealthMate. All rights reserved.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
          <a href="#" className="transition-colors hover:text-white">Status</a>
          <span className="text-slate-700">•</span>
          <a href="#" className="transition-colors hover:text-white">Docs</a>
          <span className="text-slate-700">•</span>
          <a href="#" className="transition-colors hover:text-white">Support</a>
        </div>
      </div>
    </div>
  </div>
</footer>

        </div>
  );
};

export default Landing;