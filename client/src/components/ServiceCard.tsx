import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ServiceResponse } from "@shared/routes";

interface ServiceCardProps {
  service: ServiceResponse;
  isSelected: boolean;
  onToggle: (service: ServiceResponse) => void;
}

export function ServiceCard({ service, isSelected, onToggle }: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onToggle(service)}
      className={cn(
        "cursor-pointer group relative overflow-hidden rounded-2xl p-4 transition-all duration-300",
        "border border-border/50 bg-white hover:shadow-lg hover:border-primary/30",
        isSelected 
          ? "ring-2 ring-primary shadow-md bg-primary/5" 
          : "shadow-sm"
      )}
    >
      <div className="flex justify-between items-start">
        <div className="flex-1 pr-4">
          <h4 className={cn(
            "font-medium text-lg transition-colors",
            isSelected ? "text-primary-foreground font-semibold text-primary" : "text-foreground"
          )}>
            {service.name}
          </h4>
          {service.description && (
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {service.description}
            </p>
          )}
        </div>
        
        <div className="flex flex-col items-end gap-2">
          <span className="font-display font-bold text-xl text-foreground">
            R{service.price}
          </span>
          
          <div className={cn(
            "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300",
            isSelected 
              ? "bg-primary border-primary" 
              : "border-muted-foreground/30 group-hover:border-primary/50"
          )}>
            {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
          </div>
        </div>
      </div>
      
      {service.isPopular && (
        <div className="absolute top-0 right-0 bg-accent text-accent-foreground text-[10px] px-2 py-0.5 rounded-bl-lg font-medium uppercase tracking-wider">
          Popular
        </div>
      )}
    </motion.div>
  );
}
