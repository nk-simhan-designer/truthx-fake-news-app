import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { AlertCircle, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-6">
      <div className="p-6 bg-red-500/10 rounded-full">
        <AlertCircle className="w-20 h-20 text-red-500 animate-pulse" />
      </div>
      <div className="space-y-2">
        <h1 className="text-7xl font-black italic tracking-tighter">404 ERROR</h1>
        <p className="text-2xl font-bold tracking-tight">REALITY NOT FOUND</p>
        <p className="text-muted-foreground max-w-sm mx-auto font-medium">
          The node you are looking for has either been redacted for quality control or never existed in this timeline.
        </p>
      </div>
      <Link to="/">
        <Button size="lg" className="rounded-full font-bold h-14 px-8 shadow-xl">
          <Home className="mr-2 w-5 h-5" />
          Back to Terminal
        </Button>
      </Link>
    </div>
  );
}
