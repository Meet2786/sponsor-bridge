"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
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
  Building2,
  Users,
  Star,
  MessageSquare,
  Shield,
  Trash2,
  MapPin
} from "lucide-react"

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/sponsor/dashboard" },
  { icon: FileText, label: "Proposals", href: "/sponsor/proposals" },
  { icon: Search, label: "Discover", href: "/sponsor/discover" },
  { icon: Heart, label: "Saved", href: "/sponsor/saved", active: true },
  { icon: BarChart3, label: "Analytics", href: "/sponsor/analytics" },
  { icon: Settings, label: "Settings", href: "/sponsor/settings" },
]

const initialSavedSocieties = [
  {
    id: 1,
    name: "Women in Tech",
    university: "State College",
    location: "Austin, TX",
    category: "Tech & Innovation",
    members: 180,
    verified: true,
    reputationScore: 91,
    matchScore: 89,
    description: "Supporting and empowering women in technology through mentorship, workshops, and community building.",
    savedDate: "Mar 8, 2026"
  },
  {
    id: 2,
    name: "AI & ML Club",
    university: "Tech University",
    location: "Seattle, WA",
    category: "Tech & Innovation",
    members: 220,
    verified: true,
    reputationScore: 92,
    matchScore: 94,
    description: "Exploring artificial intelligence and machine learning through research projects and workshops.",
    savedDate: "Mar 5, 2026"
  },
  {
    id: 3,
    name: "Data Science Club",
    university: "Analytics University",
    location: "Boston, MA",
    category: "Tech & Innovation",
    members: 156,
    verified: true,
    reputationScore: 85,
    matchScore: 87,
    description: "Advancing data literacy through practical workshops, competitions, and industry collaboration.",
    savedDate: "Feb 28, 2026"
  },
]

export default function SponsorSavedPage() {
  const [savedSocieties, setSavedSocieties] = useState(initialSavedSocieties)

  const removeSaved = (id: number) => {
    setSavedSocieties(prev => prev.filter(s => s.id !== id))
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
          <h1 className="text-xl font-semibold text-foreground">Saved Societies</h1>
          <Badge variant="outline" className="border-border text-muted-foreground">
            {savedSocieties.length} saved
          </Badge>
        </header>

        <div className="flex-1 p-6 overflow-auto">
          {savedSocieties.length > 0 ? (
            <div className="space-y-4">
              {savedSocieties.map((society) => (
                <Card key={society.id} className="bg-card border-border hover:border-primary/50 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Building2 className="w-8 h-8 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-lg text-foreground">{society.name}</h3>
                            {society.verified && (
                              <Badge variant="outline" className="border-green-500 text-green-400 text-xs">
                                <Shield className="w-3 h-3 mr-1" />
                                Verified
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {society.university} • {society.location}
                          </p>
                          <p className="text-sm text-muted-foreground mb-3">{society.description}</p>
                          
                          <div className="flex items-center gap-6 text-sm">
                            <span className="text-muted-foreground flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              {society.members} members
                            </span>
                            <span className="text-muted-foreground flex items-center gap-1">
                              <Star className="w-4 h-4" />
                              {society.reputationScore}/100 reputation
                            </span>
                            <Badge variant="outline" className="border-border text-muted-foreground">
                              {society.category}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-end gap-3">
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                          {society.matchScore}% match
                        </Badge>
                        <p className="text-xs text-muted-foreground">Saved {society.savedDate}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                            <MessageSquare className="w-4 h-4 mr-1" />
                            Contact
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                            onClick={() => removeSaved(society.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="bg-card border-border">
              <CardContent className="p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">No saved societies yet</h3>
                <p className="text-muted-foreground mb-6">
                  Browse the marketplace and save societies you&apos;re interested in sponsoring.
                </p>
                <Link href="/sponsor/discover">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    <Search className="w-4 h-4 mr-2" />
                    Discover Societies
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
