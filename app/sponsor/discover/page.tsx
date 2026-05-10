"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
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
  MapPin,
  Star,
  Filter,
  Grid3X3,
  List,
  MessageSquare,
  Shield,
  Instagram,
  Globe
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/sponsor/dashboard" },
  { icon: FileText, label: "Proposals", href: "/sponsor/proposals" },
  { icon: Search, label: "Discover", href: "/sponsor/discover", active: true },
  { icon: Heart, label: "Saved", href: "/sponsor/saved" },
  { icon: BarChart3, label: "Analytics", href: "/sponsor/analytics" },
  { icon: Settings, label: "Settings", href: "/sponsor/settings" },
]

const societies = [
  {
    id: 1,
    name: "Computer Science Society",
    university: "University of Technology",
    location: "San Francisco, CA",
    category: "Tech & Innovation",
    members: 245,
    verified: true,
    reputationScore: 88,
    matchScore: 94,
    description: "We empower tech enthusiasts through hackathons, workshops, and industry networking events.",
    eventsPerYear: 12,
    avgAttendance: 120,
    socialReach: 5200,
    saved: false
  },
  {
    id: 2,
    name: "Women in Tech",
    university: "State College",
    location: "Austin, TX",
    category: "Tech & Innovation",
    members: 180,
    verified: true,
    reputationScore: 91,
    matchScore: 89,
    description: "Supporting and empowering women in technology through mentorship, workshops, and community building.",
    eventsPerYear: 15,
    avgAttendance: 80,
    socialReach: 8500,
    saved: true
  },
  {
    id: 3,
    name: "Startup Society",
    university: "Business School",
    location: "New York, NY",
    category: "Business & Entrepreneurship",
    members: 150,
    verified: true,
    reputationScore: 85,
    matchScore: 86,
    description: "Fostering entrepreneurial mindset through pitch competitions, founder talks, and startup incubation.",
    eventsPerYear: 10,
    avgAttendance: 100,
    socialReach: 4300,
    saved: false
  },
  {
    id: 4,
    name: "AI & ML Club",
    university: "Tech University",
    location: "Seattle, WA",
    category: "Tech & Innovation",
    members: 220,
    verified: true,
    reputationScore: 92,
    matchScore: 94,
    description: "Exploring artificial intelligence and machine learning through research projects and workshops.",
    eventsPerYear: 18,
    avgAttendance: 95,
    socialReach: 6100,
    saved: false
  },
  {
    id: 5,
    name: "Finance Club",
    university: "Economics Institute",
    location: "Chicago, IL",
    category: "Business & Finance",
    members: 175,
    verified: false,
    reputationScore: 72,
    matchScore: 78,
    description: "Bridging classroom learning with Wall Street through trading simulations and industry panels.",
    eventsPerYear: 8,
    avgAttendance: 85,
    socialReach: 3200,
    saved: false
  },
  {
    id: 6,
    name: "Design Society",
    university: "Art Institute",
    location: "Los Angeles, CA",
    category: "Arts & Design",
    members: 130,
    verified: true,
    reputationScore: 80,
    matchScore: 65,
    description: "Celebrating creativity through design exhibitions, portfolio reviews, and industry mentorship.",
    eventsPerYear: 6,
    avgAttendance: 70,
    socialReach: 4800,
    saved: false
  },
]

