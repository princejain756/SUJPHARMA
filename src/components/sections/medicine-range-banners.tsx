import Image from "next/image";

const MedicineRangeBanners = () => {
  return (
    <section className="bg-background py-16">
      <div className="max-w-[1320px] mx-auto px-4 md:px-10">
        <div className="flex flex-col lg:flex-row justify-center items-stretch gap-8">
          {/* Left Card */}
          <div className="flex flex-col md:flex-row items-center gap-6 p-6 rounded-lg lg:w-[48%]" style={{ backgroundColor: '#f0f3ff' }}>
            <div className="flex-shrink-0">
              <Image
                src="https://www.apothecare.in/frontend/images/promo/home/01.webp"
                alt="Comprehensive Medicine Range with illustration of medicines on a smartphone"
                width={215}
                height={211}
                className="max-w-[180px] md:max-w-none"
              />
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-semibold text-brand-deep-purple leading-tight">
                Comprehensive Medicine Range
              </h3>
              <p className="text-lg font-semibold text-brand-deep-purple mb-2">
                – From Rare to Routine in Specialty Drugs
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Access a wide selection of specialty and everyday medicines, all meticulously sourced, quality-verified, and trusted by healthcare professionals. At ApotheCare, your complete pharmaceutical needs are just a click away.
              </p>
            </div>
          </div>

          {/* Right Card */}
          <div className="flex flex-col md:flex-row items-center gap-6 p-6 rounded-lg bg-card shadow-md lg:w-[48%]">
            <div className="text-center md:text-left md:order-1 order-2">
              <h3 className="text-2xl font-semibold text-brand-deep-purple leading-tight">
                Trusted Access to Life-Saving Cancer Medicines
              </h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                Rooted in the Greek 'Apothecary', Apothecare means more than medicine — It’s care from a pharmacist who truly understands.
              </p>
            </div>
            <div className="flex-shrink-0 md:order-2 order-1">
              <Image
                src="https://www.apothecare.in/frontend/images/promo/home/02.webp"
                alt="Trusted pharmacist illustration"
                width={200}
                height={223}
                className="max-w-[180px] md:max-w-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MedicineRangeBanners;