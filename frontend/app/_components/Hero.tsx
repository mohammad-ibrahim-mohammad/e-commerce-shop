import Image from "next/image";
import Link from "next/link";

function Hero() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 px-6 md:px-12 lg:px-20 py-8 md:py-12 text-gray-700">
      <div className="flex flex-col items-start gap-4">
        <span className="text-sm font-bold tracking-widest text-gold-700">
          YOUR NEXT UPGRADE STARTS HERE
        </span>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
          Find the Perfect
          <span className="text-gold-600"> Laptop </span>
          for Your Next Big Idea.
        </h1>

        <p className="max-w-lg text-base leading-relaxed text-gray-500">
          Discover premium laptops, powerful components, and essential
          accessories at Gold Laptop. Quality products, competitive prices, and
          everything you need to power your productivity.
        </p>

        <div className="flex flex-wrap items-center gap-4 mt-2">
          <Link
            href="/products"
            className="rounded-lg bg-gold-700 px-7 py-3.5 text-base font-bold text-gold-50 transition-colors hover:bg-gold-600"
          >
            Shop Now
          </Link>

          <Link
            href="/products"
            className="rounded-lg border border-gray-300 px-7 py-3.5 text-base font-bold text-gray-700 transition-colors hover:bg-gray-100"
          >
            Explore Products
          </Link>
        </div>

        <p className="text-sm font-medium text-gray-400">
          Trusted quality. Powerful performance. Great value.
        </p>
      </div>

      <div className="flex items-center justify-center">
        <Image
          src="/hero-laptop.svg"
          alt="Gold Laptop"
          width={550}
          height={450}
          priority
          className="h-auto w-full max-w-lg object-cover"
        />
      </div>
    </section>
  );
}

export default Hero;
