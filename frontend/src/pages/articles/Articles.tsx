import { useEffect, useState } from "react";
import axios from "axios";
import HoverTitle from "../../components/HoverTitle"

type Article = {
    key: string;
    title: string;
    description: string;
    link: string;
    publishedAt?: string;
};

// Shown in the pre-rendered page and whenever the live Medium feed can't be loaded.
const fallbackArticles: Article[] = [
    {
        key: "article1",
        title: "UI Consistency",
        description: "When people talk about good design, they often focus on animations, gradients, modern layouts, or trending aesthetics. But one thing that silently separates a polished product from an average one is UI consistency.",
        link: "https://medium.com/@omkar.frontenddev/ui-consistency-c7b52377b691"
    },
    {
        key: "article2",
        title: "Is AI Making Us Think Less?",
        description: "Artificial Intelligence has made life easier in ways we never imagined. Today, people use AI for almost everything, writing emails, solving coding issues, generating ideas, making decisions, and even replying to messages.",
        link: "https://medium.com/@omkar.frontenddev/is-ai-making-us-think-less-f08727b128e5"
    },
]

const MEDIUM_PROFILE = "https://medium.com/@omkar.frontenddev";

function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export default function Articles() {
    const [articles, setArticles] = useState<Article[]>(fallbackArticles);

    useEffect(() => {
        const controller = new AbortController();
        axios
            .get<Article[]>(`${import.meta.env.VITE_BACKEND_URL}/articles`, { signal: controller.signal, timeout: 8000 })
            .then(({ data }) => {
                if (Array.isArray(data) && data.length > 0) setArticles(data);
            })
            .catch(() => {
                // Keep the fallback list.
            });
        return () => controller.abort();
    }, []);

    return (
        <div className="flex flex-col gap-8">
            {/* Title */}
            <div className="flex items-end justify-between gap-4">
                <h2 className="text-3xl font-semibold text-text w-fit">Articles<span className="text-emerald-600 text-5xl">.</span></h2>
                <a
                    href={MEDIUM_PROFILE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pb-2 text-xs text-text/50 hover:text-emerald-600 transition-colors"
                >
                    All articles on Medium →
                </a>
            </div>
            {/* Cards */}
            <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-5">
                {
                    articles.map((article) => (
                        <a key={article.key} href={article.link} target="_blank" rel="noopener noreferrer" className="flex flex-col gap-1 group">
                            <HoverTitle
                                as="h3"
                                title={article.title}
                                titleClassName="text-lg font-semibold"
                                className="justify-end text-nowrap"
                            />
                            <div className="p-5 bg-text/5 rounded-2xl flex flex-col gap-3 h-full">
                                <p className="text-sm line-clamp-4 text-ellipsis overflow-hidden">{article.description}</p>
                                {article.publishedAt && (
                                    <p className="mt-auto text-xs text-text/40">{formatDate(article.publishedAt)}</p>
                                )}
                            </div>
                        </a>
                    ))
                }
            </div>
        </div>
    )
}
