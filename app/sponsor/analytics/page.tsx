"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Sparkles, 
  LayoutDashboard, 
  FileText, 
  Search,
  BarChart3, 
  Heart,
  Settings,
  LogOut,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Target,
  Eye,
  Share2,
  Award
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
  Cell,
  LineChart,
  Line
} from "recharts"

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/sponsor/dashboard" },
  { icon: FileText, label: "Proposals", href: "/sponsor/proposals" },
  { icon: Search, label: "Discover", href: "/sponsor/discover" },
  { icon: Heart, label: "Saved", href: "/sponsor/saved" },
  { icon: BarChart3, label: "Analytics", href: "/sponsor/analytics", active: true },
  { icon: Settings, label: "Settings", href: "/sponsor/settings" },
]

const monthlySpend = [
  { month: "Oct", spend: 3500, events: 2 },
  { month: "Nov", spend: 5000, events: 3 },
  { month: "Dec", spend: 2500, events: 1 },
  { month: "Jan", spend: 4500, events: 2 },
  { month: "Feb", spend: 6000, events: 3 },
  { month: "Mar", spend: 4000, events: 2 },
]

const roiByEvent = [
  { event: "Tech Conference", roi: 320 },
  { event: "Hackathon", roi: 280 },
  { event: "Workshop", roi: 450 },
  { event: "Career Fair", roi: 380 },
  { event: "Networking", roi: 220 },
]

const audienceReach = [
  { name: "CS Students", value: 35 },
  { name: "Engineering", value: 25 },
  { name: "Business", value: 20 },
  { name: "Other STEM", value: 20 },
]

const engagementData = [
  { month: "Oct", impressions: 12000, interactions: 850, applications: 45 },
  { month: "Nov", impressions: 18000, interactions: 1200, applications: 78 },
  { month: "Dec", impressions: 8000, interactions: 560, applications: 32 },
  { month: "Jan", impressions: 15000, interactions: 980, applications: 56 },
  { month: "Feb", impressions: 22000, interactions: 1450, applications: 89 },
  { month: "Mar", impressions: 19000, interactions: 1280, applications: 72 },
]

const COLORS = ["#a78bfa", "#60a5fa", "#34d399", "#fbbf24"]

export default function SponsorAnalyticsPage() {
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
        <header className="h-16 border-b border-border flex items-center justify-between px-6">
          <h1 className="text-xl font-semibold text-foreground">ROI Analytics</h1>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="border-border text-muted-foreground">
              Last 6 months
            </Badge>
          </div>
        </header>

        <div className="flex-1 p-6 overflow-auto">
          {/* Key Metrics */}
          <div className="grid grid-cols-5 gap-4 mb-8">
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Spent</p>
                    <p className="text-2xl font-bold text-foreground">$25,500</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-1 text-sm">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="text-green-400">+18%</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Reach</p>
                    <p className="text-2xl font-bold text-foreground">94,000</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                    <Eye className="w-5 h-5 text-blue-400" />
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-1 text-sm">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="text-green-400">+25%</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg. ROI</p>
                    <p className="text-2xl font-bold text-green-400">330%</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-green-400" />
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-1 text-sm">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="text-green-400">+12%</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Engagements</p>
                    <p className="text-2xl font-bold text-foreground">6,320</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                    <Share2 className="w-5 h-5 text-purple-400" />
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-1 text-sm">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="text-green-400">+32%</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Applications</p>
                    <p className="text-2xl font-bold text-foreground">372</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                    <Award className="w-5 h-5 text-yellow-400" />
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-1 text-sm">
                  <TrendingDown className="w-4 h-4 text-red-400" />
                  <span className="text-red-400">-5%</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Row 1 */}
          <div className="grid grid-cols-2 gap-6 mb-8">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Sponsorship Spend</CardTitle>
                <CardDescription>Monthly investment across all sponsorships</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={monthlySpend}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="month" stroke="#888" />
                      <YAxis stroke="#888" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1a1a2e', 
                          border: '1px solid #333',
                          borderRadius: '8px'
                        }} 
                        formatter={(value) => [`$${value}`, 'Spend']}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="spend" 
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
                <CardTitle className="text-foreground">ROI by Event Type</CardTitle>
                <CardDescription>Return on investment percentage</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={roiByEvent} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis type="number" stroke="#888" />
                      <YAxis dataKey="event" type="category" stroke="#888" width={100} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1a1a2e', 
                          border: '1px solid #333',
                          borderRadius: '8px'
                        }} 
                        formatter={(value) => [`${value}%`, 'ROI']}
                      />
                      <Bar dataKey="roi" fill="#22c55e" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Row 2 */}
          <div className="grid grid-cols-3 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Audience Distribution</CardTitle>
                <CardDescription>Students reached by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={audienceReach}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={75}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {audienceReach.map((entry, index) => (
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
                <div className="flex flex-wrap gap-3 justify-center mt-2">
                  {audienceReach.map((entry, index) => (
                    <div key={entry.name} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                      <span className="text-xs text-muted-foreground">{entry.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border col-span-2">
              <CardHeader>
                <CardTitle className="text-foreground">Engagement Funnel</CardTitle>
                <CardDescription>Impressions to applications conversion</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={engagementData}>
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
                      <Line type="monotone" dataKey="impressions" stroke="#a78bfa" strokeWidth={2} dot={{ fill: '#a78bfa' }} name="Impressions" />
                      <Line type="monotone" dataKey="interactions" stroke="#60a5fa" strokeWidth={2} dot={{ fill: '#60a5fa' }} name="Interactions" />
                      <Line type="monotone" dataKey="applications" stroke="#22c55e" strokeWidth={2} dot={{ fill: '#22c55e' }} name="Applications" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex items-center justify-center gap-6 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#a78bfa]" />
                    <span className="text-sm text-muted-foreground">Impressions</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#60a5fa]" />
                    <span className="text-sm text-muted-foreground">Interactions</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#22c55e]" />
                    <span className="text-sm text-muted-foreground">Applications</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
