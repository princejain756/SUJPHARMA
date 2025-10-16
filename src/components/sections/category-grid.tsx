import Image from 'next/image';
import Link from 'next/link';

const categories = [
  {
    name: 'Anti Cancer',
    itemCount: '359 items',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/apothecare-icons-18-9.webp?',
    href: '/categories/anti-cancer',
  },
  {
    name: 'Antibiotics',
    itemCount: '73 items',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/apothecare-icons-17-10.webp?',
    href: '/categories/antibiotics',
  },
  {
    name: 'Transplant',
    itemCount: '65 items',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/icons/apothecare-icons-transplant-without-name-2.jpg?',
    href: '/categories/transplant-1',
  },
  {
    name: 'Anti Viral',
    itemCount: '54 items',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/apothecare-icons-09-11.webp?',
    href: '/categories/anti-viral',
  },
  {
    name: 'Anemia',
    itemCount: '52 items',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/apothecare-icons-15-12.webp?',
    href: '/categories/anaemia',
  },
  {
    name: 'Anticoagulant',
    itemCount: '38 items',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/apothecare-icons-16-13.webp?',
    href: '/categories/anticoagulant',
  },
  {
    name: 'Antifungal',
    itemCount: '37 items',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/apothecare-icons-12-14.webp?',
    href: '/categories/antifungal-1',
  },
  {
    name: 'Osteoporosis',
    itemCount: '26 items',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/apothecare-icons-14-15.webp?',
    href: '/categories/osteoporosis-2',
  },
  {
    name: 'Arthritis',
    itemCount: '25 items',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/apothecare-icons-08-16.webp?',
    href: '/categories/arthritis-1',
  },
  {
    name: 'Antidiabetic',
    itemCount: '17 items',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/apothecare-icons-04-17.webp?',
    href: '/categories/antidiabetic',
  },
  {
    name: 'Fertility',
    itemCount: '7 items',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/apothecare-icons-05-18.webp?',
    href: '/categories/fertility',
  },
  {
    name: 'Sexual Supplements',
    itemCount: '7 items',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/apothecare-icons-01-19.webp?',
    href: '/categories/sexual-supplements',
  },
];

const CategoryGrid = () => {
  return (
    <section className="py-20 bg-muted">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link href={category.href} key={category.name} className="group block">
              <div className="bg-card text-card-foreground rounded-md shadow-sm h-full flex flex-col items-center text-center p-6 transition-all duration-300 group-hover:shadow-lg group-hover:scale-105">
                <div className="relative w-20 h-20 mb-4 rounded-md overflow-hidden">
                  <Image
                    src={category.imageUrl}
                    alt={`${category.name} icon`}
                    width={80}
                    height={80}
                    className="object-cover w-full h-full"
                  />
                </div>
                <h3 className="font-bold text-xl text-[#4a4063]">{category.name}</h3>
                <p className="text-sm text-muted-foreground">{category.itemCount}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;