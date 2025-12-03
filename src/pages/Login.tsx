import { useState,useEffect,useRef } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { HeritageBackground } from "../components/HeritageBackground";
import { useToast } from "../hooks/use-toast";
<<<<<<< HEAD
import { Flower2 } from "lucide-react";
import  MUSIC from "../../src/assets/generated_images/login.mp3"
=======
import { Diamond } from "lucide-react";

// Firebase Auth
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
>>>>>>> 1145480aed029672791ed35267836ad1512836a4

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
const audioRef = useRef(null);

<<<<<<< HEAD
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.muted = false;
      audio.play().catch(() => {});
    }
  }, []);
  
  const handleLogin = (e: React.FormEvent) => {
=======
  const handleLogin = async (e: React.FormEvent) => {
>>>>>>> 1145480aed029672791ed35267836ad1512836a4
    e.preventDefault();

    if (!email || !password) {
      toast({
        title: "Missing Information",
        description: "Please enter both email and password.",
        variant: "destructive",
      });
      return;
    }

    try {
      // 1️⃣ Login with Firebase
      const userCred = await signInWithEmailAndPassword(auth, email, password);

      // 2️⃣ Get Firebase ID Token
      const token = await userCred.user.getIdToken();
      const API = import.meta.env.VITE_BACKEND_URL;
      console.log("BACKEND:", import.meta.env.VITE_BACKEND_URL);

      // 3️⃣ Send token to Flask backend for verification
    const res = await fetch(`${API}/login`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ idToken: token }),
});

      const data = await res.json();

      if (!res.ok) {
        toast({
          title: "Login Failed",
          description: data.error || "Invalid credentials.",
          variant: "destructive",
        });
        return;
      }

      // 4️⃣ Save user locally
      localStorage.setItem(
        "kolamcraft_user",
        JSON.stringify({
          email,
          uid: data.uid,
          name: email.split("@")[0], // simple username
        })
      );

      toast({
        title: "Welcome Back!",
        description: "You have successfully logged in.",
      });

      setLocation("/dashboard");
    } catch (error: any) {
      console.error(error);

      toast({
        title: "Authentication Error",
        description:
          error.message.includes("auth")
            ? "Email or password is incorrect."
            : "Unable to connect to authentication server.",
        variant: "destructive",
      });
    }
  };

  return (
    <>
    <audio ref={audioRef} src={MUSIC} loop ></audio>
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
            Welcome back to your creative sanctuary
          </p>
        </div>

        <Card className="border-2 border-kolam-gold/50 shadow-2xl">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="font-playfair text-3xl text-kolam-maroon">
              Login
            </CardTitle>
            <CardDescription>
              Enter your credentials to access your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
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
                  className="border-kolam-gold/50 focus:border-kolam-maroon"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground/80">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border-kolam-gold/50 focus:border-kolam-maroon"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-kolam-maroon hover:bg-kolam-maroon/90 text-kolam-ivory"
              >
                Login
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Don't have an account?{" "}
                <Link href="/signup">
                  <a className="text-kolam-maroon hover:text-kolam-maroon/80 font-medium">
                    Create one here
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
    </HeritageBackground></>
   
  );
}
