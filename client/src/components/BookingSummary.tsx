import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, ShoppingBag, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import type { ServiceResponse } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

interface BookingSummaryProps {
  selectedServices: ServiceResponse[];
}

export function BookingSummary({ selectedServices }: BookingSummaryProps) {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const { toast } = useToast();

  const total = selectedServices.reduce((sum, s) => sum + s.price, 0);

  const handleBooking = () => {
    if (!name || !date) {
      toast({
        title: "Missing details",
        description: "Please enter your name and preferred date.",
        variant: "destructive",
      });
      return;
    }

    if (selectedServices.length === 0) {
      toast({
        title: "No services selected",
        description: "Please select at least one service to book.",
        variant: "destructive",
      });
      return;
    }

    const serviceList = selectedServices.map(s => `• ${s.name} (R${s.price})`).join('\n');
    const message = `Hello MMIV! I'd like to book an appointment.\n\nName: ${name}\nDate: ${date}\n\nServices:\n${serviceList}\n\nTotal: R${total}`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/27659936074?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-white/50 p-6 sticky top-24">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-primary/10 rounded-full text-primary">
          <ShoppingBag className="w-5 h-5" />
        </div>
        <h3 className="font-display text-2xl font-semibold">Your Booking</h3>
      </div>

      <div className="space-y-4 mb-6">
        <div className="space-y-2">
          <Label htmlFor="name">Your Name</Label>
          <Input 
            id="name" 
            placeholder="e.g. Masego"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-white/50 border-primary/20 focus:border-primary"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="date">Preferred Date</Label>
          <div className="relative">
            <Calendar className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input 
              id="date" 
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="pl-9 bg-white/50 border-primary/20 focus:border-primary"
            />
          </div>
        </div>
      </div>

      <Separator className="my-4 bg-primary/10" />

      <div className="space-y-3 mb-6 min-h-[100px]">
        <AnimatePresence mode="popLayout">
          {selectedServices.length === 0 ? (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-sm text-muted-foreground text-center py-4 italic"
            >
              Select services to see them here...
            </motion.p>
          ) : (
            selectedServices.map((service) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="flex justify-between text-sm"
              >
                <span className="text-foreground/80">{service.name}</span>
                <span className="font-medium">R{service.price}</span>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      <Separator className="my-4 bg-primary/10" />

      <div className="flex justify-between items-end mb-6">
        <span className="text-muted-foreground font-medium">Total Estimate</span>
        <motion.span 
          key={total}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="font-display text-3xl font-bold text-primary"
        >
          R{total}
        </motion.span>
      </div>

      <Button 
        onClick={handleBooking}
        className="w-full h-12 text-base font-semibold shadow-lg hover:shadow-xl bg-primary hover:bg-primary/90 transition-all duration-300"
      >
        <Send className="w-4 h-4 mr-2" />
        Confirm Booking
      </Button>
      
      <p className="text-xs text-center text-muted-foreground mt-4">
        You'll be redirected to WhatsApp to confirm details.
      </p>
    </div>
  );
}
