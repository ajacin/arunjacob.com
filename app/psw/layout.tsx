import { Container } from '@/components/container';

export default function PswLayout({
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
