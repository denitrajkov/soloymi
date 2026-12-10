import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="py-28">
      <Container className="text-center">
        <p className="font-display text-7xl font-bold text-brand-dark">404</p>
        <h1 className="mt-4 text-4xl">Wrong exit</h1>
        <p className="mx-auto mt-3 max-w-md text-lg text-graphite">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back to Home</ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Contact Us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
