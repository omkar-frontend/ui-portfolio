import { Quote } from "lucide-react";
import { testimonials } from "../../constants/testimonials";

export default function Testimonials() {
  return (
    <div className="flex flex-col gap-8">
      <div className="relative w-fit">
        <h2 className="text-3xl font-semibold text-text w-fit">Kind words<span className="text-emerald-600 text-5xl">.</span></h2>
      </div>
      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-5">
        {testimonials.map((t) => (
          <figure key={t.name} className="flex flex-col justify-between gap-6 rounded-2xl bg-text/5 p-6">
            <Quote className="h-5 w-5 text-emerald-600" aria-hidden />
            <blockquote className="text-sm leading-7 text-text/80">“{t.quote}”</blockquote>
            <figcaption className="text-sm">
              {t.link ? (
                <a href={t.link} target="_blank" rel="noopener noreferrer" className="font-medium text-text hover:text-emerald-600 transition-colors">
                  {t.name}
                </a>
              ) : (
                <span className="font-medium text-text">{t.name}</span>
              )}
              <span className="block text-xs text-text/50">{t.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
