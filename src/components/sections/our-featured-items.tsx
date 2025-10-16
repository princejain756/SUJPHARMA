import Image from "next/image";
import Link from "next/link";
import { Heart, GitCompare, ShoppingCart, RefreshCw } from "lucide-react";

type Product = {
  id: number;
  discount: string;
  imageUrl: string;
  imageAlt: string;
  name: string;
  price: string;
  description: string;
};

const products: Product[] = [
  {
    id: 1,
    discount: "46% Discount",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/lonopin-40mg-20.jpg?",
    imageAlt: "Lonopin 40mg Injection, used as an anticoagulant to prevent and treat blood clots.",
    name: "Lonopin 40mg Injection",
    price: "260.00",
    description: "Lonopin 40mg Injection contains Enoxaparin, a low molecular weight heparin (LMWH) used a..."
  },
  {
    id: 2,
    discount: "54% Discount",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/lmwx-40i-u-104m-auto-21.jpg?",
    imageAlt: "LMWX 40mg Injection, used as an anticoagulant to prevent and treat blood clots.",
    name: "LMWX 40mg Injection",
    price: "220.00",
    description: "LMWX 40mg Injection contains Enoxaparin, a low molecular weight heparin (LMWH) used as a..."
  },
  {
    id: 3,
    discount: "50% Discount",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/ipca-mmf-500-22.jpg?",
    imageAlt: "Ipca MMF 500mg Tablet, a medication for immune system diseases and prevention.",
    name: "IPCA MMF 500mg Tablet",
    price: "400.00",
    description: "IPCA MMF 500mg Tablet contains Mycophenolate mofetil, an immunosuppressant used primaril..."
  },
  {
    id: 4,
    discount: "60% Discount",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/parihep-40mg-23.jpg?",
    imageAlt: "Parihep 40mg, a medication for blood clot prevention and treatment.",
    name: "Parihep 40mg Injection",
    price: "190.00",
    description: "Parihep 40mg Injection contains Enoxaparin Sodium, a low molecular weight heparin (LMWH)..."
  },
  {
    id: 5,
    discount: "53% Discount",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/evaparin-40mg-pfs-24.jpg?",
    imageAlt: "Evaparin 40mg PFS, a medication for anticoagulation therapy.",
    name: "Evaparin 40mg Injection",
    price: "220.00",
    description: "Evaparin 40mg Injection contains Enoxaparin, a low molecular weight heparin (LMWH)..."
  },
  {
    id: 6,
    discount: "41% Discount",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/obnyx-40mg-capenzalutamide-4s-25.jpg?",
    imageAlt: "Obnyx 40mg Capsules contains Enzalutamide, used for prostate cancer treatment.",
    name: "Obnyx 40mg Capsule",
    price: "475.00",
    description: "Obnyx 40mg Capsule contains Enzalutamide, is used to treat prostate cancer and maybe oth..."
  },
  {
    id: 7,
    discount: "81% Discount",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/capetero-500mg-10-26.jpg?",
    imageAlt: "Capetero 500mg pack of 10, used for treating cancers.",
    name: "Capetero 500mg Tablet",
    price: "220.00",
    description: "Capetero 500mg Tablet containing Capecitabine is an oral chemotherapy medication primari..."
  },
  {
    id: 8,
    discount: "52% Discount",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/tegoyes-15mg-7s-27.jpg?",
    imageAlt: "Tegoyes 15mg pack of 7, a medication for Cancer treatment.",
    name: "Tegoyes 15mg Capsule",
    price: "1330.00",
    description: "Tegoyes 15mg Capsules containing the active constituents Tegafur, Gimeracil, and Ote..."
  },
  {
    id: 9,
    discount: "58% Discount",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/tafnat-25mg-30-3-28.jpg?",
    imageAlt: "Tafnat 25mg pack of 30, used for treating HIV.",
    name: "Tafnat 25mg Tablet",
    price: "580.00",
    description: "Tafnat 25mg Tablet contains Tenofovir Alafenamide, which belongs to the class of nucleos..."
  },
  {
    id: 10,
    discount: "72% Discount",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/rebopag-5omg-7s-29.jpg?",
    imageAlt: "Rebopag 50mg Tablet, is used to treat low platelet counts brought on by chronic hepatitis C virus infection.",
    name: "Rebopag 50mg Tablet",
    price: "820.00",
    description: "Rebopag 50mg Tablet contains Eltrombopag, is used to treat low platelet counts brought o..."
  }
];

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-[0_5px_12px_0_rgba(0,0,0,0.08)] flex gap-5 items-start">
      <div className="relative flex-shrink-0 w-[220px]">
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-brand-success-green text-white text-sm font-bold py-1 px-2 rounded-sm">{product.discount}</span>
        </div>
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
          <a href="#" aria-label="Add to wishlist" className="bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition-colors flex items-center justify-center">
            <Heart className="w-4 h-4 text-muted-foreground" />
          </a>
          <a href="#" aria-label="Compare" className="bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition-colors flex items-center justify-center">
            <GitCompare className="w-4 h-4 text-muted-foreground" />
          </a>
        </div>
        <Link href="#" className="block">
          <Image
            src={product.imageUrl}
            alt={product.imageAlt}
            width={300}
            height={300}
            className="w-full h-auto rounded-md object-cover"
          />
        </Link>
      </div>
      <div className="flex flex-col flex-grow h-full">
        <h3 className="font-display font-bold text-lg text-brand-deep-purple hover:text-primary transition-colors">
          <Link href="#">{product.name}</Link>
        </h3>
        <p className="font-display text-primary font-bold text-lg my-1">₹{product.price}</p>
        <p className="font-body text-[15px] text-muted-foreground leading-6 mb-4">{product.description}</p>
        <button className="mt-auto bg-muted hover:bg-secondary text-muted-foreground w-full py-2.5 rounded-md font-semibold flex items-center justify-center gap-2 transition-colors capitalize text-sm">
          <ShoppingCart className="w-5 h-5" />
          <span>add</span>
        </button>
      </div>
    </div>
  );
};


export default function OurFeaturedItems() {
  return (
    <section className="bg-muted py-20">
      <div className="container">
        <div className="mb-8 text-center">
          <h2 className="font-display text-brand-deep-purple text-[36px] font-bold capitalize">
            Our Featured Items
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="flex justify-center mt-12">
          <Link href="/shop" className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-primary text-primary font-semibold rounded-md bg-white hover:bg-primary hover:text-primary-foreground transition-colors duration-300 uppercase text-sm">
            <RefreshCw className="w-5 h-5" />
            <span>show more</span>
          </Link>
        </div>
      </div>
    </section>
  );
}