const footerGroups = [
  {
    title: "Browse",
    links: ["Movies", "Top Rated", "New Releases", "Trending"],
  },
  {
    title: "Support",
    links: ["Help Center", "Contact Us", "Account", "Devices"],
  },
  {
    title: "Company",
    links: ["Media Center", "Jobs", "Investor Relations", "Gift Cards"],
  },
  {
    title: "Legal",
    links: ["Terms of Use", "Privacy", "Cookie Preferences", "Corporate Info"],
  },
];

const Footer = () => (
  <footer className="relative overflow-hidden border-t border-white/10 bg-[#050505] px-4 py-12 text-zinc-400 sm:px-6 lg:px-10">
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e50914] to-transparent" />
    <div className="absolute -right-24 top-0 h-72 w-72 rounded-full bg-[#e50914]/10 blur-3xl" />

    <div className="mx-auto max-w-[1500px]">
      <div className="relative mb-10 grid gap-8 rounded border border-white/10 bg-white/[0.035] p-6 shadow-2xl shadow-black/40 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded bg-[#e50914] text-base font-black text-white shadow-lg shadow-[#e50914]/25">
              M
            </span>
            <span className="text-xl font-black tracking-wide text-[#e50914]">
              Movie<span className="text-white">World</span>
            </span>
          </div>
          <h2 className="max-w-2xl text-2xl font-black tracking-tight text-white sm:text-3xl">
            Keep the credits rolling.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
            Discover crowd favorites, weekend picks, and late-night titles in a
            slick movie shelf built for quick browsing.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex overflow-hidden rounded border border-white/10 bg-black/40">
            <input
              className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600"
              placeholder="Get movie updates"
              type="email"
            />
            <button className="bg-[#e50914] px-5 text-sm font-black text-white transition hover:bg-[#f6121d]">
              Join
            </button>
          </div>
          <div className="flex gap-2">
            {["f", "x", "in", "yt"].map((item) => (
              <a
                key={item}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded border border-white/10 bg-white/[0.05] text-xs font-black uppercase text-zinc-300 transition hover:border-[#e50914]/70 hover:bg-[#e50914] hover:text-white"
                aria-label={`MovieWorld ${item}`}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {footerGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-4 text-xs font-black uppercase tracking-[0.22em] text-white">
              {group.title}
            </h3>
            <div className="grid gap-3 text-sm">
              {group.links.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="w-fit transition hover:text-white"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="relative mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 MovieWorld. Built for movie discovery.</p>
        <button className="w-fit rounded border border-white/20 px-4 py-2 font-semibold text-zinc-400 transition hover:border-white/40 hover:text-white">
          Service Code
        </button>
      </div>
    </div>
  </footer>
);

export default Footer;
