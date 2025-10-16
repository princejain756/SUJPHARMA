import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const illustrationUrl = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/03-30.webp?";

const QualityCareBanner = () => {
    return (
        <section className="bg-[#F5F5F5] py-20">
            <div className="container">
                <div className="flex flex-col lg:flex-row items-center gap-x-8">
                    {/* Image Column */}
                    <div className="lg:w-1/2 w-full mb-10 lg:mb-0">
                        <Image
                            src={illustrationUrl}
                            alt="Illustration of a medical professional delivering supplies on a scooter"
                            width={540}
                            height={340}
                            className="max-w-full h-auto mx-auto"
                        />
                    </div>
                    {/* Text Column */}
                    <div className="lg:w-1/2 w-full text-center lg:text-left">
                        <h2 className="text-[42px] font-bold text-brand-deep-purple mb-4 font-display leading-tight">
                            Quality Care <br />
                            <span className="text-[#E94560]">Within Reach</span>
                        </h2>
                        <p className="text-lg font-semibold mb-6 font-display text-brand-deep-purple">
                            Only at <span className="font-bold text-[#7e6ba6]">Apothe</span><span className="font-bold text-[#e94560]">Care</span>
                        </p>
                        <p className="text-body-regular text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
                            Discover a new era of pharmaceutical care. ApotheCare brings trusted health solutions under one digital roof — where innovation meets compassion, and convenience meets quality.
                        </p>
                        <Link
                            href="/shop"
                            className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground text-button py-3 px-8 rounded-md transition-colors"
                        >
                            Shop Now
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default QualityCareBanner;