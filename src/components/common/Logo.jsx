import LogoIcon from "./LogoIcon";

const Logo = ({ className = "", dark = false }) => {
  return (
    <div className={`flex items-center gap-3 group ${className}`}>
      <div
        className={`relative flex items-center justify-center w-11 h-11 rounded-2xl transition-all duration-500 group-hover:scale-105 ${
          dark
            ? "bg-white/5 border border-primary-light/30 shadow-[0_0_20px_-5px_rgba(228,193,113,0.3)]"
            : "bg-secondary border border-primary/30 shadow-[0_8px_20px_-6px_rgba(7,11,20,0.35)]"
        }`}
      >
        <LogoIcon className="w-8 h-8 relative z-10 transition-transform duration-500 group-hover:scale-105" />
        <div
          className={`absolute inset-0 rounded-2xl blur-md opacity-30 group-hover:opacity-70 transition-opacity duration-500 ${
            dark ? "bg-primary-light/25" : "bg-primary/20"
          }`}
        ></div>
      </div>
      <div className="flex flex-col">
        <span className={`text-3xl font-script font-semibold tracking-tight leading-none ${dark ? "text-white" : "text-secondary"}`}>
          Dutta
        </span>
        <span className={`text-[0.62rem] md:text-[0.7rem] font-semibold tracking-[0.22em] uppercase leading-none mt-1 ${dark ? "text-primary-light" : "text-primary"}`}>
          Optics (New)
        </span>
      </div>
    </div>
  );
};

export default Logo;
