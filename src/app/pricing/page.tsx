import Link from "next/link";

const plans = [
  {
    name: "Free",
    price: "₹0",
    desc: "Get listed and discovered, no cost.",
    features: ["Basic listing page", "Appears in category & search", "Reviewed within 7 days"],
  },
  {
    name: "Standard",
    price: "₹999",
    desc: "Better visibility for a growing tool.",
    features: ["Priority placement in category", "Reviewed within 48 hours", "Highlighted badge"],
    highlighted: true,
  },
  {
    name: "Featured",
    price: "₹2,499",
    desc: "Maximum exposure on the homepage.",
    features: ["Homepage featured section", "Top of category listing", "Reviewed within 24 hours"],
  },
];

export default function PricingPage() {
  return (
    <div className="max-w-5xl mx-auto px-5 py-14">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Listing Plans</h1>
        <p className="text-[color:var(--text-muted)] mt-2">
          One-time payment. Choose the plan that fits how much visibility you need.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`card p-6 flex flex-col ${plan.highlighted ? "border-[color:var(--accent)]" : ""}`}
          >
            <h3 className="font-semibold">{plan.name}</h3>
            <p className="text-3xl font-bold mt-2">{plan.price}</p>
            <p className="text-sm text-[color:var(--text-muted)] mt-1">{plan.desc}</p>
            <ul className="mt-5 space-y-2 text-sm text-[color:var(--text-muted)] flex-1">
              {plan.features.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
            <Link href="/submit" className="btn-primary text-center px-5 py-2.5 text-sm mt-6">
              Choose {plan.name}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
