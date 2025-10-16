import React from 'react';
import { Truck, ShieldCheck, Headphones, Lock } from 'lucide-react';

interface FeatureItemProps {
  icon: React.ElementType;
  title: string;
  description: string;
}

const featuresData: FeatureItemProps[] = [
  {
    icon: Truck,
    title: 'Fast Delivery',
    description:
      'Get medicines delivered fast! Orders above ₹10,000 in Bangalore reach you in 24 hrs. PAN India shipping via trusted partners ensures reliable service.',
  },
  {
    icon: ShieldCheck,
    title: 'Genuine Medicines',
    description:
      'We supply 100% authentic medicines from licensed manufacturers. Cold chain logistics keep your medicines safe, effective, and temperature-controlled.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description:
      'Need help anytime? Our expert team is available 24/7 to assist with orders, medicines, and delivery updates. Quick responses for complete peace of mind.',
  },
  {
    icon: Lock,
    title: 'Secure Payments',
    description:
      'All payments are encrypted and processed through trusted gateways to keep your data private and transactions fully secure.',
  },
];

const FeatureCard = ({ icon: Icon, title, description }: FeatureItemProps) => {
  return (
    <div className="text-center">
      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#7B68B8]">
        <Icon className="h-10 w-10 text-white" />
      </div>
      <h5 className="mb-2 text-xl font-bold text-brand-deep-purple">
        {title}
      </h5>
      <p className="text-[15px] leading-6 text-muted-foreground">
        {description}
      </p>
    </div>
  );
};

const FeaturesGrid = () => {
  return (
    <section className="bg-white py-[60px]">
      <div className="container">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {featuresData.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;