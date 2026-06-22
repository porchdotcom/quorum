"use client";

import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

// Shared element styling. No @tailwindcss/typography in this project, so map
// each element to Tailwind classes that match the surrounding gray/indigo UI.
const components: Components = {
  p: (props) => <p className="mb-2 last:mb-0 leading-relaxed" {...props} />,
  a: (props) => (
    <a className="text-indigo-600 underline hover:text-indigo-700" target="_blank" rel="noreferrer" {...props} />
  ),
  ul: (props) => <ul className="list-disc pl-5 mb-2 space-y-1" {...props} />,
  ol: (props) => <ol className="list-decimal pl-5 mb-2 space-y-1" {...props} />,
  li: (props) => <li className="leading-relaxed" {...props} />,
  h1: (props) => <h1 className="text-lg font-bold text-gray-900 mb-2 mt-3 first:mt-0" {...props} />,
  h2: (props) => <h2 className="text-base font-bold text-gray-900 mb-2 mt-3 first:mt-0" {...props} />,
  h3: (props) => <h3 className="text-sm font-semibold text-gray-900 mb-1 mt-3 first:mt-0" {...props} />,
  blockquote: (props) => (
    <blockquote className="border-l-2 border-gray-300 pl-3 italic text-gray-600 mb-2" {...props} />
  ),
  code: ({ className, children, ...props }) => {
    const isBlock = /language-/.test(className ?? "");
    if (isBlock) {
      return (
        <code className="block bg-gray-900 text-green-400 rounded-lg px-4 py-3 font-mono text-xs overflow-x-auto" {...props}>
          {children}
        </code>
      );
    }
    return (
      <code className="bg-gray-100 text-gray-800 font-mono text-[0.85em] px-1 py-0.5 rounded" {...props}>
        {children}
      </code>
    );
  },
  pre: (props) => <pre className="mb-2 overflow-x-auto" {...props} />,
  table: (props) => (
    <div className="overflow-x-auto mb-2">
      <table className="text-xs border-collapse" {...props} />
    </div>
  ),
  th: (props) => <th className="border border-gray-200 px-2 py-1 text-left font-medium bg-gray-50" {...props} />,
  td: (props) => <td className="border border-gray-200 px-2 py-1" {...props} />,
  hr: () => <hr className="my-3 border-gray-200" />,
  strong: (props) => <strong className="font-semibold" {...props} />,
};

export default function Markdown({ children, className }: { children: string; className?: string }) {
  return (
    <div className={className}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
