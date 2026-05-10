"use client"
import GlobeBackground from "@/components/GlobeBackground"                                                                                                                                                                                  
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Users, TrendingUp, Shield, Zap, Target } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-semibold text-xl text-foreground">SponsorBridge</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</Link>
          <Link href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">How It Works</Link>
          <Link href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/society/login">
            <Button variant="ghost" className="text-foreground">Society Login</Button>
          </Link>
          <Link href="/sponsor/login">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Sponsor Login</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-24 md:py-32">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-muted-foreground text-sm mb-8">
            <Sparkles className="w-4 h-4 text-primary" />
            AI-Powered Sponsorship Matching
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight text-balance mb-6">
            Connect societies with sponsors.{" "}
            <span className="text-primary">Seamlessly.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty">
            The intelligent platform that matches university societies with corporate sponsors using AI-powered proposals, automated outreach, and ROI tracking.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/society/register">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8">
                I&apos;m a Society
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/sponsor/register">
              <Button size="lg" variant="outline" className="border-border text-foreground hover:bg-secondary px-8">
                I&apos;m a Sponsor
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-6 py-16 border-t border-b border-border">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-foreground">500+</div>
            <div className="text-muted-foreground mt-1">University Societies</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-foreground">200+</div>
            <div className="text-muted-foreground mt-1">Corporate Sponsors</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary">$2M+</div>
            <div className="text-muted-foreground mt-1">Sponsorships Matched</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-foreground">95%</div>
            <div className="text-muted-foreground mt-1">Match Success Rate</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything you need to succeed
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Powerful tools for both societies and sponsors to create meaningful partnerships
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">AI Proposal Builder</h3>
              <p className="text-muted-foreground">Auto-generate polished sponsorship decks based on your event type and target sponsor preferences.</p>
            </div>
            
            <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Smart Matching</h3>
              <p className="text-muted-foreground">AI scores society-sponsor compatibility so you focus on the partnerships most likely to succeed.</p>
            </div>
            
            <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Email Automation</h3>
              <p className="text-muted-foreground">AI-drafted follow-ups with the right tone, sent at the perfect time to maximize responses.</p>
            </div>
            
            <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">ROI Analytics</h3>
              <p className="text-muted-foreground">Track campaign performance and justify sponsorship spend with detailed impact reports.</p>
            </div>
            
            <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Verified Badges</h3>
              <p className="text-muted-foreground">University verification ensures sponsors know they&apos;re working with legitimate societies.</p>
            </div>
            
            <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Public Marketplace</h3>
              <p className="text-muted-foreground">Sponsors can discover and browse societies without waiting to be pitched.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to transform your sponsorships?
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Join hundreds of societies and sponsors already using SponsorBridge
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/society/register">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8">
                Get Started as Society
              </Button>
            </Link>
            <Link href="/sponsor/register">
              <Button size="lg" variant="outline" className="border-border text-foreground hover:bg-secondary px-8">
                Get Started as Sponsor
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">SponsorBridge</span>
          </div>
          <div className="text-muted-foreground text-sm">
            2026 SponsorBridge. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
