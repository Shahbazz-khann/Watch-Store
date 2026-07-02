import logo from "../assets/logo.PNG"
import LevoraLogo from "../assets/LevoraLogo.PNG"
import { FiSearch, FiShoppingBag, FiUser } from "react-icons/fi";


const navItems = [
  "NEW ARRIVAL",
  "SMART WATCHES",
  "MEN",
  "WOMEN",
  "BEST SELLERS",
  "FOR COUPLES",
  "TRACK ORDER",
];

const Navbar = () => {
  return (
    <nav className="bg-black text-white">
      <div className="mx-auto flex h-28 max-w-[1360px] items-center justify-between gap-8 px-8">
        <div className="flex shrink-0 items-center gap-6">
          <div className="flex h-20 w-24 items-center justify-center rounded  p-2 shadow-[0_0_24px_rgba(255,255,255,0.08)]">
            <img
              src={LevoraLogo}
              alt="Store logo"
              className="h-full w-full object-contain "
            />
          </div>

          <p className="whitespace-nowrap text-sm font-bold tracking-[0.18em] text-white/75">
            OWN YOUR TIME
          </p>
        </div>

        <div className="hidden flex-1 items-center justify-center gap-7 text-sm font-semibold tracking-wide xl:flex">
          {navItems.map((item) => (
            <button key={item} className="whitespace-nowrap transition hover:text-emerald-300">
              {item}
            </button>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-6 text-2xl">
          <button className="transition hover:text-emerald-300" aria-label="Account">
            <FiUser />
          </button>
          <button className="transition hover:text-emerald-300" aria-label="Search">
            <FiSearch />
          </button>
          <button className="transition hover:text-emerald-300" aria-label="Cart">
            <FiShoppingBag />
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar