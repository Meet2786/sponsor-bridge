"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Sparkles, Users, Calendar, Globe, Instagram, Twitter, Linkedin, ChevronRight, ChevronLeft } from "lucide-react"

export default function SocietyOnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    memberCount: "",
    foundedYear: "",
    description: "",
    niche: [] as string[],
    pastEvents: "",
    avgAttendance: "",
    website: "",
    instagram: "",
    twitter: "",
    linkedin: ""
  })

  const niches = [
    "Tech & Innovation",
    "Business & Entrepreneurship",
    "Arts & Design",
    "Sports & Wellness",
    "Social Impact",
    "Academic & Research",
    "Gaming & Esports",
    "Media & Entertainment"
  ]

  const toggleNiche = (niche: string) => {
    setFormData(prev => ({
      ...prev,
      niche: prev.niche.includes(niche)
        ? prev.niche.filter(n => n !== niche)
        : [...prev.niche, niche]
    }))
  }

  const handleComplete = () => {
    router.push("/society/dashboard")
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-semibold text-xl text-foreground">SponsorBridge</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="px-6 py-6 border-b border-border">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Step {step} of 3</span>
            <span className="text-sm text-muted-foreground">{Math.round((step / 3) * 100)}% complete</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="flex-1 px-6 py-12">
        <div className="max-w-2xl mx-auto">
          {step === 1 && (
            <div className="space-y-8">
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-2">Tell us about your society</h1>
                <p className="text-muted-foreground">This helps sponsors understand who you are.</p>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-foreground flex items-center gap-2">
                      <Users className="w-4 h-4 text-primary" />
                      Member Count
                    </Label>
                    <Input
                      placeholder="e.g., 150"
                      value={formData.memberCount}
                      onChange={(e) => setFormData({ ...formData, memberCount: e.target.value })}
                      className="bg-input border-border text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      Founded Year
                    </Label>
                    <Input
                      placeholder="e.g., 2018"
                      value={formData.foundedYear}
                      onChange={(e) => setFormData({ ...formData, foundedYear: e.target.value })}
                      className="bg-input border-border text-foreground"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-foreground">Society Description</Label>
                  <Textarea
                    placeholder="Describe your society, its mission, and what makes it unique..."
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="bg-input border-border text-foreground resize-none"
                  />
                </div>

                <div className="space-y-3">
                  <Label className="text-foreground">Select Your Niche(s)</Label>
                  <div className="flex flex-wrap gap-2">
                    {niches.map(niche => (
                      <button
                        key={niche}
                        type="button"
                        onClick={() => toggleNiche(niche)}
                        className={`px-4 py-2 rounded-full text-sm transition-colors ${
                          formData.niche.includes(niche)
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-foreground hover:bg-secondary/80"
                        }`}
                      >
                        {niche}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8">
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-2">Your event history</h1>
                <p className="text-muted-foreground">Share your track record to build credibility.</p>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-foreground">Number of Past Events (Last Year)</Label>
                  <Input
                    placeholder="e.g., 12"
                    value={formData.pastEvents}
                    onChange={(e) => setFormData({ ...formData, pastEvents: e.target.value })}
                    className="bg-input border-border text-foreground"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-foreground">Average Event Attendance</Label>
                  <Input
                    placeholder="e.g., 80"
                    value={formData.avgAttendance}
                    onChange={(e) => setFormData({ ...formData, avgAttendance: e.target.value })}
                    className="bg-input border-border text-foreground"
                  />
                </div>

                <div className="p-4 rounded-lg bg-card border border-border">
                  <h3 className="font-medium text-foreground mb-2">Quick Stats Preview</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Total Reach</span>
                      <p className="text-lg font-semibold text-foreground">
                        {formData.pastEvents && formData.avgAttendance 
                          ? (parseInt(formData.pastEvents) * parseInt(formData.avgAttendance)).toLocaleString()
                          : "—"}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Events/Month</span>
                      <p className="text-lg font-semibold text-foreground">
                        {formData.pastEvents 
                          ? (parseInt(formData.pastEvents) / 12).toFixed(1)
                          : "—"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8">
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-2">Social presence</h1>
                <p className="text-muted-foreground">Link your social accounts to showcase your reach.</p>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <Label className="text-foreground flex items-center gap-2">
                    <Globe className="w-4 h-4 text-primary" />
                    Website
                  </Label>
                  <Input
                    placeholder="https://your-society.com"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    className="bg-input border-border text-foreground"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-foreground flex items-center gap-2">
                    <Instagram className="w-4 h-4 text-primary" />
                    Instagram
                  </Label>
                  <Input
                    placeholder="@yoursociety"
                    value={formData.instagram}
                    onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                    className="bg-input border-border text-foreground"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-foreground flex items-center gap-2">
                    <Twitter className="w-4 h-4 text-primary" />
                    Twitter / X
                  </Label>
                  <Input
                    placeholder="@yoursociety"
                    value={formData.twitter}
                    onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
                    className="bg-input border-border text-foreground"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-foreground flex items-center gap-2">
                    <Linkedin className="w-4 h-4 text-primary" />
                    LinkedIn
                  </Label>
                  <Input
                    placeholder="linkedin.com/company/yoursociety"
                    value={formData.linkedin}
                    onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                    className="bg-input border-border text-foreground"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="px-6 py-4 border-t border-border">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          {step > 1 ? (
            <Button
              variant="ghost"
              onClick={() => setStep(step - 1)}
              className="text-foreground"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          ) : (
            <div />
          )}
          
          {step < 3 ? (
            <Button
              onClick={() => setStep(step + 1)}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Continue
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={handleComplete}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Complete Setup
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
