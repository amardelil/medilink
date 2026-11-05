import { Star } from "lucide-react";

const testimonials = [
  { name: "Tigist Worku", detail: "Mother of two", rating: 5, quote: "The pediatrician was patient and kind with my son. We were seen on time and everything was explained clearly." },
  { name: "Henok Desta", detail: "Regular patient", rating: 5, quote: "Booking online took two minutes and the staff were ready for me when I arrived. It is the easiest clinic visit I have had." },
  { name: "Rahel Abebe", detail: "Follow-up care patient", rating: 4, quote: "Professional doctors and a clean, calm clinic. They took the time to answer all my questions about my treatment." },
];

export function Testimonials() {
  return (
    <section className="bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            What Our <span className="text-primary">Patients</span> Say
          </h2>
          <p className="mt-4 text-lg text-ink-muted">Real care is measured by the people we look after.</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col rounded-xl border border-line bg-surface-muted p-8 shadow-sm">
              <div className="flex gap-1" role="img" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} aria-hidden="true" className={i < t.rating ? "h-5 w-5 fill-warning text-warning" : "h-5 w-5 text-line"} />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-ink">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-lg font-semibold text-primary">
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-semibold text-ink">{t.name}</span>
                  <span className="block text-sm text-ink-muted">{t.detail}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Testimonials;