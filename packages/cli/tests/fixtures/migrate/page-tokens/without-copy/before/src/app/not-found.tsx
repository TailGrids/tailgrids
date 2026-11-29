import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-3 bg-card-background">
      <h2 className="text-4xl font-semibold text-text-primary">Page not found!</h2>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-primary-500 px-3.5 py-2.5 text-white transition-colors hover:bg-primary-500/90"
      >
        Back To Home
      </Link>
      <label className="text-input-label-text">Search</label>
      <input className="border focus:border-input-primary-focus-border" />
    </div>
  );
}
