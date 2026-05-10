"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import { Sparkles, DollarSign, Target, Users, ChevronRight, ChevronLeft } from "lucide-react"

export default function SponsorOnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    annualBudget: [25000],
    minSponsorship: "",
    maxSponsorship: "",
    targetAudience: [] as string[],
    sectors: [] as string[],
    goals: "",
    restrictions: ""
  })

  const audiences = [
    "Undergraduate Students",
    "Graduate Students",
    "MBA / Business Students",
    "Engineering Students",
    "Computer Science Students",
    "Arts & Design Students",
    "Healthcare Students",
    "All Students"
  ]

  const sectors = [
    "Tech & Innovation",
    "Business & Entrepreneurship",
    "Arts & Design",
    "Sports & Wellness",
    "Social Impact",
    "Academic & Research",
    "Gaming & Esports",
    "Media & Entertainment"
  ]

  const toggleAudience = (audience: string) => {
    setFormData(prev => ({
      ...prev,
      targetAudience: prev.targetAudience.includes(audience)
        ? prev.targetAudience.filter(a => a !== audience)
        : [...prev.targetAudience, audience]
    }))
  }

  const toggleSector = (sector: string) => {
    setFormData(prev => ({
      ...prev,
      sectors: prev.sectors.includes(sector)
        ? prev.sectors.filter(s => s !== sector)
        : [...prev.sectors, sector]
    }))
  }

  const handleComplete = () => {
    router.push("/sponsor/dashboard")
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
                <h1 className="text-2xl font-bold text-foreground mb-2">Define your budget</h1>
                <p className="text-muted-foreground">Set your sponsorship budget range to receive relevant proposals.</p>
              </div>

              <div className="space-y-6">
                <div className="space-y-4">
                  <Label className="text-foreground flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-primary" />
                    Annual Sponsorship Budget
                  </Label>
                  <div className="px-4">
                    <Slider
                      value={formData.annualBudget}
                      onValueChange={(value) => setFormData({ ...formData, annualBudget: value })}
                      max={100000}
                      step={5000}
                      className="w-full"
                    />
                    <div className="flex justify-between mt-2 text-sm text-muted-foreground">
                      <span>$0</span>
                      <span className="text-primary font-medium">${formData.annualBudget[0].toLocaleString()}</span>
                      <span>$100,000+</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-foreground">Min. Per Sponsorship</Label>
                    <Input
                      placeholder="e.g., $1,000"
                      value={formData.minSponsorship}
                      onChange={(e) => setFormData({ ...formData, minSponsorship: e.target.value })}
                      className="bg-input border-border text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">Max. Per Sponsorship</Label>
                    <Input
                      placeholder="e.g., $10,000"
                      value={formData.maxSponsorship}
                      onChange={(e) => setFormData({ ...formData, maxSponsorship: e.target.value })}
                      className="bg-input border-border text-foreground"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-card border border-border">
                  <h3 className="font-medium text-foreground mb-2">Budget Allocation Preview</h3>
                  <p className="text-sm text-muted-foreground">
                    Based on your budget of ${formData.annualBudget[0].toLocaleString()}, you could sponsor approximately{" "}
                    <span className="text-primary font-medium">
                      {formData.minSponsorship && formData.maxSponsorship
                        ? `${Math.floor(formData.annualBudget[0] / parseInt(formData.maxSponsorship.replace(/\D/g, '') || '5000'))} - ${Math.floor(formData.annualBudget[0] / parseInt(formData.minSponsorship.replace(/\D/g, '') || '1000'))}`
                        : "5-25"}
                    </span>{" "}
                    events per year.
                  </p>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8">
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-2">Target audience & sectors</h1>
                <p className="text-muted-foreground">Help us match you with the right societies.</p>
              </div>

              <div className="space-y-6">
                <div className="space-y-3">
                  <Label className="text-foreground flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" />
                    Target Audience
                  </Label>
                  <div className="flex flex-wrap gap-2">
                    {audiences.map(audience => (
                      <button
                        key={audience}
                        type="button"
                        onClick={() => toggleAudience(audience)}
                        className={`px-4 py-2 rounded-full text-sm transition-colors ${
                          formData.targetAudience.includes(audience)
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-foreground hover:bg-secondary/80"
                        }`}
                      >
                        {audience}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-foreground flex items-center gap-2">
                    <Target className="w-4 h-4 text-primary" />
                    Preferred Sectors
                  </Label>
                  <div className="flex flex-wrap gap-2">
                    {sectors.map(sector => (
                      <button
                        key={sector}
                        type="button"
                        onClick={() => toggleSector(sector)}
                        className={`px-4 py-2 rounded-full text-sm transition-colors ${
                          formData.sectors.includes(sector)
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-foreground hover:bg-secondary/80"
                        }`}
                      >
                        {sector}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8">
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-2">Sponsorship goals</h1>
                <p className="text-muted-foreground">Tell us what you want to achieve through sponsorships.</p>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-foreground">Sponsorship Goals</Label>
                  <Textarea
                    placeholder="e.g., Build brand awareness among tech students, recruit top talent, support diversity initiatives..."
                    rows={4}
                    value={formData.goals}
                    onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                    className="bg-input border-border text-foreground resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-foreground">Any Restrictions?</Label>
                  <Textarea
                    placeholder="e.g., No alcohol-related events, only STEM-focused societies..."
                    rows={3}
                    value={formData.restrictions}
                    onChange={(e) => setFormData({ ...formData, restrictions: e.target.value })}
                    className="bg-input border-border text-foreground resize-none"
                  />
                </div>

                <div className="p-4 rounded-lg bg-card border border-border">
                  <h3 className="font-medium text-foreground mb-3">Your Sponsor Profile Summary</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Annual Budget</span>
                      <p className="text-foreground font-medium">${formData.annualBudget[0].toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Target Audiences</span>
                      <p className="text-foreground font-medium">{formData.targetAudience.length || 0} selected</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Sectors</span>
                      <p className="text-foreground font-medium">{formData.sectors.length || 0} selected</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Est. Sponsorships/Year</span>
                      <p className="text-foreground font-medium">5-25 events</p>
                    </div>
                  </div>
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
