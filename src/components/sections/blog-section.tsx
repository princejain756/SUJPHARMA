"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";

const blogPosts = [
  {
    imageSrc: "https://www.apothecare.in/uploads/2025/10/breast-cancer-awareness-month.jpeg",
    author: "Kavya S V",
    date: "13 Oct, 2025 - 01:29 PM",
    title: "October is Breast Cancer Awareness Month: Empowering Women with Knowledge, Early Detection, and Access to Quality Cancer Treatments",
    excerpt: "October is Breast Cancer Awareness Month, a time to educate, encourage, and empower women by pr.....",
    url: "https://www.apothecare.in/blogs/october-is-breast-cancer-awareness-month-empowering-women-with-knowledge-early-detection-and-access-to-quality-cancer-treatments",
  },
  {
    imageSrc: "https://www.apothecare.in/uploads/2025/09/whatsapp-image-2025-09-16-at-103500.jpeg",
    author: "Kavya S V",
    date: "16 Sep, 2025 - 10:53 AM",
    title: "Why Private Hospitals Are Becoming the Go-To for Cancer Care in India",
    excerpt: "Private hospitals in India are quickly taking the lead in cancer treatment because of their cut.....",
    url: "https://www.apothecare.in/blogs/why-private-hospitals-are-becoming-the-go-to-for-cancer-care-in-india",
  },
  {
    imageSrc: "https://www.apothecare.in/uploads/2025/08/metronomic-vs-traditional.jpg",
    author: "Kavya S V",
    date: "22 Aug, 2025 - 10:45 AM",
    title: "Metronomic Therapy vs. Traditional Chemotherapy: Which Is Better for You?",
    excerpt: "Cancer treatment is now more advanced, offering patients greater options than ever. Metronomic .....",
    url: "https://www.apothecare.in/blogs/metronomic-therapy-vs-traditional-chemotherapy-which-is-better-for-you",
  },
  {
    imageSrc: "https://www.apothecare.in/uploads/2025/10/oct-is-pregnancy-nd-infant-loss-awareness-month.jpeg",
    author: "Kavya S V",
    date: "13 Oct, 2025 - 01:47 PM",
    title: "October is Recognized as Pregnancy and Infant Loss Awareness Month: Honoring Memories, Supporting Healing",
    excerpt: "Pregnancy and Infant Loss Awareness Month is celebrated in October to honor newborns who have p.....",
    url: "https://www.apothecare.in/blogs/october-is-recognized-as-pregnancy-and-infant-loss-awareness-month-honoring-memories-supporting-healing",
  },
];

interface BlogCardProps {
  post: (typeof blogPosts)[0];
}

const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  return (
    <div className="bg-card rounded-md shadow-[0_3px_10px_0_rgba(0,0,0,0.08)] h-full flex flex-col overflow-hidden">
      <Link href={post.url} className="block">
        <Image
          src={post.imageSrc}
          alt={post.title}
          width={400}
          height={250}
          className="w-full h-[250px] object-cover"
        />
      </Link>
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex flex-wrap items-center text-xs text-muted-foreground mb-3 gap-x-4 gap-y-1">
          <span className="flex items-center font-medium">
            {post.author}
          </span>
          <span className="flex items-center">
            <Calendar className="w-3.5 h-3.5 mr-1.5 text-muted-foreground" />
            {post.date}
          </span>
        </div>
        <h4 className="text-xl font-bold text-brand-deep-purple leading-tight hover:text-primary transition-colors">
          <Link href={post.url}>{post.title}</Link>
        </h4>
        <p className="mt-2 text-muted-foreground text-[15px] flex-grow leading-relaxed">
          {post.excerpt}
        </p>
        <Link
          href={post.url}
          className="inline-flex items-center text-primary font-semibold mt-4 text-sm uppercase group"
        >
          Read More
          <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
};

export default function BlogSection() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <section className="py-20 bg-muted">
      <div className="container">
        <h2 className="text-center text-[36px] font-bold text-brand-deep-purple mb-12">
          Wellness Wisdom: ApotheCare Blog
        </h2>

        <Carousel setApi={setApi} opts={{ align: "start", loop: true }}>
          <CarouselContent className="-ml-4">
            {blogPosts.map((post, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <BlogCard post={post} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: count }).map((_, index) => (
            <button
              key={index}
              onClick={() => api?.scrollTo(index)}
              className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                current === index ? "w-6 bg-primary" : "bg-primary/30"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild variant="outline" size="lg" className="border-2 border-primary text-primary font-semibold uppercase hover:bg-primary hover:text-primary-foreground transition-colors duration-300 px-6 py-2.5 h-auto text-base rounded-lg">
            <Link href="https://www.apothecare.in/blogs">
              View All Blog
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}