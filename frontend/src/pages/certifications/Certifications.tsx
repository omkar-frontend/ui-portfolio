import { Award, ArrowUpRight } from "lucide-react";
import { certifications, type Certification } from "../../constants/certifications";

const cardClass =
    "group flex items-start gap-4 rounded-2xl border border-text/10 bg-bg p-4 transition-colors duration-300";

function CertificationCard({ cert }: { cert: Certification }) {
    const content = (
        <>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600/10 text-emerald-600">
                <Award className="h-5 w-5" aria-hidden />
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
                <h3 className="text-sm font-semibold">{cert.title}</h3>
                {cert.detail && <p className="text-xs text-text/50">{cert.detail}</p>}
                {cert.inProgress && (
                    <span className="mt-1 w-fit rounded-full border border-emerald-600/40 bg-emerald-600/5 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                        In progress
                    </span>
                )}
            </div>
            {cert.link && (
                <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-text/30 transition-colors duration-300 group-hover:text-emerald-600"
                    aria-hidden
                />
            )}
        </>
    );

    return cert.link ? (
        <a href={cert.link} target="_blank" rel="noopener noreferrer" className={`${cardClass} hover:border-emerald-600`}>
            {content}
        </a>
    ) : (
        <div className={cardClass}>{content}</div>
    );
}

export default function Certifications() {
    return (
        <div className="flex flex-col gap-8">
            <h2 className="text-3xl font-semibold text-text w-fit">
                Certifications<span className="text-emerald-600 text-5xl">.</span>
            </h2>
            <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
                {certifications.map((cert) => (
                    <CertificationCard key={cert.title} cert={cert} />
                ))}
            </div>
        </div>
    );
}
