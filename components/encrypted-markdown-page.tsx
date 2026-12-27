'use client';

import { useState, useCallback, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { highlight } from 'sugar-high';
import MermaidDiagram from '@/components/mermaid-diagram';
import { useDecryptContent } from '@/components/use-decrypt-content';

type CodeComponentProps = {
  inline?: boolean;
  className?: string;
  children?: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>;

function CodeBlock({ inline, className, children, ...props }: CodeComponentProps) {
  const match = /language-(\w+)/.exec(className || '');
  const language = match ? match[1] : '';
  const codeString = String(children).replace(/\n$/, '');

  if (language === 'mermaid' && !inline) {
    return <MermaidDiagram chart={codeString} />;
  }

  if (inline) {
    return (
      <code
        className="rounded bg-glass px-1.5 py-0.5 font-mono text-[13.5px] text-fg"
        {...props}
      >
        {children}
      </code>
    );
  }

  const highlighted = highlight(codeString);
  return (
    <pre className="my-6 overflow-x-auto rounded-lg bg-[#16161e] p-4 leading-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <code
        dangerouslySetInnerHTML={{ __html: highlighted }}
        className="border-none bg-transparent p-0 font-mono text-[13.5px] leading-[1.5] [&_span]:font-medium [&_.sh__token--identifier]:!text-white"
        {...props}
      />
    </pre>
  );
}

import { primaryButton } from '@/lib/ui';

interface EncryptedMarkdownPageProps {
  title: string;
  /** sessionStorage key holding the decrypted text, so a refresh doesn't re-prompt. */
  cacheKey: string;
  salt: string;
  iv: string;
  ciphertext: string;
}

export default function EncryptedMarkdownPage({
  title,
  cacheKey,
  salt,
  iv,
  ciphertext,
}: EncryptedMarkdownPageProps) {
  const { status, plaintext, error, decrypt, reset } = useDecryptContent(salt, iv, ciphertext);
  const [password, setPassword] = useState('');
  const [cachedPlaintext, setCachedPlaintext] = useState<string | null>(null);
  const [isCached, setIsCached] = useState(false);

  // Check sessionStorage cache on mount
  useEffect(() => {
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        setCachedPlaintext(cached);
        setIsCached(true);
      }
    } catch {
      // sessionStorage unavailable (private browsing, etc.)
    }
  }, [cacheKey]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      decrypt(password);
    },
    [password, decrypt],
  );

  // Cache decrypted content in sessionStorage
  useEffect(() => {
    if (status === 'done' && plaintext) {
      try {
        sessionStorage.setItem(cacheKey, plaintext);
      } catch {
        // sessionStorage full or unavailable
      }
    }
  }, [status, plaintext, cacheKey]);

  const handleLock = useCallback(() => {
    try {
      sessionStorage.removeItem(cacheKey);
    } catch {
      // ignore
    }
    setCachedPlaintext(null);
    setIsCached(false);
    reset();
    setPassword('');
  }, [reset, cacheKey]);

  const displayContent = cachedPlaintext || plaintext;

  // Lock screen
  if ((status !== 'done' && !isCached) || !displayContent) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <h1 className="mb-2 text-[22px] font-medium text-fg">{title}</h1>
        <p className="mb-8 text-center text-sm leading-[1.75] text-muted">
          Enter the password to continue.
        </p>

        <form onSubmit={handleSubmit} className="w-full max-w-[320px] space-y-1.5">
          <label
            htmlFor="password"
            className="block text-[13px] text-muted"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
            disabled={status === 'deriving' || status === 'decrypting'}
            className="w-full rounded-lg border border-line bg-glass px-4 py-2.5 text-[15px] text-fg focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 disabled:opacity-50"
          />

          {status === 'error' && (
            <p className="pt-1.5 text-sm text-danger">{error}</p>
          )}

          <div className="pt-2.5">
            <button
              type="submit"
              disabled={!password || status === 'deriving' || status === 'decrypting'}
              className={`w-full ${primaryButton}`}
            >
              {status === 'deriving' || status === 'decrypting'
                ? 'Unlocking...'
                : 'Unlock'}
            </button>
          </div>
        </form>
      </div>
    );
  }

  // Unlocked: render markdown content
  return (
    <div className="w-full">
      <div className="mb-6 flex items-center justify-between border-b border-line pb-4">
        <h1 className="text-[22px] font-medium text-fg">{title}</h1>
        <button
          onClick={handleLock}
          className="cursor-pointer text-xs text-muted transition-colors hover:text-fg"
        >
          Lock
        </button>
      </div>

      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children, ...props }) => (
            <h1 className="mt-10 mb-5 text-[26px] font-semibold text-fg" {...props}>
              {children}
            </h1>
          ),
          h2: ({ children, ...props }) => (
            <h2 className="mt-12 mb-4 border-t border-line pt-6 text-[20px] font-semibold text-fg" {...props}>
              {children}
            </h2>
          ),
          h3: ({ children, ...props }) => (
            <h3 className="mt-8 mb-3 text-[17px] font-medium text-fg" {...props}>
              {children}
            </h3>
          ),
          h4: ({ children, ...props }) => (
            <h4 className="mt-6 mb-2 text-[15px] font-medium text-fg" {...props}>
              {children}
            </h4>
          ),
          p: ({ children, ...props }) => (
            <p className="mb-4 leading-[1.75] text-fg" {...props}>
              {children}
            </p>
          ),
          ul: ({ children, ...props }) => (
            <ul className="mb-4 list-disc space-y-1 pl-5 leading-[1.75] text-fg marker:text-faint" {...props}>
              {children}
            </ul>
          ),
          ol: ({ children, ...props }) => (
            <ol className="mb-4 list-decimal space-y-2 pl-5 leading-[1.75] text-fg marker:text-faint" {...props}>
              {children}
            </ol>
          ),
          li: ({ children, ...props }) => (
            <li className="pl-1" {...props}>
              {children}
            </li>
          ),
          a: ({ href, children, ...props }) => {
            const className =
              'text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-fg';
            return (
              <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...props}>
                {children}
              </a>
            );
          },
          blockquote: ({ children, ...props }) => (
            <blockquote
              className="my-6 text-fg [&>p]:mb-0 [&>p+p]:mt-3"
              {...props}
            >
              {children}
            </blockquote>
          ),
          em: ({ children, ...props }) => (
            <em className="font-medium" {...props}>
              {children}
            </em>
          ),
          strong: ({ children, ...props }) => (
            <strong className="font-medium" {...props}>
              {children}
            </strong>
          ),
          hr: () => <hr className="my-8 border-line" />,
          table: ({ children }) => (
            <div className="my-6 overflow-x-auto">
              <table className="min-w-full border-collapse text-left text-sm">{children}</table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="border-b border-line">{children}</thead>
          ),
          th: ({ children }) => (
            <th className="px-4 py-2 align-top font-medium text-fg">{children}</th>
          ),
          td: ({ children }) => (
            <td className="border-b border-line px-4 py-2 align-top text-fg">{children}</td>
          ),
          code: CodeBlock,
          pre: ({ children }) => <>{children}</>,
        }}
      >
        {displayContent}
      </ReactMarkdown>
    </div>
  );
}
