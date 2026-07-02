const countdownItems = [
  { value: "5", label: "DAYS" },
  { value: "10", label: "HRS" },
  { value: "16", label: "MIN" },
  { value: "42", label: "SEC" },
];

const Header = () => {
  return (
    <div className="flex h-10 items-center justify-center gap-4 bg-white text-black shadow-sm">
      <p className="text-sm font-medium">Own Your Time</p>

      <div className="flex items-start gap-1.5">
        {countdownItems.map((item) => (
          <div key={item.label} className="text-center leading-none">
            <div className="flex h-7 min-w-6 items-center justify-center rounded bg-black px-1.5 text-sm font-bold text-white">
              {item.value}
            </div>
            <p className="mt-0.5 text-[6px] font-medium tracking-wide text-black/70">{item.label}</p>
          </div>
        ))}
      </div>

      <p className="text-sm font-medium">Sale</p>
      <button className="rounded bg-black px-4 py-2 text-xs font-bold text-white transition hover:bg-green-900">
        Upto 40% Off
      </button>
    </div>
  );
};

export default Header;