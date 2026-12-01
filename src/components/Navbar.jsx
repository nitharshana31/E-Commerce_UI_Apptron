import { useState } from "react";
import { animated, useTransition } from "@react-spring/web";
import { useReducedMotion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import {
  Search,
  UserRound,
  ShoppingBag,
  Menu,
  X,
  Mail,
  Phone,
} from "lucide-react";

const navLinks = [
  { name: "HOME", link: "#home" },
  { name: "PRODUCTS", link: "#products" },
  { name: "SERVICES", link: "#services" },
  { name: "ABOUT US", link: "#about" },
  { name: "NEWS", link: "#news" },
  { name: "CONTACT", link: "#contact" },
];

export default function Navbar({
  cartCount = 0,
  onSearch,
  onCartClick,
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const prefersReducedMotion = useReducedMotion();
  const searchTransition = useTransition(searchOpen, {
    from: { opacity: 0, maxHeight: 0, transform: "translateY(-8px)" },
    enter: { opacity: 1, maxHeight: 100, transform: "translateY(0px)" },
    leave: { opacity: 0, maxHeight: 0, transform: "translateY(-8px)" },
    config: { tension: 280, friction: 26 },
    immediate: prefersReducedMotion,
  });

  // Search products
  const handleSearch = (e) => {
    e.preventDefault();

    if (onSearch) {
      onSearch(searchText.trim());
    }

    document
      .getElementById("products")
      ?.scrollIntoView({ behavior: "smooth" });

    setSearchOpen(false);
  };

  // Close mobile menu
  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      {/* ANNOUNCEMENT BAR */}
      <div className="announcement px-4 py-2 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between text-xs">

          <p>
            Don't miss our holiday offer — 20% OFF!
          </p>

          {/* Social and Contact Icons */}
          <div className="hidden items-center gap-4 sm:flex">

            <a href="#" aria-label="Facebook">
              <FaFacebookF size={14} />
            </a>

            <a href="#" aria-label="Twitter">
              <FaTwitter size={14} />
            </a>

            <a href="#" aria-label="Instagram">
              <FaInstagram size={14} />
            </a>

            <a href="mailto:hello@gardrobe.com" aria-label="Email">
              <Mail size={14} />
            </a>

            <a href="tel:+94112345678" aria-label="Phone">
              <Phone size={14} />
            </a>

          </div>
        </div>
      </div>

      {/* NAVIGATION BAR */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">

        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

          {/* LOGO */}
          <a
            href="#home"
            className="flex items-center gap-1 text-xl font-black tracking-tight"
          >
            <ShoppingBag className="h-6 w-6" />
            Gardrobe
          </a>

          {/* DESKTOP MENU */}
          <div className="hidden items-center gap-8 md:flex">

            {navLinks.map((item, index) => (
              <a
                key={item.name}
                href={item.link}
                className={`nav-link text-xs font-semibold ${
                  index === 0 ? "active" : ""
                }`}
              >
                {item.name}
              </a>
            ))}

          </div>

          {/* ACTION BUTTONS */}
          <div className="flex items-center gap-4">

            {/* SEARCH BUTTON */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Open search"
            >
              <Search size={20} />
            </button>

            {/* ACCOUNT BUTTON */}
            <button aria-label="Account">
              <UserRound size={20} />
            </button>

            {/* CART BUTTON */}
            <button
              onClick={onCartClick}
              className="relative"
              aria-label="Shopping cart"
            >
              <ShoppingBag size={20} />

              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
                {cartCount}
              </span>
            </button>

            {/* MOBILE MENU BUTTON */}
            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}
            </button>

          </div>
        </nav>

        {/* SEARCH PANEL */}
        {searchTransition((style, isOpen) => isOpen && (
          <animated.div style={style} className="overflow-hidden border-t border-gray-100 px-5 py-4">

            <form
              onSubmit={handleSearch}
              className="mx-auto flex max-w-2xl gap-2"
            >

              <input
                type="search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded border border-gray-300 px-4 py-3 text-sm outline-none focus:border-red-500"
              />

              <button
                type="submit"
                className="accent rounded px-5 py-3 text-sm font-semibold text-white"
              >
                Search
              </button>

            </form>
          </animated.div>
        ))}

        {/* MOBILE NAVIGATION MENU */}
        {menuOpen && (
          <div className="border-t border-gray-100 bg-white px-5 py-4 md:hidden">

            <div className="flex flex-col gap-5 text-sm font-semibold">

              {navLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  onClick={closeMenu}
                  className="transition hover:text-red-500"
                >
                  {item.name}
                </a>
              ))}

            </div>
          </div>
        )}

      </header>
    </>
  );
}
