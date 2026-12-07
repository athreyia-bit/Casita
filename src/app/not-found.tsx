import Link from "next/link";

export default function NotFound() {
  return (
    <section className="contours flex min-h-[80svh] items-center">
      <div className="container-x">
        <p className="eyebrow text-burgundy">404</p>
        <h1 className="mt-4 text-[clamp(3rem,9vw,8rem)] leading-[0.95]">
          This door <span className="serif-italic text-burgundy">doesn&apos;t open.</span>
        </h1>
        <Link href="/" className="mt-10 inline-block border-b border-ink pb-1 transition hover:border-burgundy hover:text-burgundy">
          Return home
        </Link>
      </div>
    </section>
  );
}
