import Image from "next/image";

export default function PregnancyInfantLossAwarenessPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <div className="text-sm text-gray-500 mb-2">
          KAVYA S V • 13 OCT, 2025 - 01:47 PM
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          October is Recognized as Pregnancy and Infant Loss Awareness Month: Honoring Memories, Supporting Healing
        </h1>
        <Image
          src="/assets/oct-is-pregnancy-nd-infant-loss-awareness-month.jpeg"
          alt="Pregnancy and Infant Loss Awareness Month"
          width={800}
          height={400}
          className="w-full rounded-lg mb-6"
        />
      </div>

      <div className="prose prose-lg max-w-none">
        <p>
          Pregnancy and Infant Loss Awareness Month is celebrated in October to honor newborns who have passed away and to provide support for families who are grieving. This month serves as a reminder of the profound impact of pregnancy and infant loss on families worldwide.
        </p>

        <p>
          During this time, communities come together to remember those who have been lost and to support those who are healing. It's a month dedicated to raising awareness about the prevalence of pregnancy loss and the importance of compassionate care for affected families.
        </p>

        <p>
          Sujal Pharma understands the importance of supporting families through difficult times. Our team is committed to providing not just medical care, but also emotional support and resources for those experiencing loss.
        </p>

        <h2>Supporting Families Through Grief</h2>
        <p>
          The journey through grief is unique for each family. We believe in providing comprehensive support that addresses both physical and emotional healing. Our healthcare professionals are trained to offer sensitive care during these challenging times.
        </p>

        <p>
          Remember, you are not alone. Reach out to our support team for guidance and resources.
        </p>
      </div>
    </div>
  );
}