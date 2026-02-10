import { motion } from "framer-motion";
import img1 from "@assets/bb7ea7b8-7b8b-402a-bd81-1f0a77df7adb_1770748400690.jpeg";
import img2 from "@assets/62b9fc3d-7041-4bff-87d3-f8f80fa8ccec_1770748400690.jpeg";
import img3 from "@assets/cad2399e-c85c-49db-9fcc-9f2fd745267c_1770748400690.jpeg";
import img4 from "@assets/a5b63171-02fc-46cf-8f8e-2273ab7bf638_1770748400690.jpeg";
import img5 from "@assets/5135f358-ff08-4f32-a941-a5569bc23190_1770748430108.jpeg";

const images = [
  img1,
  img2,
  img3,
  img4,
  img5
];

export function GalleryGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {images.map((src, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ scale: 1.02 }}
          className="relative aspect-square overflow-hidden rounded-2xl group cursor-zoom-in"
        >
          <img 
            src={src} 
            alt="MMIV Gallery Work" 
            className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.div>
      ))}
    </div>
  );
}
