import Image from "next/image";
import Link from "next/link";

const blogPosts = [
  {
    id: "pregnancy-infant-loss-awareness",
    title: "October is Recognized as Pregnancy and Infant Loss Awareness Month: Honoring Memories, Supporting Healing",
    excerpt: "Pregnancy and Infant Loss Awareness Month is celebrated in October to honor newborns who have passed away and to support families who are grieving.",
    author: "KAVYA S V",
    date: "13 OCT, 2025 - 01:47 PM",
    image: "/assets/oct-is-pregnancy-nd-infant-loss-awareness-month.jpeg",
  },
  {
    id: "breast-cancer-awareness",
    title: "October is Breast Cancer Awareness Month: Empowering Women with Knowledge, Early Detection, and Access to Quality Cancer Treatments",
    excerpt: "October is Breast Cancer Awareness Month, a time to educate, encourage, and empower women by providing information about early detection and access to quality cancer treatments.",
    author: "KAVYA S V",
    date: "13 OCT, 2025 - 01:29 PM",
    image: "/assets/breast-cancer-awareness-month.jpeg",
  },
  {
    id: "private-hospitals-cancer-care",
    title: "Why Private Hospitals Are Becoming the Go-To for Cancer Care in India",
    excerpt: "Private hospitals in India are quickly taking the lead in cancer treatment because of their cutting-edge technology, experienced specialists, and comprehensive care options.",
    author: "KAVYA S V",
    date: "16 SEP, 2025 - 10:53 AM",
    image: "/assets/cancer-treatment-option.jpg", // Assuming this image
  },
  {
    id: "vaccines-cancer-prevention",
    title: "Vaccines for Cancer Prevention",
    excerpt: "Vaccines, which provide protection against viruses like Hepatitis B and HPV that can cause the development of certain cancers, play a crucial role in cancer prevention.",
    author: "KAVYA S V",
    date: "12 SEP, 2025 - 10:25 AM",
    image: "/assets/vaccines-for-cancer-prevention.png",
  },
];

export default function BlogsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Blogs</h1>
        <p className="text-lg text-gray-600">
          Stay informed with the latest health and medical insights from Sujal Pharma.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <div key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              width={400}
              height={250}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="text-sm text-gray-500 mb-2">
                {post.author} • {post.date}
              </div>
              <h2 className="text-xl font-semibold mb-3 line-clamp-2">
                {post.title}
              </h2>
              <p className="text-gray-600 mb-4 line-clamp-3">
                {post.excerpt}
              </p>
              <Link
                href={`/blogs/${post.id}`}
                className="text-primary hover:text-primary/80 font-medium"
              >
                READ MORE
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}