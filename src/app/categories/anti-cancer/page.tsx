import Image from "next/image";

const products = [
  {
    name: "Abirapro 250",
    image: "/assets/abirapro-250-1120t.jpg",
    description: "Abiraterone Acetate 250mg tablets for prostate cancer treatment",
  },
  {
    name: "Abiratas 250mg",
    image: "/assets/abiratas-250mg-120s.jpg",
    description: "Abiraterone Acetate 250mg tablets",
  },
  {
    name: "Acabrunat 100mg",
    image: "/assets/acabrunat-100mg-30s.jpg",
    description: "Brigatinib 100mg capsules for lung cancer",
  },
  {
    name: "Acaone 100",
    image: "/assets/acaone-100-30s.jpg",
    description: "Brigatinib 100mg capsules",
  },
  {
    name: "Albucel 20 100ml",
    image: "/assets/albucel-20-100ml-vial.jpg",
    description: "Human Albumin 20% injection 100ml vial",
  },
];

export default function AntiCancerPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Anti Cancer Medications</h1>
        <p className="text-gray-600">
          Comprehensive range of anti-cancer medications at Sujal Pharma. All products are sourced from trusted manufacturers and stored under optimal conditions.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <Image
              src={product.image}
              alt={product.name}
              width={300}
              height={200}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
              <p className="text-sm text-gray-600 mb-3">{product.description}</p>
              <button className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-primary/90 transition-colors">
                Inquire Now
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-gray-600">
          For bulk orders or specific requirements,{" "}
          <a href="mailto:customersupport@sujal-pharma.in" className="text-primary hover:underline">
            contact our support team
          </a>
          .
        </p>
      </div>
    </div>
  );
}