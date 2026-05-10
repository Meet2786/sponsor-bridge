"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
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
  Building2,
  Star,
  ChevronRight,
  Bell,
  Users,
  Target,
  DollarSign,
  Calendar,
  Eye,
  MessageSquare,
  CheckCircle2
} from "lucide-react"

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/sponsor/dashboard", active: true },
  { icon: FileText, label: "Proposals", href: "/sponsor/proposals" },
  { icon: Search, label: "Discover", href: "/sponsor/discover" },
  { icon: Heart, label: "Saved", href: "/sponsor/saved" },
  { icon: BarChart3, label: "Analytics", href: "/sponsor/analytics" },
  { icon: Settings, label: "Settings", href: "/sponsor/settings" },
]

const incomingProposals = [
  { 
    id: 1, 
    society: "Computer Science Society", 
    university: "University of Technology",
    event: "Annual Tech Conference 2026",
    amount: "$5,000",
    tier: "Gold",
    aiScore: 92,
    received: "2 hours ago"
  },
  { 
    id: 2, 
    society: "Business Club", 
    university: "State University",
    event: "Entrepreneurship Summit",
    amount: "$3,500",
    tier: "Silver",
    aiScore: 78,
    received: "1 day ago"
  },
  { 
    id: 3, 
    society: "Engineering Society", 
    university: "Tech Institute",
    event: "Innovation Hackathon",
    amount: "$7,000",
    tier: "Gold",
    aiScore: 85,
    received: "2 days ago"
  },
]

const activeSponsorships = [
  { society: "Data Science Club", event: "ML Workshop Series", status: "ongoing", nextMilestone: "Mid-event report due", dueIn: "5 days" },
  { society: "Robotics Society", event: "Robot Wars 2026", status: "upcoming", nextMilestone: "Event kickoff", dueIn: "2 weeks" },
]

export default function SponsorDashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} border-r border-border flex flex-col transition-all duration-300`}>
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            {sidebarOpen && <span className="font-semibold text-xl text-foreground">SponsorBridge</span>}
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
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  {sidebarOpen && <span>{item.label}</span>}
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
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span>Logout</span>}
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="h-16 border-b border-border flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-muted-foreground hover:text-foreground"
            >
              <LayoutDashboard className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-semibold text-foreground">Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative text-muted-foreground hover:text-foreground">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-sm font-medium text-primary">TC</span>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 p-6 overflow-auto">
          {/* Welcome Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-1">Welcome back, TechCorp!</h2>
            <p className="text-muted-foreground">Here&apos;s your sponsorship activity overview.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Budget Used</p>
                    <p className="text-2xl font-bold text-foreground">$15,500</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">of $50,000 budget</span>
                    <span className="text-foreground">31%</span>
                  </div>
                  <Progress value={31} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active Sponsorships</p>
                    <p className="text-2xl font-bold text-foreground">5</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-400" />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm">
                  <span className="text-muted-foreground">2 ongoing, 3 upcoming</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">New Proposals</p>
                    <p className="text-2xl font-bold text-foreground">8</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-blue-400" />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="text-green-400">3 high-match</span>
                  <span className="text-muted-foreground">this week</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Est. Reach</p>
                    <p className="text-2xl font-bold text-foreground">12,500</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-purple-400" />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm">
                  <span className="text-muted-foreground">Across all sponsorships</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Incoming Proposals */}
            <Card className="bg-card border-border lg:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <Star className="w-5 h-5 text-primary" />
                    Incoming Proposals
                  </CardTitle>
                  <CardDescription>AI-scored proposals awaiting your review</CardDescription>
                </div>
                <Link href="/sponsor/proposals" className="text-sm text-primary hover:underline flex items-center">
                  View all <ChevronRight className="w-4 h-4" />
                </Link>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {incomingProposals.map((proposal) => (
                    <div key={proposal.id} className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Building2 className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{proposal.society}</p>
                          <p className="text-sm text-muted-foreground">{proposal.event}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <p className="text-xs text-muted-foreground">AI Score</p>
                          <div className={`text-lg font-bold ${proposal.aiScore >= 85 ? 'text-green-400' : proposal.aiScore >= 70 ? 'text-yellow-400' : 'text-muted-foreground'}`}>
                            {proposal.aiScore}%
                          </div>
                        </div>
                        <Badge variant="outline" className="border-primary text-primary">{proposal.tier}</Badge>
                        <span className="text-foreground font-medium w-20 text-right">{proposal.amount}</span>
                        <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                          <Eye className="w-4 h-4 mr-1" />
                          Review
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/sponsor/discover">
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 justify-start">
                    <Search className="w-4 h-4 mr-2" />
                    Discover Societies
                  </Button>
                </Link>
                <Link href="/sponsor/proposals">
                  <Button variant="outline" className="w-full border-border text-foreground hover:bg-secondary justify-start">
                    <FileText className="w-4 h-4 mr-2" />
                    Review Proposals
                  </Button>
                </Link>
                <Link href="/sponsor/analytics">
                  <Button variant="outline" className="w-full border-border text-foreground hover:bg-secondary justify-start">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View ROI Reports
                  </Button>
                </Link>
                <Link href="/sponsor/saved">
                  <Button variant="outline" className="w-full border-border text-foreground hover:bg-secondary justify-start">
                    <Heart className="w-4 h-4 mr-2" />
                    Saved Societies
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Active Sponsorships & AI Recommendations */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-foreground">Active Sponsorships</CardTitle>
                  <CardDescription>Track your ongoing commitments</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeSponsorships.map((sponsorship, index) => (
                    <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${sponsorship.status === 'ongoing' ? 'bg-green-500/10' : 'bg-blue-500/10'}`}>
                          <Calendar className={`w-5 h-5 ${sponsorship.status === 'ongoing' ? 'text-green-400' : 'text-blue-400'}`} />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{sponsorship.event}</p>
                          <p className="text-sm text-muted-foreground">{sponsorship.society}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">{sponsorship.nextMilestone}</p>
                        <p className="text-sm font-medium text-primary">Due in {sponsorship.dueIn}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary" />
                    AI Recommendations
                  </CardTitle>
                  <CardDescription>Societies matching your preferences</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { society: "AI & ML Club", university: "Tech University", match: 94, members: 220 },
                    { society: "Women in Tech", university: "State College", match: 89, members: 180 },
                    { society: "Startup Society", university: "Business School", match: 86, members: 150 },
                  ].map((rec, index) => (
                    <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Building2 className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{rec.society}</p>
                          <p className="text-sm text-muted-foreground">{rec.university}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <p className="text-lg font-bold text-green-400">{rec.match}%</p>
                          <p className="text-xs text-muted-foreground">match</p>
                        </div>
                        <Button size="sm" variant="outline" className="border-border text-foreground">
                          <MessageSquare className="w-4 h-4 mr-1" />
                          Contact
                        </Button>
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
