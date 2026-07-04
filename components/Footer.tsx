import Link from "next/link";
import { FaInstagram, FaFacebookF, FaGithub, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative mt-8 overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(214,163,118,0.1),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(125,201,192,0.08),transparent_26%)]" />
      <div className="section-shell section-block relative">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <p className="font-primary text-3xl text-[#f7f1ea]">
              Ember & Bean<span className="text-[#d6a376]">.</span>
            </p>
            <p className="mt-4 max-w-lg text-sm leading-7 text-[#b8ac9f]">
              Artisan coffee, warm interiors, and a calm frontend experience designed to feel premium
              on every screen.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Link href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-[#f7f1ea] transition hover:bg-white/[0.1]">
                <FaInstagram />
              </Link>
              <Link href="https://www.facebook.com/" target="_blank" rel="noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-[#f7f1ea] transition hover:bg-white/[0.1]">
                <FaFacebookF />
              </Link>
              <Link href="https://github.com/" target="_blank" rel="noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-[#f7f1ea] transition hover:bg-white/[0.1]">
                <FaGithub />
              </Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#d6a376]">Quick links</p>
            <ul className="mt-4 grid gap-3 text-sm text-[#e7ddd1]">
              <li><Link href="#home" className="transition hover:text-white">Home</Link></li>
              <li><Link href="#brews" className="transition hover:text-white">Brews</Link></li>
              <li><Link href="#menu" className="transition hover:text-white">Menu</Link></li>
              <li><Link href="#visit" className="transition hover:text-white">Visit</Link></li>
              <li><Link href="#reviews" className="transition hover:text-white">Reviews</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#d6a376]">Contact</p>
            <ul className="mt-4 grid gap-4 text-sm text-[#e7ddd1]">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 text-[#d6a376]" />
                <span>Riverfront Lane, Downtown, Your City</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-[#d6a376]" />
                <span>+91 00000 00000</span>
              </li>
              <li>
                <Link href="mailto:hello@emberandbean.com" className="transition hover:text-white">
                  hello@emberandbean.com
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.22em] text-[#8d8379] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Ember & Bean. Frontend only.</p>
          <p>Crafted with Next.js and a warm coffee-house aesthetic.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
