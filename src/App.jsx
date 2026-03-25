import React, { useState, useMemo, useEffect } from 'react';
import { 
  Heart, Activity, Brain, ShieldAlert, FlaskConical, Stethoscope, 
  Settings, Truck, Briefcase, Users, LayoutDashboard, Search, 
  Bell, Menu, X, ChevronRight, ChevronDown, ClipboardList, 
  Droplets, Zap, Building2, Pill, Syringe, Baby, UserPlus, 
  FileText, CreditCard, Radio, Wrench, History, HardDrive, 
  TestTube, Beaker, ClipboardCheck, AlertTriangle, Clock, TrendingUp,
  ShieldCheck, Contact, ConciergeBell, Microscope, UserCog, Calendar,
  Network, GitBranch, Layers, Medal, Shield, Command, Globe, CheckCircle2,
  Filter, MoreHorizontal, Phone, Mail, DollarSign, Scissors, Target, Cpu, 
  UserCheck, HeartPulse, Sparkles, Box, PieChart, Timer, ListChecks, Lock, 
  User, ArrowRight, Sun, Sunrise, Moon, BarChart3, AlertCircle, TrendingDown,
  FileSearch, RefreshCw, MapPin, Fingerprint, Info, ChevronUp, Link, BadgeCheck,
  GraduationCap, Star, Key, Landmark, Workflow, Boxes, MessageSquare, Award,
  Archive, Package, ShieldAlert as AlertIcon, Video, Mic, Monitor, Wifi, CalendarCheck, Check,
  XCircle, CheckSquare, Ambulance, Navigation, Siren, Bed, Thermometer, Smile,
  Sticker, FileInput, Gauge, Waves, Moon as MoonIcon, CloudRain, Wind,
  ShoppingCart, Tag, PenTool, Fuel
} from 'lucide-react';

// --- DATA MOCKUPS & CONSTANTS ---

const MOCK_NOTIFICATIONS = [
  { id: 1, title: 'VIP Admission', msg: 'Royal Suite requested for Patient ID #9921.', time: 'Now', type: 'alert', icon: Star },
  { id: 2, title: 'Stock Alert', msg: 'Paracetamol 500mg below threshold (450 units).', time: '10m ago', type: 'warning', icon: AlertTriangle },
  { id: 3, title: 'New Registration', msg: 'Patient Sarah Jenkins added to IVF queue.', time: '25m ago', type: 'info', icon: UserPlus },
  { id: 4, title: 'Lab Results', msg: 'Hematology report ready for ID #SGR-9924.', time: '1h ago', type: 'success', icon: FlaskConical },
  { id: 5, title: 'System Update', msg: 'HIMS maintenance scheduled for 2:00 AM.', time: '2h ago', type: 'info', icon: Settings },
];

const PHARMACY_STOCK = [
  { id: 'STK-001', name: 'Paracetamol 500mg', category: 'Medicines', batch: 'BT-9921', expiry: '12/2026', stock: 450, unit: 'Tabs', status: 'In Stock', trend: [40, 35, 60, 45, 30] },
  { id: 'STK-002', name: 'Amoxicillin 250mg', category: 'Medicines', batch: 'BT-4412', expiry: '08/2025', stock: 120, unit: 'Syrup', status: 'Low Stock', trend: [10, 15, 12, 20, 18] },
  { id: 'STK-003', name: 'IVF Stimulation Kit', category: 'IVF Kits', batch: 'IVF-882', expiry: '10/2025', stock: 25, unit: 'Sets', status: 'In Stock', trend: [2, 4, 3, 5, 2] },
  { id: 'STK-004', name: 'Surgical Gloves (Size 7)', category: 'Surgical', batch: 'SG-1102', expiry: '01/2028', stock: 0, unit: 'Pairs', status: 'Out of Stock', trend: [100, 120, 80, 50, 0] },
  { id: 'STK-005', name: 'Normal Saline 500ml', category: 'Fluids', batch: 'FL-2231', expiry: '05/2027', stock: 890, unit: 'Bottles', status: 'In Stock', trend: [50, 45, 55, 60, 50] },
];

const MODULES = [
  {
    id: 'clinical',
    name: 'Clinical Services',
    icon: Stethoscope,
    subsets: [
      { id: 'cli-cardiac', name: 'Cardiac Sciences', segments: ['Non-Invasive Cardiology', 'Interventional Cardiology', 'Electrophysiology (EP)', 'Heart Failure Clinic'] },
      { id: 'cli-neuro', name: 'Neurosciences', segments: ['Neurology', 'Neurosurgery', 'Neuro-Radiology'] },
      { id: 'cli-wom', name: 'Woman & Child', segments: ['Fetal Medicine', 'High-Risk Pregnancy', 'Birthing Suites', 'IVF & Reproductive', 'Pediatric Specialties'] },
      { id: 'cli-spec', name: 'Specialized Clinics', segments: ['Doctor Directory', 'Hyperbaric Medicine', 'Sleep Medicine'] }
    ]
  },
  {
    id: 'diagnostics',
    name: 'Diagnostic',
    icon: Microscope,
    subsets: [
      { id: 'diag-lab', name: 'Laboratory', segments: ['Central Lab', 'Biochemistry', 'Microbiology'] },
      { id: 'diag-img', name: 'Imaging', segments: ['Radiography', 'Fluoroscopy', 'PACS Admin'] }
    ]
  },
  {
    id: 'logistics',
    name: 'Logistics & Pharmacy',
    icon: Truck,
    subsets: [
      { id: 'log-sup', name: 'Supply Chain', segments: ['Sagar Apothecary', 'Central Stores', 'Surgical Stores'] },
      { id: 'log-trans', name: 'Transport', segments: ['Ambulance Fleet', 'Vehicle Maintenance'] },
    ]
  },
  {
    id: 'admin',
    name: 'Administration',
    icon: Building2,
    subsets: [
      { id: 'adm-ops', name: 'Ops & Quality', segments: ['Sagar Hospitals Organogram', 'Quality Assurance'] },
    ]
  },
  {
    id: 'patient',
    name: 'Patient Services',
    icon: ConciergeBell,
    subsets: [
      { id: 'pat-exp', name: 'Experience', segments: ['New Patient Entry', 'Concierge Services'] }
    ]
  }
];

// --- VISUAL COMPONENTS ---

const SimpleSparkline = ({ data, color = "#2563EB", height = 40 }) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const stepX = 100 / (data.length - 1);
  
  const points = data.map((val, i) => {
    const x = i * stepX;
    const y = height - ((val - min) / range) * height;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg viewBox={`0 0 100 ${height}`} className="w-full h-full overflow-visible">
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="100" cy={height - ((data[data.length-1] - min) / range) * height} r="3" fill={color} />
    </svg>
  );
};

