/**
 * Subtle crimson-to-accent back-bar aura shared across subpage hero sections for editorial depth.
 */
export function HeroAmbientChrome() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-24 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,16,46,0.13)_0%,rgba(240,194,75,0.05)_40%,transparent_68%)] blur-2xl"
    />
  );
}
