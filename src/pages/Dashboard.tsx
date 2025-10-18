// src/pages/Dashboard.tsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import ReportCard from '../components/ReportCard';
import Button from '../components/Button';
import { FiPlus, FiActivity, FiBarChart2, FiClock } from 'react-icons/fi';

const Dashboard = () => {
  const [reports] = useState([
    { id: '1', title: 'Blood Test Results', date: 'May 15, 2023', type: 'Blood Test', status: 'analyzed' as const },
    { id: '2', title: 'Chest X-Ray', date: 'Apr 28, 2023', type: 'Radiology', status: 'analyzed' as const },
    { id: '3', title: 'ECG Report', date: 'Apr 10, 2023', type: 'Cardiology', status: 'pending' as const },
    { id: '4', title: 'Complete Blood Count', date: 'Mar 22, 2023', type: 'Blood Test', status: 'analyzed' as const },
  ]);

  const stats = [
    { title: 'Total Reports', value: '12', icon: FiBarChart2, color: 'bg-[var(--primary)]' },
    { title: 'Recent Uploads', value: '3', icon: FiPlus, color: 'bg-[var(--secondary)]' },
    { title: 'Pending Analysis', value: '1', icon: FiClock, color: 'bg-amber-500' },
    { title: 'Vital Entries', value: '8', icon: FiActivity, color: 'bg-violet-500' },
  ];

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Navbar isAuth={true} />
      <Sidebar />

      <main className="px-4 pt-16 pb-24 md:px-8 md:ml-64">
        <div className="mx-auto space-y-8 max-w-7xl md:space-y-10">
          {/* Top header card */}
          <motion.header
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 md:p-8 shadow-sm"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Your Health Overview</h1>
                <p className="mt-1 text-slate-600 dark:text-slate-300">
                  Upload, track, and understand your reports and vitals at a glance.
                </p>
              </div>
              <Link to="/upload" className="self-start md:self-auto">
                <Button size="sm">
                  <FiPlus className="mr-2" />
                  Upload New Report
                </Button>
              </Link>
            </div>
          </motion.header>

          {/* Main grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 md:gap-8">
            {/* Left content */}
            <section className="space-y-6 lg:col-span-2">
              {/* Stats */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
                {stats.map((s, i) => (
                  <motion.div
                    key={s.title}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm"
                  >
                    <div className="flex items-center">
                      <div className={`mr-4 flex h-12 w-12 items-center justify-center rounded-lg ${s.color} shadow-sm`}>
                        <s.icon className="text-xl text-white" />
                      </div>
                      <div>
                        <p className="text-xs tracking-wide uppercase text-slate-500 dark:text-slate-400">{s.title}</p>
                        <p className="text-2xl font-bold leading-tight">{s.value}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Recent Reports */}
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 md:p-8 shadow-sm">
                <div className="flex flex-col gap-3 mb-5 sm:flex-row sm:items-center sm:justify-between">
                  <h2 className="text-xl font-bold">Recent Reports</h2>
                  <Link to="/reports" className="font-medium text-[var(--primary)] hover:opacity-90">
                    View All
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 md:gap-6">
                  {reports.map((r, i) => (
                    <motion.div
                      key={r.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 + 0.1 }}
                      className="flex h-full"
                    >
                      <ReportCard {...r} />
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Right sidebar */}
            <aside className="space-y-6">
              {/* Snapshot */}
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 md:p-7 shadow-sm">
                <h2 className="mb-4 text-xl font-bold">Health Snapshot</h2>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start">
                    <span className="mr-3 mt-1 inline-block h-2.5 w-2.5 rounded-full bg-[var(--primary)]" />
                    <div>
                      <p className="font-medium">CBC analyzed</p>
                      <p className="text-slate-600 dark:text-slate-400">No immediate flags detected.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 mt-1 inline-block h-2.5 w-2.5 rounded-full bg-[var(--secondary)]" />
                    <div>
                      <p className="font-medium">ECG pending</p>
                      <p className="text-slate-600 dark:text-slate-400">AI summary expected after upload.</p>
                    </div>
                  </li>
                </ul>
                <div className="mt-5">
                  <Link to="/vitals">
                    <Button variant="outline" className="w-full">Add New Vitals</Button>
                  </Link>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 md:p-7 shadow-sm">
                <h2 className="mb-4 text-xl font-bold">Quick Actions</h2>
                <div className="grid grid-cols-1 gap-3">
                  <Link to="/upload" className="group rounded-lg border border-[var(--border)] p-4 hover:border-transparent hover:bg-[color-mix(in_oklab,var(--primary)_6%,transparent)] transition-colors">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[color-mix(in_oklab,var(--primary)_18%,transparent)]">
                        <FiPlus className="text-[var(--primary)]" />
                      </div>
                      <h3 className="font-medium">Upload Report</h3>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Add a new report for AI summary.</p>
                  </Link>

                  <Link to="/vitals" className="group rounded-lg border border-[var(--border)] p-4 hover:border-transparent hover:bg-[color-mix(in_oklab,var(--secondary)_8%,transparent)] transition-colors">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[color-mix(in_oklab,var(--secondary)_18%,transparent)]">
                        <FiActivity className="text-[var(--secondary)]" />
                      </div>
                      <h3 className="font-medium">Add Vitals</h3>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Record BP, sugar, HR, weight & more.</p>
                  </Link>

                  <Link to="/timeline" className="group rounded-lg border border-[var(--border)] p-4 hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-violet-100 dark:bg-violet-900/30">
                        <FiClock className="text-violet-600 dark:text-violet-400" />
                      </div>
                      <h3 className="font-medium">View Timeline</h3>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">See your history as a timeline.</p>
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          {/* FAB mobile */}
          <Link
            to="/upload"
            className="md:hidden fixed bottom-24 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] shadow-lg"
            aria-label="Upload new report"
          >
            <FiPlus className="text-2xl text-white" />
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;