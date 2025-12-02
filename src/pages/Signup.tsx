import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { HeritageBackground } from "../components/HeritageBackground";
import { useToast } from "../hooks/use-toast";
import {  Diamond } from "lucide-react";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !password) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }

    if (password.length < 6) {
      toast({
        title: "Weak Password",
        description: "Password must be at least 6 characters long.",
        variant: "destructive",
      });
      return;
    }
const API = import.meta.env.VITE_BACKEND_URL;


    try {
      // Send data to Flask backend
      const res = await fetch(`${API}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          name,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        // Store user locally (optional)
        localStorage.setItem(
          "kolamcraft_user",
          JSON.stringify({ email, name, uid: data.uid })
        );

        toast({
          title: "Account Created!",
          description: "Welcome to KolamCraft.",
        });

        setLocation("/login");
      } else {
        toast({
          title: "Signup Failed",
          description: data.error || "Could not create account.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        title: "Server Error",
        description: "Unable to connect to backend.",
        variant: "destructive",
      });
    }
  };

  return (
    <HeritageBackground className="min-h-screen flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/">
            <a className="inline-flex items-center gap-2 mb-4 hover-elevate active-elevate-2 px-4 py-2 rounded-md">
              <Diamond className="w-6 h-6 text-kolam-maroon" />
              <span className="font-playfair text-3xl font-bold text-kolam-maroon">
                KolamCraft
              </span>
            </a>
          </Link>
          <p className="text-muted-foreground">
            Join our community of heritage artists
          </p>
        </div>

        <Card className="border-2 border-kolam-gold/50 shadow-2xl">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="font-playfair text-3xl text-kolam-maroon">
              Create Account
            </CardTitle>
            <CardDescription>
              Start your Kolam journey today
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSignup} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground/80">
                  Full Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground/80">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground/80">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Create a strong password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-kolam-maroon hover:bg-kolam-maroon/90 text-kolam-ivory"
              >
                Create Account
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login">
                  <a className="text-kolam-maroon hover:text-kolam-maroon/80 font-medium">
                    Login here
                  </a>
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <Link href="/">
            <a className="text-sm text-muted-foreground hover:text-foreground">
                <CardTitle className="font-playfair text-4xl text-kolam-blue">
               ← Back to Home
            </CardTitle>
             
            </a>
          </Link>
        </div>
      </div>
    </HeritageBackground>
  );
}
