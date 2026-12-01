import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Interview Prep',
  description: 'Password-protected front-end interview preparation guide.',
  // Unlisted and password-gated. Crawlers have nothing to index, and a search
  // result advertising a personal interview guide is the opposite of private.
  robots: {
    index: false,
    follow: false,
  },
};

export default function LearnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="py-10 sm:py-14">{children}</div>;
}
