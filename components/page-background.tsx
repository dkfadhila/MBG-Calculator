export function PageBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="animate-gradient-drift absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(34,211,238,0.35),transparent_40%),radial-gradient(circle_at_80%_10%,rgba(244,114,182,0.32),transparent_35%),radial-gradient(circle_at_50%_80%,rgba(59,130,246,0.30),transparent_42%)] dark:bg-[radial-gradient(circle_at_25%_25%,rgba(34,211,238,0.2),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(217,70,239,0.18),transparent_40%),radial-gradient(circle_at_50%_80%,rgba(59,130,246,0.2),transparent_45%)]" />
      <div className="absolute -left-16 top-20 h-64 w-64 animate-float-slow rounded-full bg-cyan-300/35 blur-3xl dark:bg-cyan-500/20" />
      <div className="absolute -right-12 top-44 h-72 w-72 animate-float-mid rounded-full bg-fuchsia-300/35 blur-3xl dark:bg-fuchsia-500/20" />
      <div className="absolute bottom-8 left-1/3 h-56 w-56 animate-float-slow rounded-full bg-blue-300/30 blur-3xl dark:bg-blue-500/20" />
    </div>
  );
}
