import { Shield, BadgeIndianRupee, Scale, Landmark } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Trusted Builder",
    description: "All projects are from verified and trusted builders with proven track records.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Best Prices",
    description: "Get the best deals with our direct builder partnerships and exclusive offers.",
  },
  {
    icon: Scale,
    title: "Legal Assistance",
    description: "Complete legal support from property verification to registration.",
  },
  {
    icon: Landmark,
    title: "Home Loans",
    description: "Easy home loan assistance with all major banks at competitive interest rates.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-navy-900">Why Choose Us</h2>
          <p className="mt-2 text-gray-600">
            We make your property buying journey seamless and rewarding
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl bg-white p-6 text-center shadow-sm transition hover:shadow-md"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-amber-100">
                <feature.icon className="h-7 w-7 text-amber-600" />
              </div>
              <h3 className="text-lg font-semibold text-navy-900">{feature.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
