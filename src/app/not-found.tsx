import Image from "next/image";
import Button from "@/components/Button";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[80svh] w-full items-center overflow-hidden bg-ink text-ivory">
      <Image
        src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=2400&q=70"
        alt="Wooden boat crossing a still alpine lake surrounded by mountains"
        fill
        sizes="100vw"
        className="object-cover opacity-40"
      />
      <div className="container relative py-32 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
          Off The Map
        </span>
        <h1 className="mx-auto mt-4 max-w-xl text-balance font-serif text-5xl sm:text-6xl">
          This route doesn&apos;t exist — yet.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-ivory/75">
          The page you&apos;re looking for may have moved. Let&apos;s get you back on course.
        </p>
        <div className="mt-10 flex justify-center">
          <Button href="/" variant="outline-light">
            Return Home
          </Button>
        </div>
      </div>
    </section>
  );
}
