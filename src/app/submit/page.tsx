export default function SubmitPage() {
  const plans = [
    {
      name: "Free",
      price: "₹0",
      features: ["Basic listing", "Standard placement", "Reviewed within 7 days"],
    },
    {
      name: "Standard",
      price: "₹999",
      features: ["Priority placement", "Reviewed within 48 hours", "Category highlight"],
      highlighted: true,
    },
    {
      name: "Featured",
      price: "₹2,499",
      features: ["Homepage featured spot", "Top of category", "Reviewed within 24 hours"],
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-5 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Submit a Tool</h1>
      <p className="text-[color:var(--text-muted)] mt-2 max-w-xl">
        Get your AI tool in front of people actively looking for it. Choose a
        plan, then fill in your tool details below.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`card p-6 ${plan.highlighted ? "border-[color:var(--accent)]" : ""}`}
          >
            <h3 className="font-semibold">{plan.name}</h3>
            <p className="text-2xl font-bold mt-1">{plan.price}</p>
            <ul className="mt-4 space-y-2 text-sm text-[color:var(--text-muted)]">
              {plan.features.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <form className="card p-6 mt-10 flex flex-col gap-4">
        <h2 className="font-semibold text-lg">Tool details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Tool name" name="name" />
          <Field label="Website URL" name="website" type="url" />
          <Field label="Category" name="category" />
          <Field label="Pricing (Free / Freemium / Paid)" name="pricing" />
        </div>
        <div>
          <label className="text-sm text-[color:var(--text-muted)]">Short tagline</label>
          <input
            name="tagline"
            className="mt-1 w-full bg-[color:var(--bg-elevated)] border border-[color:var(--border)] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[color:var(--accent)]"
          />
        </div>
        <div>
          <label className="text-sm text-[color:var(--text-muted)]">Description</label>
          <textarea
            name="description"
            rows={4}
            className="mt-1 w-full bg-[color:var(--bg-elevated)] border border-[color:var(--border)] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[color:var(--accent)]"
          />
        </div>
        <div>
          <label className="text-sm text-[color:var(--text-muted)]">Your email</label>
          <input
            name="email"
            type="email"
            className="mt-1 w-full bg-[color:var(--bg-elevated)] border border-[color:var(--border)] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[color:var(--accent)]"
          />
        </div>
        <p className="text-xs text-[color:var(--text-muted)]">
          After submitting, you&apos;ll receive a payment link for Standard or
          Featured plans (manual Razorpay link, sent by email).
        </p>
        <button type="submit" className="btn-primary px-6 py-3 text-sm self-start">
          Submit Tool
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <div>
      <label className="text-sm text-[color:var(--text-muted)]">{label}</label>
      <input
        name={name}
        type={type}
        className="mt-1 w-full bg-[color:var(--bg-elevated)] border border-[color:var(--border)] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[color:var(--accent)]"
      />
    </div>
  );
}