export default function SponsorDiscoverPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [filters, setFilters] = useState({
    verified: false,
    categories: [] as string[]
  })
  const [savedSocieties, setSavedSocieties] = useState<number[]>([2])

  const toggleSaved = (id: number) => {
    setSavedSocieties(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    )
  }

  const filteredSocieties = societies
    .filter(s => {
      if (filters.verified && !s.verified) return false
      if (filters.categories.length > 0 && !filters.categories.includes(s.category)) return false
      if (searchQuery) {
        return s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
               s.university.toLowerCase().includes(searchQuery.toLowerCase()) ||
               s.category.toLowerCase().includes(searchQuery.toLowerCase())
      }
      return true
    })
    .sort((a, b) => b.matchScore - a.matchScore)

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
          <h1 className="text-xl font-semibold text-foreground">Discover Societies</h1>
          <div className="flex items-center gap-4">
            <div className="relative w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search societies, universities, categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-input border-border text-foreground"
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="border-border text-foreground">
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <DropdownMenuCheckboxItem
                  checked={filters.verified}
                  onCheckedChange={(checked) => setFilters({ ...filters, verified: checked })}
                >
                  <Shield className="w-4 h-4 mr-2" />
                  Verified Only
                </DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-xs text-muted-foreground font-medium">Categories</DropdownMenuItem>
                {["Tech & Innovation", "Business & Entrepreneurship", "Arts & Design"].map(cat => (
                  <DropdownMenuCheckboxItem
                    key={cat}
                    checked={filters.categories.includes(cat)}
                    onCheckedChange={(checked) => {
                      setFilters({
                        ...filters,
                        categories: checked 
                          ? [...filters.categories, cat]
                          : filters.categories.filter(c => c !== cat)
                      })
                    }}
                  >
                    {cat}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <div className="flex items-center border border-border rounded-lg">
              <button 
                className={`p-2 ${viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'} rounded-l-lg`}
                onClick={() => setViewMode('grid')}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button 
                className={`p-2 ${viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'} rounded-r-lg`}
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 p-6 overflow-auto">
          <div className="mb-6">
            <p className="text-muted-foreground">
              Showing {filteredSocieties.length} societies sorted by match score
            </p>
          </div>

          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSocieties.map((society) => (
                <Card key={society.id} className="bg-card border-border hover:border-primary/50 transition-colors overflow-hidden">
                  <CardContent className="p-0">
                    <div className="h-24 bg-gradient-to-br from-primary/20 to-primary/5 relative">
                      <div className="absolute top-3 right-3 flex items-center gap-2">
                        <Badge className={`${society.matchScore >= 85 ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'}`}>
                          {society.matchScore}% match
                        </Badge>
                      </div>
                      <button 
                        onClick={() => toggleSaved(society.id)}
                        className={`absolute top-3 left-3 p-2 rounded-full ${savedSocieties.includes(society.id) ? 'bg-red-500 text-white' : 'bg-white/10 text-white hover:bg-white/20'}`}
                      >
                        <Heart className={`w-4 h-4 ${savedSocieties.includes(society.id) ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                    <div className="p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Building2 className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold text-foreground">{society.name}</h3>
                              {society.verified && <Shield className="w-4 h-4 text-green-400" />}
                            </div>
                            <p className="text-sm text-muted-foreground">{society.university}</p>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{society.description}</p>
                      
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {society.members}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4" />
                          {society.reputationScore}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {society.location.split(',')[0]}
                        </span>
                      </div>
                      
                      <Badge variant="outline" className="border-border text-muted-foreground mb-4">
                        {society.category}
                      </Badge>
                      
                      <div className="flex items-center gap-2">
                        <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                        <Button variant="outline" className="border-border text-foreground">
                          View
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredSocieties.map((society) => (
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
                          <p className="text-sm text-muted-foreground mb-2">{society.university} • {society.location}</p>
                          <p className="text-sm text-muted-foreground mb-3">{society.description}</p>
                          
                          <div className="flex items-center gap-6 text-sm">
                            <span className="text-muted-foreground"><Users className="w-4 h-4 inline mr-1" /> {society.members} members</span>
                            <span className="text-muted-foreground"><Star className="w-4 h-4 inline mr-1" /> {society.reputationScore}/100</span>
                            <span className="text-muted-foreground">{society.eventsPerYear} events/year</span>
                            <span className="text-muted-foreground"><Instagram className="w-4 h-4 inline mr-1" /> {society.socialReach.toLocaleString()} reach</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-end gap-3">
                        <Badge className={`${society.matchScore >= 85 ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'}`}>
                          {society.matchScore}% match
                        </Badge>
                        <Badge variant="outline" className="border-border text-muted-foreground">
                          {society.category}
                        </Badge>
                        <div className="flex items-center gap-2 mt-2">
                          <button 
                            onClick={() => toggleSaved(society.id)}
                            className={`p-2 rounded-lg ${savedSocieties.includes(society.id) ? 'bg-red-500/10 text-red-400' : 'bg-secondary text-muted-foreground hover:text-foreground'}`}
                          >
                            <Heart className={`w-4 h-4 ${savedSocieties.includes(society.id) ? 'fill-current' : ''}`} />
                          </button>
                          <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                            <MessageSquare className="w-4 h-4 mr-1" />
                            Contact
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
