import { Container } from '@/components/container';

export default function ScrambleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Container width="narrow" className="py-10 sm:py-14">
      {children}
    </Container>
  );
}
