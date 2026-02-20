import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Heart, Zap, Watch } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function Home() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    shippingAddress: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createOrderMutation = trpc.orders.create.useMutation();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.shippingAddress
    ) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);

    try {
      await createOrderMutation.mutateAsync({
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        shippingAddress: formData.shippingAddress,
      });

      toast.success("Order received! We will contact you shortly regarding shipping.");
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        shippingAddress: "",
      });
    } catch (error) {
      toast.error("Failed to submit order. Please try again.");
      console.error("Order submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container flex items-center justify-between py-4 md:py-5">
          {/* Logo Placeholder */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-foreground rounded-full flex items-center justify-center">
              <span className="text-background font-bold text-lg">O</span>
            </div>
            <span className="text-lg font-semibold hidden sm:inline">Oura</span>
          </div>

          {/* Order Now Button */}
          <button
            onClick={() => scrollToSection("purchase")}
            className="btn-premium text-sm md:text-base"
          >
            Order Now
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-b from-background to-muted/20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left: Text Content */}
            <div className="flex flex-col gap-6">
              <div>
                <h1 className="heading-premium mb-4">
                  Meet the Oura Ring 4. Health tracking, perfected.
                </h1>
                <p className="subheading-premium">
                  All-titanium build. Flush sensors. Unmatched accuracy.
                </p>
              </div>

              <button
                onClick={() => scrollToSection("purchase")}
                className="btn-premium w-fit"
              >
                Shop Now
              </button>
            </div>

            {/* Right: Product Image */}
            <div className="flex justify-center items-center">
              <div className="w-full max-w-sm aspect-square bg-muted rounded-lg overflow-hidden flex items-center justify-center">
                <img
                  src="/oura-ring-hero.jpg"
                  alt="Oura Ring 4"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-background">
        <div className="container">
          <h2 className="heading-premium text-center mb-12">
            Premium Features
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {/* Feature 1: Design */}
            <div className="flex flex-col gap-4 p-6 border border-border rounded-lg hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                <Watch className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="text-xl font-semibold">All-Titanium Design</h3>
              <p className="text-muted-foreground">
                Lightweight and durable all-titanium construction with completely
                flush inner sensors for maximum comfort and a seamless aesthetic.
              </p>
            </div>

            {/* Feature 2: Health Metrics */}
            <div className="flex flex-col gap-4 p-6 border border-border rounded-lg hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="text-xl font-semibold">24/7 Health Tracking</h3>
              <p className="text-muted-foreground">
                Continuous heart rate monitoring, advanced sleep staging analysis,
                and real-time stress tracking for comprehensive health insights.
              </p>
            </div>

            {/* Feature 3: Battery */}
            <div className="flex flex-col gap-4 p-6 border border-border rounded-lg hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="text-xl font-semibold">8-Day Battery Life</h3>
              <p className="text-muted-foreground">
                Extended battery performance keeps your ring powered for up to 8 days,
                minimizing charging interruptions to your daily routine.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Purchase Section */}
      <section id="purchase" className="section-padding bg-muted/10">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Product Display */}
            <div className="flex flex-col gap-6">
              <div className="w-full bg-background rounded-lg overflow-hidden border border-border">
                <img
                  src="/oura-ring-silver.jpg"
                  alt="Oura Ring 4 - Silver"
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="bg-background p-6 rounded-lg border border-border">
                <h3 className="text-2xl font-bold mb-2">Oura Ring 4</h3>
                <p className="text-muted-foreground mb-4">
                  Premium health tracking in a sleek titanium design
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold">$500</span>
                  <span className="text-lg text-muted-foreground">SGD</span>
                </div>
              </div>
            </div>

            {/* Order Form */}
            <div className="bg-background p-8 rounded-lg border border-border">
              <h3 className="text-2xl font-bold mb-6">Complete Your Order</h3>

              <form onSubmit={handleSubmitOrder} className="flex flex-col gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Full Name
                  </label>
                  <Input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Phone Number
                  </label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+65 1234 5678"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Shipping Address
                  </label>
                  <Textarea
                    name="shippingAddress"
                    value={formData.shippingAddress}
                    onChange={handleInputChange}
                    placeholder="123 Main Street, Singapore 123456"
                    className="w-full min-h-24 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-premium w-full mt-4"
                >
                  {isSubmitting ? "Processing..." : "Complete Order"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-8">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">About Oura</h4>
              <p className="text-background/80 text-sm">
                Premium health tracking technology for the modern individual.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-background/80 hover:text-background transition">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-background/80 hover:text-background transition">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-background/80 text-sm">
                support@oura.example.com
              </p>
            </div>
          </div>

          <div className="border-t border-background/20 pt-8">
            <p className="text-center text-background/80 text-sm">
              © 2026 Oura. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
