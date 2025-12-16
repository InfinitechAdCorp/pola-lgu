// Department-specific features and data structures
export const DEPARTMENT_FEATURES = {
  hrm: {
    name: "HRM",
    features: [
      { label: "Dashboard", icon: "BarChart3", href: "/admin/dashboard/hrm" },
      { label: "Hiring", icon: "Briefcase", href: "/admin/dashboard/hrm/hiring" },
      { label: "Staff", icon: "Users", href: "/admin/dashboard/hrm/staff" },
      { label: "Documents", icon: "FileText", href: "/admin/dashboard/hrm/documents" },
      { label: "Settings", icon: "Settings", href: "/admin/dashboard/hrm/settings" },
    ],
  },
  mho: {
    name: "MHO",
    features: [
      { label: "Dashboard", icon: "BarChart3", href: "/admin/dashboard/mho" },
      { label: "Health Campaigns", icon: "Heart", href: "/admin/dashboard/mho/campaigns" },
      { label: "Staff", icon: "Users", href: "/admin/dashboard/mho/staff" },
      { label: "Documents", icon: "FileText", href: "/admin/dashboard/mho/documents" },
      { label: "Settings", icon: "Settings", href: "/admin/dashboard/mho/settings" },
    ],
  },
  tourism: {
    name: "Tourism",
    features: [
      { label: "Dashboard", icon: "BarChart3", href: "/admin/dashboard/tourism" },
      { label: "Attractions", icon: "MapPin", href: "/admin/dashboard/tourism/attractions" },
      { label: "Events", icon: "Calendar", href: "/admin/dashboard/tourism/events" },
      { label: "Staff", icon: "Users", href: "/admin/dashboard/tourism/staff" },
      { label: "Documents", icon: "FileText", href: "/admin/dashboard/tourism/documents" },
      { label: "Settings", icon: "Settings", href: "/admin/dashboard/tourism/settings" },
    ],
  },
  accounting: {
    name: "Accounting",
    features: [
      { label: "Dashboard", icon: "BarChart3", href: "/admin/dashboard/accounting" },
      { label: "Reports", icon: "FileText", href: "/admin/dashboard/accounting/reports" },
      { label: "Transactions", icon: "DollarSign", href: "/admin/dashboard/accounting/transactions" },
      { label: "Staff", icon: "Users", href: "/admin/dashboard/accounting/staff" },
      { label: "Settings", icon: "Settings", href: "/admin/dashboard/accounting/settings" },
    ],
  },
  mpdo: {
    name: "MPDO",
    features: [
      { label: "Dashboard", icon: "BarChart3", href: "/admin/dashboard/mpdo" },
      { label: "Programs", icon: "Zap", href: "/admin/dashboard/mpdo/programs" },
      { label: "Staff", icon: "Users", href: "/admin/dashboard/mpdo/staff" },
      { label: "Documents", icon: "FileText", href: "/admin/dashboard/mpdo/documents" },
      { label: "Settings", icon: "Settings", href: "/admin/dashboard/mpdo/settings" },
    ],
  },
  mswdo: {
    name: "MSWDO",
    features: [
      { label: "Dashboard", icon: "BarChart3", href: "/admin/dashboard/mswdo" },
      { label: "Programs", icon: "Zap", href: "/admin/dashboard/mswdo/programs" },
      { label: "Staff", icon: "Users", href: "/admin/dashboard/mswdo/staff" },
      { label: "Documents", icon: "FileText", href: "/admin/dashboard/mswdo/documents" },
      { label: "Settings", icon: "Settings", href: "/admin/dashboard/mswdo/settings" },
    ],
  },
  mago: {
    name: "MAGO",
    features: [
      { label: "Dashboard", icon: "BarChart3", href: "/admin/dashboard/mago" },
      { label: "Programs", icon: "Zap", href: "/admin/dashboard/mago/programs" },
      { label: "Staff", icon: "Users", href: "/admin/dashboard/mago/staff" },
      { label: "Documents", icon: "FileText", href: "/admin/dashboard/mago/documents" },
      { label: "Settings", icon: "Settings", href: "/admin/dashboard/mago/settings" },
    ],
  },
  mao: {
    name: "MAO",
    features: [
      { label: "Dashboard", icon: "BarChart3", href: "/admin/dashboard/mao" },
      { label: "Programs", icon: "Zap", href: "/admin/dashboard/mao/programs" },
      { label: "Staff", icon: "Users", href: "/admin/dashboard/mao/staff" },
      { label: "Documents", icon: "FileText", href: "/admin/dashboard/mao/documents" },
      { label: "Settings", icon: "Settings", href: "/admin/dashboard/mao/settings" },
    ],
  },
  omd: {
    name: "OMD",
    features: [
      { label: "Dashboard", icon: "BarChart3", href: "/admin/dashboard/omd" },
      { label: "Operations", icon: "Cog", href: "/admin/dashboard/omd/operations" },
      { label: "Staff", icon: "Users", href: "/admin/dashboard/omd/staff" },
      { label: "Documents", icon: "FileText", href: "/admin/dashboard/omd/documents" },
      { label: "Settings", icon: "Settings", href: "/admin/dashboard/omd/settings" },
    ],
  },
  rrm: {
    name: "RRM",
    features: [
      { label: "Dashboard", icon: "BarChart3", href: "/admin/dashboard/rrm" },
      { label: "Records", icon: "Archive", href: "/admin/dashboard/rrm/records" },
      { label: "Staff", icon: "Users", href: "/admin/dashboard/rrm/staff" },
      { label: "Documents", icon: "FileText", href: "/admin/dashboard/rrm/documents" },
      { label: "Settings", icon: "Settings", href: "/admin/dashboard/rrm/settings" },
    ],
  },
  os: {
    name: "OS",
    features: [
      { label: "Dashboard", icon: "BarChart3", href: "/admin/dashboard/os" },
      { label: "Correspondence", icon: "Mail", href: "/admin/dashboard/os/correspondence" },
      { label: "Staff", icon: "Users", href: "/admin/dashboard/os/staff" },
      { label: "Documents", icon: "FileText", href: "/admin/dashboard/os/documents" },
      { label: "Settings", icon: "Settings", href: "/admin/dashboard/os/settings" },
    ],
  },
  bmb: {
    name: "BMB",
    features: [
      { label: "Dashboard", icon: "BarChart3", href: "/admin/dashboard/bmb" },
      { label: "Buildings", icon: "Building2", href: "/admin/dashboard/bmb/buildings" },
      { label: "Staff", icon: "Users", href: "/admin/dashboard/bmb/staff" },
      { label: "Documents", icon: "FileText", href: "/admin/dashboard/bmb/documents" },
      { label: "Settings", icon: "Settings", href: "/admin/dashboard/bmb/settings" },
    ],
  },
  omt: {
    name: "OMT",
    features: [
      { label: "Dashboard", icon: "BarChart3", href: "/admin/dashboard/omt" },
      { label: "Training", icon: "BookOpen", href: "/admin/dashboard/omt/training" },
      { label: "Staff", icon: "Users", href: "/admin/dashboard/omt/staff" },
      { label: "Documents", icon: "FileText", href: "/admin/dashboard/omt/documents" },
      { label: "Settings", icon: "Settings", href: "/admin/dashboard/omt/settings" },
    ],
  },
  omo: {
    name: "OMO",
    features: [
      { label: "Dashboard", icon: "BarChart3", href: "/admin/dashboard/omo" },
      { label: "Monitoring", icon: "Eye", href: "/admin/dashboard/omo/monitoring" },
      { label: "Staff", icon: "Users", href: "/admin/dashboard/omo/staff" },
      { label: "Documents", icon: "FileText", href: "/admin/dashboard/omo/documents" },
      { label: "Settings", icon: "Settings", href: "/admin/dashboard/omo/settings" },
    ],
  },
}

