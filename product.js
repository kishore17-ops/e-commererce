/* ==========================================================================
   ShopEase — Product Catalog
   Single source of truth for every product shown across the site.
   ========================================================================== */

const products = [
  {
    id: 1,
    name: "AirWave Pro Wireless Headphones",
    category: "Electronics",
    price: 1999,
    oldPrice: 2999,
    rating: 4.5,
    stock: 24,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    description: "Immerse yourself in rich, room-filling sound. AirWave Pro headphones deliver active noise cancellation, a 30-hour battery life, and plush memory-foam ear cushions built for all-day listening."
  },
  {
    id: 2,
    name: "PulseFit Smart Watch",
    category: "Electronics",
    price: 3499,
    oldPrice: 4999,
    rating: 4.3,
    stock: 15,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    description: "Track every step, heartbeat, and sleep cycle with PulseFit. Features a vivid AMOLED display, 7-day battery, and 20+ workout modes to keep you moving."
  },
  {
    id: 3,
    name: "BoomBox Mini Bluetooth Speaker",
    category: "Electronics",
    price: 1299,
    oldPrice: 1799,
    rating: 4.2,
    stock: 32,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
    description: "Big sound in a pocket-sized package. Waterproof, dustproof, and built with a 12-hour battery so the music never has to stop."
  },
  {
    id: 4,
    name: "TrailPack Laptop Backpack",
    category: "Accessories",
    price: 1599,
    oldPrice: 2199,
    rating: 4.6,
    stock: 40,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    description: "A padded 15.6-inch laptop sleeve, water-resistant shell, and eight smart pockets make TrailPack the last backpack you'll need for work or travel."
  },
  {
    id: 5,
    name: "Classic Denim Jacket",
    category: "Fashion",
    price: 1899,
    oldPrice: 2599,
    rating: 4.4,
    stock: 18,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
    description: "A wardrobe staple cut from washed cotton denim. Relaxed fit, brass buttons, and a fade that only gets better with time."
  },
  {
    id: 6,
    name: "EveryDay Cotton T-Shirt",
    category: "Fashion",
    price: 499,
    oldPrice: 799,
    rating: 4.1,
    stock: 60,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
    description: "Soft, breathable, 100% combed cotton. Pre-shrunk and reinforced seams mean this tee keeps its shape wash after wash."
  },
  {
    id: 7,
    name: "Linen Summer Dress",
    category: "Fashion",
    price: 1699,
    oldPrice: 2299,
    rating: 4.7,
    stock: 12,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80",
    description: "Lightweight linen blend with a flattering A-line cut, perfect for warm days and golden-hour walks."
  },
  {
    id: 8,
    name: "SprintX Running Shoes",
    category: "Shoes",
    price: 2299,
    oldPrice: 3199,
    rating: 4.5,
    stock: 27,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    description: "Responsive cushioning and a breathable knit upper designed to keep pace with your fastest mile."
  },
  {
    id: 9,
    name: "Heritage Leather Boots",
    category: "Shoes",
    price: 3299,
    oldPrice: 4499,
    rating: 4.8,
    stock: 9,
    image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=600&q=80",
    description: "Full-grain leather boots built on a rugged rubber sole. Hand-finished for a look that ages beautifully."
  },
  {
    id: 10,
    name: "UrbanStep Casual Sneakers",
    category: "Shoes",
    price: 1799,
    oldPrice: 2499,
    rating: 4.3,
    stock: 33,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80",
    description: "Minimal, versatile, and endlessly comfortable — UrbanStep sneakers move easily from the office to the weekend."
  },
  {
    id: 11,
    name: "Horizon Polarized Sunglasses",
    category: "Accessories",
    price: 899,
    oldPrice: 1299,
    rating: 4.4,
    stock: 45,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80",
    description: "UV400 polarized lenses set in a lightweight acetate frame. Glare-free clarity for sunny days."
  },
  {
    id: 12,
    name: "Heritage Bifold Leather Wallet",
    category: "Accessories",
    price: 699,
    oldPrice: 999,
    rating: 4.2,
    stock: 50,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80",
    description: "Slim, durable, and handstitched from genuine leather with six card slots and a coin pocket."
  },
  {
    id: 13,
    name: "Lumen Ceramic Table Lamp",
    category: "Home",
    price: 1499,
    oldPrice: 1999,
    rating: 4.6,
    stock: 20,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80",
    description: "A warm, ambient glow for any room. Hand-glazed ceramic base with a natural linen shade."
  },
  {
    id: 14,
    name: "Morning Ritual Mug Set",
    category: "Home",
    price: 799,
    oldPrice: 1099,
    rating: 4.5,
    stock: 38,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&q=80",
    description: "A set of four stoneware mugs, each glazed by hand, made for slow mornings and second cups of coffee."
  }
];