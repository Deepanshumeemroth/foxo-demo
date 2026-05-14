import Link from "next/link";
import { ArrowRight, MessageSquareHeart, LayoutDashboard, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const TECH = ["Next.js 14", "shadcn/ui", "Tailwind CSS", "Vercel AI SDK", "Zustand", "react-window"];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-5 border-b bg-background/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center shadow-sm">
            <CheckCircle2 className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg">Foxo Health</span>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="text-xs font-normal gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            AI-Powered Healthcare
          </Badge>
          <ThemeToggle />
        </div>
      </nav>

      {/* Hero */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-8 py-20">
        <div className="space-y-4 max-w-xl">
          {/* <Badge className="gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground animate-pulse" />
            Prototype · No LLM key required
          </Badge> */}
          <h1 className="text-4xl font-bold leading-tight tracking-tight">
            Healthcare powered by{" "}
            <span className="text-primary">AI</span>
          </h1>
          <p className="text-muted-foreground text-base leading-relaxed">
            Intelligent triage for patients. Real-time records for doctors.
            Built with streaming AI, shadcn/ui, and normalized state.
          </p>
        </div>

        {/* Portal cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg">
          <Card className="group hover:shadow-lg transition-all duration-200 hover:border-primary/40 text-left">
            <CardContent className="p-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center mb-4 shadow-sm group-hover:scale-105 transition-transform">
                <MessageSquareHeart className="w-5 h-5 text-white" />
              </div>
              <h2 className="font-semibold mb-1">Patient Portal</h2>
              <p className="text-xs text-muted-foreground leading-relaxed">AI-powered symptom triage with streaming responses</p>
              <Separator className="my-4" />
              <Button asChild variant="ghost" size="sm" className="p-0 h-auto text-emerald-600 hover:text-emerald-700 hover:bg-transparent gap-1">
                <Link href="/patient/chat">
                  Open chat <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-200 hover:border-primary/40 text-left">
            <CardContent className="p-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center mb-4 shadow-sm group-hover:scale-105 transition-transform">
                <LayoutDashboard className="w-5 h-5 text-white" />
              </div>
              <h2 className="font-semibold mb-1">Doctor Dashboard</h2>
              <p className="text-xs text-muted-foreground leading-relaxed">Virtualized patient records with normalized state</p>
              <Separator className="my-4" />
              <Button asChild variant="ghost" size="sm" className="p-0 h-auto text-primary hover:text-primary/80 hover:bg-transparent gap-1">
                <Link href="/doctor/dashboard">
                  View dashboard <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Tech badges */}
        <div className="flex flex-wrap justify-center gap-2">
          {TECH.map((t) => (
            <Badge key={t} variant="secondary" className="font-normal">{t}</Badge>
          ))}
        </div>
      </div>
    </main>
  );
}
