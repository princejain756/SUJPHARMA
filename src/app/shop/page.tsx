"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, ShoppingBag } from "lucide-react";
import {
  InputGroup,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import TrustStandardsBanner from "@/components/sections/trust-standards-banner";
import CtaBanner from "@/components/sections/cta-banner";

type Product = {
  id: string;
  name: string;
  image: string;
  mrp: number;
  price: number;
  category: string;
};

const products: Product[] = [
  { id: "abirapro", name: "Cresp 100mcg Injection", image: "/assets/abirapro-250-1120t.jpg", mrp: 7099.69, price: 3600, category: "Anti Cancer" },
  { id: "nitib", name: "Nitib 140mg Capsule", image: "/assets/abiratas-250mg-120s.jpg", mrp: 10083.13, price: 5665, category: "Anti Cancer" },
  { id: "esentra", name: "Esentra 120mg Injection", image: "/assets/acabrunat-100mg-30s.jpg", mrp: 27225, price: 10350, category: "Transplant" },
  { id: "lomocare", name: "Lomocare 40mg Injection", image: "/assets/acaone-100-30s.jpg", mrp: 478.45, price: 190, category: "Antibiotics" },
  { id: "headon", name: "Headon 4IU Injection", image: "/assets/albucel-20-100ml-vial.jpg", mrp: 10937.5, price: 8034, category: "Anemia" },
  { id: "bortrac", name: "Bortrac 2mg Injection", image: "/assets/abiratas-250mg-120s.jpg", mrp: 5723.35, price: 921, category: "Anticoagulant" },
  { id: "vorier", name: "Vorier 200mg Tablet", image: "/assets/acabrunat-100mg-30s.jpg", mrp: 5192, price: 450, category: "Viral" },
  { id: "elores", name: "Elores 1.5gm Injection", image: "/assets/acaone-100-30s.jpg", mrp: 2434.88, price: 1350, category: "Antibiotics" },
];

const categoryList = [
  { name: "Anti Cancer", count: 359 },
  { name: "Antibiotics", count: 73 },
  { name: "Anticoagulant", count: 38 },
  { name: "Anemia", count: 52 },
  { name: "Osteoporosis", count: 26 },
  { name: "Viral", count: 18 },
  { name: "Transplant", count: 24 },
  { name: "Immunology", count: 14 },
];

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [min, setMin] = useState<string>("");
  const [max, setMax] = useState<string>("");
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const minV = min === "" ? 0 : Number(min) || 0;
    const maxV = max === "" ? Number.POSITIVE_INFINITY : Number(max) || Number.POSITIVE_INFINITY;
    const activeCats = Object.keys(selected).filter((k) => selected[k]);

    return products.filter((p) => {
      const matchesSearch = q === "" || p.name.toLowerCase().includes(q);
      const matchesPrice = p.price >= minV && p.price <= maxV;
      const matchesCat = activeCats.length === 0 || activeCats.includes(p.category);
      return matchesSearch && matchesPrice && matchesCat;
    });
  }, [search, min, max, selected]);

  const resultsText = useMemo(() => {
    const total = filtered.length;
    const start = total === 0 ? 0 : (page - 1) * 16 + 1;
    const end = Math.min(page * 16, total);
    return `Showing ${start} to ${end} of ${total} Results`;
  }, [filtered.length, page]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Sidebar */}
        <aside className="lg:col-span-3 space-y-6">
          {/* Search card */}
          <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
            <h3 className="mb-3 font-semibold text-gray-700">SEARCH</h3>
            <InputGroup className="h-11 w-full items-center rounded-md bg-[#f2f2f4] border-0 px-2">
              <InputGroupInput
                placeholder="Search..."
                className="h-11 border-0 bg-transparent text-sm focus-visible:ring-0"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
              <InputGroupButton size="icon-sm" className="text-[#4b5563]">
                <Search className="h-4 w-4" />
              </InputGroupButton>
            </InputGroup>
            <button className="mt-3 w-full rounded-md bg-[#e7e7eb] py-2 text-sm font-semibold text-gray-700">Search</button>
          </div>

          {/* Price filter */}
          <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
            <h3 className="mb-3 font-semibold text-gray-700">FILTER BY PRICE</h3>
            <div className="grid grid-cols-2 gap-3">
              <InputGroup className="h-11 items-center rounded-md bg-[#f2f2f4] border-0 px-2">
                <InputGroupInput
                  placeholder="Min - 00"
                  inputMode="numeric"
                  className="h-11 border-0 bg-transparent text-sm focus-visible:ring-0"
                  value={min}
                  onChange={(e) => {
                    const v = e.target.value.replace(/[^0-9]/g, "");
                    setMin(v);
                    setPage(1);
                  }}
                />
              </InputGroup>
              <InputGroup className="h-11 items-center rounded-md bg-[#f2f2f4] border-0 px-2">
                <InputGroupInput
                  placeholder="Max - 5k"
                  inputMode="numeric"
                  className="h-11 border-0 bg-transparent text-sm focus-visible:ring-0"
                  value={max}
                  onChange={(e) => {
                    const v = e.target.value.replace(/[^0-9]/g, "");
                    setMax(v);
                    setPage(1);
                  }}
                />
              </InputGroup>
            </div>
            <button className="mt-3 w-full rounded-md bg-[#e7e7eb] py-2 text-sm font-semibold text-gray-700">Search</button>
          </div>

          {/* Category filter */}
          <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
            <h3 className="mb-3 font-semibold text-gray-700">FILTER BY CATEGORY</h3>
            <div className="max-h-80 space-y-3 overflow-y-auto pr-2">
              {categoryList.map((c) => (
                <label key={c.name} className="flex items-center justify-between text-sm text-gray-700">
                  <span className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-gray-300"
                      checked={!!selected[c.name]}
                      onChange={(e) => {
                        setSelected((prev) => ({ ...prev, [c.name]: e.target.checked }));
                        setPage(1);
                      }}
                    />
                    {c.name}
                  </span>
                  <span className="text-gray-400">({c.count})</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Products grid */}
        <section className="lg:col-span-9">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => {
              const discount = Math.round(((p.mrp - p.price) / p.mrp) * 100);
              return (
                <div key={p.id} className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-100">
                  <div className="relative">
                    <span className="absolute left-2 top-2 rounded-md bg-emerald-500 px-2 py-1 text-xs font-semibold text-white">{discount}% Discount</span>
                    <div className="mx-auto my-6 flex h-36 w-full items-center justify-center overflow-hidden rounded-md bg-gradient-to-br from-gray-50 to-gray-100">
                      <Image src={p.image} alt={p.name} width={220} height={120} className="object-contain" />
                    </div>
                  </div>
                  <h4 className="mt-2 line-clamp-2 text-center text-[15px] font-semibold text-gray-800">{p.name}</h4>
                  <div className="mt-2 flex items-center justify-center gap-2">
                    <span className="text-sm font-semibold text-rose-600 line-through">₹{p.mrp.toLocaleString()}</span>
                    <span className="text-[17px] font-bold text-primary">₹{p.price.toLocaleString()}</span>
                  </div>
                  <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-[#ececf0] py-2 text-sm font-semibold text-gray-700">
                    <ShoppingBag className="h-4 w-4" /> Add
                  </button>
                </div>
              );
            })}
          </div>

          {/* Pagination + results */}
          <div className="mt-10 flex items-center justify-between">
            <p className="text-sm text-gray-600">{resultsText}</p>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className={
                    n === page
                      ? "inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white"
                      : "inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#ececf0] text-gray-700"
                  }
                >
                  {n}
                </button>
              ))}
              <button className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#ececf0] text-gray-700">→</button>
            </div>
          </div>

          {/* Bottom banners from home to match screenshot */}
          <div className="mt-10">
            <TrustStandardsBanner />
            <CtaBanner />
          </div>
        </section>
      </div>
    </div>
  );
}
