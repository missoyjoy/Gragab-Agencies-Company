import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center bg-[#F5F7FB] px-6 py-16 text-center">
      <h1 className="text-3xl font-extrabold text-[#1B2A5C] sm:text-5xl">Page not found</h1>
      <p className="mt-4 max-w-xl text-slate-600">
        This page does not exist or has moved. Try our services, or contact us and we will help.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/services" className="rounded-lg bg-[#1A5FA0] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#1B2A5C]">
          View Services
        </Link>
        <Link to="/contact" className="rounded-lg border border-[#1A5FA0]/50 bg-white px-7 py-3 text-sm font-semibold text-[#1B2A5C] transition hover:bg-[#E4EDF8]">
          Contact Us
        </Link>
      </div>
    </section>
  );
}
