'use client';

import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { setSimulatedRole, setLanguage, toggleOfflineMode, UserRole } from '../store/authSlice';
import { translations, Language } from '../utils/translations';
import { 
  MapPin, AlertTriangle, CheckCircle, Clock, Send, Mic, Image, FileText, 
  Database, UserCheck, Settings, Shield, Activity, TrendingUp, 
  BarChart2, PlusCircle, Search, Users, Bell, Globe, RefreshCw, 
  Wifi, WifiOff, LogOut, Compass, DollarSign, ThumbsUp, MessageSquare, ArrowRight, CheckSquare, Trash2
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, AreaChart, Area, Cell, LineChart, Line } from 'recharts';

// Custom simulated GIS Map
interface Location {
  lat: number;
  lng: number;
  address: string;
}

interface CityCoordinate {
  name: string;
  lat: number;
  lng: number;
  address?: string;
}

const CITY_COORDINATES: CityCoordinate[] = [
  { name: "Anna Nagar Sector A", lat: 13.0850, lng: 80.2710 },
  { name: "Mount Road Crossing", lat: 13.0610, lng: 80.2500 },
  { name: "T. Nagar Market", lat: 13.0420, lng: 80.2260 },
  { name: "Adyar Circle", lat: 13.0060, lng: 80.2570 },
  { name: "Velachery Junction", lat: 12.9800, lng: 80.2230 },
  { name: "Nungambakkam High Rd", lat: 13.0630, lng: 80.2330 }
];

