import type { ReactNode } from "react";

type ButtonProps = {
    children: ReactNode;
    href: string;
};

export default function Button({ children, href }: ButtonProps) {
    return (
        <a 
            href={href} 
            className="mt-8 inline-flex items-center gap-3 bg-violet-500 rounded-full px-7 py-4 font-medium hover:bg-violet-400"
        >
            {children}
        </a>
    )
}