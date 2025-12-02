import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { HeritageBackground } from "../components/HeritageBackground";
import { useToast } from "../hooks/use-toast";
import { User, ArrowLeft } from "lucide-react";

import { auth, db } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

interface KolamUser {
  name: string;
  email: string;
  uid: string;
}

export default function Profile() {
  const [user, setUser] = useState<KolamUser | null>(null);
  const [bio, setBio] = useState<string>("");

  const { toast } = useToast();
  const [, setLocation] = useLocation();

  // Load user + bio directly from Firestore
  useEffect(() => {
    const loadProfile = async () => {
      const storedUser = localStorage.getItem("kolamcraft_user");

      if (!storedUser) {
        setLocation("/login");
        return;
      }

      const parsed: KolamUser = JSON.parse(storedUser);
      setUser(parsed);

      if (!auth.currentUser) return;

      // Load from Firestore
      try {
        const ref = doc(db, "users", auth.currentUser.uid);
        const snap = await getDoc(ref);

        if (snap.exists()) {
          setBio(snap.data().bio || "");
        }
      } catch (err) {
        console.error("Error loading profile:", err);
      }
    };

    loadProfile();
  }, [setLocation]);

  // Save profile bio to Firestore
  const handleSaveBio = async () => {
    if (!auth.currentUser) return;

    try {
      await setDoc(
        doc(db, "users", auth.currentUser.uid),
        {
          bio,
          updatedAt: new Date(),
        },
        { merge: true }
      );

      toast({
        title: "Profile Saved",
        description: "Your bio has been updated!",
      });
    } catch (err) {
      console.error("SAVE BIO ERROR:", err);

      toast({
        title: "Save Failed",
        description: "Could not save your profile.",
        variant: "destructive",
      });
    }
  };

  if (!user) return null;

  return (
    <HeritageBackground className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">

        {/* Back */}
        <div className="mb-6">
          <Link href="/dashboard">
            <a className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft size={18} />
              Back to Dashboard
            </a>
          </Link>
        </div>

        <Card className="border-2 border-kolam-gold/50 shadow-2xl">
          <CardHeader className="text-center">
            <User size={48} className="mx-auto text-kolam-maroon mb-2" />
            <CardTitle className="font-playfair text-3xl text-kolam-maroon">
              My Profile
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">

            {/* Name */}
            <div className="space-y-2">
              <Label className="text-foreground/80">Name</Label>
              <Input
                value={user.name}
                disabled
                className="bg-muted border-kolam-gold/50"
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label className="text-foreground/80">Email</Label>
              <Input
                value={user.email}
                disabled
                className="bg-muted border-kolam-gold/50"
              />
            </div>

            {/* Bio */}
            <div className="space-y-2">
              <Label className="text-foreground/80">Bio</Label>
              <Textarea
                placeholder="Write something about yourself..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="border-kolam-gold/50 min-h-[120px]"
              />
            </div>

            <Button
              onClick={handleSaveBio}
              className="w-full bg-kolam-maroon hover:bg-kolam-maroon/90 text-kolam-ivory"
            >
              Save Changes
            </Button>
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <Link href="/dashboard">
            <a className="text-sm text-muted-foreground hover:text-foreground">
              ← Back to Dashboard
            </a>
          </Link>
        </div>
      </div>
    </HeritageBackground>
  );
}