// Job Postings Data Structure
export interface JobPosting {
  id: string
  title: string
  department: string
  description: string
  qualifications: string[]
  salary: string
  deadline: string
  createdAt: string
}

// Health Campaigns Data Structure
export interface HealthCampaign {
  id: string
  title: string
  description: string
  date: string
  location: string
  image: string
  createdAt: string
}

// In-memory data storage
export const departmentData = {
  jobPostings: [
    {
      id: "1",
      title: "Human Resources Officer",
      department: "hrm",
      description: "We are looking for an experienced HR Officer to manage recruitment and employee relations.",
      qualifications: ["Bachelor's degree in HR", "5+ years experience", "Strong communication skills"],
      salary: "₱25,000 - ₱35,000",
      deadline: "2025-12-31",
      createdAt: "2025-12-11",
    },
    {
      id: "2",
      title: "Administrative Assistant",
      department: "hrm",
      description: "Support our administrative team with scheduling, documentation, and office management.",
      qualifications: ["High school graduate", "Proficiency in MS Office", "Organization skills"],
      salary: "₱15,000 - ₱20,000",
      deadline: "2025-12-25",
      createdAt: "2025-12-11",
    },
  ] as JobPosting[],
  healthCampaigns: [
    {
      id: "1",
      title: "Free Blood Pressure Screening",
      description: "Free health screening event for all residents. Early detection saves lives.",
      date: "2025-12-15",
      location: "Pola Municipal Hall",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop",
      createdAt: "2025-12-11",
    },
    {
      id: "2",
      title: "Vaccination Day",
      description: "Free vaccination program for children and adults. Protect yourself and your family.",
      date: "2025-12-20",
      location: "Pola Health Center",
      image: "https://images.unsplash.com/photo-1631217314831-c6227db76b6e?w=400&h=300&fit=crop",
      createdAt: "2025-12-11",
    },
  ],
}
