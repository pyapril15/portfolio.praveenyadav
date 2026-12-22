import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownContentProps {
  content: string;
}

export function MarkdownContent({ content }: MarkdownContentProps) {
  return (
    <div className="space-y-5 text-[#393939] text-base md:text-lg leading-relaxed">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="text-3xl md:text-4xl font-bold text-[#0B0B0B] pt-4 pb-1 leading-tight">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-2xl md:text-3xl font-bold text-[#0B0B0B] pt-4 pb-1 leading-snug border-b-[3px] border-black">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-xl md:text-2xl font-bold text-[#0B0B0B] pt-3">
              {children}
            </h3>
          ),
          p: ({ children }) => <p className="leading-relaxed">{children}</p>,
          ul: ({ children }) => (
            <ul className="list-disc pl-6 space-y-2 marker:text-[#2F81F7]">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal pl-6 space-y-2 marker:font-bold marker:text-[#0B0B0B]">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="pl-1">{children}</li>,
          strong: ({ children }) => (
            <strong className="font-bold text-[#0B0B0B]">{children}</strong>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              target={href?.startsWith("http") ? "_blank" : undefined}
              rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
              className="font-bold text-[#2F81F7] underline decoration-2 underline-offset-4 hover:text-[#0B0B0B] transition-colors"
            >
              {children}
            </a>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-black bg-[#FFC224]/25 px-5 py-3 rounded-r-xl font-medium text-[#0B0B0B]">
              {children}
            </blockquote>
          ),
          code: ({ className, children }) => {
            const isBlock = Boolean(className?.includes("language-"));
            if (isBlock) {
              return (
                <code className="block bg-[#0B0B0B] text-white p-4 rounded-xl overflow-x-auto text-sm font-mono border-[3px] border-black">
                  {children}
                </code>
              );
            }
            return (
              <code className="bg-[#EDEDED] text-[#0B0B0B] px-1.5 py-0.5 rounded-md border border-black/20 text-[0.9em] font-mono">
                {children}
              </code>
            );
          },
          pre: ({ children }) => <pre className="my-4">{children}</pre>,
          hr: () => <hr className="border-t-[3px] border-black my-8" />,
          table: ({ children }) => (
            <div className="overflow-x-auto my-4 border-[3px] border-black rounded-xl">
              <table className="w-full text-left border-collapse text-sm md:text-base">
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th className="bg-[#FFC224] text-[#0B0B0B] font-bold px-4 py-2.5 border-b-[3px] border-black">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="px-4 py-2.5 border-t border-black/20">{children}</td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
