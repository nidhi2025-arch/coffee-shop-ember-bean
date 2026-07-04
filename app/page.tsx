import Image from "next/image";
import Link from "next/link";
import {
  FaArrowRight,
  FaLeaf,
  FaClock,
  FaMugHot,
  FaQuoteLeft,
  FaStar,
  FaWifi,
} from "react-icons/fa";

const brews = [
  {
    title: "Origins roasted right",
    text: "Single-origin beans with a smooth finish and deep aroma.",
    icon: FaLeaf,
  },
  {
    title: "Fast, focused service",
    text: "Thoughtful drinks served quickly for busy mornings and easy afternoons.",
    icon: FaClock,
  },
  {
    title: "Cozy work-friendly vibe",
    text: "Reliable Wi-Fi, warm lighting, and a calm atmosphere built for staying awhile.",
    icon: FaWifi,
  },
  {
    title: "Signature espresso bar",
    text: "From bold shots to silky lattes, every cup is made to feel crafted.",
    icon: FaMugHot,
  },
];

const menuItems = [
  {
    name: "Espresso",
    price: "3.30",
    description: "Rich, bold, and balanced.",
    image: "/assets/menu/coffee-1.png",
  },
  {
    name: "Cappuccino",
    price: "4.50",
    description: "Velvety foam with a clean finish.",
    image: "/assets/menu/coffee-2.png",
  },
  {
    name: "Latte",
    price: "4.20",
    description: "Smooth milk texture with espresso depth.",
    image: "/assets/menu/coffee-3.png",
  },
  {
    name: "Americano",
    price: "3.50",
    description: "Simple, strong, and easy to enjoy.",
    image: "/assets/menu/coffee-4.png",
  },
  {
    name: "Mocha",
    price: "5.40",
    description: "Coffee with chocolate warmth.",
    image: "/assets/menu/coffee-5.png",
  },
  {
    name: "Flat White",
    price: "4.25",
    description: "Creamy and concentrated.",
    image: "/assets/menu/coffee-2.png",
  },
];

const testimonials = [
  {
    quote:
      "The atmosphere feels premium and relaxed at the same time. Perfect for a slow breakfast or a work session.",
    name: "Aarav Mehta",
    role: "Product Designer",
  },
  {
    quote:
      "The menu looks thoughtful, the layout feels modern, and the whole site makes me want to visit the cafe.",
    name: "Priya Sharma",
    role: "Freelance Writer",
  },
  {
    quote:
      "Warm colors, nice spacing, and a strong brand feel. It finally looks like a real coffee shop website.",
    name: "Kabir Singh",
    role: "Marketing Specialist",
  },
];

