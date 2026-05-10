"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Sparkles, 
  LayoutDashboard, 
  FileText, 
  Search,
  BarChart3, 
  Heart,
  Settings,
  LogOut,
  Building2,
  Eye,
  CheckCircle,
  XCircle,
  MessageSquare,
  Filter,
  ChevronDown,
  Star,
  Users,
  Calendar,
  Shield
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/sponsor/dashboard" },
  { icon: FileText, label: "Proposals", href: "/sponsor/proposals", active: true },
  { icon: Search, label: "Discover", href: "/sponsor/discover" },
  { icon: Heart, label: "Saved", href: "/sponsor/saved" },
  { icon: BarChart3, label: "Analytics", href: "/sponsor/analytics" },
  { icon: Settings, label: "Settings", href: "/sponsor/settings" },
]

const proposals = [
  { 
    id: 1, 
    society: "Computer Science Society",
    university: "University of Technology",
    event: "Annual Tech Conference 2026",
    description: "Our flagship annual event bringing together 300+ students, industry speakers, and networking opportunities.",
    amount: "$5,000",
    tier: "Gold",
    aiScore: 92,
    status: "pending",
    members: 245,
    verified: true,
    reputationScore: 88,
    received: "Mar 11, 2026"
  },
  { 
    id: 2, 
    society: "Business Club",
    university: "State University",
    event: "Entrepreneurship Summit",
    description: "A 2-day summit featuring startup pitches, VC panels, and mentorship sessions.",
    amount: "$3,500",
    tier: "Silver",
    aiScore: 78,
    status: "pending",
    members: 180,
    verified: true,
    reputationScore: 72,
    received: "Mar 10, 2026"
  },
  { 
    id: 3, 
    society: "Engineering Society",
    university: "Tech Institute",
    event: "Innovation Hackathon",
    description: "48-hour hackathon with 200+ participants building solutions for real-world problems.",
    amount: "$7,000",
    tier: "Gold",
    aiScore: 85,
    status: "pending",
    members: 320,
    verified: true,
    reputationScore: 91,
    received: "Mar 9, 2026"
  },
  { 
    id: 4, 
    society: "Data Science Club",
    university: "Analytics University",
    event: "ML Workshop Series",
    description: "6-part workshop series covering machine learning fundamentals to advanced topics.",
    amount: "$4,000",
    tier: "Silver",
    aiScore: 81,
    status: "accepted",
    members: 156,
    verified: true,
    reputationScore: 85,
    received: "Mar 5, 2026"
  },
  { 
    id: 5, 
    society: "Design Society",
    university: "Art Institute",
    event: "UX Design Conference",
    description: "Annual conference showcasing student design work and featuring industry workshops.",
    amount: "$2,500",
    tier: "Bronze",
    aiScore: 65,
    status: "declined",
    members: 98,
    verified: false,
    reputationScore: 58,
    received: "Mar 3, 2026"
  },
]

