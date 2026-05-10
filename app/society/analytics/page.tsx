"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Sparkles, 
  LayoutDashboard, 
  FileText, 
  Mail, 
  BarChart3, 
  Users,
  Settings,
  LogOut,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Target,
  Calendar
} from "lucide-react"
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from "recharts"

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/society/dashboard" },
  { icon: FileText, label: "Proposals", href: "/society/proposals" },
  { icon: Mail, label: "Outreach", href: "/society/outreach" },
  { icon: BarChart3, label: "Analytics", href: "/society/analytics", active: true },
  { icon: Users, label: "Profile", href: "/society/profile" },
  { icon: Settings, label: "Settings", href: "/society/settings" },
]

const monthlyData = [
  { month: "Oct", raised: 2500, proposals: 3 },
  { month: "Nov", raised: 4200, proposals: 5 },
  { month: "Dec", raised: 3800, proposals: 4 },
  { month: "Jan", raised: 6500, proposals: 7 },
  { month: "Feb", raised: 5200, proposals: 6 },
  { month: "Mar", raised: 8500, proposals: 8 },
]

const sponsorTypeData = [
  { name: "Tech", value: 45 },
  { name: "Finance", value: 25 },
  { name: "Consulting", value: 15 },
  { name: "Other", value: 15 },
]

const proposalStatusData = [
  { status: "Accepted", count: 8, fill: "#22c55e" },
  { status: "Pending", count: 12, fill: "#eab308" },
  { status: "Rejected", count: 4, fill: "#ef4444" },
]

const COLORS = ["#a78bfa", "#60a5fa", "#34d399", "#fbbf24"]

export default function SocietyAnalyticsPage() {
  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border flex flex-col">
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-semibold text-xl text-foreground">SponsorBridge</span>
          </div>
        </div>
        
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {sidebarItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    item.active 
                      ? 'bg-primary/10 text-primary' 
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        
        <div className="p-4 border-t border-border">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <header className="h-16 border-b border-border flex items-center px-6">
          <h1 className="text-xl font-semibold text-foreground">Analytics</h1>
        </header>

        <div className="flex-1 p-6 overflow-auto">
          {/* Stats Overview */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Raised (YTD)</p>
                    <p className="text-3xl font-bold text-foreground">$28,500</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-green-400" />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="text-green-400">+45%</span>
                  <span className="text-muted-foreground">vs last year</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Acceptance Rate</p>
                    <p className="text-3xl font-bold text-foreground">33%</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="text-green-400">+5%</span>
                  <span className="text-muted-foreground">vs last quarter</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg. Sponsorship</p>
                    <p className="text-3xl font-bold text-foreground">$3,562</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-blue-400" />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm">
                  <TrendingDown className="w-4 h-4 text-red-400" />
                  <span className="text-red-400">-8%</span>
                  <span className="text-muted-foreground">vs last quarter</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Events Sponsored</p>
                    <p className="text-3xl font-bold text-foreground">12</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-purple-400" />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="text-green-400">+3</span>
                  <span className="text-muted-foreground">vs last year</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-2 gap-6 mb-8">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Sponsorships Over Time</CardTitle>
                <CardDescription>Monthly raised amount and proposal count</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="month" stroke="#888" />
                      <YAxis stroke="#888" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1a1a2e', 
                          border: '1px solid #333',
                          borderRadius: '8px'
                        }} 
                      />
                      <Area 
                        type="monotone" 
                        dataKey="raised" 
                        stroke="#a78bfa" 
                        fill="#a78bfa" 
                        fillOpacity={0.3} 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Proposal Outcomes</CardTitle>
                <CardDescription>Status breakdown of all proposals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={proposalStatusData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis type="number" stroke="#888" />
                      <YAxis dataKey="status" type="category" stroke="#888" width={80} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1a1a2e', 
                          border: '1px solid #333',
                          borderRadius: '8px'
                        }} 
                      />
                      <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                        {proposalStatusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Second Charts Row */}
          <div className="grid grid-cols-3 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Sponsors by Industry</CardTitle>
                <CardDescription>Distribution of sponsor types</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={sponsorTypeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {sponsorTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1a1a2e', 
                          border: '1px solid #333',
                          borderRadius: '8px'
                        }} 
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap gap-4 justify-center mt-4">
                  {sponsorTypeData.map((entry, index) => (
                    <div key={entry.name} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                      <span className="text-sm text-muted-foreground">{entry.name} ({entry.value}%)</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border col-span-2">
              <CardHeader>
                <CardTitle className="text-foreground">Recent Impact Reports</CardTitle>
                <CardDescription>Submitted reports for completed sponsorships</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { event: "Tech Conference 2025", sponsor: "TechCorp Inc.", attendees: 250, engagement: "4.8/5", submitted: "Feb 15, 2026" },
                    { event: "Hackathon Fall 2025", sponsor: "StartupHub", attendees: 180, engagement: "4.6/5", submitted: "Dec 10, 2025" },
                    { event: "Career Fair 2025", sponsor: "Digital Solutions", attendees: 320, engagement: "4.5/5", submitted: "Nov 5, 2025" },
                  ].map((report, index) => (
                    <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                      <div>
                        <p className="font-medium text-foreground">{report.event}</p>
                        <p className="text-sm text-muted-foreground">Sponsored by {report.sponsor}</p>
                      </div>
                      <div className="flex items-center gap-8 text-sm">
                        <div className="text-center">
                          <p className="text-muted-foreground">Attendees</p>
                          <p className="font-medium text-foreground">{report.attendees}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-muted-foreground">Rating</p>
                          <p className="font-medium text-foreground">{report.engagement}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-muted-foreground">Submitted</p>
                          <p className="font-medium text-foreground">{report.submitted}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
