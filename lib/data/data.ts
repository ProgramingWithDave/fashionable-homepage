import DressImage1 from "@/public/src/dress1.png";
import DressImage2 from "@/public/src/dress2.png";
import JacketImage1 from "@/public/src/jacket1.png";
import JacketImage2 from "@/public/src/jacket2.png";
import PantImage1 from "@/public/src/pants1.png";
import PantImage2 from "@/public/src/pants2.png";
import WatchImage1 from "@/public/src/watch1.png";
import WatchImage2 from "@/public/src/watch2.png";

const collections = [
  {
    id: 1,
    name: "pants",
    image: PantImage1.src,
  },
  {
    id: 2,
    name: "jackets",
    image: JacketImage1.src,
  },
  {
    id: 3,
    name: "dresses",
    image: DressImage1.src,
  },
  {
    id: 4,
    name: "watches",
    image: WatchImage1.src,
  },
];

const products = [
  // Pants (2)
  {
    id: 1,
    name: "Cargo Jean Brown",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sapiente, aliquam?",
    categories: ["pants"],
    price: 77.0,
    image: PantImage1.src,
  },
  {
    id: 2,
    name: "Classic Slim Fit Chinos",
    description:
      "Comfortable and stylish chinos perfect for casual and semi-formal occasions.",
    categories: ["pants"],
    price: 65.0,
    image: PantImage2.src,
  },

  // Jackets (2)
  {
    id: 3,
    name: "Premium Leather Jacket",
    description:
      "Genuine leather jacket with modern cut and durable construction.",
    categories: ["jackets"],
    price: 199.0,
    image: JacketImage1.src,
  },
  {
    id: 4,
    name: "Cozy Denim Jacket",
    description: "Classic denim jacket with vintage wash and comfortable fit.",
    categories: ["jackets"],
    price: 89.0,
    image: JacketImage2.src,
  },

  // Dresses (2)
  {
    id: 5,
    name: "Floral Summer Dress",
    description:
      "Lightweight floral dress perfect for sunny days and outdoor events.",
    categories: ["dresses"],
    price: 95.0,
    image: DressImage1.src,
  },
  {
    id: 6,
    name: "Elegant Evening Gown",
    description:
      "Sophisticated dress ideal for formal occasions and special events.",
    categories: ["dresses"],
    price: 145.0,
    image: DressImage2.src,
  },

  // Watches (2)
  {
    id: 7,
    name: "Luxury Chronograph Watch",
    description:
      "Stainless steel timepiece with precision movement and elegant design.",
    categories: ["watches"],
    price: 299.0,
    image: WatchImage1.src,
  },
  {
    id: 8,
    name: "Minimalist Rose Gold Watch",
    description:
      "Sleek and modern watch with rose gold finish and leather strap.",
    categories: ["watches"],
    price: 175.0,
    image: WatchImage2.src,
  },
];

export { collections, products };
