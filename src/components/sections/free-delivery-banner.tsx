import Link from "next/link";
import Image from "next/image";

const FreeDeliveryBanner = () => {
  return (
    <section className="py-[60px] bg-[#F5F6F7]">
      <div className="container">
        <Link
          href="/shop"
          className="block overflow-hidden rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
          aria-label="Shop now to enjoy free delivery"
        >
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/free-delivery-8.webp?"
            alt="Promotional banner for free delivery on all orders"
            width={1320}
            height={290}
            className="w-full h-auto transition-transform duration-300 ease-in-out hover:scale-105"
          />
        </Link>
      </div>
    </section>
  );
};

export default FreeDeliveryBanner;