export default function DashboardPage() {
  const dispatch = useDispatch();
  const activeRole = useSelector((state: RootState) => state.auth.activeRole) || 'CITIZEN';
  const currentLang = useSelector((state: RootState) => state.auth.language) || 'en';
  const offlineMode = useSelector((state: RootState) => state.auth.offlineMode) || false;
  
  const t = translations[currentLang];

  // System States
  const [complaints, setComplaints] = useState<any[]>([]);
  const [assignments, setAssignments] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [showNotifications, setShowNotifications] = useState<boolean>(false);
  
  // Submit Form States
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Roads');
  const [isEmergency, setIsEmergency] = useState(false);
  const [selectedCoords, setSelectedCoords] = useState<CityCoordinate>(CITY_COORDINATES[0]);
  const [voiceRecorded, setVoiceRecorded] = useState(false);
  const [voiceSimulating, setVoiceSimulating] = useState(false);
  const [imageAttached, setImageAttached] = useState<string | null>(null);
  const [imageUploading, setImageUploading] = useState(false);
  
  // AI Simulation States
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);

  const [duplicateAlert, setDuplicateAlert] = useState<any>(null);

  // Field Worker States
  const [attendance, setAttendance] = useState<'PRESENT' | 'ABSENT'>('ABSENT');
  const [resolvingId, setResolvingId] = useState<string | null>(null);
  const [resolutionNotes, setResolutionNotes] = useState('');
  const [afterImage, setAfterImage] = useState<string | null>(null);

  // Officer States
  const [selectedWorkerForComplaint, setSelectedWorkerForComplaint] = useState<{ [key: string]: string }>({});

  // Chat States
  const [activeChatComplaintId, setActiveChatComplaintId] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');

  // Forum States
  const [forumPostTitle, setForumPostTitle] = useState('');
  const [forumPostDesc, setForumPostDesc] = useState('');

  // Document verification simulator
  const [docType, setDocType] = useState('Aadhaar');
  const [docNumber, setDocNumber] = useState('');
  const [docName, setDocName] = useState('');
  const [docStatus, setDocStatus] = useState<string | null>(null);

  // Seed Initial Mock Data
  useEffect(() => {
    // Initial complaints
    setComplaints([
      {
        id: "c1",
        title: "Deep Pothole on Mount Road",
        description: "There is a massive pothole right in front of the metro station. It is posing a major safety hazard for two-wheelers, especially at night.",
        category: "Roads",
        status: "ASSIGNED",
        priority: "HIGH",
        address: "Mount Road Metro Station, Chennai",
        lat: 13.0610,
        lng: 80.2500,
        upvotesCount: 15,
        sentiment: "negative",
        isEmergency: false,
        qrCode: "QR_CV_5839",
        createdAt: "2026-06-10T10:00:00.000Z",
        beforeImage: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "c2",
        title: "Sewage Overflowing in Drainage Line",
        description: "The drainage line is clogged and black water is overflowing onto the streets, causing terrible smell and health risks.",
        category: "Drainage",
        status: "SUBMITTED",
        priority: "URGENT",
        address: "24th Main Road, Anna Nagar, Chennai",
        lat: 13.0850,
        lng: 80.2710,
        upvotesCount: 29,
        sentiment: "angry",
        isEmergency: true,
        qrCode: "QR_CV_2039",
        createdAt: "2026-06-11T12:00:00.000Z",
        beforeImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "c3",
        title: "Street Lights Broken for a Week",
        description: "Five street light posts in our street are fully dark, making walking unsafe for women and kids after sunset.",
        category: "Street Lights",
        status: "RESOLVED",
        priority: "MEDIUM",
        address: "T. Nagar Market, Chennai",
        lat: 13.0420,
        lng: 80.2260,
        upvotesCount: 8,
        sentiment: "negative",
        isEmergency: false,
        qrCode: "QR_CV_1194",
        createdAt: "2026-06-08T09:00:00.000Z",
        beforeImage: "https://images.unsplash.com/photo-1509395062183-67c5ad6faff9?auto=format&fit=crop&w=600&q=80",
        afterImage: "https://images.unsplash.com/photo-1565689157193-ee41f450c7e5?auto=format&fit=crop&w=600&q=80"
      }
    ]);

    // Assignments
    setAssignments([
      { id: "a1", complaintId: "c1", workerId: "u2", status: "ACCEPTED", notes: "Assigned for immediate patching", assignedAt: "2026-06-10T11:00:00.000Z" }
    ]);

    // Notifications
    setNotifications([
      { id: "n1", title: "New Complaint Logged", message: "A complaint about drainage overflow has been filed in Anna Nagar.", type: "IN_APP", isRead: false, createdAt: new Date() }
    ]);

    // Audit logs
    setAuditLogs([
      { id: "l1", user: "Officer Ananya", action: "ASSIGN_WORKER", details: "Assigned worker Selvam to 'Deep Pothole on Mount Road'", timestamp: "2026-06-10T11:00:00.000Z" },
      { id: "l2", user: "System AI", action: "AUTO_ROUTE", details: "Auto-routed drainage complaint to Sanitation Board", timestamp: "2026-06-11T12:00:00.000Z" }
    ]);

    // Chat messages
    setChatMessages([
      { sender: "Officer Ananya", content: "Hello, the service team has been dispatched to repair the road block.", time: "10:30 AM" },
      { sender: "Citizen Karthik", content: "Thank you for the prompt action, officer.", time: "10:32 AM" }
    ]);
  }, []);

  // Run AI simulation whenever title/description/category changes
  useEffect(() => {
    if (title.length > 5 || description.length > 10) {
      // Priority Prediction Simulation
      let priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT' = 'LOW';
      let dept = 'General Administration (GEN)';
      const text = (title + ' ' + description).toLowerCase();

      if (category === 'Roads') dept = 'Public Works Department (PWD)';
      if (category === 'Water Supply') dept = 'Water Supply & Sewerage Board (WSSB)';
      if (category === 'Drainage') dept = 'Sanitation and Drainage (SDD)';
      if (category === 'Street Lights') dept = 'Electrical & Street Lighting (ESL)';
      if (category === 'Garbage Collection') dept = 'Solid Waste Management (SWM)';
      if (category === 'Public Safety') dept = 'Municipal Security (MSP)';

      if (text.includes('danger') || text.includes('accident') || text.includes('shock') || text.includes('live wire')) {
        priority = 'URGENT';
      } else if (text.includes('blocked') || text.includes('overflow') || text.includes('no water')) {
        priority = 'HIGH';
      } else if (text.includes('pothole') || text.includes('dark') || text.includes('trash')) {
        priority = 'MEDIUM';
      }

      setAiAnalysis({ priority, dept });

      // Duplicate Check Simulation (If coordinate is Mount Road & Category is Roads, warn)
      if (category === 'Roads' && selectedCoords.name.includes("Mount Road")) {
        setDuplicateAlert({
          title: "Deep Pothole on Mount Road",
          distance: "35m away",
          status: "ASSIGNED"
        });
      } else {
        setDuplicateAlert(null);
      }
    } else {
      setAiAnalysis(null);
      setDuplicateAlert(null);
    }
  }, [title, description, category, selectedCoords]);

  // Voice recording simulation
  const handleSimulateVoice = () => {
    setVoiceSimulating(true);
    setTimeout(() => {
      setVoiceSimulating(false);
      setVoiceRecorded(true);
      addNotification("Voice Note Attached", "Your voice grievance translation has been attached.", "IN_APP");
    }, 2000);
  };

  // Image Upload Simulation
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImageUploading(true);
    setTimeout(() => {
      setImageUploading(false);
      setImageAttached("https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&w=600&q=80");
      addNotification("File Upload Complete", "Proof image successfully stored on AWS S3.", "IN_APP");
    }, 1500);
  };

  // Utility to push notifications
  const addNotification = (title: string, message: string, type = "IN_APP") => {
    const newNotif = {
      id: Math.random().toString(),
      title,
      message,
      type,
      isRead: false,
      createdAt: new Date()
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Citizen Submit Complaint
  const handleSubmitGrievance = (e: React.FormEvent) => {
    e.preventDefault();
    if (duplicateAlert) {
      alert("Duplicate Alert: The system detected that this issue is already registered. Please upvote the existing one.");
      return;
    }

    const newComplaint = {
      id: "c" + (complaints.length + 1),
      title,
      description,
      category,
      status: "SUBMITTED",
      priority: aiAnalysis?.priority || (isEmergency ? 'URGENT' : 'LOW'),
      address: selectedCoords.address || selectedCoords.name,
      lat: selectedCoords.lat,
      lng: selectedCoords.lng,
      upvotesCount: 0,
      sentiment: isEmergency ? "angry" : "neutral",
      isEmergency,
      qrCode: "QR_CV_" + Math.floor(1000 + Math.random() * 9000),
      createdAt: new Date().toISOString(),
      beforeImage: imageAttached || "https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&w=600&q=80"
    };

    setComplaints(prev => [newComplaint, ...prev]);
    
    // Add audit log
    const newLog = {
      id: "l" + (auditLogs.length + 1),
      user: "Citizen",
      action: "SUBMIT_COMPLAINT",
      details: `Logged grievance "${title}" in category ${category}`,
      timestamp: new Date().toISOString()
    };
    setAuditLogs(prev => [newLog, ...prev]);

    // Reset Form
    setTitle('');
    setDescription('');
    setVoiceRecorded(false);
    setImageAttached(null);
    setIsEmergency(false);
    
    // Auto feedback
    addNotification("Grievance Filed Successfully", `Grievance registered. AI auto-assigned to ${aiAnalysis?.dept || 'relevant department'}.`, "IN_APP");
    setActiveTab('dashboard');
  };

  // Upvote complaint
  const handleUpvote = (id: string) => {
    setComplaints(prev => prev.map(c => {
      if (c.id === id) {
        return { ...c, upvotesCount: c.upvotesCount + 1 };
      }
      return c;
    }));
    addNotification("Upvote Registered", "Your support has been added to the grievance.", "IN_APP");
  };

  // Officer assigns worker
  const handleAssignWorker = (complaintId: string) => {
    const workerId = selectedWorkerForComplaint[complaintId];
    if (!workerId) {
      alert("Please select a worker first.");
      return;
    }

    setComplaints(prev => prev.map(c => {
      if (c.id === complaintId) {
        return { ...c, status: "ASSIGNED" };
      }
      return c;
    }));

    const newAsg = {
      id: "a" + (assignments.length + 1),
      complaintId,
      workerId,
      status: "ACCEPTED",
      notes: "Assigned by Officer",
      assignedAt: new Date().toISOString()
    };
    setAssignments(prev => [...prev, newAsg]);

    // Log audit
    const newLog = {
      id: "l" + (auditLogs.length + 1),
      user: "Officer",
      action: "ASSIGN_WORKER",
      details: `Assigned worker Selvam to complaint ${complaintId}`,
      timestamp: new Date().toISOString()
    };
    setAuditLogs(prev => [newLog, ...prev]);

    addNotification("Worker Assigned", "Worker Selvam Murugan has been dispatched to resolve the issue.", "IN_APP");
  };

  // Field worker accepts task / updates progress
  const handleUpdateTaskStatus = (complaintId: string, status: string) => {
    setComplaints(prev => prev.map(c => {
      if (c.id === complaintId) {
        return { ...c, status };
      }
      return c;
    }));

    addNotification("Task Updated", `Grievance status is now ${status}.`, "IN_APP");

    // Clear loading states
    if (status === 'RESOLVED') {
      setResolvingId(null);
      setResolutionNotes('');
      setAfterImage(null);
    }
  };

  // Document Verification simulation
  const handleVerifyDocument = (e: React.FormEvent) => {
    e.preventDefault();
    setDocStatus("verifying");
    setTimeout(() => {
      if (docNumber.length > 5 && docName.trim().length > 2) {
        setDocStatus("verified");
        addNotification("Identity Verified", "Citizenship document verified via municipal integration registry.", "IN_APP");
      } else {
        setDocStatus("failed");
      }
    }, 1500);
  };

  // Chat Simulation sends messages
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const roleName = activeRole === 'CITIZEN' ? 'Citizen' : 'Officer';
    const msg = {
      sender: roleName,
      content: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, msg]);
    setNewMessage('');

    // Simulate reply from officer/citizen
    setTimeout(() => {
      const reply = {
        sender: activeRole === 'CITIZEN' ? 'Officer Ananya' : 'Citizen Karthik',
        content: activeRole === 'CITIZEN' 
          ? "Acknowledged. The service team is working on this. I will keep you updated." 
          : "Thank you for the update, officer. The neighborhood appreciates the quick dispatch.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, reply]);
      addNotification("New Chat Message", `Received updates for complaint thread.`, "IN_APP");
    }, 2000);
  };

  // Discussion Board Submit
  const handleCreateForumPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forumPostTitle || !forumPostDesc) return;
    
    // We add a community complaint
    const newPost = {
      id: "c" + (complaints.length + 1),
      title: forumPostTitle,
      description: forumPostDesc,
      category: "Infrastructure",
      status: "SUBMITTED",
      priority: "LOW",
      address: "Community Forum Area",
      lat: 13.0610,
      lng: 80.2500,
      upvotesCount: 1,
      sentiment: "neutral",
      isEmergency: false,
      createdAt: new Date().toISOString()
    };
    
    setComplaints(prev => [newPost, ...prev]);
    setForumPostTitle('');
    setForumPostDesc('');
    addNotification("Discussion Posted", "Your thread has been posted on the citizen dashboard.", "IN_APP");
    setActiveTab('dashboard');
  };

  // Recharts Mock Analytics Data
  const monthlyData = [
    { name: 'Jan', Resolved: 40, Pending: 24, Budget: 2400 },
    { name: 'Feb', Resolved: 55, Pending: 13, Budget: 2210 },
    { name: 'Mar', Resolved: 86, Pending: 20, Budget: 2290 },
    { name: 'Apr', Resolved: 78, Pending: 27, Budget: 2000 },
    { name: 'May', Resolved: 90, Pending: 18, Budget: 2181 },
    { name: 'Jun', Resolved: 124, Pending: 30, Budget: 2500 },
  ];

  const departmentPerformance = [
    { name: 'Roads (PWD)', ResolutionRate: 85, SLA: 92, Workers: 12 },
    { name: 'Water (WSSB)', ResolutionRate: 78, SLA: 85, Workers: 8 },
    { name: 'Drainage (SDD)', ResolutionRate: 72, SLA: 80, Workers: 10 },
    { name: 'Lighting (ESL)', ResolutionRate: 94, SLA: 98, Workers: 6 },
    { name: 'Garbage (SWM)', ResolutionRate: 88, SLA: 90, Workers: 15 },
  ];

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex flex-col">
      {/* Top Navbar / Simulator Panel */}
      <header className="glass border-b border-white/5 sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center font-bold text-lg text-white shadow-lg shadow-blue-500/20">
            CV
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">{t.appTitle}</h1>
            <p className="text-xs text-zinc-400 font-medium hidden sm:block">{t.subTitle}</p>
          </div>
        </div>

        {/* Dynamic Simulator Control Bar */}
        <div className="flex items-center gap-4 bg-zinc-900/60 border border-white/5 px-3 py-1.5 rounded-xl">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-blue-500 tracking-wider uppercase hidden md:inline">Simulator Role:</span>
            <select 
              value={activeRole} 
              onChange={(e) => {
                dispatch(setSimulatedRole(e.target.value as UserRole));
                setActiveTab('dashboard');
              }}
              className="bg-zinc-800 text-xs text-white border border-white/10 rounded-lg px-2 py-1 outline-none font-medium"
            >
              <option value="CITIZEN">{t.citizen}</option>
              <option value="FIELD_WORKER">{t.field_worker}</option>
              <option value="DEPARTMENT_OFFICER">{t.officer}</option>
              <option value="CITY_ADMIN">{t.city_admin}</option>
              <option value="SUPER_ADMIN">{t.super_admin}</option>
            </select>
          </div>

          <div className="h-4 w-[1px] bg-zinc-700 hidden sm:block"></div>

          {/* Language Switcher */}
          <button 
            onClick={() => dispatch(setLanguage(currentLang === 'en' ? 'ta' : 'en'))}
            className="flex items-center gap-1 text-zinc-400 hover:text-white transition-colors text-xs font-semibold"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{currentLang === 'en' ? 'தமிழ்' : 'English'}</span>
          </button>

          <div className="h-4 w-[1px] bg-zinc-700"></div>

          {/* PWA offline toggle */}
          <button 
            onClick={() => {
              dispatch(toggleOfflineMode());
              addNotification(
                offlineMode ? "Network Reconnected" : "Offline PWA Mode Enabled", 
                offlineMode ? "Live synchronization restored." : "Grievances will be queued locally for offline PWA sync.",
                "IN_APP"
              );
            }}
            className={`flex items-center gap-1.5 transition-colors text-xs font-semibold px-2 py-1 rounded-md ${
              offlineMode ? 'bg-amber-950/40 text-amber-500 border border-amber-500/20' : 'text-emerald-500 hover:bg-emerald-950/20'
            }`}
          >
            {offlineMode ? <WifiOff className="h-3.5 w-3.5" /> : <Wifi className="h-3.5 w-3.5" />}
            <span className="hidden md:inline">{offlineMode ? 'Offline Queue' : 'Online Sync'}</span>
          </button>
        </div>

        {/* Profile and Notifications triggers */}
        <div className="flex items-center gap-3 relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl bg-zinc-900 border border-white/5 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all relative"
          >
            <Bell className="h-4 w-4" />
            {notifications.some(n => !n.isRead) && (
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-blue-600 animate-ping"></span>
            )}
          </button>

          {/* Notifications Drawer */}
          {showNotifications && (
            <div className="absolute top-12 right-0 w-80 glass border border-white/10 rounded-2xl shadow-2xl p-4 z-50">
              <div className="flex items-center justify-between mb-3 border-b border-white/5 pb-2">
                <span className="text-xs font-bold text-white tracking-wide uppercase">Notifications</span>
                <button 
                  onClick={() => setNotifications([])}
                  className="text-[10px] text-zinc-400 hover:text-red-400 font-semibold"
                >
                  Clear All
                </button>
              </div>
              <div className="space-y-2.5 max-h-60 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="text-xs text-zinc-500 text-center py-4">No new alerts.</p>
                ) : (
                  notifications.map(n => (
                    <div key={n.id} className="p-2 bg-zinc-900/60 rounded-xl border border-white/5 flex gap-2">
                      <div className="h-2 w-2 rounded-full bg-blue-500 mt-1.5 shrink-0"></div>
                      <div>
                        <h4 className="text-xs font-bold text-zinc-200">{n.title}</h4>
                        <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">{n.message}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          <div className="flex items-center gap-2">
            <img 
              src={activeRole === 'FIELD_WORKER' ? 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80' : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
              alt="avatar" 
              className="h-8 w-8 rounded-xl object-cover ring-2 ring-blue-500/20"
            />
            <div className="hidden lg:block">
              <p className="text-xs font-bold text-white leading-none">
                {activeRole === 'FIELD_WORKER' ? 'Selvam Murugan' : activeRole === 'DEPARTMENT_OFFICER' ? 'Dr. Ananya Sen' : 'Karthik Rajan'}
              </p>
              <p className="text-[10px] text-zinc-400 mt-0.5 font-medium">{activeRole}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Layout Grid */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Dynamic Sidebar Navigation */}
        <aside className="w-full md:w-64 bg-zinc-950 border-r border-white/5 p-4 flex flex-col gap-1.5 shrink-0">
          <span className="text-[10px] font-bold text-zinc-500 px-3 tracking-wider uppercase mb-2">Portal Navigation</span>
          
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'dashboard' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/15' : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
            }`}
          >
            <BarChart2 className="h-4.5 w-4.5" />
            <span>{t.dashboard}</span>
          </button>

          {activeRole === 'CITIZEN' && (
            <>
              <button 
                onClick={() => setActiveTab('submit-grievance')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === 'submit-grievance' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/15' : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                }`}
              >
                <PlusCircle className="h-4.5 w-4.5" />
                <span>{t.submitComplaint}</span>
              </button>

              <button 
                onClick={() => setActiveTab('forum')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === 'forum' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/15' : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                }`}
              >
                <MessageSquare className="h-4.5 w-4.5" />
                <span>{t.communityForum}</span>
              </button>

              <button 
                onClick={() => setActiveTab('document-verification')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === 'document-verification' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/15' : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                }`}
              >
                <UserCheck className="h-4.5 w-4.5" />
                <span>Document Verification</span>
              </button>
            </>
          )}

          {activeRole === 'FIELD_WORKER' && (
            <button 
              onClick={() => setActiveTab('worker-tasks')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'worker-tasks' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/15' : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
              }`}
            >
              <Compass className="h-4.5 w-4.5" />
              <span>{t.tasks} ({complaints.filter(c => c.status === 'ASSIGNED' || c.status === 'IN_PROGRESS').length})</span>
            </button>
          )}

          {(activeRole === 'CITY_ADMIN' || activeRole === 'SUPER_ADMIN' || activeRole === 'DEPARTMENT_OFFICER') && (
            <>
              <button 
                onClick={() => setActiveTab('gis-heatmap')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === 'gis-heatmap' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/15' : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                }`}
              >
                <MapPin className="h-4.5 w-4.5" />
                <span>{t.publicMap} Heatmap</span>
              </button>

              <button 
                onClick={() => setActiveTab('audit-logs')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === 'audit-logs' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/15' : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                }`}
              >
                <Database className="h-4.5 w-4.5" />
                <span>{t.auditLogs}</span>
              </button>
            </>
          )}

          {activeRole === 'SUPER_ADMIN' && (
            <button 
              onClick={() => setActiveTab('system-config')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'system-config' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/15' : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
              }`}
            >
              <Shield className="h-4.5 w-4.5" />
              <span>System Configuration</span>
            </button>
          )}

          <div className="mt-auto pt-4 border-t border-white/5 flex flex-col gap-2">
            <div className="bg-zinc-900/60 p-3 rounded-xl border border-white/5">
              <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider block">Security Lock</span>
              <p className="text-[10px] text-zinc-400 mt-1 font-semibold">2FA Authenticated (Demo Mode)</p>
            </div>
            <button 
              onClick={() => {
                alert("Simulated logout successful.");
              }}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold text-red-400 hover:bg-red-950/20 transition-all"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Content Body Grid */}
        <main className="flex-1 p-6 overflow-y-auto max-h-[calc(100vh-80px)]">
          {/* Active Tab View Renders */}

          {/* DASHBOARD TAB */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Portal Header Greeting */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                    {activeRole === 'CITIZEN' ? 'Welcome back, Karthik!' : activeRole === 'FIELD_WORKER' ? 'Task Grid: Selvam Murugan' : activeRole === 'DEPARTMENT_OFFICER' ? 'Operational Hub: Dr. Ananya Sen' : 'Municipal Control Room'}
                  </h2>
                  <p className="text-zinc-400 text-sm mt-1">
                    {activeRole === 'CITIZEN' && 'Report public safety hazards, potholes, water leaks, or vote for issue resolutions.'}
                    {activeRole === 'FIELD_WORKER' && 'Track assignments, verify your location, and update resolution evidence.'}
                    {activeRole === 'DEPARTMENT_OFFICER' && 'Manage dispatch, check SLA, and route citizen complaints to teams.'}
                    {(activeRole === 'CITY_ADMIN' || activeRole === 'SUPER_ADMIN') && 'Monitor operational efficiency, budgets, and city-wide response metrics.'}
                  </p>
                </div>
                {activeRole === 'CITIZEN' && (
                  <button 
                    onClick={() => setActiveTab('submit-grievance')}
                    className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-all shadow-lg shadow-blue-500/25 shrink-0"
                  >
                    <PlusCircle className="h-4.5 w-4.5" />
                    <span>Report Civic Issue</span>
                  </button>
                )}
              </div>

              {/* Dynamic Stats Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="glass-card p-4.5 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="text-xs text-zinc-400 font-bold tracking-wide uppercase">{t.resolvedCount}</span>
                    <h3 className="text-2xl font-bold mt-1 text-white">{complaints.filter(c => c.status === 'RESOLVED').length}</h3>
                  </div>
                  <div className="h-10 w-10 bg-emerald-950/50 text-emerald-500 border border-emerald-500/10 rounded-xl flex items-center justify-center">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                </div>

                <div className="glass-card p-4.5 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="text-xs text-zinc-400 font-bold tracking-wide uppercase">{t.pendingCount}</span>
                    <h3 className="text-2xl font-bold mt-1 text-white">{complaints.filter(c => c.status !== 'RESOLVED' && c.status !== 'REJECTED').length}</h3>
                  </div>
                  <div className="h-10 w-10 bg-blue-950/50 text-blue-500 border border-blue-500/10 rounded-xl flex items-center justify-center">
                    <Clock className="h-5 w-5" />
                  </div>
                </div>

                <div className="glass-card p-4.5 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="text-xs text-zinc-400 font-bold tracking-wide uppercase">{t.slaRate}</span>
                    <h3 className="text-2xl font-bold mt-1 text-white">91.4%</h3>
                  </div>
                  <div className="h-10 w-10 bg-indigo-950/50 text-indigo-500 border border-indigo-500/10 rounded-xl flex items-center justify-center">
                    <Activity className="h-5 w-5" />
                  </div>
                </div>

                <div className="glass-card p-4.5 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="text-xs text-zinc-400 font-bold tracking-wide uppercase">{t.satisfaction}</span>
                    <h3 className="text-2xl font-bold mt-1 text-white">4.8 / 5</h3>
                  </div>
                  <div className="h-10 w-10 bg-amber-950/50 text-amber-500 border border-amber-500/10 rounded-xl flex items-center justify-center">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                </div>
              </div>

              {/* Role-Specific Dashboard Views */}

              {/* CITIZEN PORTAL DASHBOARD */}
              {activeRole === 'CITIZEN' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Left Column: Complaints list */}
                  <div className="lg:col-span-2 space-y-4">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <FileText className="h-4.5 w-4.5 text-blue-500" />
                      <span>{t.myComplaints} & Public Issues</span>
                    </h3>
                    
                    <div className="space-y-4">
                      {complaints.map(c => (
                        <div key={c.id} className="glass border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-all flex flex-col md:flex-row gap-5">
                          {c.beforeImage && (
                            <img 
                              src={c.beforeImage} 
                              alt="before proof" 
                              className="w-full md:w-36 h-28 object-cover rounded-xl border border-white/5 flex-shrink-0"
                            />
                          )}
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                                  c.status === 'RESOLVED' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/20' : 
                                  c.status === 'IN_PROGRESS' ? 'bg-amber-950 text-amber-400 border border-amber-500/20' : 
                                  c.status === 'ASSIGNED' ? 'bg-blue-950 text-blue-400 border border-blue-500/20' : 
                                  'bg-zinc-900 text-zinc-400 border border-white/10'
                                }`}>
                                  {c.status}
                                </span>
                                <span className="text-[10px] text-zinc-500 font-medium">{new Date(c.createdAt).toLocaleDateString()}</span>
                              </div>
                              <h4 className="text-base font-bold text-white mt-1.5">{c.title}</h4>
                              <p className="text-xs text-zinc-400 mt-1 line-clamp-2 leading-relaxed">{c.description}</p>
                              <div className="flex items-center gap-1.5 mt-2">
                                <MapPin className="h-3 w-3 text-zinc-500" />
                                <span className="text-[10px] text-zinc-400 font-semibold">{c.address}</span>
                              </div>
                            </div>
                            
                            {/* Actions Panel */}
                            <div className="flex items-center gap-3 mt-4 pt-3 border-t border-white/5">
                              <button 
                                onClick={() => handleUpvote(c.id)}
                                className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-blue-500 transition-colors bg-zinc-900 px-2.5 py-1.5 rounded-lg border border-white/5"
                              >
                                <ThumbsUp className="h-3.5 w-3.5" />
                                <span>{c.upvotesCount} {t.upvotes}</span>
                              </button>
                              
                              <button 
                                onClick={() => {
                                  setActiveChatComplaintId(c.id);
                                  setActiveTab('chat-officer');
                                }}
                                className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-indigo-500 transition-colors bg-zinc-900 px-2.5 py-1.5 rounded-lg border border-white/5"
                              >
                                <MessageSquare className="h-3.5 w-3.5" />
                                <span>Chat with Official</span>
                              </button>

                              <span className="text-[9px] bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md font-bold uppercase ml-auto">
                                ID: {c.qrCode}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: AI Assistant & Virtual Map */}
                  <div className="space-y-6">
                    <div className="glass border border-white/10 rounded-2xl p-5 relative overflow-hidden">
                      <div className="absolute top-0 right-0 h-16 w-16 bg-blue-600/10 rounded-full blur-xl"></div>
                      <h3 className="text-base font-bold text-white flex items-center gap-2">
                        <Activity className="h-4.5 w-4.5 text-blue-500" />
                        <span>AI Assistant Response Engine</span>
                      </h3>
                      <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                        Need instant help filing a report, tracking ticket updates, or translating municipal guidelines? Ask the CivicVoice AI.
                      </p>
                      
                      <div className="bg-zinc-900/60 rounded-xl p-3.5 border border-white/5 mt-4">
                        <p className="text-xs text-zinc-300 italic">
                          "To report a civic issue, select 'Submit Grievance' in the sidebar, fill out the forms, and our AI will automatically classify, check for duplicate issues, predict priority, and route to corresponding departments."
                        </p>
                      </div>
                    </div>

                    {/* Simple Vector GIS layout */}
                    <div className="glass border border-white/5 rounded-2xl p-5">
                      <h3 className="text-base font-bold text-white flex items-center gap-2">
                        <Compass className="h-4.5 w-4.5 text-indigo-500" />
                        <span>Simulated Smart City GIS Grid</span>
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1 mb-3">Anna Nagar / Central District</p>
                      
                      <div className="h-48 bg-zinc-950 rounded-xl border border-white/5 relative overflow-hidden flex items-center justify-center">
                        {/* Simulated roads map */}
                        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                        <div className="absolute h-[1px] w-full bg-zinc-800 top-1/2"></div>
                        <div className="absolute w-[1px] h-full bg-zinc-800 left-1/3"></div>
                        <div className="absolute w-[1px] h-full bg-zinc-800 left-2/3"></div>

                        {/* Complaint markers */}
                        {complaints.map((c, idx) => (
                          <div 
                            key={c.id} 
                            style={{ 
                              top: `${30 + idx * 22}%`, 
                              left: `${20 + idx * 25}%` 
                            }}
                            className={`absolute h-4 w-4 rounded-full flex items-center justify-center cursor-pointer shadow-lg animate-pulse ${
                              c.priority === 'URGENT' ? 'bg-red-500 shadow-red-500/40' : 'bg-blue-500 shadow-blue-500/40'
                            }`}
                            title={c.title}
                          >
                            <MapPin className="h-2.5 w-2.5 text-white" />
                          </div>
                        ))}
                        <span className="text-[10px] text-zinc-500 font-semibold absolute bottom-2 right-2">Vector GIS Map</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* FIELD WORKER PORTAL DASHBOARD */}
              {activeRole === 'FIELD_WORKER' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Compass className="h-4.5 w-4.5 text-blue-500" />
                        <span>Assigned Tasks Queue</span>
                      </h3>
                      <button 
                        onClick={() => {
                          const status = attendance === 'PRESENT' ? 'ABSENT' : 'PRESENT';
                          setAttendance(status);
                          addNotification("Attendance Updated", `Selvam is marked ${status}.`, "IN_APP");
                        }}
                        className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition-all ${
                          attendance === 'PRESENT' ? 'bg-emerald-950 text-emerald-400 border-emerald-500/30' : 'bg-zinc-900 text-zinc-400 border-white/5'
                        }`}
                      >
                        Attendance: {attendance}
                      </button>
                    </div>

                    {complaints.filter(c => c.status === 'ASSIGNED' || c.status === 'IN_PROGRESS').map(c => (
                      <div key={c.id} className="glass border border-white/5 rounded-2xl p-5 space-y-4">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <span className="text-[10px] bg-red-950/40 text-red-500 border border-red-500/20 px-2.5 py-0.5 rounded-full font-bold uppercase">
                              Priority: {c.priority}
                            </span>
                            <h4 className="text-base font-bold text-white mt-2">{c.title}</h4>
                            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{c.description}</p>
                            <div className="flex items-center gap-1.5 mt-2">
                              <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                              <span className="text-xs text-zinc-300 font-semibold">{c.address}</span>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <span className="text-[10px] text-zinc-500 font-bold block">SLA Target</span>
                            <span className="text-xs text-amber-500 font-bold">2.5 Hours Remaining</span>
                          </div>
                        </div>

                        {resolvingId === c.id ? (
                          <div className="bg-zinc-950 p-4 rounded-xl border border-white/5 space-y-3">
                            <span className="text-xs font-bold text-white block">Submit Resolution Proof</span>
                            
                            <div className="grid grid-cols-2 gap-3">
                              <div className="bg-zinc-900 border border-dashed border-white/10 rounded-xl p-3 flex flex-col items-center justify-center cursor-pointer text-center">
                                <FileText className="h-5 w-5 text-zinc-500 mb-1" />
                                <span className="text-[10px] text-zinc-400 font-medium">Original (Before)</span>
                              </div>
                              <div 
                                onClick={() => {
                                  setAfterImage("https://images.unsplash.com/photo-1565689157193-ee41f450c7e5?auto=format&fit=crop&w=600&q=80");
                                  addNotification("After Photo Attached", "Resolution proof picture uploaded.", "IN_APP");
                                }}
                                className="bg-zinc-900 border border-dashed border-white/10 hover:border-blue-500/40 rounded-xl p-3 flex flex-col items-center justify-center cursor-pointer text-center"
                              >
                                {afterImage ? (
                                  <img src={afterImage} alt="after" className="h-10 w-10 object-cover rounded-md" />
                                ) : (
                                  <PlusCircle className="h-5 w-5 text-blue-500 mb-1" />
                                )}
                                <span className="text-[10px] text-zinc-400 font-medium">Attach (After)</span>
                              </div>
                            </div>

                            <textarea 
                              value={resolutionNotes}
                              onChange={(e) => setResolutionNotes(e.target.value)}
                              placeholder="Describe work completed..." 
                              className="w-full bg-zinc-900 border border-white/5 rounded-lg p-2 text-xs text-white outline-none focus:border-blue-500"
                              rows={2}
                            />

                            <div className="flex gap-2">
                              <button 
                                onClick={() => handleUpdateTaskStatus(c.id, 'RESOLVED')}
                                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 rounded-lg transition-colors"
                              >
                                Resolve Grievance
                              </button>
                              <button 
                                onClick={() => setResolvingId(null)}
                                className="bg-zinc-900 border border-white/5 text-zinc-400 text-xs font-bold px-3 py-2 rounded-lg"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex gap-2 pt-2">
                            {c.status === 'ASSIGNED' ? (
                              <button 
                                onClick={() => handleUpdateTaskStatus(c.id, 'IN_PROGRESS')}
                                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 rounded-lg transition-colors"
                              >
                                Accept and Begin Work
                              </button>
                            ) : (
                              <button 
                                onClick={() => setResolvingId(c.id)}
                                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 rounded-lg transition-colors"
                              >
                                Upload Resolution Proof
                              </button>
                            )}

                            <button 
                              onClick={() => {
                                alert(`Routing directions to ${c.address}. Total distance: 1.4km.`);
                              }}
                              className="bg-zinc-900 border border-white/5 text-zinc-300 text-xs font-semibold px-3 py-2 rounded-lg flex items-center gap-1.5"
                            >
                              <Compass className="h-3.5 w-3.5" />
                              <span>Route Directions</span>
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Right Column: Attendance & GPS checkin status */}
                  <div className="space-y-6">
                    <div className="glass border border-white/5 rounded-2xl p-5">
                      <h3 className="text-base font-bold text-white flex items-center gap-2">
                        <UserCheck className="h-4.5 w-4.5 text-blue-500" />
                        <span>Worker GPS Check-In</span>
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                        To receive task coordinates, confirm your GPS verification.
                      </p>
                      
                      <div className="bg-zinc-900/60 rounded-xl p-3 border border-white/5 mt-4 space-y-3">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-zinc-400">Status:</span>
                          <span className="text-emerald-500 font-bold">GPS Verified</span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-zinc-400">Current Lat/Lng:</span>
                          <span className="text-zinc-300 font-mono font-medium">13.0827, 80.2707</span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-zinc-400">Accuracy:</span>
                          <span className="text-zinc-300 font-medium">+/- 5 meters</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* OFFICER PORTAL DASHBOARD */}
              {activeRole === 'DEPARTMENT_OFFICER' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Left Column: Officer complaint manager */}
                  <div className="lg:col-span-2 space-y-4">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Clock className="h-4.5 w-4.5 text-blue-500" />
                      <span>Pending Department Routing & Assignments</span>
                    </h3>

                    {complaints.filter(c => c.status === 'SUBMITTED').length === 0 ? (
                      <p className="text-sm text-zinc-500 text-center py-8">No unassigned complaints in queue.</p>
                    ) : (
                      complaints.filter(c => c.status === 'SUBMITTED').map(c => (
                        <div key={c.id} className="glass border border-white/5 rounded-2xl p-5 space-y-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] bg-red-950/40 text-red-500 border border-red-500/20 px-2.5 py-0.5 rounded-full font-bold uppercase">
                                {c.priority}
                              </span>
                              <span className="text-[10px] bg-zinc-800 text-zinc-300 px-2.5 py-0.5 rounded-full font-bold uppercase">
                                {c.category}
                              </span>
                              <span className="text-[10px] text-zinc-500 font-semibold ml-auto">{new Date(c.createdAt).toLocaleDateString()}</span>
                            </div>
                            <h4 className="text-base font-bold text-white mt-2">{c.title}</h4>
                            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{c.description}</p>
                            <div className="flex items-center gap-1.5 mt-2">
                              <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                              <span className="text-xs text-zinc-400 font-semibold">{c.address}</span>
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row items-center gap-3 pt-3 border-t border-white/5">
                            <div className="flex items-center gap-2 w-full sm:w-auto">
                              <span className="text-[10px] font-bold text-zinc-500 uppercase shrink-0">Assign Worker:</span>
                              <select 
                                value={selectedWorkerForComplaint[c.id] || ''}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setSelectedWorkerForComplaint(prev => ({ ...prev, [c.id]: val }));
                                }}
                                className="bg-zinc-900 border border-white/5 text-xs text-white rounded-lg p-1.5 outline-none font-medium w-full sm:w-44"
                              >
                                <option value="">Select Field Worker...</option>
                                <option value="u2">Selvam Murugan (Roads - 0.4km away)</option>
                                <option value="u6">Ramesh Kumar (Electrical - 1.2km away)</option>
                                <option value="u7">M. Anandan (Sanitation - 2.1km away)</option>
                              </select>
                            </div>

                            <button 
                              onClick={() => handleAssignWorker(c.id)}
                              className="w-full sm:w-auto sm:ml-auto bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors"
                            >
                              Dispatch Worker
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Right Column: Performance overview */}
                  <div className="space-y-6">
                    <div className="glass border border-white/5 rounded-2xl p-5">
                      <h3 className="text-base font-bold text-white flex items-center gap-2">
                        <TrendingUp className="h-4.5 w-4.5 text-blue-500" />
                        <span>SLA Status Tracking</span>
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                        Track response window constraints for active public safety tickets.
                      </p>
                      
                      <div className="space-y-3.5 mt-4">
                        <div>
                          <div className="flex justify-between text-xs font-semibold mb-1">
                            <span className="text-zinc-300">Pothole Mount Road</span>
                            <span className="text-emerald-500">Normal SLA</span>
                          </div>
                          <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: '40%' }}></div>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-xs font-semibold mb-1">
                            <span className="text-zinc-300">Drainage Anna Nagar</span>
                            <span className="text-red-500">Urgent SLA (1.2h limit)</span>
                          </div>
                          <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                            <div className="h-full bg-red-500 rounded-full animate-pulse" style={{ width: '85%' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ADMIN & SUPER ADMIN PORTAL DASHBOARD */}
              {(activeRole === 'CITY_ADMIN' || activeRole === 'SUPER_ADMIN') && (
                <div className="space-y-6">
                  {/* Performance chart blocks */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 glass border border-white/5 rounded-2xl p-5">
                      <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                        <BarChart2 className="h-4.5 w-4.5 text-blue-500" />
                        <span>Resolution Output Trends (Monthly)</span>
                      </h3>
                      
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={monthlyData}>
                            <defs>
                              <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                              </linearGradient>
                              <linearGradient id="colorPending" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                            <XAxis dataKey="name" stroke="#71717a" fontSize={11} />
                            <YAxis stroke="#71717a" fontSize={11} />
                            <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: 8, color: '#fff', fontSize: 12 }} />
                            <Area type="monotone" dataKey="Resolved" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorResolved)" />
                            <Area type="monotone" dataKey="Pending" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorPending)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="glass border border-white/5 rounded-2xl p-5">
                      <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                        <DollarSign className="h-4.5 w-4.5 text-indigo-500" />
                        <span>SLA Adherence by Department</span>
                      </h3>
                      
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={departmentPerformance}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                            <XAxis dataKey="name" stroke="#71717a" fontSize={10} />
                            <YAxis stroke="#71717a" fontSize={11} />
                            <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: 8, color: '#fff', fontSize: 11 }} />
                            <Bar dataKey="ResolutionRate" fill="#3b82f6" radius={[4, 4, 0, 0]}>
                              {departmentPerformance.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#3b82f6' : '#6366f1'} />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>

                  {/* Budget Allocation Tracker */}
                  <div className="glass border border-white/5 rounded-2xl p-5">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                      <DollarSign className="h-4.5 w-4.5 text-blue-500" />
                      <span>{t.budget}</span>
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="bg-zinc-950 p-4 rounded-xl border border-white/5 space-y-1">
                        <span className="text-xs text-zinc-500 font-bold block uppercase">Capital Works Budget</span>
                        <h4 className="text-xl font-bold text-white">$2,450,000</h4>
                        <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden mt-2">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: '68%' }}></div>
                        </div>
                        <span className="text-[10px] text-zinc-400 font-semibold mt-1 block">68% Allocated ($1.6M utilized)</span>
                      </div>

                      <div className="bg-zinc-950 p-4 rounded-xl border border-white/5 space-y-1">
                        <span className="text-xs text-zinc-500 font-bold block uppercase">Emergency Response Fund</span>
                        <h4 className="text-xl font-bold text-white">$500,000</h4>
                        <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden mt-2">
                          <div className="h-full bg-red-500 rounded-full" style={{ width: '42%' }}></div>
                        </div>
                        <span className="text-[10px] text-zinc-400 font-semibold mt-1 block">42% Allocated ($210k utilized)</span>
                      </div>

                      <div className="bg-zinc-950 p-4 rounded-xl border border-white/5 space-y-1">
                        <span className="text-xs text-zinc-500 font-bold block uppercase">Field Staff & Logistics</span>
                        <h4 className="text-xl font-bold text-white">$1,200,000</h4>
                        <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden mt-2">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: '85%' }}></div>
                        </div>
                        <span className="text-[10px] text-zinc-400 font-semibold mt-1 block">85% Allocated ($1.02M utilized)</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* CITIZEN SUBMIT GRIEVANCE FORM */}
          {activeTab === 'submit-grievance' && (
            <div className="max-w-3xl mx-auto glass border border-white/10 rounded-3xl p-6 md:p-8 space-y-6">
              <div>
                <h3 className="text-xl font-extrabold text-white tracking-tight">{t.submitComplaint}</h3>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Pin details to lodge public grievances. Auto-detecting coordinates utilizes browser satellite modules.
                </p>
              </div>

              <form onSubmit={handleSubmitGrievance} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-400 uppercase">{t.title}</label>
                    <input 
                      type="text" 
                      value={title} 
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Broken water pipe leak" 
                      className="w-full bg-zinc-900 border border-white/5 rounded-xl p-3 text-sm text-white outline-none focus:border-blue-500 transition-colors"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-400 uppercase">{t.category}</label>
                    <select 
                      value={category} 
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-zinc-900 border border-white/5 rounded-xl p-3 text-sm text-white outline-none focus:border-blue-500 transition-colors"
                    >
                      <option value="Roads">Roads & Pavement</option>
                      <option value="Water Supply">Water Supply</option>
                      <option value="Drainage">Drainage & Sewage</option>
                      <option value="Street Lights">Street Lighting</option>
                      <option value="Garbage Collection">Garbage Collection</option>
                      <option value="Public Safety">Public Safety</option>
                      <option value="Parks">Parks & Gardens</option>
                      <option value="Electricity">Electricity Outages</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-400 uppercase">{t.description}</label>
                  <textarea 
                    value={description} 
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide details about the issue location, timeline, and impact..."
                    className="w-full bg-zinc-900 border border-white/5 rounded-xl p-3 text-sm text-white outline-none focus:border-blue-500 transition-colors"
                    rows={4}
                    required
                  />
                </div>

                {/* Simulated Geolocation Pin */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-400 uppercase">{t.location}</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <select 
                      value={selectedCoords.name} 
                      onChange={(e) => {
                        const target = CITY_COORDINATES.find(c => c.name === e.target.value);
                        if (target) setSelectedCoords({ ...target, address: target.name + ", Chennai" });
                      }}
                      className="md:col-span-2 bg-zinc-900 border border-white/5 rounded-xl p-3 text-sm text-white outline-none focus:border-blue-500"
                    >
                      {CITY_COORDINATES.map(c => (
                        <option key={c.name} value={c.name}>{c.name} ({c.lat.toFixed(4)}, {c.lng.toFixed(4)})</option>
                      ))}
                    </select>
                    <button 
                      type="button" 
                      onClick={() => {
                        alert("Satellite geo-position detected: 13.0827, 80.2707 (+/- 4m accuracy)");
                      }}
                      className="bg-zinc-900 border border-white/5 hover:bg-zinc-800 text-xs font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 text-zinc-300"
                    >
                      <Compass className="h-4 w-4" />
                      <span>Auto Detect GPS</span>
                    </button>
                  </div>
                </div>

                {/* Media options */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="border border-white/5 bg-zinc-950 p-4 rounded-2xl flex flex-col justify-center items-center text-center cursor-pointer hover:border-white/10 transition-colors relative">
                    <input 
                      type="file" 
                      onChange={handleImageUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    {imageAttached ? (
                      <div className="flex items-center gap-2">
                        <img src={imageAttached} alt="attached" className="h-10 w-10 object-cover rounded-md" />
                        <span className="text-[10px] text-zinc-400 font-semibold">{t.voiceRecorded}</span>
                      </div>
                    ) : imageUploading ? (
                      <RefreshCw className="h-5 w-5 text-blue-500 animate-spin mb-1.5" />
                    ) : (
                      <>
                        <Image className="h-5 w-5 text-blue-500 mb-1.5" />
                        <span className="text-xs font-bold text-white">{t.imageUpload}</span>
                      </>
                    )}
                    <span className="text-[9px] text-zinc-500 mt-1">S3 Direct Upload Enabled</span>
                  </div>

                  <div 
                    onClick={handleSimulateVoice}
                    className="border border-white/5 bg-zinc-950 p-4 rounded-2xl flex flex-col justify-center items-center text-center cursor-pointer hover:border-white/10 transition-colors"
                  >
                    {voiceSimulating ? (
                      <RefreshCw className="h-5 w-5 text-indigo-500 animate-spin mb-1.5" />
                    ) : voiceRecorded ? (
                      <CheckCircle className="h-5 w-5 text-emerald-500 mb-1.5" />
                    ) : (
                      <Mic className="h-5 w-5 text-indigo-500 mb-1.5" />
                    )}
                    <span className="text-xs font-bold text-white">
                      {voiceSimulating ? t.voiceRecording : voiceRecorded ? t.voiceRecorded : t.voiceRecord}
                    </span>
                    <span className="text-[9px] text-zinc-500 mt-1">Tamil/English Voice Parsing</span>
                  </div>
                </div>

                {/* AI Precheck module */}
                {(title.length > 5 || description.length > 10) && (
                  <div className="p-4 bg-blue-950/20 border border-blue-500/20 rounded-2xl space-y-2.5">
                    <span className="text-[10px] font-bold text-blue-500 uppercase tracking-wider block">{t.aiFeedback}</span>
                    
                    {duplicateAlert ? (
                      <div className="flex gap-2 p-2 bg-red-950/20 border border-red-500/20 rounded-xl">
                        <AlertTriangle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">{t.duplicateWarn}</p>
                          <p className="text-[10px] text-zinc-400 mt-0.5">Existing ticket "{duplicateAlert.title}" matches your query. Consider upvoting it instead of duplicate logs.</p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-xs text-emerald-500 font-semibold">
                        <CheckCircle className="h-4 w-4" />
                        <span>{t.noDuplicate}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-3 text-xs pt-1 border-t border-white/5">
                      <div>
                        <span className="text-zinc-500 font-bold block uppercase">{t.predictPriority}</span>
                        <span className="text-white font-bold">{aiAnalysis?.priority}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 font-bold block uppercase">{t.predictDept}</span>
                        <span className="text-white font-bold">{aiAnalysis?.dept}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Emergency switch */}
                <div className="flex items-center justify-between p-3.5 bg-zinc-950 rounded-2xl border border-white/5">
                  <div className="space-y-0.5">
                    <label className="text-xs font-bold text-white block uppercase">{t.emergency}</label>
                    <span className="text-[10px] text-zinc-500 font-medium block">{t.emergencyWarning}</span>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={isEmergency} 
                    onChange={(e) => setIsEmergency(e.target.checked)}
                    className="h-5 w-5 bg-zinc-900 rounded border border-white/5 cursor-pointer accent-blue-600"
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={!!duplicateAlert}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold py-3 rounded-2xl shadow-lg shadow-blue-500/20 transition-all text-sm"
                >
                  File Grievance
                </button>
              </form>
            </div>
          )}

          {/* PUBLIC HEATMAP TAB */}
          {activeTab === 'gis-heatmap' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-extrabold text-white tracking-tight">Public Grievance GIS Heatmap</h3>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Real-time geographical issue mapping, clustering, and municipal service dispatch monitoring.
                </p>
              </div>

              {/* Map Layout */}
              <div className="h-[550px] bg-zinc-950 rounded-3xl border border-white/10 overflow-hidden relative">
                {/* Simulated Map coordinates panel overlay */}
                <div className="absolute top-4 left-4 z-40 bg-zinc-900/90 backdrop-blur border border-white/10 p-4 rounded-2xl w-64 shadow-2xl">
                  <span className="text-[10px] font-bold text-blue-500 uppercase tracking-wide block">Map Filters</span>
                  <div className="space-y-3 mt-3">
                    <div>
                      <span className="text-[10px] text-zinc-500 font-bold block mb-1">VISUALIZATION</span>
                      <select className="bg-zinc-800 border border-white/5 text-xs text-white rounded-lg p-1.5 w-full">
                        <option>Density Heatmap</option>
                        <option>Cluster Markers</option>
                        <option>Operational Dispatch</option>
                      </select>
                    </div>

                    <div>
                      <span className="text-[10px] text-zinc-500 font-bold block mb-1">CATEGORIES</span>
                      <select className="bg-zinc-800 border border-white/5 text-xs text-white rounded-lg p-1.5 w-full">
                        <option>All Grievances</option>
                        <option>Roads Only</option>
                        <option>Water Supply</option>
                        <option>Drainage</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Leaflet Dynamic Mock Graphic Map */}
                <div className="absolute inset-0 flex items-center justify-center bg-zinc-900">
                  {/* Grid Lines */}
                  <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                  
                  {/* Custom SVG Maps styling */}
                  <svg className="w-full h-full text-zinc-800" viewBox="0 0 800 600">
                    {/* Simulated river */}
                    <path d="M 0 300 Q 200 280 400 320 T 800 300" fill="none" stroke="#1e3a8a" strokeWidth="32" opacity="0.6" />
                    
                    {/* Simulated streets */}
                    <line x1="100" y1="0" x2="100" y2="600" stroke="#27272a" strokeWidth="6" />
                    <line x1="300" y1="0" x2="300" y2="600" stroke="#27272a" strokeWidth="6" />
                    <line x1="500" y1="0" x2="500" y2="600" stroke="#27272a" strokeWidth="6" />
                    <line x1="700" y1="0" x2="700" y2="600" stroke="#27272a" strokeWidth="6" />
                    
                    <line x1="0" y1="150" x2="800" y2="150" stroke="#27272a" strokeWidth="6" />
                    <line x1="0" y1="450" x2="800" y2="450" stroke="#27272a" strokeWidth="6" />

                    {/* Zone markers */}
                    <text x="120" y="50" fill="#71717a" fontSize="12" fontWeight="bold">ZONE 1 (ANNA NAGAR)</text>
                    <text x="520" y="50" fill="#71717a" fontSize="12" fontWeight="bold">ZONE 2 (T. NAGAR)</text>
                    <text x="320" y="580" fill="#71717a" fontSize="12" fontWeight="bold">CENTRAL DISTRICT</text>
                  </svg>

                  {/* Operational Markers */}
                  {complaints.map((c, idx) => (
                    <div 
                      key={c.id}
                      style={{
                        top: `${15 + idx * 24}%`,
                        left: `${18 + idx * 22}%`
                      }}
                      className="absolute group"
                    >
                      {/* Pulse Ring */}
                      <span className={`absolute inline-flex h-8 w-8 rounded-full opacity-30 animate-ping ${
                        c.priority === 'URGENT' ? 'bg-red-500' : 'bg-blue-500'
                      }`}></span>
                      
                      {/* Anchor Pin */}
                      <div className={`h-6 w-6 rounded-full flex items-center justify-center cursor-pointer shadow-2xl transition-transform hover:scale-125 ${
                        c.priority === 'URGENT' ? 'bg-red-600 text-white' : 'bg-blue-600 text-white'
                      }`}>
                        <MapPin className="h-3.5 w-3.5" />
                      </div>

                      {/* Tooltip Overlay */}
                      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-48 bg-zinc-950/95 border border-white/10 p-2.5 rounded-xl text-xs shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none">
                        <span className="font-bold text-white block">{c.title}</span>
                        <span className="text-[10px] text-zinc-400 mt-1 block">Category: {c.category}</span>
                        <span className="text-[10px] text-zinc-400 block">Status: {c.status}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="absolute bottom-4 right-4 bg-zinc-950 border border-white/5 p-3 rounded-xl z-40 text-xs flex gap-4">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-red-600 block"></span>
                    <span className="text-zinc-300 font-semibold">Urgent Grievance</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-blue-600 block"></span>
                    <span className="text-zinc-300 font-semibold">Active Complaint</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* AUDIT LOGS VIEW */}
          {activeTab === 'audit-logs' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-extrabold text-white tracking-tight">{t.auditLogs}</h3>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Cryptographic transaction and routing logs of system-wide administrative changes.
                </p>
              </div>

              <div className="glass border border-white/5 rounded-3xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-zinc-950 border-b border-white/5 text-xs text-zinc-400 font-bold uppercase">
                      <th className="p-4">Timestamp</th>
                      <th className="p-4">User</th>
                      <th className="p-4">Action</th>
                      <th className="p-4">Operational Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-xs text-zinc-300">
                    {auditLogs.map(log => (
                      <tr key={log.id} className="hover:bg-zinc-900/40">
                        <td className="p-4 font-mono text-zinc-500">{new Date(log.timestamp).toLocaleString()}</td>
                        <td className="p-4 font-bold text-white">{log.user}</td>
                        <td className="p-4">
                          <span className="bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded font-bold uppercase text-[9px]">
                            {log.action}
                          </span>
                        </td>
                        <td className="p-4 font-medium">{log.details}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* DISCUSSION FORUM BOARD */}
          {activeTab === 'forum' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-5">
                <div>
                  <h3 className="text-xl font-extrabold text-white tracking-tight">Community Discussion Forum</h3>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                    Collaborate with neighbors, vote on local resolutions, and share public area updates.
                  </p>
                </div>

                {/* Forum list */}
                <div className="space-y-4">
                  {complaints.map(c => (
                    <div key={c.id} className="glass border border-white/5 rounded-2xl p-5 space-y-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-zinc-500 font-semibold">{new Date(c.createdAt).toLocaleDateString()}</span>
                          <span className="text-[10px] bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded font-bold uppercase">{c.category}</span>
                        </div>
                        <h4 className="text-base font-bold text-white mt-1.5">{c.title}</h4>
                        <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{c.description}</p>
                      </div>

                      <div className="flex items-center gap-4 pt-3 border-t border-white/5 text-xs text-zinc-400">
                        <button 
                          onClick={() => handleUpvote(c.id)}
                          className="flex items-center gap-1.5 hover:text-blue-500"
                        >
                          <ThumbsUp className="h-4 w-4" />
                          <span>{c.upvotesCount} {t.upvotes}</span>
                        </button>

                        <div className="flex items-center gap-1.5">
                          <MessageSquare className="h-4 w-4" />
                          <span>3 Comments</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Forum sidebar form */}
              <div className="glass border border-white/5 rounded-2xl p-5 space-y-4 h-fit">
                <h3 className="text-base font-bold text-white">Post on Forum</h3>
                <form onSubmit={handleCreateForumPost} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-500 font-bold uppercase block">Topic Title</label>
                    <input 
                      type="text" 
                      value={forumPostTitle}
                      onChange={(e) => setForumPostTitle(e.target.value)}
                      placeholder="e.g. Park garbage needs clearing" 
                      className="w-full bg-zinc-900 border border-white/5 rounded-xl p-2.5 text-xs text-white outline-none focus:border-blue-500"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-500 font-bold uppercase block">Message</label>
                    <textarea 
                      value={forumPostDesc}
                      onChange={(e) => setForumPostDesc(e.target.value)}
                      placeholder="Write your neighborhood query here..." 
                      className="w-full bg-zinc-900 border border-white/5 rounded-xl p-2.5 text-xs text-white outline-none focus:border-blue-500"
                      rows={4}
                      required
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-xl text-xs transition-all"
                  >
                    Publish Thread
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* DOCUMENT VERIFICATION SIMULATOR */}
          {activeTab === 'document-verification' && (
            <div className="max-w-xl mx-auto glass border border-white/10 rounded-3xl p-6 md:p-8 space-y-6">
              <div>
                <h3 className="text-xl font-extrabold text-white tracking-tight">Identity & Document Verification</h3>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Verify your citizen ID to gain access to premium routing privileges and priority status dispatching.
                </p>
              </div>

              <form onSubmit={handleVerifyDocument} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-400 uppercase">Document Type</label>
                  <select 
                    value={docType}
                    onChange={(e) => setDocType(e.target.value)}
                    className="w-full bg-zinc-900 border border-white/5 rounded-xl p-3 text-sm text-white outline-none focus:border-blue-500"
                  >
                    <option>Aadhaar Card</option>
                    <option>Voter ID</option>
                    <option>Tax ID / PAN</option>
                    <option>Municipal Resident Permit</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-400 uppercase">Document Registration Number</label>
                  <input 
                    type="text" 
                    value={docNumber}
                    onChange={(e) => setDocNumber(e.target.value)}
                    placeholder="e.g. 5839-2039-1194" 
                    className="w-full bg-zinc-900 border border-white/5 rounded-xl p-3 text-sm text-white outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-400 uppercase">Full Name (Matching Document)</label>
                  <input 
                    type="text" 
                    value={docName}
                    onChange={(e) => setDocName(e.target.value)}
                    placeholder="Karthik Rajan" 
                    className="w-full bg-zinc-900 border border-white/5 rounded-xl p-3 text-sm text-white outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-sm transition-all"
                >
                  Verify Residency status
                </button>
              </form>

              {docStatus === "verifying" && (
                <div className="p-4 bg-zinc-950 border border-white/5 rounded-2xl flex items-center justify-center gap-2">
                  <RefreshCw className="h-4.5 w-4.5 text-blue-500 animate-spin" />
                  <span className="text-xs text-zinc-400">Verifying credential registers...</span>
                </div>
              )}

              {docStatus === "verified" && (
                <div className="p-4 bg-emerald-950/20 border border-emerald-500/20 rounded-2xl flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Verification Successful</span>
                    <span className="text-[10px] text-zinc-400 block mt-0.5">Your identity matches the Chennai Municipal registry records.</span>
                  </div>
                </div>
              )}

              {docStatus === "failed" && (
                <div className="p-4 bg-red-950/20 border border-red-500/20 rounded-2xl flex items-center gap-3">
                  <AlertTriangle className="h-5 w-5 text-red-500 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Verification Failed</span>
                    <span className="text-[10px] text-zinc-400 block mt-0.5">Could not verify registration details. Check your parameters.</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* OFFICIAL & CITIZEN CHAT SCREEN */}
          {activeTab === 'chat-officer' && (
            <div className="max-w-2xl mx-auto glass border border-white/10 rounded-3xl h-[600px] flex flex-col overflow-hidden">
              <div className="p-4 bg-zinc-950 border-b border-white/5 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white">Direct Chat Support Channel</h3>
                  <span className="text-[10px] text-zinc-400 font-semibold block">Thread Complaint ID: {activeChatComplaintId}</span>
                </div>
                <button 
                  onClick={() => setActiveTab('dashboard')}
                  className="text-xs font-bold text-zinc-400 hover:text-white"
                >
                  Exit Chat
                </button>
              </div>

              {/* Chat Message Lists */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-zinc-900/20">
                {chatMessages.map((msg, idx) => (
                  <div 
                    key={idx}
                    className={`flex flex-col max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                      msg.sender.includes(activeRole === 'CITIZEN' ? 'Citizen' : 'Officer') 
                        ? 'bg-blue-600 text-white rounded-br-none ml-auto' 
                        : 'bg-zinc-800 text-zinc-200 rounded-bl-none'
                    }`}
                  >
                    <span className="text-[9px] font-bold text-white/70 block mb-0.5">{msg.sender}</span>
                    <p>{msg.content}</p>
                    <span className="text-[8px] text-white/50 block mt-1 text-right">{msg.time}</span>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendMessage} className="p-3 bg-zinc-950 border-t border-white/5 flex gap-2">
                <input 
                  type="text" 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Enter message thread..." 
                  className="flex-1 bg-zinc-900 border border-white/5 rounded-xl px-3 text-xs text-white outline-none focus:border-blue-500"
                />
                <button 
                  type="submit" 
                  className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl p-2.5 transition-colors"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