const schedule = [
  { day: "Mon - Fri", hours: "7:00 AM - 10:30 PM" },
  { day: "Saturday", hours: "8:00 AM - 11:00 PM" },
  { day: "Sunday", hours: "8:00 AM - 9:30 PM" },
];

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <section id="home" className="relative min-h-screen overflow-hidden pt-32 lg:pt-36">
        <div className="absolute inset-0 -z-20">
          <video autoPlay loop muted playsInline className="h-full w-full object-cover opacity-55">
            <source src="/assets/hero/video.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(214,163,118,0.2),transparent_22%),linear-gradient(180deg,rgba(15,11,9,0.25),rgba(15,11,9,0.9))]" />
        </div>

        <div className="section-shell">
          <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="max-w-3xl pb-8">
              <p className="section-kicker mb-5">Ember & Bean artisan coffee house</p>
              <h1 className="max-w-3xl text-5xl font-semibold leading-[0.95] text-[#fff7ef] sm:text-6xl lg:text-7xl xl:text-[5.8rem]">
                Slow mornings, bold espresso, and a coffee shop built to feel special.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[#d5c8ba] sm:text-lg">
                A premium coffee shop frontend with warm visuals, curated menu sections, and a calm
                design system. Every section is crafted to feel inviting, modern, and easy to explore.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="#menu" className="btn-primary">
                  Explore Menu
                  <FaArrowRight className="ml-2" />
                </Link>
                <Link href="#visit" className="btn-secondary">
                  Book a Table
                </Link>
              </div>

              <div className="mt-12 grid gap-4 sm:grid-cols-3">
                {[
                  { value: "100%", label: "Frontend only" },
                  { value: "4.9/5", label: "Guest rating" },
                  { value: "10+", label: "Signature brews" },
                ].map((item) => (
                  <div key={item.label} className="soft-card p-5">
                    <p className="font-primary text-3xl text-[#f7f1ea]">{item.value}</p>
                    <p className="mt-2 text-xs font-bold uppercase tracking-[0.22em] text-[#c7b7a5]">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-8 top-8 hidden rounded-full border border-[#d6a376]/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.26em] text-[#f7f1ea] lg:block">
                Open daily
              </div>
              <div className="glass-panel relative overflow-hidden p-6 sm:p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(214,163,118,0.16),transparent_22%),radial-gradient(circle_at_bottom_left,rgba(125,201,192,0.1),transparent_24%)]" />
                <div className="relative">
                  <div className="overflow-hidden rounded-[28px] border border-white/10 bg-black/20">
                    <Image
                      src="/assets/explore/cup.png"
                      alt="Coffee cup"
                      width={322}
                      height={580}
                      priority
                      className="h-auto w-full object-cover"
                    />
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[22px] border border-white/10 bg-black/20 p-5">
                      <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#c7b7a5]">Today&apos;s roast</p>
                      <p className="mt-3 text-lg font-semibold text-[#fff7ef]">Citrus, cocoa, and toasted almond</p>
                    </div>
                    <div className="rounded-[22px] border border-white/10 bg-black/20 p-5">
                      <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#c7b7a5]">Featured drink</p>
                      <p className="mt-3 text-lg font-semibold text-[#fff7ef]">Velvet latte with caramel foam</p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {["espresso", "latte art", "single origin", "cozy vibe"].map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#efe4d8]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="brews" className="section-block">
        <div className="section-shell">
          <div className="mb-10 max-w-2xl">
            <p className="section-kicker mb-4">Why guests return</p>
            <h2 className="text-3xl font-semibold text-[#fff7ef] sm:text-4xl">
              Designed for mornings, meetings, and every slow sip in between.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {brews.map((brew) => {
              const Icon = brew.icon;
              return (
                <article key={brew.title} className="soft-card p-6 transition hover:-translate-y-1 hover:bg-white/[0.05]">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d6a376]/15 text-[#d6a376]">
                    <Icon />
                  </div>
                  <h3 className="mt-5 text-2xl text-[#fff7ef]">{brew.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#c7b7a5]">{brew.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="story" className="section-block">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="section-kicker mb-4">Our story</p>
              <h2 className="text-3xl font-semibold text-[#fff7ef] sm:text-4xl">
                A space made to feel warm, modern, and quietly memorable.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-[#d5c8ba]">
                Ember & Bean brings together artisan roasting, soft textures, and a refined visual system.
                The goal is simple: make the brand feel inviting enough to stay a while and polished
                enough to trust at first glance.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  { value: "2000+", label: "Happy visits" },
                  { value: "12", label: "Roast profiles" },
                  { value: "24/7", label: "Calm energy" },
                ].map((item) => (
                  <div key={item.label} className="soft-card p-5">
                    <p className="font-primary text-3xl text-[#fff7ef]">{item.value}</p>
                    <p className="mt-2 text-xs font-bold uppercase tracking-[0.22em] text-[#c7b7a5]">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="overflow-hidden rounded-[28px] soft-card sm:row-span-2">
                <Image
                  src="/assets/about/photo-1.jpg"
                  alt="Coffee atmosphere"
                  width={1080}
                  height={853}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-[28px] soft-card">
                <Image
                  src="/assets/about/photo-2.jpg"
                  alt="Coffee and laptop"
                  width={1080}
                  height={853}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-[28px] soft-card">
                <Image
                  src="/assets/about/photo-3.jpg"
                  alt="Coffee interior"
                  width={1080}
                  height={853}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="section-block">
        <div className="section-shell">
          <div className="mb-10 max-w-2xl">
            <p className="section-kicker mb-4">Signature menu</p>
            <h2 className="text-3xl font-semibold text-[#fff7ef] sm:text-4xl">
              A curated menu built around the drinks people come back for.
            </h2>
            <p className="mt-4 text-[#d5c8ba]">
              Clean layout, rich visuals, and readable pricing. This section is frontend-only, but it
              still feels like a real coffee menu.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {menuItems.map((item) => (
              <article key={item.name} className="soft-card flex items-center gap-4 p-5 transition hover:-translate-y-1 hover:bg-white/[0.05]">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-white/10 bg-black/20">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="truncate text-xl text-[#fff7ef]">{item.name}</h3>
                    <p className="font-primary text-2xl text-[#d6a376]">${item.price}</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[#c7b7a5]">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="visit" className="section-block">
        <div className="section-shell">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="relative overflow-hidden rounded-[32px] soft-card">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(214,163,118,0.22),transparent_26%),linear-gradient(180deg,rgba(0,0,0,0.1),rgba(0,0,0,0.5))]" />
              <Image
                src="/assets/opening-hours/img.png"
                alt="Coffee shop interior"
                width={1200}
                height={900}
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <p className="section-kicker mb-4">Visit us</p>
              <h2 className="text-3xl font-semibold text-[#fff7ef] sm:text-4xl">
                Open early, stay late, and settle into the rhythm.
              </h2>
              <p className="mt-4 max-w-xl text-[#d5c8ba]">
                This is a frontend-only concept, so the hours and location are presented as polished
                static content. It still looks and feels like a real destination page.
              </p>

              <div className="mt-8 grid gap-4">
                {schedule.map((item) => (
                  <div key={item.day} className="soft-card flex items-center justify-between gap-4 px-5 py-4">
                    <div>
                      <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#d6a376]">{item.day}</p>
                      <p className="mt-1 text-base text-[#fff7ef]">{item.hours}</p>
                    </div>
                    <FaClock className="text-xl text-[#d6a376]" />
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <a href="mailto:hello@emberandbean.com" className="btn-primary">
                  Reserve by Email
                </a>
                <Link href="#home" className="btn-secondary">
                  Back to top
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="section-block">
        <div className="section-shell">
          <div className="mb-10 max-w-2xl">
            <p className="section-kicker mb-4">Guest reviews</p>
            <h2 className="text-3xl font-semibold text-[#fff7ef] sm:text-4xl">
              Friendly, calm, and polished. That&apos;s the vibe.
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {testimonials.map((item) => (
              <article key={item.name} className="soft-card p-6 transition hover:-translate-y-1 hover:bg-white/[0.05]">
                <FaQuoteLeft className="text-2xl text-[#d6a376]" />
                <div className="mt-5 flex items-center gap-1 text-[#d6a376]">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>
                <p className="mt-5 text-base leading-8 text-[#d5c8ba]">{item.quote}</p>
                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="text-lg font-semibold text-[#fff7ef]">{item.name}</p>
                  <p className="text-sm text-[#c7b7a5]">{item.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="section-shell">
          <div className="glass-panel overflow-hidden p-8 sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <p className="section-kicker mb-4">Let&apos;s welcome guests</p>
                <h2 className="text-3xl font-semibold text-[#fff7ef] sm:text-4xl">
                  A coffee shop website that feels warm, modern, and built to impress.
                </h2>
                <p className="mt-4 max-w-2xl text-[#d5c8ba]">
                  No backend, no unnecessary complexity. Just a refined frontend experience that can be
                  deployed and shared right away.
                </p>
              </div>

              <div className="grid gap-4">
                <a href="mailto:hello@emberandbean.com" className="btn-primary justify-center">
                  hello@emberandbean.com
                </a>
                <a href="https://instagram.com/" target="_blank" rel="noreferrer" className="btn-secondary justify-center">
                  Instagram Updates
                </a>
                <a href="https://facebook.com/" target="_blank" rel="noreferrer" className="btn-secondary justify-center">
                  Facebook Page
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
