export default function ContactPage() {
  return (
    <div className="max-w-xl mx-auto px-5 py-14">
      <h1 className="text-3xl font-bold tracking-tight">Contact</h1>
      <p className="text-[color:var(--text-muted)] mt-2">
        Questions about a listing, partnership, or something else? Send a message.
      </p>
      <form className="card p-6 mt-8 flex flex-col gap-4">
        <div>
          <label className="text-sm text-[color:var(--text-muted)]">Name</label>
          <input className="mt-1 w-full bg-[color:var(--bg-elevated)] border border-[color:var(--border)] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[color:var(--accent)]" />
        </div>
        <div>
          <label className="text-sm text-[color:var(--text-muted)]">Email</label>
          <input type="email" className="mt-1 w-full bg-[color:var(--bg-elevated)] border border-[color:var(--border)] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[color:var(--accent)]" />
        </div>
        <div>
          <label className="text-sm text-[color:var(--text-muted)]">Message</label>
          <textarea rows={5} className="mt-1 w-full bg-[color:var(--bg-elevated)] border border-[color:var(--border)] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[color:var(--accent)]" />
        </div>
        <button type="submit" className="btn-primary px-6 py-3 text-sm self-start">
          Send Message
        </button>
      </form>
    </div>
  );
}
