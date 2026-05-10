"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  Sparkles, 
  LayoutDashboard, 
  FileText, 
  Mail, 
  BarChart3, 
  Users,
  Settings,
  LogOut,
  Plus,
  Search,
  Filter,
  Building2,
  Eye,
  Edit2,
  Copy,
  MoreVertical
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/society/dashboard" },
  { icon: FileText, label: "Proposals", href: "/society/proposals", active: true },
  { icon: Mail, label: "Outreach", href: "/society/outreach" },
  { icon: BarChart3, label: "Analytics", href: "/society/analytics" },
  { icon: Users, label: "Profile", href: "/society/profile" },
  { icon: Settings, label: "Settings", href: "/society/settings" },
]

const proposals = [
  { 
    id: 1, 
    title: "Annual Tech Conference 2026", 
    sponsor: "TechCorp Inc.", 
    status: "pending", 
    amount: "$5,000", 
    tier: "Gold",
    created: "Mar 10, 2026",
    lastUpdated: "Mar 11, 2026"
  },
  { 
    id: 2, 
    title: "Hackathon Spring 2026", 
    sponsor: "StartupHub", 
    status: "accepted", 
    amount: "$3,500",
    tier: "Silver",
    created: "Mar 5, 2026",
    lastUpdated: "Mar 8, 2026"
  },
  { 
    id: 3, 
    title: "AI Workshop Series", 
    sponsor: "InnovateTech", 
    status: "rejected", 
    amount: "$7,000",
    tier: "Gold",
    created: "Feb 28, 2026",
    lastUpdated: "Mar 2, 2026"
  },
  { 
    id: 4, 
    title: "Networking Night", 
    sponsor: "Digital Solutions", 
    status: "pending", 
    amount: "$4,200",
    tier: "Silver",
    created: "Mar 8, 2026",
    lastUpdated: "Mar 9, 2026"
  },
  { 
    id: 5, 
    title: "Career Fair 2026", 
    sponsor: "CloudBase", 
    status: "draft", 
    amount: "$8,000",
    tier: "Platinum",
    created: "Mar 12, 2026",
    lastUpdated: "Mar 12, 2026"
  },
]

export default function SocietyProposalsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "accepted":
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Accepted</Badge>
      case "rejected":
        return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Rejected</Badge>
      case "draft":
        return <Badge className="bg-muted text-muted-foreground border-border">Draft</Badge>
      default:
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Pending</Badge>
    }
  }

  const getTierBadge = (tier: string) => {
    switch (tier) {
      case "Platinum":
        return <Badge variant="outline" className="border-primary text-primary">Platinum</Badge>
      case "Gold":
        return <Badge variant="outline" className="border-yellow-500 text-yellow-500">Gold</Badge>
      case "Silver":
        return <Badge variant="outline" className="border-gray-400 text-gray-400">Silver</Badge>
      default:
        return <Badge variant="outline" className="border-amber-700 text-amber-700">Bronze</Badge>
    }
  }

  const filteredProposals = proposals.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         p.sponsor.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterStatus === "all" || p.status === filterStatus
    return matchesSearch && matchesFilter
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
          <Link href="/society/proposals/new">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              New Proposal
            </Button>
          </Link>
        </header>

        <div className="flex-1 p-6 overflow-auto">
          {/* Filters */}
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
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
                  {filterStatus === "all" ? "All Status" : filterStatus.charAt(0).toUpperCase() + filterStatus.slice(1)}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setFilterStatus("all")}>All Status</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterStatus("draft")}>Draft</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterStatus("pending")}>Pending</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterStatus("accepted")}>Accepted</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterStatus("rejected")}>Rejected</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl font-bold text-foreground">{proposals.length}</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold text-yellow-400">{proposals.filter(p => p.status === "pending").length}</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">Accepted</p>
                <p className="text-2xl font-bold text-green-400">{proposals.filter(p => p.status === "accepted").length}</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">Total Value</p>
                <p className="text-2xl font-bold text-foreground">$27,700</p>
              </CardContent>
            </Card>
          </div>

          {/* Proposals List */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">All Proposals</CardTitle>
              <CardDescription>Manage your sponsorship proposals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filteredProposals.map((proposal) => (
                  <div key={proposal.id} className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Building2 className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{proposal.title}</p>
                        <p className="text-sm text-muted-foreground">{proposal.sponsor}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {getTierBadge(proposal.tier)}
                      <span className="text-foreground font-medium w-20">{proposal.amount}</span>
                      <span className="text-muted-foreground text-sm w-24">{proposal.created}</span>
                      {getStatusBadge(proposal.status)}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="w-4 h-4 mr-2" />
                            View
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit2 className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Copy className="w-4 h-4 mr-2" />
                            Duplicate
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
