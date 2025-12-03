import { Link } from "wouter";
import { useEffect,useRef } from "react";
import { Button } from "../components/ui/button";
import { HeritageBackground } from "../components/HeritageBackground";
import { SectionHeader } from "../components/SectionHeader";
<<<<<<< HEAD
import { Sparkles, Palette, BookOpen, Users, ArrowRight } from "lucide-react";
import  MUSIC from  "../../src/assets/generated_images/solar-system-space-journey-153272.mp3"
// Import images from `src/assets` so Vite treats them as modules
=======
import { Palette, BookOpen, Users, ArrowRight, Diamond } from "lucide-react";
import { AnimateOnScroll } from "../components/AnimateOnScroll";

// Images
>>>>>>> 1145480aed029672791ed35267836ad1512836a4
import heroKolamImg from "../assets/generated_images/hero_kolam_banner.png";
import kolam1 from "../assets/generated_images/kolam_gallery_1.png";
import kolam2 from "../assets/generated_images/kolam_gallery_2.png";
import kolam3 from "../assets/generated_images/kolam_gallery_3.png";

export default function Landing() {
  const audioRef = useRef(null);

   useEffect(() => {
      const audio = audioRef.current;
      if (audio) {
        audio.muted = false;
        audio.play().catch(() => {});
      }
    }, []);
  return (
    <>
    <audio ref={audioRef} src={MUSIC} loop ></audio>
    <HeritageBackground>

      {/* HERO SECTION */}
      <section className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-kolam-maroon/20 via-transparent to-background z-0" />
        <img
          src={heroKolamImg}
          alt="Traditional Kolam Pattern"
          className="absolute inset-0 w-full h-full object-cover opacity-30 z-20"
          onError={(e) => {
            const el = e.currentTarget;
            el.onerror = null;
            el.src =
              'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="300"><rect width="100%" height="100%" fill="%23f8f0ed"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="24" fill=\"%238c2f0c\">Hero Kolam Banner (fallback)</text></svg>';
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-10" />

        <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">

          {/* 🎉 TYPEWRITER TITLE */}
          <AnimateOnScroll y={20}>
            <h1 className="typewriter font-playfair text-5xl md:text-7xl font-bold text-kolam-maroon mb-6 leading-tight">
              KolamLab
            </h1>
          </AnimateOnScroll>

          {/* Subtitle */}
          <AnimateOnScroll x={-60} delay={0.2}>
            <p className="font-playfair text-3xl md:text-3xl text-kolam-sand mb-4 italic">
              Traditional Kolam Generator
            </p>
          </AnimateOnScroll>

          {/* Description */}
          <AnimateOnScroll y={30} delay={0.3}>
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-8 max-w-2xl mx-auto ">
              Celebrate South Indian heritage through the timeless art of Kolam.
              Create, explore, and preserve this sacred geometric tradition.
            </p>
          </AnimateOnScroll>

          {/* Buttons */}
          <AnimateOnScroll y={40} delay={0.4}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/create-kolam">
                <Button
                  size="lg"
                  className="bg-kolam-maroon hover:bg-kolam-maroon/90 text-kolam-ivory px-8 py-6 text-lg shadow-lg"
                >
                  <Diamond className="w-6 h-6" />
                  Create Kolam
                </Button>
              </Link>

              <a href="#about">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-kolam-maroon text-kolam-maroon hover:bg-kolam-maroon hover:text-kolam-ivory px-8 py-6 text-lg backdrop-blur-sm bg-background/50"
                >
                  <BookOpen className="w-5 h-5 mr-2" />
                  Learn More
                </Button>
              </a>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <AnimateOnScroll y={25}>
            <SectionHeader
              title="What is Kolam?"
              subtitle="An ancient art form that connects spirituality, mathematics, and beauty"
              centered
            />
          </AnimateOnScroll>

          {/* 1st Row */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <AnimateOnScroll x={-80}>
              <img
                src={kolam1}
                alt="Traditional Kolam Design"
                className="rounded-xl shadow-2xl border-4 border-kolam-gold object-cover"
              />
            </AnimateOnScroll>

            <AnimateOnScroll x={80} delay={0.2}>
              <div className="space-y-6">
                <h3 className="font-playfair text-3xl font-semibold text-kolam-maroon">
                  Heritage & History
                </h3>
                <p className="text-foreground/80 leading-relaxed">
                  Kolam is a traditional decorative art...
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  Dating back thousands of years, Kolam represents...
                </p>
              </div>
            </AnimateOnScroll>
          </div>

          {/* 2nd Row */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">

            <AnimateOnScroll x={-80} delay={0.2}>
              <div className="space-y-6 order-2 md:order-1">
                <h3 className="font-playfair text-3xl font-semibold text-kolam-maroon">
                  Cultural Importance
                </h3>
                <p className="text-foreground/80 leading-relaxed">
                  More than mere decoration, Kolam serves as a daily ritual...
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  The rice flour used feeds insects and birds...
                </p>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll x={80}>
              <div className="order-1 md:order-2">
                <img
                  src={kolam2}
                  alt="Cultural Kolam Pattern"
                  className="rounded-xl shadow-2xl border-4 border-kolam-gold object-cover"
                />
              </div>
            </AnimateOnScroll>
          </div>

          {/* 3rd Row */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <AnimateOnScroll x={-80}>
              <img
                src={kolam3}
                alt="Geometric Kolam Design"
                className="rounded-xl shadow-2xl border-4 border-kolam-gold object-cover"
              />
            </AnimateOnScroll>

            <AnimateOnScroll x={80} delay={0.2}>
              <div className="space-y-6">
                <h3 className="font-playfair text-3xl font-semibold text-kolam-maroon">
                  Symbolism & Meaning
                </h3>
                <p className="text-foreground/80 leading-relaxed">
                  Every Kolam pattern carries deep symbolic meaning...
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  The dots in Kolam represent obstacles in life...
                </p>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-background to-kolam-ivory/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <AnimateOnScroll y={25}>
            <SectionHeader
              title="Why KolamCraft?"
              subtitle="Modern tools to preserve ancient traditions"
              centered
            />
          </AnimateOnScroll>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[ 
              {
                icon: Palette,
                title: "Create with Ease",
                text: "Design stunning Kolam patterns..."
              },
              {
                icon: BookOpen,
                title: "Learn the Art",
                text: "Discover the history, meanings..."
              },
              {
                icon: Users,
                title: "Share & Explore",
                text: "Browse a growing gallery..."
              }
            ].map((item, i) => (
              <AnimateOnScroll y={40} delay={i * 0.15} key={i}>
                <div className="text-center p-6 rounded-xl bg-card border-2 border-kolam-gold/50 hover-elevate transition-all">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-kolam-maroon to-kolam-sand flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-8 h-8 text-kolam-ivory" />
                  </div>
                  <h4 className="font-playfair text-xl font-semibold text-kolam-maroon mb-3">
                    {item.title}
                  </h4>
                  <p className="text-foreground/70 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-kolam-maroon via-kolam-sand to-kolam-maroon text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          <AnimateOnScroll y={20}>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-kolam-ivory mb-6">
              Start Your Kolam Journey Today
            </h2>
          </AnimateOnScroll>

          <AnimateOnScroll y={20} delay={0.2}>
            <p className="text-kolam-ivory/90 text-lg mb-8 leading-relaxed">
              Join us in preserving this beautiful tradition...
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll y={30} delay={0.3}>
            <Link href="/signup">
              <Button
                size="lg"
                className="bg-kolam-ivory text-kolam-maroon hover:bg-kolam-ivory/90 px-8 py-6 text-lg shadow-xl"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </AnimateOnScroll>

        </div>
      </section>

    </HeritageBackground>
    </>
  );
}