const BedOccupancyGrid = () => {
    const wings = [
        { name: "Royal Suite", total: 8, occupied: 5, color: "bg-purple-500" },
        { name: "ICU", total: 12, occupied: 10, color: "bg-rose-500" },
        { name: "General", total: 20, occupied: 14, color: "bg-blue-500" },
    ];

    return (
        <div className="space-y-4">
            {wings.map(wing => (
                <div key={wing.name} className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        <span>{wing.name}</span>
                        <span>{wing.occupied}/{wing.total} Occupied</span>
                    </div>
                    <div className="flex gap-1">
                        {Array.from({ length: wing.total }).map((_, i) => (
                            <div key={i} className={`h-2 flex-1 rounded-sm ${i < wing.occupied ? wing.color : 'bg-slate-100'}`}></div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    )
}

function ModernKPI({ label, value, icon: Icon, trend, sub, color, critical, children }) {
  const accentColors = { slate: 'bg-slate-50 text-slate-900 border-slate-100', rose: 'bg-rose-50 text-rose-600 border-rose-100', emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100', amber: 'bg-amber-50 text-amber-600 border-amber-100', purple: 'bg-purple-50 text-purple-600 border-purple-100', sky: 'bg-sky-50 text-sky-600 border-sky-100', teal: 'bg-teal-50 text-teal-600 border-teal-100', cyan: 'bg-cyan-50 text-cyan-600 border-cyan-100', indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100' };
  return (
    <div className={`bg-white p-6 rounded-3xl border ${critical ? 'border-rose-200' : 'border-slate-100'} shadow-xl shadow-slate-200/50 hover:-translate-y-1 transition-all duration-500 group relative overflow-hidden`}><div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:scale-110 transition-transform duration-700 text-slate-900"><Icon size={80} /></div><div className="flex justify-between items-start mb-6 relative z-10"><div className={`p-2.5 rounded-xl border ${accentColors[color || 'slate']} shadow-sm`}><Icon size={18} /></div><span className={`text-[10px] font-black ${critical ? 'text-rose-500' : 'text-emerald-600'} uppercase tracking-widest`}>{trend}</span></div><div className="relative z-10"><p className="text-slate-400 text-[10px] font-black uppercase tracking-[3px] mb-1.5 leading-none">{label}</p><h4 className={`text-3xl font-black ${critical ? 'text-rose-600' : 'text-slate-900'} tracking-tighter mb-1.5 leading-none`}>{value}</h4><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest opacity-80">{sub || 'Telemetry Live'}</p>{children}</div></div>
  );
}

// --- SUB-VIEWS ---

function ConciergeServicesView({ onBack }) {
    const [isRequestOpen, setIsRequestOpen] = useState(false);

    return (
        <div className="p-10 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500 pb-32">
            {/* Header */}
            <div className="flex justify-between items-end">
                <div>
                    <button onClick={onBack} className="text-amber-600 font-black text-[10px] uppercase tracking-[4px] flex items-center gap-2 hover:translate-x-[-5px] transition-all mb-3"><ChevronRight size={16} className="rotate-180" /> Patient Services</button>
                    <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">Concierge Services</h2>
                    <div className="flex items-center gap-3 mt-4">
                        <span className="px-3 py-1 bg-amber-50 text-amber-600 text-[10px] font-black uppercase tracking-widest rounded-lg border border-amber-100">Premium Care</span>
                        <span className="px-3 py-1 bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-lg border border-slate-100">24/7 Support</span>
                    </div>
                </div>
                <button onClick={() => setIsRequestOpen(true)} className="px-6 py-3 bg-amber-600 text-white rounded-xl shadow-lg shadow-amber-900/20 hover:bg-amber-700 transition-all font-black text-xs uppercase tracking-widest flex items-center gap-2"><ConciergeBell size={16}/> New Request</button>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <ModernKPI label="Active Requests" value="14" icon={Bell} trend="+3 New" color="amber" />
                <ModernKPI label="VIP Guests" value="5" icon={Star} trend="In-House" color="purple" />
                <ModernKPI label="Avg Response" value="8m" icon={Clock} trend="Excellent" color="emerald" />
                <ModernKPI label="Pending Arrivals" value="3" icon={Globe} trend="Today" color="slate" />
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Request Log */}
                <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
                    <div className="px-8 py-6 border-b border-slate-50 flex justify-between items-center bg-amber-50/20">
                        <h3 className="font-black text-slate-900 flex items-center gap-3 uppercase tracking-wider text-[11px]">
                            <ListChecks size={16} className="text-amber-600"/> Live Request Feed
                        </h3>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Real-time</span>
                    </div>
                    <div className="p-6">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-[9px] font-black text-slate-400 uppercase tracking-[2px] border-b border-slate-100">
                                    <th className="pb-3 pl-2">Guest / Patient</th>
                                    <th className="pb-3">Service</th>
                                    <th className="pb-3 text-center">Time Logged</th>
                                    <th className="pb-3">Assigned To</th>
                                    <th className="pb-3 text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody className="text-xs font-bold text-slate-700">
                                <tr className="border-b border-slate-50 hover:bg-amber-50/10">
                                    <td className="py-4 pl-2">Sarah J.<br/><span className="text-[9px] text-slate-400">Suite 101</span></td>
                                    <td className="py-4">Airport Pickup</td>
                                    <td className="py-4 text-center">10:00 AM</td>
                                    <td className="py-4">Transport Team</td>
                                    <td className="py-4 text-right"><span className="text-emerald-600 bg-emerald-50 px-2 py-1 rounded text-[9px]">Confirmed</span></td>
                                </tr>
                                <tr className="border-b border-slate-50 hover:bg-amber-50/10">
                                    <td className="py-4 pl-2">Mr. Al-Fayed<br/><span className="text-[9px] text-slate-400">VIP Wing</span></td>
                                    <td className="py-4">Interpreter (Arabic)</td>
                                    <td className="py-4 text-center">10:15 AM</td>
                                    <td className="py-4">Guest Relations</td>
                                    <td className="py-4 text-right"><span className="text-amber-600 bg-amber-50 px-2 py-1 rounded text-[9px] animate-pulse">Pending</span></td>
                                </tr>
                                <tr className="border-b border-slate-50 hover:bg-amber-50/10">
                                    <td className="py-4 pl-2">Emma W.<br/><span className="text-[9px] text-slate-400">Room 304</span></td>
                                    <td className="py-4">Special Meal (Vegan)</td>
                                    <td className="py-4 text-center">10:30 AM</td>
                                    <td className="py-4">F&B Services</td>
                                    <td className="py-4 text-right"><span className="text-slate-400 bg-slate-50 px-2 py-1 rounded text-[9px]">Delivered</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Graph Card */}
                <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 p-8 flex flex-col">
                    <h3 className="font-black text-slate-900 uppercase tracking-wider text-[11px] mb-6 flex items-center gap-2"><PieChart size={16} className="text-amber-600"/> Request Distribution</h3>
                    <div className="flex-1 flex flex-col justify-center space-y-5">
                        {[
                            { name: 'Travel & Transport', count: 45, color: 'bg-blue-500' },
                            { name: 'Food & Beverage', count: 30, color: 'bg-emerald-500' },
                            { name: 'Accommodation', count: 15, color: 'bg-purple-500' },
                            { name: 'Language Support', count: 10, color: 'bg-amber-500' },
                        ].map((item) => (
                            <div key={item.name} className="space-y-1">
                                <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wide">
                                    <span>{item.name}</span>
                                    <span>{item.count}%</span>
                                </div>
                                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                    <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.count}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Modal */}
            <ActionModal title="Log Concierge Request" isOpen={isRequestOpen} onClose={() => setIsRequestOpen(false)}>
                <form className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Patient / Guest Name</label>
                        <input className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-amber-500" placeholder="Name or Room No..." />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Service Category</label>
                        <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-amber-500">
                            <option>Travel & Transport</option>
                            <option>Accommodation (Hotel/Guest House)</option>
                            <option>Food & Beverage</option>
                            <option>Language Interpretation</option>
                            <option>Religious/Spiritual Care</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Details</label>
                        <textarea className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none h-24 focus:border-amber-500" placeholder="Specific requirements..."></textarea>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Priority</label>
                        <div className="flex gap-2">
                            <button type="button" className="flex-1 py-2 bg-slate-100 text-slate-600 font-bold rounded-lg border border-slate-200 hover:bg-slate-200">Standard</button>
                            <button type="button" className="flex-1 py-2 bg-purple-50 text-purple-600 font-bold rounded-lg border border-purple-200 hover:bg-purple-100">VIP</button>
                            <button type="button" className="flex-1 py-2 bg-rose-50 text-rose-600 font-bold rounded-lg border border-rose-200 hover:bg-rose-100">Urgent</button>
                        </div>
                    </div>
                    <button type="button" onClick={() => setIsRequestOpen(false)} className="w-full bg-amber-600 text-white py-4 rounded-xl font-black uppercase tracking-[4px] text-xs hover:bg-amber-700 transition-colors">Log Request</button>
                </form>
            </ActionModal>
        </div>
    )
}

function OrganogramView({ onBack }) {
    const [isEditOpen, setIsEditOpen] = useState(false);

    return (
        <div className="p-10 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500 pb-32">
            <div className="flex justify-between items-end">
                <div>
                    <button onClick={onBack} className="text-purple-600 font-black text-[10px] uppercase tracking-[4px] flex items-center gap-2 hover:translate-x-[-5px] transition-all mb-3"><ChevronRight size={16} className="rotate-180" /> Administration</button>
                    <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">Sagar Hospitals Organogram</h2>
                    <div className="flex items-center gap-3 mt-4">
                        <span className="px-3 py-1 bg-purple-50 text-purple-600 text-[10px] font-black uppercase tracking-widest rounded-lg border border-purple-100">Official Structure</span>
                        <span className="px-3 py-1 bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-lg border border-slate-100">FY 2025-26</span>
                    </div>
                </div>
                <button onClick={() => setIsEditOpen(true)} className="px-6 py-3 bg-purple-600 text-white rounded-xl shadow-lg shadow-purple-900/20 hover:bg-purple-700 transition-all font-black text-xs uppercase tracking-widest flex items-center gap-2"><GitBranch size={16}/> Modify Structure</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <ModernKPI label="Total Staff" value="1,240" icon={Users} trend="+12 This Month" color="purple" />
                <ModernKPI label="Departments" value="18" icon={Briefcase} trend="Active" color="slate" />
                <ModernKPI label="Open Roles" value="8" icon={UserPlus} trend="Hiring" color="amber" />
                <ModernKPI label="Leadership" value="12" icon={Award} trend="Board Level" color="slate" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 p-10 flex flex-col items-center justify-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-purple-500"></div>
                    
                    {/* Simplified Hierarchy Visual */}
                    <div className="flex flex-col items-center gap-8 w-full">
                        {/* Level 1 */}
                        <div className="p-4 bg-purple-50 border border-purple-100 rounded-2xl w-64 text-center shadow-sm relative group hover:scale-105 transition-transform cursor-pointer">
                            <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-black text-xs mx-auto -mt-8 mb-2 border-4 border-white shadow-md">CEO</div>
                            <h4 className="font-black text-slate-900">Dr. Executive Lead</h4>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Chief Executive Officer</p>
                            <div className="absolute bottom-[-2rem] left-1/2 w-0.5 h-8 bg-slate-200 -translate-x-1/2"></div>
                        </div>

                        {/* Connector Line Horizontal */}
                        <div className="w-2/3 h-0.5 bg-slate-200 relative">
                            <div className="absolute left-0 top-0 h-4 w-0.5 bg-slate-200"></div>
                            <div className="absolute right-0 top-0 h-4 w-0.5 bg-slate-200"></div>
                            <div className="absolute left-1/2 top-0 h-4 w-0.5 bg-slate-200 -translate-x-1/2"></div>
                        </div>

                        {/* Level 2 */}
                        <div className="flex justify-between w-full gap-4">
                            {['Medical Director', 'COO', 'CFO'].map((role, i) => (
                                <div key={i} className="p-4 bg-white border border-slate-200 rounded-2xl flex-1 text-center shadow-sm hover:shadow-md transition-all hover:border-purple-200 group">
                                    <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 font-bold text-[10px] mx-auto mb-2 group-hover:bg-purple-100 group-hover:text-purple-600 transition-colors">L2</div>
                                    <h5 className="font-bold text-slate-800 text-sm">{role}</h5>
                                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">{i === 0 ? 'Clinical Ops' : i === 1 ? 'Admin Ops' : 'Finance'}</p>
                                </div>
                            ))}
                        </div>

                        {/* Level 3 Indicative */}
                        <div className="grid grid-cols-3 w-full gap-4 opacity-50">
                            <div className="text-center"><div className="w-0.5 h-4 bg-slate-200 mx-auto mb-2"></div><span className="text-[9px] font-bold bg-slate-50 px-2 py-1 rounded">Clinical HoDs</span></div>
                            <div className="text-center"><div className="w-0.5 h-4 bg-slate-200 mx-auto mb-2"></div><span className="text-[9px] font-bold bg-slate-50 px-2 py-1 rounded">Unit Mgrs</span></div>
                            <div className="text-center"><div className="w-0.5 h-4 bg-slate-200 mx-auto mb-2"></div><span className="text-[9px] font-bold bg-slate-50 px-2 py-1 rounded">Accts Team</span></div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 p-8 flex flex-col">
                    <h3 className="font-black text-slate-900 uppercase tracking-wider text-[11px] mb-6 flex items-center gap-2"><BarChart3 size={16} className="text-purple-600"/> Headcount by Dept</h3>
                    <div className="flex-1 flex flex-col justify-center space-y-5">
                        {[
                            { name: 'Nursing', count: 450, color: 'bg-rose-500' },
                            { name: 'Doctors', count: 120, color: 'bg-blue-500' },
                            { name: 'Admin', count: 80, color: 'bg-slate-500' },
                            { name: 'Support', count: 200, color: 'bg-amber-500' },
                            { name: 'Technicians', count: 90, color: 'bg-emerald-500' }
                        ].map((dept) => (
                            <div key={dept.name} className="space-y-1">
                                <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wide">
                                    <span>{dept.name}</span>
                                    <span>{dept.count}</span>
                                </div>
                                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                    <div className={`h-full rounded-full ${dept.color}`} style={{ width: `${(dept.count / 500) * 100}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <ActionModal title="Modify Organizational Structure" isOpen={isEditOpen} onClose={() => setIsEditOpen(false)}>
                <form className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Position Title</label>
                        <input className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-purple-500" placeholder="e.g. Deputy Medical Sup." />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Reports To</label>
                        <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-purple-500">
                            <option>Medical Director</option>
                            <option>Chief Operating Officer</option>
                            <option>Head of HR</option>
                        </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Department</label>
                            <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-purple-500">
                                <option>Clinical</option>
                                <option>Operations</option>
                                <option>Finance</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Job Code</label>
                            <input className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-purple-500" placeholder="HR-..." />
                        </div>
                    </div>
                    <button type="button" onClick={() => setIsEditOpen(false)} className="w-full bg-purple-600 text-white py-4 rounded-xl font-black uppercase tracking-[4px] text-xs hover:bg-purple-700 transition-colors">Save Changes</button>
                </form>
            </ActionModal>
        </div>
    );
}

function QualityAssuranceView({ onBack }) {
    const [isReportOpen, setIsReportOpen] = useState(false);

    return (
        <div className="p-10 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500 pb-32">
            <div className="flex justify-between items-end">
                <div>
                    <button onClick={onBack} className="text-emerald-600 font-black text-[10px] uppercase tracking-[4px] flex items-center gap-2 hover:translate-x-[-5px] transition-all mb-3"><ChevronRight size={16} className="rotate-180" /> Administration</button>
                    <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">Quality Assurance</h2>
                    <div className="flex items-center gap-3 mt-4">
                        <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest rounded-lg border border-emerald-100">NABH Accredited</span>
                        <span className="px-3 py-1 bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-lg border border-slate-100">JCI Ready</span>
                    </div>
                </div>
                <button onClick={() => setIsReportOpen(true)} className="px-6 py-3 bg-emerald-600 text-white rounded-xl shadow-lg shadow-emerald-900/20 hover:bg-emerald-700 transition-all font-black text-xs uppercase tracking-widest flex items-center gap-2"><ShieldAlert size={16}/> Report Incident</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <ModernKPI label="NABH Compliance" value="98.2%" icon={Award} trend="Excellent" color="emerald" />
                <ModernKPI label="Open Incidents" value="3" icon={AlertTriangle} trend="In Review" color="rose" critical />
                <ModernKPI label="Audit Score" value="A+" icon={CheckCircle2} trend="Last Qtr" color="slate" />
                <ModernKPI label="Patient Safety" value="9.8/10" icon={ShieldCheck} trend="Index" color="emerald" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
                    <div className="px-8 py-6 border-b border-slate-50 flex justify-between items-center bg-emerald-50/20">
                        <h3 className="font-black text-slate-900 flex items-center gap-3 uppercase tracking-wider text-[11px]">
                            <ClipboardCheck size={16} className="text-emerald-600"/> Audit & Compliance Log
                        </h3>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Real-time Feed</span>
                    </div>
                    <div className="p-6">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-[9px] font-black text-slate-400 uppercase tracking-[2px] border-b border-slate-100">
                                    <th className="pb-3 pl-2">Audit Ref</th>
                                    <th className="pb-3">Area / Scope</th>
                                    <th className="pb-3 text-center">Date</th>
                                    <th className="pb-3">Auditor</th>
                                    <th className="pb-3 text-right">Outcome</th>
                                </tr>
                            </thead>
                            <tbody className="text-xs font-bold text-slate-700">
                                <tr className="border-b border-slate-50 hover:bg-emerald-50/10">
                                    <td className="py-4 pl-2">AUD-2025-01</td>
                                    <td className="py-4">Hand Hygiene Compliance</td>
                                    <td className="py-4 text-center">Today</td>
                                    <td className="py-4">Sr. Nurse Mary</td>
                                    <td className="py-4 text-right"><span className="text-emerald-600 bg-emerald-50 px-2 py-1 rounded text-[9px]">99% Pass</span></td>
                                </tr>
                                <tr className="border-b border-slate-50 hover:bg-emerald-50/10">
                                    <td className="py-4 pl-2">AUD-2025-02</td>
                                    <td className="py-4">Biomedical Waste Mgmt</td>
                                    <td className="py-4 text-center">Yesterday</td>
                                    <td className="py-4">Ext. Auditor</td>
                                    <td className="py-4 text-right"><span className="text-amber-600 bg-amber-50 px-2 py-1 rounded text-[9px]">Observations</span></td>
                                </tr>
                                <tr className="border-b border-slate-50 hover:bg-emerald-50/10">
                                    <td className="py-4 pl-2">AUD-2025-03</td>
                                    <td className="py-4">Prescription Errors</td>
                                    <td className="py-4 text-center">Oct 12</td>
                                    <td className="py-4">Clinical Pharm</td>
                                    <td className="py-4 text-right"><span className="text-emerald-600 bg-emerald-50 px-2 py-1 rounded text-[9px]">Zero Errors</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 p-8 flex flex-col">
                    <h3 className="font-black text-slate-900 uppercase tracking-wider text-[11px] mb-6 flex items-center gap-2"><TrendingDown size={16} className="text-emerald-600"/> Incident Trends (6M)</h3>
                    <div className="flex-1 flex items-end justify-between gap-2 h-40">
                        {[4, 2, 5, 1, 3, 2].map((val, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                                <div className="w-full bg-slate-100 rounded-t-lg relative group-hover:bg-rose-100 transition-colors" style={{ height: `${val * 15}%` }}>
                                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-bold text-slate-400 group-hover:text-rose-500">{val}</div>
                                </div>
                                <span className="text-[8px] font-bold text-slate-400 uppercase">{['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'][i]}</span>
                            </div>
                        ))}
                    </div>
                    <p className="mt-4 text-[10px] text-slate-400 font-medium text-center">Needlestick injuries reduced by 40% post-training.</p>
                </div>
            </div>

            <ActionModal title="Report Clinical Incident" isOpen={isReportOpen} onClose={() => setIsReportOpen(false)}>
                <form className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Incident Type</label>
                        <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-emerald-500">
                            <option>Medication Error</option>
                            <option>Patient Fall</option>
                            <option>Needlestick Injury</option>
                            <option>Equipment Failure</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Location</label>
                        <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-emerald-500">
                            <option>ICU</option>
                            <option>Ward A</option>
                            <option>OT Complex</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Description</label>
                        <textarea className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none h-24 focus:border-emerald-500" placeholder="Describe the event details..."></textarea>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Severity</label>
                        <div className="flex gap-2">
                            <button type="button" className="flex-1 py-2 bg-slate-100 text-slate-600 font-bold rounded-lg border border-slate-200 hover:bg-slate-200">Near Miss</button>
                            <button type="button" className="flex-1 py-2 bg-amber-50 text-amber-600 font-bold rounded-lg border border-amber-200 hover:bg-amber-100">Minor</button>
                            <button type="button" className="flex-1 py-2 bg-rose-50 text-rose-600 font-bold rounded-lg border border-rose-200 hover:bg-rose-100">Sentinel</button>
                        </div>
                    </div>
                    <button type="button" onClick={() => setIsReportOpen(false)} className="w-full bg-emerald-600 text-white py-4 rounded-xl font-black uppercase tracking-[4px] text-xs hover:bg-emerald-700 transition-colors">Submit Report</button>
                </form>
            </ActionModal>
        </div>
    );
}

function CentralStoresDashboard({ onBack }) {
    const [isPOOpen, setIsPOOpen] = useState(false);

    return (
        <div className="p-10 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500 pb-32">
            <div className="flex justify-between items-end">
                <div>
                    <button onClick={onBack} className="text-slate-600 font-black text-[10px] uppercase tracking-[4px] flex items-center gap-2 hover:translate-x-[-5px] transition-all mb-3"><ChevronRight size={16} className="rotate-180" /> Supply Chain</button>
                    <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">Central Stores</h2>
                    <div className="flex items-center gap-3 mt-4">
                        <span className="px-3 py-1 bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-widest rounded-lg border border-slate-200">General Inventory</span>
                        <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest rounded-lg border border-emerald-100">Stock: Good</span>
                    </div>
                </div>
                <button onClick={() => setIsPOOpen(true)} className="px-6 py-3 bg-slate-800 text-white rounded-xl shadow-lg shadow-slate-900/20 hover:bg-slate-900 transition-all font-black text-xs uppercase tracking-widest flex items-center gap-2"><ShoppingCart size={16}/> New Purchase Order</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <ModernKPI label="Total Requisitions" value="48" icon={ClipboardList} trend="+8 Today" color="slate" />
                <ModernKPI label="Stock Value" value="₹18.5L" icon={DollarSign} trend="Stable" color="emerald" />
                <ModernKPI label="Pending Delivery" value="12" icon={Truck} trend="Delayed: 2" color="amber" />
                <ModernKPI label="Low Stock Items" value="5" icon={AlertTriangle} trend="Restock" color="rose" critical />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
                    <div className="px-8 py-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                        <h3 className="font-black text-slate-900 flex items-center gap-3 uppercase tracking-wider text-[11px]">
                            <Package size={16} className="text-slate-600"/> Departmental Indents
                        </h3>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Live Feed</span>
                    </div>
                    <div className="p-6">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-[9px] font-black text-slate-400 uppercase tracking-[2px] border-b border-slate-100">
                                    <th className="pb-3 pl-2">Indent ID</th>
                                    <th className="pb-3">Department</th>
                                    <th className="pb-3 text-center">Items</th>
                                    <th className="pb-3">Requested By</th>
                                    <th className="pb-3 text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody className="text-xs font-bold text-slate-700">
                                <tr className="border-b border-slate-50 hover:bg-slate-50">
                                    <td className="py-4 pl-2">IND-2201</td>
                                    <td className="py-4">Housekeeping</td>
                                    <td className="py-4 text-center">Cleaning Fluid (50L)</td>
                                    <td className="py-4">Sup. Rajesh</td>
                                    <td className="py-4 text-right"><span className="text-emerald-500">Dispatched</span></td>
                                </tr>
                                <tr className="border-b border-slate-50 hover:bg-slate-50">
                                    <td className="py-4 pl-2">IND-2204</td>
                                    <td className="py-4">Admin Block</td>
                                    <td className="py-4 text-center">A4 Paper (20 Reams)</td>
                                    <td className="py-4">Mgr. Sarah</td>
                                    <td className="py-4 text-right"><span className="text-amber-500">Processing</span></td>
                                </tr>
                                <tr className="border-b border-slate-50 hover:bg-slate-50">
                                    <td className="py-4 pl-2">IND-2205</td>
                                    <td className="py-4">Nurse Station A</td>
                                    <td className="py-4 text-center">Hand Sanitizer (100)</td>
                                    <td className="py-4">Sr. Nurse Joy</td>
                                    <td className="py-4 text-right"><span className="text-rose-500">Out of Stock</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 p-8 flex flex-col">
                    <h3 className="font-black text-slate-900 uppercase tracking-wider text-[11px] mb-6 flex items-center gap-2"><BarChart3 size={16} className="text-slate-600"/> Monthly Consumption</h3>
                    <div className="flex-1 flex flex-col justify-end space-y-4">
                        <div className="space-y-1">
                            <div className="flex justify-between text-[10px] font-bold text-slate-500"><span>Linen</span><span>85%</span></div>
                            <div className="w-full bg-slate-100 h-2 rounded-full"><div className="w-[85%] h-full bg-slate-600 rounded-full"></div></div>
                        </div>
                        <div className="space-y-1">
                            <div className="flex justify-between text-[10px] font-bold text-slate-500"><span>Stationery</span><span>42%</span></div>
                            <div className="w-full bg-slate-100 h-2 rounded-full"><div className="w-[42%] h-full bg-blue-500 rounded-full"></div></div>
                        </div>
                        <div className="space-y-1">
                            <div className="flex justify-between text-[10px] font-bold text-slate-500"><span>Hygiene</span><span>92%</span></div>
                            <div className="w-full bg-slate-100 h-2 rounded-full"><div className="w-[92%] h-full bg-emerald-500 rounded-full"></div></div>
                        </div>
                    </div>
                </div>
            </div>

            <ActionModal title="Raise Purchase Order" isOpen={isPOOpen} onClose={() => setIsPOOpen(false)}>
                <form className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Vendor</label>
                        <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-slate-500">
                            <option>Global Supplies Ltd.</option>
                            <option>City Stationery House</option>
                            <option>MediClean Solutions</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Item Details</label>
                        <input className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-slate-500" placeholder="Item Name & Spec..." />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Quantity</label>
                            <input type="number" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-slate-500" placeholder="0" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Est. Cost</label>
                            <input className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-slate-500" placeholder="₹" />
                        </div>
                    </div>
                    <button type="button" onClick={() => setIsPOOpen(false)} className="w-full bg-slate-800 text-white py-4 rounded-xl font-black uppercase tracking-[4px] text-xs hover:bg-slate-900 transition-colors">Generate PO</button>
                </form>
            </ActionModal>
        </div>
    );
}

function SurgicalStoresDashboard({ onBack }) {
    const [isIssueOpen, setIsIssueOpen] = useState(false);

    return (
        <div className="p-10 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500 pb-32">
            <div className="flex justify-between items-end">
                <div>
                    <button onClick={onBack} className="text-teal-600 font-black text-[10px] uppercase tracking-[4px] flex items-center gap-2 hover:translate-x-[-5px] transition-all mb-3"><ChevronRight size={16} className="rotate-180" /> Supply Chain</button>
                    <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">Surgical Stores</h2>
                    <div className="flex items-center gap-3 mt-4">
                        <span className="px-3 py-1 bg-teal-50 text-teal-600 text-[10px] font-black uppercase tracking-widest rounded-lg border border-teal-100">Clinical Assets</span>
                        <span className="px-3 py-1 bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-lg border border-slate-100">Restricted Access</span>
                    </div>
                </div>
                <button onClick={() => setIsIssueOpen(true)} className="px-6 py-3 bg-teal-600 text-white rounded-xl shadow-lg shadow-teal-900/20 hover:bg-teal-700 transition-all font-black text-xs uppercase tracking-widest flex items-center gap-2"><Scissors size={16}/> Issue to OT</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <ModernKPI label="Implants Value" value="₹1.2Cr" icon={DollarSign} trend="High Value" color="teal" />
                <ModernKPI label="Expiring Implants" value="3" icon={Clock} trend="< 60 Days" color="rose" critical />
                <ModernKPI label="Surgical Kits" value="45/50" icon={Briefcase} trend="Sterile" color="emerald" />
                <ModernKPI label="Consignment Stock" value="12" icon={Tag} trend="Vendor Owned" color="slate" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
                    <div className="px-8 py-6 border-b border-slate-50 flex justify-between items-center bg-teal-50/20">
                        <h3 className="font-black text-slate-900 flex items-center gap-3 uppercase tracking-wider text-[11px]">
                            <Target size={16} className="text-teal-600"/> High Value Implant Tracker
                        </h3>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Real-time Status</span>
                    </div>
                    <div className="p-6">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-[9px] font-black text-slate-400 uppercase tracking-[2px] border-b border-slate-100">
                                    <th className="pb-3 pl-2">Asset ID</th>
                                    <th className="pb-3">Item Name</th>
                                    <th className="pb-3 text-center">Batch/Serial</th>
                                    <th className="pb-3">Expiry</th>
                                    <th className="pb-3 text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody className="text-xs font-bold text-slate-700">
                                <tr className="border-b border-slate-50 hover:bg-teal-50/10">
                                    <td className="py-4 pl-2">IMP-9921</td>
                                    <td className="py-4">Drug Eluting Stent (3.5mm)</td>
                                    <td className="py-4 text-center">B-22190</td>
                                    <td className="py-4 text-emerald-600">2027</td>
                                    <td className="py-4 text-right"><span className="bg-emerald-100 text-emerald-600 px-2 py-1 rounded text-[9px]">Available</span></td>
                                </tr>
                                <tr className="border-b border-slate-50 hover:bg-teal-50/10">
                                    <td className="py-4 pl-2">IMP-8812</td>
                                    <td className="py-4">Total Knee Replacement (Left)</td>
                                    <td className="py-4 text-center">S-11029</td>
                                    <td className="py-4 text-rose-500">Oct 2025</td>
                                    <td className="py-4 text-right"><span className="bg-rose-100 text-rose-600 px-2 py-1 rounded text-[9px]">Expiring Soon</span></td>
                                </tr>
                                <tr className="border-b border-slate-50 hover:bg-teal-50/10">
                                    <td className="py-4 pl-2">IMP-7721</td>
                                    <td className="py-4">Pacemaker (Dual Chamber)</td>
                                    <td className="py-4 text-center">S-99120</td>
                                    <td className="py-4">2028</td>
                                    <td className="py-4 text-right"><span className="bg-slate-100 text-slate-500 px-2 py-1 rounded text-[9px]">Reserved (OT-2)</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 p-8 flex flex-col">
                    <h3 className="font-black text-slate-900 uppercase tracking-wider text-[11px] mb-6 flex items-center gap-2"><Settings size={16} className="text-teal-600"/> CSSD Batch Status</h3>
                    <div className="space-y-4">
                        <div className="p-4 bg-teal-50 rounded-2xl border border-teal-100">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-[10px] font-black uppercase tracking-widest text-teal-800">Autoclave A</span>
                                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                            </div>
                            <p className="text-xs font-bold text-slate-600">Ortho Sets (Cycle 4)</p>
                            <p className="text-[9px] text-slate-400 font-bold mt-1">Ends in 15 mins</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">ETO Sterilizer</span>
                                <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                            </div>
                            <p className="text-xs font-bold text-slate-600">Plastic Consumables</p>
                            <p className="text-[9px] text-slate-400 font-bold mt-1">Cooling Down</p>
                        </div>
                    </div>
                </div>
            </div>

            <ActionModal title="Log Implant Usage / Issue" isOpen={isIssueOpen} onClose={() => setIsIssueOpen(false)}>
                <form className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Patient MRN</label>
                        <input className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-teal-500" placeholder="SGR-XXXX" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Scan Barcode (GS1)</label>
                        <div className="relative">
                            <input className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-12 py-3 text-sm font-bold outline-none focus:border-teal-500" placeholder="Scan..." />
                            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Surgeon</label>
                        <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-teal-500">
                            <option>Dr. Robert Chen</option>
                            <option>Dr. Sarah Miller</option>
                            <option>Dr. Ortho Surgeon</option>
                        </select>
                    </div>
                    <button type="button" onClick={() => setIsIssueOpen(false)} className="w-full bg-teal-600 text-white py-4 rounded-xl font-black uppercase tracking-[4px] text-xs hover:bg-teal-700 transition-colors">Record Usage</button>
                </form>
            </ActionModal>
        </div>
    );
}

function ApothecaryHubView({ onBack }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All Items');

  const filteredStock = useMemo(() => {
    return PHARMACY_STOCK.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            item.batch.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = selectedFilter === 'All Items' || item.category === selectedFilter;
      return matchesSearch && matchesFilter;
    });
  }, [searchTerm, selectedFilter]);

  const categories = ['All Items', 'Medicines', 'IVF Kits', 'Surgical', 'Fluids'];

  return (
    <div className="p-10 max-w-7xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000 no-scrollbar pb-40">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
        <div className="space-y-3">
          <button onClick={onBack} className="text-[#2563EB] font-black text-[11px] uppercase tracking-[4px] flex items-center gap-2 hover:translate-x-[-5px] transition-all"><ChevronRight size={16} className="rotate-180" /> Hub Core</button>
          <h2 className="text-6xl font-black text-slate-900 tracking-tighter leading-none flex items-center gap-6"><div className="p-3.5 bg-[#2563EB] text-white rounded-[1.5rem] shadow-2xl"><Pill size={36} /></div>Sagar <span className="text-[#2563EB]">Apothecary</span></h2>
        </div>
        
        <div className="flex items-center gap-4">
           <div className="relative group">
             <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#2563EB] transition-colors" size={18} />
             <input type="text" placeholder="Search Inventory..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-14 pr-8 py-4 bg-white border border-slate-100 rounded-[2rem] text-sm w-80 shadow-2xl focus:ring-4 focus:ring-[#2563EB]/5 outline-none font-bold placeholder:text-slate-200 text-slate-900" />
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ModernKPI label="Total SKUs" value="2,482" icon={Package} trend="+12 New" color="slate" />
        <ModernKPI label="Expiring (30d)" value="18" icon={Clock} trend="Urgent" color="rose" critical />
        <ModernKPI label="Stock Value" value="₹42.8L" icon={DollarSign} trend="Monthly" color="slate" />
        <ModernKPI label="Dispensed Today" value="1,204" icon={Activity} trend="High" color="slate" />
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
        <div className="px-10 py-8 border-b border-slate-50 bg-slate-50/20 flex flex-col lg:flex-row justify-between items-center gap-6">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-[#2563EB] border border-blue-100 shadow-sm"><Archive size={24} /></div>
              <div>
                 <h3 className="text-slate-900 font-black text-lg uppercase tracking-widest leading-none">Stock Ledger</h3>
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[2px] mt-1">Real-time Inventory</p>
              </div>
           </div>
           
           <div className="flex gap-2 overflow-x-auto no-scrollbar max-w-full">
              {categories.map(cat => (
                <button key={cat} onClick={() => setSelectedFilter(cat)} className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all border ${selectedFilter === cat ? 'bg-[#2563EB] text-white border-transparent shadow-lg shadow-blue-900/10' : 'bg-white text-slate-400 border-slate-100 hover:border-blue-200 hover:text-[#2563EB]'}`}>{cat}</button>
              ))}
           </div>
        </div>

        <div className="p-4">
          <table className="w-full text-slate-900">
            <thead>
              <tr className="text-slate-400 text-[9px] font-black uppercase tracking-[3px] border-b border-slate-50">
                <th className="px-6 py-6 text-left">Asset Details</th>
                <th className="px-6 py-6 text-center">Batch / Expiry</th>
                <th className="px-6 py-6 text-center">Consumption</th>
                <th className="px-6 py-6 text-center">Quant Level</th>
                <th className="px-6 py-6 text-right pr-12">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredStock.length > 0 ? (
                filteredStock.map((item) => (
                  <tr key={item.id} className="group hover:bg-blue-50/30 transition-all">
                    <td className="px-6 py-6">
                       <p className="text-slate-900 font-black text-base tracking-tight">{item.name}</p>
                       <p className="text-[10px] font-bold text-[#2563EB] uppercase tracking-widest mt-1 opacity-70">{item.category} • {item.unit}</p>
                    </td>
                    <td className="text-center">
                       <p className="text-[11px] font-black text-slate-700 tracking-widest">{item.batch}</p>
                       <p className={`text-[9px] font-bold mt-1 ${item.expiry.includes('2025') ? 'text-rose-400' : 'text-slate-400'}`}>{item.expiry}</p>
                    </td>
                    <td className="text-center w-32">
                        <div className="h-8 w-24 mx-auto opacity-60">
                            <SimpleSparkline data={item.trend} color={item.status === 'Low Stock' ? '#F43F5E' : '#2563EB'} height={30} />
                        </div>
                    </td>
                    <td className="text-center">
                       <div className="flex flex-col items-center">
                          <p className={`text-base font-black tracking-tighter ${item.stock <= 20 ? 'text-rose-500' : 'text-slate-900'}`}>{item.stock}</p>
                          <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-tighter ${
                            item.status === 'In Stock' ? 'bg-emerald-50 text-emerald-600' : 
                            item.status === 'Low Stock' ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'
                          }`}>
                            {item.status}
                          </span>
                       </div>
                    </td>
                    <td className="text-right pr-12">
                       <button className="px-5 py-2.5 bg-white border border-slate-100 rounded-xl font-black text-[9px] uppercase tracking-widest text-slate-700 shadow-sm hover:bg-[#2563EB] hover:text-white hover:border-transparent transition-all">Restock</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="py-20 text-center">
                      <AlertCircle size={40} className="mx-auto text-slate-200 mb-4" />
                      <p className="text-xs font-black uppercase tracking-[8px] text-slate-300">No Asset Matched</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// --- MAIN WRAPPERS ---

function DashboardOverview({ onSelectSegment, currentTime }) {
  const hours = currentTime.getHours();
  let greeting = 'Good Evening';
  let Icon = Moon;
  if (hours < 12) { greeting = 'Good Morning'; Icon = Sunrise; }
  else if (hours < 17) { greeting = 'Good Afternoon'; Icon = Sun; }

  return (
    <div className="p-10 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-700 no-scrollbar pb-32">
      {/* HEADER CARD */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-lg shadow-slate-200/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-50 to-transparent rounded-bl-[10rem] opacity-50 -z-10"></div>
        <div>
          <div className="flex items-center gap-3 mb-2">
             <div className="p-2 bg-[#2563EB] rounded-lg text-white shadow-lg shadow-blue-500/30"><Icon size={18} /></div>
             <p className="text-[10px] font-black text-[#2563EB] uppercase tracking-[4px]">{greeting}, Admin</p>
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter leading-none mb-3">Sagar Hospitals <span className="text-[#2563EB]">Command Console</span></h2>
          <div className="flex flex-wrap items-center gap-4">
             <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100"><Calendar size={12} className="text-[#2563EB]" /><span className="text-[11px] font-bold text-slate-700 uppercase tracking-widest">{currentTime.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</span></div>
             <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100"><Timer size={12} className="text-[#2563EB]" /><span className="text-[11px] font-bold text-slate-700 uppercase tracking-widest">{currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span></div>
          </div>
        </div>
        <div className="flex gap-3 mt-6 lg:mt-0">
          <button className="px-6 py-3 bg-white border border-slate-200 rounded-xl text-[10px] font-black text-slate-900 shadow-sm hover:shadow-md transition-all uppercase tracking-widest hover:border-[#2563EB]" onClick={() => onSelectSegment({ name: 'Sagar Apothecary', parent: 'Supply Chain' })}>Pharmacy Hub</button>
          <button className="px-6 py-3 bg-[#2563EB] text-white rounded-xl text-[10px] font-black shadow-lg shadow-blue-900/20 hover:bg-blue-950 transition-all uppercase tracking-widest flex items-center gap-2" onClick={() => onSelectSegment({ name: 'New Patient Entry' })}><UserPlus size={14} /> Enroll Identity</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ModernKPI label="Total Bookings" value="248" icon={Calendar} trend="+12" color="slate">
            <div className="h-8 mt-2 opacity-50"><SimpleSparkline data={[10, 25, 15, 30, 20, 45, 40]} color="#2563EB" /></div>
        </ModernKPI>
        <ModernKPI label="Registry Growth" value="42" icon={UserPlus} trend="+8.4%" color="slate">
             <div className="h-8 mt-2 opacity-50"><SimpleSparkline data={[5, 8, 12, 10, 15, 20]} color="#059669" /></div>
        </ModernKPI>
        <ModernKPI label="Revenue Stream" value="₹12.4L" icon={DollarSign} trend="+14%" color="slate">
             <div className="h-8 mt-2 opacity-50"><SimpleSparkline data={[40, 30, 60, 50, 80, 70]} color="#2563EB" /></div>
        </ModernKPI>
        <ModernKPI label="Cost Variance" value="4.2%" icon={AlertCircle} trend="Alert" color="rose" critical>
             <div className="h-8 mt-2 opacity-50"><SimpleSparkline data={[2, 2, 3, 2, 8, 10]} color="#E11D48" /></div>
        </ModernKPI>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* BED OCCUPANCY MAP */}
        <div className="lg:col-span-1 bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden flex flex-col">
          <div className="px-6 py-6 border-b border-slate-50 flex justify-between items-center">
             <h3 className="font-black text-slate-900 flex items-center gap-3 uppercase tracking-wider text-[10px]"><Bed size={16} className="text-[#2563EB]" /> Live Occupancy</h3>
             <span className="text-[9px] font-black text-slate-400">82% Full</span>
          </div>
          <div className="p-6 flex-1">
             <BedOccupancyGrid />
             <div className="mt-6 pt-4 border-t border-slate-50 text-[10px] text-slate-400 leading-relaxed">
                <span className="font-bold text-slate-700">Insight:</span> ICU capacity is reaching threshold. Consider diverting non-critical post-op to HDU.
             </div>
          </div>
        </div>

        {/* REVENUE GRAPH */}
        <div className="lg:col-span-2 bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col">
            <div className="px-6 py-6 border-b border-slate-50 flex justify-between items-center">
                <h3 className="font-black text-slate-900 flex items-center gap-3 uppercase tracking-wider text-[10px]"><BarChart3 size={16} className="text-[#2563EB]" /> Financial Performance</h3>
                <div className="flex gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#2563EB]"></span><span className="text-[9px] font-bold text-slate-500 uppercase mr-2">OPD</span>
                    <span className="w-3 h-3 rounded-full bg-slate-300"></span><span className="text-[9px] font-bold text-slate-500 uppercase">IPD</span>
                </div>
            </div>
            <div className="p-6 flex items-end justify-between h-48 gap-4">
                {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col justify-end gap-1 group h-full cursor-pointer">
                         <div className="w-full bg-[#2563EB] rounded-t-lg transition-all duration-500 group-hover:bg-blue-700 relative" style={{ height: `${h}%` }}>
                             <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">₹{h}L</div>
                         </div>
                         <div className="w-full bg-slate-200 rounded-b-lg h-4 opacity-50"></div>
                    </div>
                ))}
            </div>
            <div className="px-6 pb-6 flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
        </div>
      </div>

      {/* PATIENT SATISFACTION & RECENT LOGINS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <div className="lg:col-span-2 bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden group">
            <div className="px-8 py-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
              <h3 className="font-black text-slate-900 flex items-center gap-3 uppercase tracking-wider text-[10px]"><Clock size={16} className="text-[#2563EB]" /> Active Admissions</h3>
              <button className="text-[9px] font-black text-[#2563EB] uppercase tracking-widest hover:underline">View All</button>
            </div>
            <div className="p-2">
              <table className="w-full">
                <thead>
                  <tr className="text-slate-400 text-left font-black uppercase text-[9px] tracking-[2.5px]">
                    <th className="px-6 pb-4 pt-4">Identity Profile</th>
                    <th className="px-6 pb-4 pt-4 text-center">Unit</th>
                    <th className="px-6 pb-4 pt-4 text-center">Since</th>
                    <th className="px-6 pb-4 pt-4 text-right pr-12">State</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                   <tr className="group hover:bg-slate-50 transition-all duration-300"><td className="px-6 py-5 font-black text-slate-900 text-[15px] tracking-tight">Sarah Jenkins<p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1 opacity-70">SGR-9921</p></td><td className="px-6 py-5 font-bold text-slate-500 text-[10px] uppercase tracking-widest text-center">Elite IVF</td><td className="px-6 py-5 font-bold text-slate-400 text-[10px] text-center"><div className="flex items-center justify-center gap-2"><Timer size={10} className="text-[#2563EB]/40" />10:15 AM</div></td><td className="px-6 py-5 text-right pr-6"><span className="px-4 py-2 rounded-xl text-[8px] font-black uppercase border tracking-widest transition-all inline-block border-slate-100 bg-white text-slate-700 group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-transparent shadow-sm">Admitted</span></td></tr>
                   <tr className="group hover:bg-slate-50 transition-all duration-300"><td className="px-6 py-5 font-black text-slate-900 text-[15px] tracking-tight">Mark Thompson<p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1 opacity-70">SGR-9924</p></td><td className="px-6 py-5 font-bold text-slate-500 text-[10px] uppercase tracking-widest text-center">Ortho</td><td className="px-6 py-5 font-bold text-slate-400 text-[10px] text-center"><div className="flex items-center justify-center gap-2"><Timer size={10} className="text-[#2563EB]/40" />09:42 AM</div></td><td className="px-6 py-5 text-right pr-6"><span className="px-4 py-2 rounded-xl text-[8px] font-black uppercase border tracking-widest transition-all inline-block border-slate-100 bg-white text-slate-700 group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-transparent shadow-sm">Surgery</span></td></tr>
                   <tr className="group hover:bg-slate-50 transition-all duration-300"><td className="px-6 py-5 font-black text-slate-900 text-[15px] tracking-tight">David Wilson<p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1 opacity-70">SGR-9932</p></td><td className="px-6 py-5 font-bold text-slate-500 text-[10px] uppercase tracking-widest text-center">Pediatrics</td><td className="px-6 py-5 font-bold text-slate-400 text-[10px] text-center"><div className="flex items-center justify-center gap-2"><Timer size={10} className="text-[#2563EB]/40" />08:50 AM</div></td><td className="px-6 py-5 text-right pr-6"><span className="px-4 py-2 rounded-xl text-[8px] font-black uppercase border tracking-widest transition-all inline-block border-slate-100 bg-white text-slate-700 group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-transparent shadow-sm">Discharge</span></td></tr>
                </tbody>
              </table>
            </div>
         </div>
         
         <div className="bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 p-8 flex flex-col justify-center items-center text-center">
            <div className="mb-4 bg-emerald-50 p-4 rounded-full text-emerald-600"><Smile size={32} /></div>
            <h3 className="text-3xl font-black text-slate-900 mb-1">4.8/5</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[3px] mb-6">Patient CSAT Score</p>
            <div className="w-full space-y-3">
                <div className="flex justify-between text-[10px] font-bold text-slate-500"><span>Amenities</span><span>4.9</span></div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full"><div className="w-[98%] h-full bg-emerald-500 rounded-full"></div></div>
                <div className="flex justify-between text-[10px] font-bold text-slate-500"><span>Nursing</span><span>4.7</span></div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full"><div className="w-[94%] h-full bg-[#2563EB] rounded-full"></div></div>
                <div className="flex justify-between text-[10px] font-bold text-slate-500"><span>Food</span><span>4.2</span></div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full"><div className="w-[84%] h-full bg-amber-400 rounded-full"></div></div>
            </div>
         </div>
      </div>
    </div>
  );
}

// LOGIN SCREEN
function LoginScreen({ onLogin, error }) {
  const [currentBg, setCurrentBg] = useState(0);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const backgrounds = [
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80", 
    "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80", 
    "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&q=80", 
    "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgrounds.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white flex overflow-hidden font-sans no-scrollbar">
      <div className="hidden lg:flex w-1/2 relative flex-col justify-between p-16 overflow-hidden border-r border-slate-100 bg-slate-50">
        <div className="absolute inset-0 z-0">
          {backgrounds.map((bg, idx) => (
            <div key={idx} className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === currentBg ? 'opacity-100' : 'opacity-0'}`}>
               <img src={bg} alt="Background" className="w-full h-full object-cover scale-105" />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent"></div>
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-16 animate-in slide-in-from-left duration-700"><div className="bg-[#2563EB] p-3 rounded-2xl shadow-xl shadow-blue-900/20"><Activity className="text-white w-8 h-8" /></div><div><h1 className="text-3xl font-black text-[#2563EB] tracking-tighter leading-none uppercase">Sagar</h1><p className="text-[11px] font-black text-blue-400 uppercase tracking-[4px] mt-1">Hospitals Group</p></div></div>
          <div className="space-y-10 max-w-lg mt-24 animate-in slide-in-from-bottom duration-1000"><div className="space-y-2"><p className="text-[10px] font-black text-[#2563EB] uppercase tracking-[6px] opacity-80">Established 2010</p><h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-tight uppercase">A Legacy of <br/>Healthcare <br/> Excellence</h2></div><p className="text-slate-600 text-2xl font-medium leading-relaxed italic border-l-4 border-[#2563EB] font-sans pl-8 py-3 max-w-md bg-white/50 backdrop-blur-sm rounded-r-xl">"Every heartbeat, every hope—we're here to turn your dream of parenthood into a reality."</p></div>
        </div>
        <div className="relative z-10 flex gap-12 border-t border-slate-200/50 pt-12 animate-in fade-in delay-500 duration-1000">
            <div className="space-y-1">
                <p className="text-4xl font-black text-[#2563EB] tracking-tighter leading-none">10+</p>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-tight">Years of <br/>Commitment</p>
            </div>
            <div className="space-y-1 border-l border-slate-200/50 pl-12">
                <p className="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-none text-[#2563EB]">Premier</p>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-tight">Medical <br/>Institute</p>
            </div>
        </div>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md space-y-12">
          <div className="text-center lg:text-left space-y-2">
            <h3 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Terminal Login</h3>
            <p className="text-slate-400 text-sm font-bold uppercase tracking-widest opacity-60">Authentication Required</p>
          </div>
          <form onSubmit={(e) => onLogin(e, email, password)} className="space-y-8">
            {error && (
               <div className="bg-rose-50 text-rose-600 p-4 rounded-[1.5rem] text-xs font-bold flex items-center gap-3 border border-rose-100 animate-in fade-in zoom-in-95">
                  <AlertCircle size={16} /> {error}
               </div>
            )}
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[4px] ml-4">Email ID</label>
                <div className="relative group">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#2563EB] transition-colors" size={18} />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="admin@sagarhospitals.com" className="w-full pl-14 pr-6 py-5 bg-slate-50 border-2 border-transparent rounded-[2rem] text-sm font-bold focus:border-[#2563EB]/10 focus:bg-white transition-all outline-none text-slate-800" />
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center px-4">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-[4px]">Password</label>
                  <button type="button" className="text-[9px] font-black text-[#2563EB] uppercase tracking-widest hover:underline">Forgot Key?</button>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#2563EB] transition-colors" size={18} />
                  <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••••••" className="w-full pl-14 pr-6 py-5 bg-slate-50 border-2 border-transparent rounded-[2rem] text-sm font-bold focus:border-[#2563EB]/10 focus:bg-white transition-all outline-none text-slate-800" />
                </div>
              </div>
            </div>
            <button type="submit" className="w-full py-6 bg-[#2563EB] text-white rounded-[2.5rem] font-black text-xs uppercase tracking-[6px] shadow-2xl hover:bg-blue-950 transition-all flex items-center justify-center gap-4 hover:scale-[1.01] active:scale-[0.98]">
              Authorize Access <ArrowRight size={16} />
            </button>
            <p className="text-center text-[10px] font-bold text-slate-400 mt-4 uppercase tracking-widest">
              <strong className="text-[#2563EB]">Demo Mode:</strong> Any credentials will work
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

// --- SHARED MODAL & PANELS ---

function ActionModal({ title, isOpen, onClose, children }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose}>
      <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-slate-100" onClick={e => e.stopPropagation()}>
         <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
            <h3 className="text-xl font-black text-slate-900 tracking-tight">{title}</h3>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400"><X size={20} /></button>
         </div>
         <div className="p-8">
            {children}
         </div>
      </div>
    </div>
  );
}

function NotificationPanel({ onClose }) {
  return (
    <>
      <div className="fixed inset-0 z-[60] bg-transparent" onClick={onClose}></div>
      <div className="absolute top-16 right-0 z-[70] w-96 bg-[#1e293b] rounded-[2rem] shadow-[0_35px_60px_-15px_rgba(0,0,0,0.6)] border-[6px] border-white overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300 origin-top-right">
        <div className="p-6 bg-[#2563EB] flex justify-between items-center relative overflow-hidden">
           <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
           <div className="relative z-10">
             <h3 className="text-white font-black text-lg tracking-tight leading-none">Notifications</h3>
             <p className="text-[10px] font-bold text-blue-100/80 uppercase tracking-widest mt-1">System Feed</p>
           </div>
           <button className="relative z-10 text-[9px] font-black bg-black/20 hover:bg-black/40 text-white px-3 py-1.5 rounded-lg uppercase tracking-widest transition-all backdrop-blur-sm flex items-center gap-2">
             Clear <CheckSquare size={10} />
           </button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto no-scrollbar p-3 space-y-2">
           {MOCK_NOTIFICATIONS.map((note) => {
             const styles = {
               alert: 'bg-rose-500/10 border-rose-500/20 text-rose-200',
               warning: 'bg-amber-500/10 border-amber-500/20 text-amber-200',
               success: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-200',
               info: 'bg-slate-800 border-slate-700 text-slate-300'
             };
             const Icon = note.icon;
             return (
                 <div key={note.id} className={`p-4 rounded-2xl transition-all border ${styles[note.type]} hover:bg-white/5 cursor-pointer flex gap-4 relative group`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-black/20 shrink-0`}>
                       <Icon size={18} />
                    </div>
                    <div className="flex-1">
                       <div className="flex justify-between items-start mb-1">
                          <h4 className="text-sm font-black text-white leading-tight">{note.title}</h4>
                          <span className="text-[9px] font-bold opacity-60 uppercase tracking-wide">{note.time}</span>
                       </div>
                       <p className="text-xs font-medium opacity-80 leading-relaxed line-clamp-2">{note.msg}</p>
                    </div>
                 </div>
              );
           })}
        </div>
        <div className="p-4 border-t border-slate-700 bg-[#1e293b] text-center">
           <button className="text-[10px] font-black text-slate-400 hover:text-white uppercase tracking-[3px] transition-all flex items-center justify-center gap-2 w-full py-2 hover:bg-slate-800 rounded-xl">View All Activity <ArrowRight size={12} /></button>
        </div>
      </div>
    </>
  );
}

function DoctorProfileView({ doctor, onBack }) { 
    return (
        <div className="p-10" onClick={onBack}>
            <button className="text-[#2563EB] font-black text-[10px] uppercase tracking-[4px] flex items-center gap-2 hover:translate-x-[-5px] transition-all mb-3"><ChevronRight size={16} className="rotate-180" /> Back</button>
            <h1 className="text-4xl font-black">{doctor.name}</h1>
            <p className="text-slate-500 mt-2">Detailed profile view coming in next sprint.</p>
        </div>
    ); 
}

function PlaceholderContent({ tab }) { return <div className="p-10 text-slate-400">Content for {tab}</div>; }

// --- MAIN APP ---

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expandedDepts, setExpandedDepts] = useState(['clinical', 'logistics']);
  const [expandedSubsets, setExpandedSubsets] = useState(['cli-cardiac', 'cli-spec', 'log-sup', 'cli-neuro']);
  const [selectedSegment, setSelectedSegment] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogin = (e, email, password) => {
    e.preventDefault();
    setIsLoggedIn(true);
    setLoginError('');
  };

  const renderContent = () => {
    if (selectedDoctor) {
      return <DoctorProfileView doctor={selectedDoctor} onBack={() => setSelectedDoctor(null)} />;
    }

    if (selectedSegment) {
        // Specific Dashboard overrides
        if (selectedSegment.name === 'Doctor Directory') return <DoctorDirectoryView onBack={() => setSelectedSegment(null)} onSelectDoctor={setSelectedDoctor} />;
        if (selectedSegment.name === 'Hyperbaric Medicine') return <HyperbaricDashboard segment={selectedSegment} onBack={() => setSelectedSegment(null)} />;
        if (selectedSegment.name === 'Sleep Medicine') return <SleepMedicineDashboard segment={selectedSegment} onBack={() => setSelectedSegment(null)} />;

        // Custom Dashboards
        if (selectedSegment.parent === 'Cardiac Sciences') return <CardiacSpecialtyDashboard segment={selectedSegment} onBack={() => setSelectedSegment(null)} />;
        if (selectedSegment.parent === 'Neurosciences') return <NeuroSpecialtyDashboard segment={selectedSegment} onBack={() => setSelectedSegment(null)} />;
        if (selectedSegment.parent === 'Woman & Child') return <MaternalChildDashboard segment={selectedSegment} onBack={() => setSelectedSegment(null)} />;
        if (selectedSegment.parent === 'Specialized Clinics') return <ClinicDashboard segment={selectedSegment} onBack={() => setSelectedSegment(null)} />;
        if (selectedSegment.parent === 'Laboratory' || selectedSegment.name === 'Central Lab') return <LaboratoryDashboard segment={selectedSegment} onBack={() => setSelectedSegment(null)} />;
        if (selectedSegment.parent === 'Imaging') return <ImagingDashboard segment={selectedSegment} onBack={() => setSelectedSegment(null)} />;
        
        // Supply Chain Dashboards
        if (selectedSegment.name === 'Central Stores') return <CentralStoresDashboard onBack={() => setSelectedSegment(null)} />;
        if (selectedSegment.name === 'Surgical Stores') return <SurgicalStoresDashboard onBack={() => setSelectedSegment(null)} />;

        // Transport Dashboards
        if (selectedSegment.name === 'Ambulance Fleet') return <AmbulanceFleetView onBack={() => setSelectedSegment(null)} />;
        if (selectedSegment.name === 'Vehicle Maintenance') return <VehicleMaintenanceView onBack={() => setSelectedSegment(null)} />;

        // Admin & Ops Views
        if (selectedSegment.name === 'Sagar Hospitals Organogram') return <OrganogramView onBack={() => setSelectedSegment(null)} />;
        if (selectedSegment.name === 'Quality Assurance') return <QualityAssuranceView onBack={() => setSelectedSegment(null)} />;

        // Patient Experience
        if (selectedSegment.name === 'Concierge Services') return <ConciergeServicesView onBack={() => setSelectedSegment(null)} />;

        // Standard Views (Implemented from placeholders)
        if (selectedSegment.name === 'New Patient Entry') return <NewPatientForm onBack={() => setSelectedSegment(null)} />;
        if (selectedSegment.name === 'Sagar Apothecary') return <ApothecaryHubView onBack={() => setSelectedSegment(null)} />;
        if (selectedSegment.name === 'UserProfile') return <GenericSegmentDashboard segment={{name: 'User Profile', parent: 'Account'}} onBack={() => setSelectedSegment(null)} />;
      
        return <GenericSegmentDashboard segment={selectedSegment} onBack={() => setSelectedSegment(null)} />;
    }

    switch (activeTab) {
      case 'dashboard': return <DashboardOverview onSelectSegment={setSelectedSegment} currentTime={time} />;
      default: return <PlaceholderContent tab={activeTab} />;
    }
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} error={loginError} />;
  }

  function NavItem({ icon: Icon, label, active, onClick, collapsed }) {
    return (
      <button onClick={onClick} className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 relative group ${active ? 'bg-[#2563EB] text-white shadow-xl shadow-blue-900/40' : 'text-slate-500 hover:bg-slate-50 hover:text-[#2563EB]'}`}>
        <Icon size={18} className={`${active ? 'animate-pulse' : 'group-hover:scale-110 transition-transform'}`} />
        {!collapsed && <span className="font-bold text-[13px] tracking-tight">{label}</span>}
      </button>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50/50 overflow-hidden font-sans no-scrollbar selection:bg-blue-100 selection:text-blue-900 animate-in fade-in zoom-in-95 duration-1000">
      <style>{`.no-scrollbar::-webkit-scrollbar { display: none; } .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }`}</style>
      
      <aside className={`${sidebarOpen ? 'w-72' : 'w-24'} transition-all duration-500 bg-white flex flex-col z-50 shadow-[4px_0_24px_rgba(0,0,0,0.02)] border-r border-slate-100`}>
        <div className="p-6 flex items-center gap-4 border-b border-slate-50">
          <div className="bg-[#2563EB] p-2.5 rounded-xl shadow-lg shadow-blue-900/20 group cursor-pointer hover:scale-105 transition-transform" onClick={() => {setActiveTab('dashboard'); setSelectedSegment(null); setSelectedDoctor(null);}}>
            <Activity className="text-white w-6 h-6" />
          </div>
          {sidebarOpen && (
            <div className="animate-in fade-in slide-in-from-left-2 duration-500 cursor-pointer" onClick={() => {setActiveTab('dashboard'); setSelectedSegment(null); setSelectedDoctor(null);}}>
              <h1 className="text-xl font-black text-[#2563EB] tracking-tighter leading-none uppercase">Sagar</h1>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-[3px] mt-1">Hospitals</p>
            </div>
          )}
        </div>
        
        <nav className="flex-1 overflow-y-auto py-6 no-scrollbar px-4 space-y-1.5">
          <NavItem icon={LayoutDashboard} label="Command Center" active={activeTab === 'dashboard' && !selectedSegment} collapsed={!sidebarOpen} onClick={() => { setActiveTab('dashboard'); setSelectedSegment(null); setSelectedDoctor(null); }} />
          <div className="pt-6 pb-2 px-4 text-[9px] font-black text-slate-300 uppercase tracking-[3px]">{sidebarOpen ? 'Operations' : '---'}</div>
          {MODULES.map((dept) => (
            <div key={dept.id} className="mb-0.5">
              <button onClick={() => { if (!sidebarOpen) { setActiveTab(dept.id); setSelectedSegment(null); } else setExpandedDepts(prev => prev.includes(dept.id) ? prev.filter(id => id !== dept.id) : [...prev, dept.id]); }} className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 ${activeTab === dept.id ? 'bg-slate-50 text-[#2563EB] font-bold' : 'hover:bg-slate-50/50 text-slate-500'}`}>
                <div className="flex items-center gap-3.5"><dept.icon size={18} className={activeTab === dept.id ? 'text-[#2563EB]' : 'text-slate-400'} /><span className={`font-bold text-[12.5px] tracking-tight ${sidebarOpen ? 'block' : 'hidden'}`}>{dept.name}</span></div>
                {sidebarOpen && (expandedDepts.includes(dept.id) ? <ChevronDown size={14} className="text-slate-300" /> : <ChevronRight size={14} className="text-slate-300" />)}
              </button>
              {sidebarOpen && expandedDepts.includes(dept.id) && (
                <div className="mt-1 space-y-0.5 ml-5 pl-3 border-l border-slate-100 animate-in fade-in slide-in-from-top-1 duration-200">
                  {dept.subsets.map(sub => (
                    <div key={sub.id} className="py-0.5">
                      <button onClick={() => setExpandedSubsets(prev => prev.includes(sub.id) ? prev.filter(id => id !== sub.id) : [...prev, sub.id])} className="w-full flex items-center justify-between py-1.5 text-[9px] font-black text-slate-400 uppercase tracking-widest hover:text-[#2563EB] transition-colors">{sub.name}</button>
                      {expandedSubsets.includes(sub.id) && (
                        <div className="space-y-0.5 mt-1 pb-1">
                          {sub.segments.map(seg => (
                            <button key={seg} onClick={() => { setSelectedSegment({ name: seg, parent: sub.name }); setActiveTab(dept.id); setSelectedDoctor(null); }} className={`w-full text-left py-1.5 px-3 text-[11px] font-bold rounded-lg transition-all flex items-center gap-2 group ${selectedSegment?.name === seg ? 'text-[#2563EB] bg-blue-50' : 'text-slate-500 hover:text-[#2563EB] hover:bg-slate-50'}`}>
                              <div className={`w-1 h-1 rounded-full transition-all ${selectedSegment?.name === seg ? 'bg-[#2563EB]' : 'bg-slate-200 group-hover:bg-[#2563EB]'}`}></div>{seg}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-50">
          <div onClick={() => setSelectedSegment({ name: 'UserProfile', parent: 'Account' })} className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 flex items-center gap-3 shadow-sm hover:shadow-md transition-all cursor-pointer group hover:bg-white hover:border-[#2563EB]/20">
            <div className="w-8 h-8 rounded-xl bg-[#2563EB] flex items-center justify-center text-white font-black text-[10px]">AD</div>
            {sidebarOpen && (
              <div className="overflow-hidden">
                <p className="text-[11px] font-black text-slate-800 truncate uppercase tracking-tighter leading-none group-hover:text-[#2563EB] transition-colors">Director</p>
                <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mt-1">HQ Admin</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-8 z-10 shadow-sm relative">
          <div className="flex items-center gap-6">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2.5 hover:bg-slate-50 rounded-xl text-[#2563EB] transition-all"><Menu size={20} /></button>
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#2563EB]" size={16} />
              <input type="text" placeholder="OmniSearch records..." className="pl-11 pr-6 py-2.5 bg-slate-50 border-none rounded-xl text-sm w-80 focus:ring-2 focus:ring-[#2563EB]/5 outline-none transition-all placeholder:text-slate-400 font-medium text-slate-700" />
            </div>
          </div>
          <div className="flex items-center gap-8">
            <div className="flex flex-col items-end">
               <p className="text-[11px] font-black text-[#2563EB] tracking-widest leading-none">{time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</p>
               <p className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter mt-1">{time.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
            </div>
            <div className="hidden lg:flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-2xl text-[9px] font-black border border-emerald-100 tracking-[1.5px] uppercase"><div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse ring-4 ring-emerald-100"></div>LIVE SYNC</div>
            
            <div className="relative">
               <button onClick={() => setShowNotifications(!showNotifications)} className={`p-2.5 rounded-xl relative transition-all border shadow-sm ${showNotifications ? 'bg-[#2563EB] text-white border-blue-800' : 'bg-white hover:bg-slate-50 text-slate-400 hover:text-[#2563EB] border-slate-100'}`}>
                  <Bell size={20} />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
               </button>
               {showNotifications && <NotificationPanel onClose={() => setShowNotifications(false)} />}
            </div>

            <button onClick={() => setIsLoggedIn(false)} className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center text-white font-black text-xs shadow-md hover:scale-105 transition-all">AD</button>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto no-scrollbar relative bg-white">{renderContent()}</div>
      </main>
    </div>
  );
}