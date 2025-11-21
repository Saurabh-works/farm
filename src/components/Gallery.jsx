import React, { useState } from "react";
import { motion } from "framer-motion";

// Gallery data (converted from TS → JS)
const galleryImages = [
  {
    id: 1,
    category: "weddings",
    title: "Wedding Ceremony",
    image: "/images/gallery/wedding1.jpg",
  },
  {
    id: 2,
    category: "weddings",
    title: "Bride & Groom",
    image: "/images/gallery/wedding2.jpg",
  },
  {
    id: 3,
    category: "portrait",
    title: "Portrait Shot",
    image: "/images/gallery/portrait1.jpg",
  },
  {
    id: 4,
    category: "nature",
    title: "Green Forest",
    image: "/images/gallery/nature1.jpg",
  },
];

function Gallery() {
  const categories = ["all", "weddings", "portrait", "nature"];
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredImages =
    activeCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  return (
    <div className="px-6 py-16 md:px-16" id="gallery">
      <h2 className="text-3xl font-bold mb-8 text-center">Gallery</h2>

      {/* Category Buttons */}
      <div className="flex gap-3 justify-center mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full border transition ${
              activeCategory === cat
                ? "bg-black text-white"
                : "bg-white border-black"
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Images */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredImages.map((img) => (
          <motion.div
            key={img.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-lg overflow-hidden shadow-md cursor-pointer"
          >
            <img src={img.image} alt={img.title} className="w-full h-auto" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;
export { Gallery };
