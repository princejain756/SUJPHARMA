"use client";

import Image from 'next/image';
import Link from 'next/link';
import { GitCompare, ShoppingBasket } from 'lucide-react';

type Product = {
  name: string;
  imageSrc: string;
  altText: string;
  discount: number;
  originalPrice: string;
  salePrice: string;
};

const products: Product[] = [
  {
    name: "Lonopin 40mg Injection",
    imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/lonopin-40mg-20.jpg?",
    altText: "Lonopin 40mg Injection, used as an anticoagulant to prevent and treat blood clots.",
    discount: 46,
    originalPrice: "478.49",
    salePrice: "260.00",
  },
  {
    name: "LMWX 40mg Injection",
    imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/lmwx-40i-u-104m-auto-21.jpg?",
    altText: "LMWX 40mg Injection, used as an anticoagulant to prevent and treat blood clots.",
    discount: 54,
    originalPrice: "478.51",
    salePrice: "220.00",
  },
  {
    name: "IPCA MMF 500mg Tablet",
    imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/ipca-mmf-500-22.jpg?",
    altText: "Ipca MMF 500mg Tablet, a medication for immune system diseases and prevention.",
    discount: 50,
    originalPrice: "796.85",
    salePrice: "400.00",
  },
  {
    name: "Parihep 40mg Injection",
    imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/parihep-40mg-23.jpg?",
    altText: "Parihep 40mg, a medication for blood clot prevention and treatment.",
    discount: 60,
    originalPrice: "470.27",
    salePrice: "190.00",
  },
  {
    name: "Evaparin 40mg Injection",
    imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/evaparin-40mg-pfs-24.jpg?",
    altText: "Evaparin 40mg PFS, a medication for anticoagulation therapy.",
    discount: 53,
    originalPrice: "470.33",
    salePrice: "220.00",
  },
  {
    name: "Obnyx 40mg Capsule",
    imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/obnyx-40mg-capenzalutamide-4s-25.jpg?",
    altText: "Obnyx 40mg Capsules contains Enzalutamide, used for prostate cancer treatment.",
    discount: 41,
    originalPrice: "802.89",
    salePrice: "475.00",
  },
  {
    name: "Capetero 500mg Tablet",
    imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/capetero-500mg-10-26.jpg?",
    altText: "Capetero 500mg pack of 10, used for treating cancers.",
    discount: 81,
    originalPrice: "1183.13",
    salePrice: "220.00",
  },
  {
    name: "Tegoyes 15mg Capsule",
    imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/tegoyes-15mg-7s-27.jpg?",
    altText: "Tegoyes 15mg pack of 7, a medication for Cancer treatment.",
    discount: 52,
    originalPrice: "2781.56",
    salePrice: "1330.00",
  },
  {
    name: "Tafnat 25mg Tablet",
    imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/tafnat-25mg-30-3-28.jpg?",
    altText: "Tafnat 25mg pack of 30, used for treating HIV.",
    discount: 58,
    originalPrice: "1371.56",
    salePrice: "580.00",
  },
  {
    name: "Rebopag 50mg Tablet",
    imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/rebopag-5omg-7s-29.jpg?",
    altText: "Rebopag 50mg Tablet, is used to treat low platelet counts brought on by chronic hepatitis C virus infection.",
    discount: 72,
    originalPrice: "2887.50",
    salePrice: "820.00",
  },
];

const ProductCard = ({ product }: { product: Product }) => (
  <div className="group relative flex flex-col bg-card rounded-lg border border-border transition-shadow duration-300 hover:shadow-xl">
    <div className="absolute top-3 left-3 bg-[#00B894] text-white text-xs font-bold px-2 py-1 rounded-sm z-10">
      {product.discount}% Discount
    </div>
    <button className="absolute top-2 right-2 bg-white/70 p-1.5 rounded-full text-muted-foreground hover:bg-white hover:text-primary z-10 transition-colors opacity-0 group-hover:opacity-100">
      <GitCompare className="w-4 h-4" />
    </button>
    <Link href="#" className="flex-grow flex flex-col">
      <div className="flex items-center justify-center p-4 min-h-[200px]">
        <Image
          src={product.imageSrc}
          alt={product.altText}
          width={150}
          height={150}
          className="object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-4 pt-2 text-center border-t border-border flex-grow flex flex-col justify-between">
        <div>
          <h3 className="text-base font-medium text-foreground mb-2 h-12 overflow-hidden">
            {product.name}
          </h3>
          <div className="flex justify-center items-baseline gap-2 mb-3">
            <span className="text-muted-foreground line-through">
              ₹{product.originalPrice}
            </span>
            <span className="text-xl font-bold text-[#6b5b95]">
              ₹{product.salePrice}
            </span>
          </div>
        </div>
        <button className="w-full bg-muted text-muted-foreground font-semibold py-2 rounded-md flex items-center justify-center gap-2 hover:bg-secondary hover:text-secondary-foreground transition-colors text-sm">
          <ShoppingBasket className="w-4 h-4" />
          <span>add</span>
        </button>
      </div>
    </Link>
  </div>
);

const FeaturedProducts = () => {
  return (
    <section className="bg-[#f5f6f7] py-16 sm:py-20 md:py-24">
      <div className="container">
        <h2 className="text-center text-4xl font-bold text-[#2d3436] mb-12">
          Experience Excellence in Health Care
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {products.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            href="/shop"
            className="inline-block px-10 py-3 text-primary font-bold border border-primary rounded-md transition-all hover:bg-primary hover:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            SHOW MORE
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;