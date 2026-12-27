export default function UsesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="py-10 sm:py-14">{children}</div>;
}
