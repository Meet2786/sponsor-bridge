"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Sparkles, 
  ArrowLeft,
  Wand2,
  Building2,
  Calendar,
  DollarSign,
  Users,
  Target,
  FileText,
  Loader2
} from "lucide-react"

export default function NewProposalPage() {
  const router = useRouter()
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState("")
  const [formData, setFormData] = useState({
    eventName: "",
    eventType: "",
    eventDate: "",
    expectedAttendance: "",
    targetSponsor: "",
    sponsorshipTier: "",
    askAmount: "",
    eventDescription: "",
    sponsorBenefits: ""
  })

  const handleAIGenerate = async () => {
    setIsGenerating(true)
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2000))
    setGeneratedContent(`Dear ${formData.targetSponsor || "[Sponsor Name]"},

We are excited to present a unique sponsorship opportunity for ${formData.eventName || "[Event Name]"}, hosted by the Computer Science Society at University of Technology.

Event Overview:
${formData.eventName} is a ${formData.eventType?.toLowerCase() || "premier"} event designed to bring together ${formData.expectedAttendance || "100+"} passionate students, industry professionals, and thought leaders. Scheduled for ${formData.eventDate || "[Date]"}, this event promises to be a cornerstone of innovation and networking.

Why Partner With Us:
- Direct access to ${formData.expectedAttendance || "100+"} engaged tech enthusiasts and future industry leaders
- Brand visibility across all marketing materials, venue signage, and digital platforms
- Speaking opportunity for your representatives
- Dedicated social media promotion reaching 5,000+ followers
- Post-event analytics and impact report

${formData.sponsorshipTier || "Gold"} Tier Benefits (${formData.askAmount || "$5,000"}):
${formData.sponsorBenefits || `- Logo placement on all event materials
- 10-minute keynote slot
- Branded networking session
- Social media shoutouts
- Dedicated booth space
- Access to attendee contact list (with consent)`}

We believe ${formData.targetSponsor || "your company"} aligns perfectly with our mission to empower the next generation of tech leaders. We would love to discuss how we can create a mutually beneficial partnership.

Looking forward to your response.

Best regards,
Computer Science Society`)
    setIsGenerating(false)
  }

  const handleSubmit = () => {
    router.push("/society/proposals")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/society/proposals" className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-semibold text-lg text-foreground">New Proposal</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="border-border text-foreground">
              Save Draft
            </Button>
            <Button onClick={handleSubmit} className="bg-primary text-primary-foreground hover:bg-primary/90">
              Submit Proposal
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Event Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-foreground">Event Name</Label>
                  <Input
                    placeholder="e.g., Annual Tech Conference 2026"
                    value={formData.eventName}
                    onChange={(e) => setFormData({ ...formData, eventName: e.target.value })}
                    className="bg-input border-border text-foreground"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-foreground">Event Type</Label>
                    <Select onValueChange={(value) => setFormData({ ...formData, eventType: value })}>
                      <SelectTrigger className="bg-input border-border text-foreground">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Conference">Conference</SelectItem>
                        <SelectItem value="Hackathon">Hackathon</SelectItem>
                        <SelectItem value="Workshop">Workshop</SelectItem>
                        <SelectItem value="Networking">Networking Event</SelectItem>
                        <SelectItem value="Competition">Competition</SelectItem>
                        <SelectItem value="Career Fair">Career Fair</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">Event Date</Label>
                    <Input
                      type="date"
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      className="bg-input border-border text-foreground"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" />
                    Expected Attendance
                  </Label>
                  <Input
                    placeholder="e.g., 200"
                    value={formData.expectedAttendance}
                    onChange={(e) => setFormData({ ...formData, expectedAttendance: e.target.value })}
                    className="bg-input border-border text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Event Description</Label>
                  <Textarea
                    placeholder="Describe your event, its goals, and what makes it special..."
                    rows={4}
                    value={formData.eventDescription}
                    onChange={(e) => setFormData({ ...formData, eventDescription: e.target.value })}
                    className="bg-input border-border text-foreground resize-none"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  Sponsorship Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-foreground flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-primary" />
                    Target Sponsor
                  </Label>
                  <Input
                    placeholder="e.g., TechCorp Inc."
                    value={formData.targetSponsor}
                    onChange={(e) => setFormData({ ...formData, targetSponsor: e.target.value })}
                    className="bg-input border-border text-foreground"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-foreground">Sponsorship Tier</Label>
                    <Select onValueChange={(value) => setFormData({ ...formData, sponsorshipTier: value })}>
                      <SelectTrigger className="bg-input border-border text-foreground">
                        <SelectValue placeholder="Select tier" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Platinum">Platinum ($10,000+)</SelectItem>
                        <SelectItem value="Gold">Gold ($5,000-$9,999)</SelectItem>
                        <SelectItem value="Silver">Silver ($2,500-$4,999)</SelectItem>
                        <SelectItem value="Bronze">Bronze ($1,000-$2,499)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-primary" />
                      Ask Amount
                    </Label>
                    <Input
                      placeholder="e.g., $5,000"
                      value={formData.askAmount}
                      onChange={(e) => setFormData({ ...formData, askAmount: e.target.value })}
                      className="bg-input border-border text-foreground"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Sponsor Benefits</Label>
                  <Textarea
                    placeholder="List the benefits you're offering to the sponsor..."
                    rows={4}
                    value={formData.sponsorBenefits}
                    onChange={(e) => setFormData({ ...formData, sponsorBenefits: e.target.value })}
                    className="bg-input border-border text-foreground resize-none"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Generated Preview */}
          <div className="space-y-4">
            <Card className="bg-card border-border sticky top-8">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-foreground flex items-center gap-2">
                      <FileText className="w-5 h-5 text-primary" />
                      Proposal Preview
                    </CardTitle>
                    <CardDescription>AI-generated sponsorship proposal</CardDescription>
                  </div>
                  <Button 
                    onClick={handleAIGenerate}
                    disabled={isGenerating}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Wand2 className="w-4 h-4 mr-2" />
                        Generate with AI
                      </>
                    )}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {generatedContent ? (
                  <div className="p-4 rounded-lg bg-secondary/50 max-h-[600px] overflow-auto">
                    <pre className="whitespace-pre-wrap text-sm text-foreground font-sans">
                      {generatedContent}
                    </pre>
                  </div>
                ) : (
                  <div className="p-8 rounded-lg bg-secondary/50 text-center">
                    <Wand2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Fill in the event details and click &quot;Generate with AI&quot; to create a professional sponsorship proposal
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
