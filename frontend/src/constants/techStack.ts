import ReactLogo from "../assets/logo/react.svg";
import TypeScriptLogo from "../assets/logo/typescript.svg";
import JavaScriptLogo from "../assets/logo/javascript.svg";
import NodeLogo from "../assets/logo/node.svg";
import ExpressLogo from "../assets/logo/express.svg";
import SqlLogo from "../assets/logo/sql.svg";
import TailwindLogo from "../assets/logo/tailwind.svg";
import FigmaLogo from "../assets/logo/figma.svg";
import WordPressLogo from "../assets/logo/wordpress.svg";
import GitLogo from "../assets/logo/git.svg";
import SupabaseLogo from "../assets/logo/supabase.svg";
import ReduxLogo from "../assets/logo/redux.svg";
import WebCryptoLogo from "../assets/logo/webcrypto.svg";
import GeminiLogo from "../assets/logo/gemini.svg";
import LlmLogo from "../assets/logo/llm.svg";

export const techStack = {
    react: {
        label: "React",
        icon: ReactLogo
    },
    typescript: {
        label: "TypeScript",
        icon: TypeScriptLogo
    },
    javascript: {
        label: "JavaScript",
        icon: JavaScriptLogo
    },
    node: {
        label: "Node.js",
        icon: NodeLogo
    },
    express: {
        label: "Express",
        icon: ExpressLogo
    },
    tailwindcss: {
        label: "Tailwind CSS",
        icon: TailwindLogo
    },
    supabase: {
        label: "Supabase",
        icon: SupabaseLogo
    },
    restapi: {
        label: "REST API",
        icon: SqlLogo
    },
    webcrypto: {
        label: "Web Crypto",
        icon: WebCryptoLogo
    },
    git: {
        label: "Git",
        icon: GitLogo
    },
    figma: {
        label: "Figma",
        icon: FigmaLogo
    },
    wordpress: {
        label: "WordPress",
        icon: WordPressLogo
    },
    redux: {
        label: "Redux",
        icon: ReduxLogo
    },
    sql: {
        label: "SQL",
        icon: SqlLogo
    },
    mysql: {
        label: "MySQL",
        icon: SqlLogo
    },
    llm: {
        label: "LLM",
        icon: LlmLogo
    },
    gemini: {
        label: "Gemini",
        icon: GeminiLogo
    }
}

export type TechStackKey = keyof typeof techStack;
