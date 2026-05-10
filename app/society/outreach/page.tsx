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
  Mail, 
  BarChart3, 
  Users,
  Settings,
  LogOut,
  Plus,
  Search,
  Send,
  Clock,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Building2,
  Calendar,
  MoreVertical,
  Wand2
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/society/dashboard" },
  { icon: FileText, label: "Proposals", href: "/society/proposals" },
  { icon: Mail, label: "Outreach", href: "/society/outreach", active: true },
  { icon: BarChart3, label: "Analytics", href: "/society/analytics" },
  { icon: Users, label: "Profile", href: "/society/profile" },
  { icon: Settings, label: "Settings", href: "/society/settings" },
]

const outreachItems = [
  { 
    id: 1, 
    sponsor: "TechCorp Inc.",
    email: "partnerships@techcorp.com",
    stage: "initial",
    lastContact: "Mar 11, 2026",
    nextFollowUp: "Mar 13, 2026",
    emailsSent: 1,
    responses: 0
  },
  { 
    id: 2, 
    sponsor: "StartupHub",
    email: "sponsors@startuphub.io",
    stage: "negotiating",
    lastContact: "Mar 8, 2026",
    nextFollowUp: "Mar 12, 2026",
    emailsSent: 3,
    responses: 2
  },
  { 
    id: 3, 
    sponsor: "InnovateTech",
    email: "marketing@innovatetech.com",
    stage: "closed_won",
    lastContact: "Mar 5, 2026",
    nextFollowUp: null,
    emailsSent: 4,
    responses: 3
  },
  { 
    id: 4, 
    sponsor: "Digital Solutions",
    email: "events@digitalsolutions.co",
    stage: "follow_up",
    lastContact: "Mar 9, 2026",
    nextFollowUp: "Mar 14, 2026",
    emailsSent: 2,
    responses: 1
  },
  { 
    id: 5, 
    sponsor: "CloudBase",
    email: "partnerships@cloudbase.io",
    stage: "closed_lost",
    lastContact: "Mar 1, 2026",
    nextFollowUp: null,
    emailsSent: 3,
    responses: 2
  },
]

const scheduledEmails = [
  { id: 1, sponsor: "TechCorp Inc.", subject: "Follow-up: Sponsorship Opportunity", scheduledFor: "Mar 13, 2026 10:00 AM" },
  { id: 2, sponsor: "Digital Solutions", subject: "Re: Partnership Discussion", scheduledFor: "Mar 14, 2026 2:00 PM" },
  { id: 3, sponsor: "DataDriven Co.", subject: "Initial Outreach: Tech Conference 2026", scheduledFor: "Mar 15, 2026 9:00 AM" },
]

export default function SocietyOutreachPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("pipeline")

  const getStageBadge = (stage: string) => {
    switch (stage) {
      case "initial":
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">Initial Contact</Badge>
      case "follow_up":
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Follow-up</Badge>
      case "negotiating":
        return <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">Negotiating</Badge>
      case "closed_won":
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Closed Won</Badge>
      case "closed_lost":
        return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Closed Lost</Badge>
      default:
        return <Badge className="bg-muted text-muted-foreground border-border">Unknown</Badge>
    }
  }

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
          <h1 className="text-xl font-semibold text-foreground">Outreach Tracker</h1>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            New Outreach
          </Button>
        </header>

        <div className="flex-1 p-6 overflow-auto">
          {/* Stats */}
          <div className="grid grid-cols-5 gap-4 mb-6">
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">Total Contacts</p>
                <p className="text-2xl font-bold text-foreground">32</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">In Pipeline</p>
                <p className="text-2xl font-bold text-blue-400">18</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">Response Rate</p>
                <p className="text-2xl font-bold text-foreground">68%</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">Closed Won</p>
                <p className="text-2xl font-bold text-green-400">8</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">Pending Follow-ups</p>
                <p className="text-2xl font-bold text-yellow-400">5</p>
              </CardContent>
            </Card>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="bg-secondary mb-6">
              <TabsTrigger value="pipeline" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Pipeline
              </TabsTrigger>
              <TabsTrigger value="scheduled" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Scheduled Emails
              </TabsTrigger>
              <TabsTrigger value="automation" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Email Automation
              </TabsTrigger>
            </TabsList>

            <TabsContent value="pipeline">
              <Card className="bg-card border-border">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-foreground">Outreach Pipeline</CardTitle>
                      <CardDescription>Track all your sponsor communications</CardDescription>
                    </div>
                    <div className="relative w-64">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="Search sponsors..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 bg-input border-border text-foreground"
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {outreachItems.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Building2 className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{item.sponsor}</p>
                            <p className="text-sm text-muted-foreground">{item.email}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-center">
                            <p className="text-sm text-muted-foreground">Emails</p>
                            <p className="font-medium text-foreground">{item.emailsSent}</p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-muted-foreground">Responses</p>
                            <p className="font-medium text-foreground">{item.responses}</p>
                          </div>
                          <div className="text-center w-28">
                            <p className="text-sm text-muted-foreground">Next Follow-up</p>
                            <p className="font-medium text-foreground text-sm">{item.nextFollowUp || "—"}</p>
                          </div>
                          {getStageBadge(item.stage)}
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Send className="w-4 h-4 mr-2" />
                                Send Email
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Calendar className="w-4 h-4 mr-2" />
                                Schedule Follow-up
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <RefreshCw className="w-4 h-4 mr-2" />
                                Update Stage
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="scheduled">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Scheduled Emails</CardTitle>
                  <CardDescription>Upcoming automated email sends</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {scheduledEmails.map((email) => (
                      <div key={email.id} className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                            <Clock className="w-5 h-5 text-blue-400" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{email.subject}</p>
                            <p className="text-sm text-muted-foreground">To: {email.sponsor}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-sm text-muted-foreground">{email.scheduledFor}</span>
                          <Button variant="outline" size="sm" className="border-border text-foreground">
                            Edit
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300">
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="automation">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <Wand2 className="w-5 h-5 text-primary" />
                    AI Email Automation
                  </CardTitle>
                  <CardDescription>Configure automated follow-up sequences</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="p-4 rounded-lg bg-secondary/50">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="font-medium text-foreground">Initial Outreach Sequence</h3>
                          <p className="text-sm text-muted-foreground">3-email sequence for new sponsor contacts</p>
                        </div>
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Active</Badge>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex-1 flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-medium">1</div>
                          <div className="flex-1 h-1 bg-primary/30 rounded" />
                          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-medium">2</div>
                          <div className="flex-1 h-1 bg-primary/30 rounded" />
                          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-medium">3</div>
                        </div>
                        <Button variant="outline" size="sm" className="border-border text-foreground">
                          Edit Sequence
                        </Button>
                      </div>
                    </div>
                    
                    <div className="p-4 rounded-lg bg-secondary/50">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="font-medium text-foreground">Follow-up Reminders</h3>
                          <p className="text-sm text-muted-foreground">Automatic reminders for pending responses</p>
                        </div>
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Active</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Send follow-up after 3 days of no response</p>
                    </div>

                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                      <Plus className="w-4 h-4 mr-2" />
                      Create New Automation
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
