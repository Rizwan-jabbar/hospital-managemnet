import { Outlet, useLocation } from 'react-router-dom';
import Header from '../../components/header/header';

const welcomeHighlights = [
  { title: 'Real-time Operations', description: 'Track appointments, complaints, and assistants in a single synchronized dashboard.' },
  { title: 'Patient-Centric Tools', description: 'Rich medical profiles, billing insights, and guided booking flows keep care effortless.' },
  { title: 'Secure Access', description: 'Role-aware views ensure super admins, doctors, assistants, and patients see exactly what they need.' },
];

function Home() {
  const location = useLocation();
  const isRootRoute = location.pathname === '/' || location.pathname === '';

  return (
    <div className="relative min-h-screen bg-slate-50">
      <Header />

      <main className="page-shell">
        {isRootRoute && (
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-800 text-white shadow-2xl px-6 sm:px-12 py-12 mb-10">
            <div className="relative z-10 grid gap-8 lg:grid-cols-[2fr,1fr] items-center">
              <div>
                <p className="uppercase tracking-[0.4em] text-xs text-indigo-200">Doctors Management Platform</p>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-snug mt-3 text-white ">
                  Welcome Back! Elevate every patient touchpoint with a smarter, calmer command center.
                </h1>
                <p className="text-base sm:text-lg text-indigo-100 mt-4 max-w-2xl">
                  Monitor clinic performance, resolve patient concerns, and coordinate staff without leaving this dashboard. Everything is stitched together for fast, confident decisions.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="#appointments" className="px-5 py-2.5 rounded-full bg-white text-slate-900 font-semibold shadow hover:-translate-y-0.5 transition">
                    View Appointments
                  </a>
                  <a href="#assistants" className="px-5 py-2.5 rounded-full border border-white/40 text-white font-semibold hover:border-white transition">
                    Connect Team
                  </a>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur rounded-2xl p-6 border border-white/10 shadow-lg">
                <p className="text-sm text-indigo-100 mb-3">Why teams choose us</p>
                <ul className="space-y-4 text-sm">
                  {welcomeHighlights.map((item) => (
                    <li key={item.title} className="p-3 rounded-2xl bg-white/10 border border-white/10">
                      <p className="text-base font-semibold text-white">{item.title}</p>
                      <p className="text-indigo-100/90 mt-1">{item.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-purple-400/40 blur-3xl" />
              <div className="absolute bottom-0 left-6 w-32 h-32 bg-indigo-300/30 blur-3xl" />
              <div className="absolute -bottom-16 right-24 w-56 h-56 border border-white/10 rounded-full" />
            </div>
          </section>
        )}

        <Outlet />
      </main>
    </div>
  );
}

export default Home;
