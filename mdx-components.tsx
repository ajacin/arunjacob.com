import React, { ComponentPropsWithoutRef } from 'react';
import Link from 'next/link';

type HeadingProps = ComponentPropsWithoutRef<'h1'>;
type Heading2Props = ComponentPropsWithoutRef<'h2'>;
type ParagraphProps = ComponentPropsWithoutRef<'p'>;
type ListProps = ComponentPropsWithoutRef<'ul'>;
type ListItemProps = ComponentPropsWithoutRef<'li'>;
type AnchorProps = ComponentPropsWithoutRef<'a'>;
type BlockquoteProps = ComponentPropsWithoutRef<'blockquote'>;

const components = {
  h1: (props: HeadingProps) => (
    <h1
      className="mb-6 text-[clamp(2rem,5vw,3rem)] font-light leading-[1.05] tracking-[-0.03em] text-fg"
      {...props}
    />
  ),
  h2: (props: Heading2Props) => (
    <h2
      className="mt-12 mb-4 border-t border-line pt-6 text-[1.25rem] font-medium tracking-tight text-fg"
      {...props}
    />
  ),
  h3: (props: HeadingProps) => (
    <h3
      className="mt-8 mb-3 text-[1.05rem] font-medium tracking-tight text-fg"
      {...props}
    />
  ),
  h4: (props: HeadingProps) => (
    <h4 className="mt-6 mb-2 font-medium text-fg" {...props} />
  ),
  p: (props: ParagraphProps) => (
    <p className="mb-4 leading-7 text-muted" {...props} />
  ),
  ol: (props: ListProps) => (
    <ol
      className="mb-4 list-decimal space-y-2 pl-5 leading-7 text-muted marker:text-faint"
      {...props}
    />
  ),
  ul: (props: ListProps) => (
    <ul
      className="mb-4 list-disc space-y-1.5 pl-5 leading-7 text-muted marker:text-faint"
      {...props}
    />
  ),
  li: (props: ListItemProps) => <li className="pl-1" {...props} />,
  em: (props: ComponentPropsWithoutRef<'em'>) => (
    <em className="font-medium" {...props} />
  ),
  strong: (props: ComponentPropsWithoutRef<'strong'>) => (
    <strong className="font-medium text-fg" {...props} />
  ),
  a: ({ href, children, ...props }: AnchorProps) => {
    const className =
      'text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-fg';
    if (href?.startsWith('/')) {
      return (
        <Link href={href} className={className} {...props}>
          {children}
        </Link>
      );
    }
    if (href?.startsWith('#')) {
      return (
        <a href={href} className={className} {...props}>
          {children}
        </a>
      );
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        {...props}
      >
        {children}
      </a>
    );
  },
  code: ({
    className,
    children,
    ...props
  }: ComponentPropsWithoutRef<'code'>) => {
    const isBlock = typeof className === 'string' && className.startsWith('language-');
    if (isBlock) {
      return (
        <code className={`font-mono text-[13.5px] ${className}`} {...props}>
          {children}
        </code>
      );
    }
    return (
      <code
        className="rounded bg-glass px-1.5 py-0.5 font-mono text-[0.9em] text-fg"
        {...props}
      >
        {children}
      </code>
    );
  },
  pre: (props: ComponentPropsWithoutRef<'pre'>) => (
    <pre className="overflow-x-auto" {...props} />
  ),
  blockquote: (props: BlockquoteProps) => (
    <blockquote
      className="my-6 rounded-r-lg border-l-2 border-accent/40 bg-glass py-3 pl-4 pr-4 text-muted [&>p]:mb-0 [&>p+p]:mt-3"
      {...props}
    />
  ),
  Table: ({ data }: { data: { headers: string[]; rows: string[][] } }) => (
    <div className="my-6 overflow-x-auto">
      <table className="min-w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-line">
            {data.headers.map((header, index) => (
              <th key={index} className="px-4 py-2 font-medium text-fg">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row, index) => (
            <tr key={index} className="border-b border-line">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="px-4 py-2 text-muted">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
};

declare global {
  type MDXProvidedComponents = typeof components;
}

export function useMDXComponents(): MDXProvidedComponents {
  return components;
}
