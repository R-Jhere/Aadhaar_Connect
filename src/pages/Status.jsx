import TopNavBar from '../components/TopNavBar';
import Footer from '../components/Footer';

export default function Status() {
  const services = [
    { name: 'Authentication Gateway', status: 'operational', uptime: '99.99%', latency: '42ms' },
    { name: 'KYC Verification Pipeline', status: 'operational', uptime: '99.97%', latency: '128ms' },
    { name: 'OTP Delivery Service', status: 'operational', uptime: '99.95%', latency: '310ms' },
    { name: 'Consent Management', status: 'operational', uptime: '99.99%', latency: '18ms' },
    { name: 'Webhook Delivery', status: 'degraded', uptime: '99.82%', latency: '520ms' },
    { name: 'Developer Dashboard', status: 'operational', uptime: '99.99%', latency: '65ms' },
  ];

  const incidents = [
    {
      date: 'March 28, 2026',
      title: 'Elevated webhook latency',
      status: 'monitoring',
      desc: 'We are observing higher-than-normal latency on webhook deliveries. Investigation is underway. No data loss detected.',
    },
    {
      date: 'March 22, 2026',
      title: 'Scheduled maintenance — KYC Pipeline',
      status: 'resolved',
      desc: 'Planned maintenance window for KYC pipeline upgrades. All systems were restored within the scheduled 30-minute window.',
    },
    {
      date: 'March 15, 2026',
      title: 'OTP delivery delays for BSNL carriers',
      status: 'resolved',
      desc: 'OTP delivery to BSNL mobile numbers experienced delays of up to 45 seconds due to carrier-side throttling. Issue resolved with carrier.',
    },
  ];

  const statusColors = {
    operational: { bg: 'bg-primary', text: 'text-primary', label: 'Operational', dot: 'bg-primary', badge: 'bg-primary/10 border-primary/20' },
    degraded: { bg: 'bg-[#fbbf24]', text: 'text-[#fbbf24]', label: 'Degraded', dot: 'bg-[#fbbf24]', badge: 'bg-[#fbbf24]/10 border-[#fbbf24]/20' },
    outage: { bg: 'bg-error', text: 'text-error', label: 'Outage', dot: 'bg-error', badge: 'bg-error/10 border-error/20' },
  };

  const incidentStatusColors = {
    monitoring: { text: 'text-[#fbbf24]', bg: 'bg-[#fbbf24]/10', border: 'border-[#fbbf24]/20' },
    resolved: { text: 'text-primary', bg: 'bg-primary/10', border: 'border-primary/20' },
  };

  const operationalCount = services.filter(s => s.status === 'operational').length;

  return (
    <div className="flex flex-col min-h-screen bg-background text-on-surface font-body">
      <TopNavBar />
      <main className="flex-grow pt-32 pb-24 relative overflow-hidden">
        <div className="absolute top-[10%] right-[-5%] w-[25%] h-[25%] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-5xl mx-auto px-6">
          {/* Hero Status */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-primary/10 mb-8">
              <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                {operationalCount === services.length ? 'check_circle' : 'warning'}
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-on-surface mb-4">
              {operationalCount === services.length ? 'All Systems Operational' : 'Partial Degradation'}
            </h1>
            <p className="text-on-surface-variant text-lg">
              {operationalCount} of {services.length} services fully operational • Updated 2 minutes ago
            </p>
          </div>

          {/* Overall Uptime Bar */}
          <div className="bg-surface-container-low rounded-2xl p-8 mb-12">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-widest">90-Day Uptime</h3>
              <span className="text-2xl font-black text-primary">99.96%</span>
            </div>
            <div className="flex gap-[2px] h-8 rounded-lg overflow-hidden">
              {Array.from({ length: 90 }).map((_, i) => (
                <div
                  key={i}
                  className={`flex-1 transition-all hover:opacity-80 ${
                    i === 67 ? 'bg-[#fbbf24]' : i === 45 ? 'bg-[#fbbf24]' : 'bg-primary/60 hover:bg-primary'
                  }`}
                  title={`Day ${90 - i}: ${i === 67 || i === 45 ? 'Degraded' : 'Operational'}`}
                ></div>
              ))}
            </div>
            <div className="flex justify-between mt-3 text-[10px] text-on-surface-variant uppercase tracking-widest">
              <span>90 days ago</span>
              <span>Today</span>
            </div>
          </div>

          {/* Services List */}
          <div className="bg-surface-container-low rounded-2xl overflow-hidden mb-12 border border-outline-variant/5">
            <div className="px-8 py-5 border-b border-white/5">
              <h3 className="font-bold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-lg">dns</span>
                Service Status
              </h3>
            </div>
            <div className="divide-y divide-white/5">
              {services.map((service) => {
                const color = statusColors[service.status];
                return (
                  <div key={service.name} className="px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-surface-container-high/30 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-2.5 h-2.5 rounded-full ${color.dot} ${service.status === 'operational' ? '' : 'animate-pulse'}`}></div>
                      <span className="font-bold text-white">{service.name}</span>
                    </div>
                    <div className="flex items-center gap-6 ml-6 md:ml-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-on-surface-variant uppercase tracking-widest">Uptime</span>
                        <span className="text-sm font-mono font-bold text-white">{service.uptime}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-on-surface-variant uppercase tracking-widest">Latency</span>
                        <span className="text-sm font-mono font-bold text-white">{service.latency}</span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${color.badge} ${color.text}`}>
                        {color.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Incidents */}
          <div>
            <h3 className="text-sm font-bold text-on-surface-variant uppercase tracking-widest mb-6">Recent Incidents</h3>
            <div className="space-y-6">
              {incidents.map((incident, i) => {
                const incColor = incidentStatusColors[incident.status];
                return (
                  <div key={i} className="bg-surface-container-low rounded-2xl p-8 border border-outline-variant/5 hover:border-outline-variant/15 transition-all">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                      <div>
                        <h4 className="text-lg font-bold text-white mb-1">{incident.title}</h4>
                        <span className="text-xs text-on-surface-variant font-mono">{incident.date}</span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${incColor.bg} ${incColor.border} ${incColor.text} shrink-0`}>
                        {incident.status}
                      </span>
                    </div>
                    <p className="text-on-surface-variant text-sm leading-relaxed">{incident.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Subscribe Banner */}
          <div className="mt-16 bg-surface-container-high rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">notifications_active</span>
              </div>
              <div>
                <h4 className="font-bold text-white">Subscribe to Updates</h4>
                <p className="text-on-surface-variant text-sm">Get notified via email or webhook when incidents occur.</p>
              </div>
            </div>
            <button className="bg-gradient-to-r from-primary to-primary-container text-on-primary-container font-bold px-8 py-3 rounded-xl hover:shadow-[0_8px_20px_rgba(75,226,119,0.3)] transition-all active:scale-95 whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
