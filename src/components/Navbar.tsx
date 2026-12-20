import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#174A35]/8 bg-[#FFFFFF]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <motion.span
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#238B57] font-display text-xs font-extrabold tracking-tight text-white shadow-sm"
          >
            D20
          </motion.span>
          <span className="font-display text-base font-extrabold tracking-tight text-[#174A35]">
            DAILY 20
          </span>
        </Link>

        <nav className="flex items-center gap-1" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                isActive
                  ? 'bg-[#E9F7EF] text-[#174A35]'
                  : 'text-[#174A35]/70 hover:bg-[#E9F7EF]/60 hover:text-[#174A35]'
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/surya-namaskar"
            className={({ isActive }) =>
              `rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                isActive
                  ? 'bg-[#E9F7EF] text-[#174A35]'
                  : 'text-[#174A35]/70 hover:bg-[#E9F7EF]/60 hover:text-[#174A35]'
              }`
            }
          >
            12 Poses
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