export default function SponsorProposalsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("pending")
  const [sortBy, setSortBy] = useState("aiScore")

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "accepted":
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Accepted</Badge>
      case "declined":
        return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Declined</Badge>
      default:
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Pending Review</Badge>
    }
  }

  const filteredProposals = proposals
    .filter(p => activeTab === "all" || p.status === activeTab)
    .filter(p => 
      p.society.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.event.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "aiScore") return b.aiScore - a.aiScore
      if (sortBy === "amount") return parseInt(b.amount.replace(/\D/g, '')) - parseInt(a.amount.replace(/\D/g, ''))
      return 0
    })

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
          <h1 className="text-xl font-semibold text-foreground">Proposals</h1>
          <div className="flex items-center gap-4">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search proposals..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-input border-border text-foreground"
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="border-border text-foreground">
                  <Filter className="w-4 h-4 mr-2" />
                  Sort by: {sortBy === "aiScore" ? "AI Score" : "Amount"}
                  <ChevronDown className="w-4 h-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setSortBy("aiScore")}>AI Score (Highest)</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy("amount")}>Amount (Highest)</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <div className="flex-1 p-6 overflow-auto">
          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">Total Received</p>
                <p className="text-2xl font-bold text-foreground">{proposals.length}</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">Pending Review</p>
                <p className="text-2xl font-bold text-yellow-400">{proposals.filter(p => p.status === "pending").length}</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">High Match (85%+)</p>
                <p className="text-2xl font-bold text-green-400">{proposals.filter(p => p.aiScore >= 85).length}</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">Total Value</p>
                <p className="text-2xl font-bold text-foreground">$22,000</p>
              </CardContent>
            </Card>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="bg-secondary mb-6">
              <TabsTrigger value="pending" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Pending ({proposals.filter(p => p.status === "pending").length})
              </TabsTrigger>
              <TabsTrigger value="accepted" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Accepted ({proposals.filter(p => p.status === "accepted").length})
              </TabsTrigger>
              <TabsTrigger value="declined" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Declined ({proposals.filter(p => p.status === "declined").length})
              </TabsTrigger>
              <TabsTrigger value="all" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                All
              </TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab}>
              <div className="space-y-4">
                {filteredProposals.map((proposal) => (
                  <Card key={proposal.id} className="bg-card border-border hover:border-primary/50 transition-colors">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Building2 className="w-8 h-8 text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold text-lg text-foreground">{proposal.society}</h3>
                              {proposal.verified && (
                                <Badge variant="outline" className="border-green-500 text-green-400 text-xs">
                                  <Shield className="w-3 h-3 mr-1" />
                                  Verified
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{proposal.university}</p>
                            <h4 className="font-medium text-foreground mb-2">{proposal.event}</h4>
                            <p className="text-sm text-muted-foreground line-clamp-2">{proposal.description}</p>
                            
                            <div className="flex items-center gap-6 mt-4 text-sm">
                              <div className="flex items-center gap-1 text-muted-foreground">
                                <Users className="w-4 h-4" />
                                {proposal.members} members
                              </div>
                              <div className="flex items-center gap-1 text-muted-foreground">
                                <Star className="w-4 h-4" />
                                {proposal.reputationScore}/100 reputation
                              </div>
                              <div className="flex items-center gap-1 text-muted-foreground">
                                <Calendar className="w-4 h-4" />
                                {proposal.received}
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex flex-col items-end gap-3">
                          <div className="flex items-center gap-3">
                            <div className={`text-center px-3 py-2 rounded-lg ${proposal.aiScore >= 85 ? 'bg-green-500/10' : proposal.aiScore >= 70 ? 'bg-yellow-500/10' : 'bg-muted'}`}>
                              <p className="text-xs text-muted-foreground">AI Score</p>
                              <p className={`text-xl font-bold ${proposal.aiScore >= 85 ? 'text-green-400' : proposal.aiScore >= 70 ? 'text-yellow-400' : 'text-muted-foreground'}`}>
                                {proposal.aiScore}%
                              </p>
                            </div>
                            <div className="text-center">
                              <Badge variant="outline" className="border-primary text-primary mb-1">{proposal.tier}</Badge>
                              <p className="text-lg font-bold text-foreground">{proposal.amount}</p>
                            </div>
                          </div>
                          
                          {getStatusBadge(proposal.status)}
                          
                          {proposal.status === "pending" && (
                            <div className="flex items-center gap-2 mt-2">
                              <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                                <CheckCircle className="w-4 h-4 mr-1" />
                                Accept
                              </Button>
                              <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-secondary">
                                <MessageSquare className="w-4 h-4 mr-1" />
                                Negotiate
                              </Button>
                              <Button size="sm" variant="ghost" className="text-red-400 hover:text-red-300 hover:bg-red-500/10">
                                <XCircle className="w-4 h-4 mr-1" />
                                Decline
                              </Button>
                            </div>
                          )}
                          
                          {proposal.status !== "pending" && (
                            <Button size="sm" variant="outline" className="border-border text-foreground">
                              <Eye className="w-4 h-4 mr-1" />
                              View Details
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
