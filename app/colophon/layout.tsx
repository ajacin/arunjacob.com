import { Container } from '@/components/container';

export default function ColophonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Container width="prose" className="py-10 sm:py-14">
      {children}
    </Container>
  );
}
