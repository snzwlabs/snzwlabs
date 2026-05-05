import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/5 mt-12">
      <div className="mx-auto max-w-6xl px-6 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-muted max-w-sm">
            Marketing studio for games and game servers. Based remote, working worldwide.
          </p>
        </div>

        <div className="flex flex-col md:items-end gap-3">
          <nav className="flex items-center gap-6 text-sm text-muted">
            <a href="#services" className="hover:text-foreground transition-colors">Services</a>
            <a href="#process" className="hover:text-foreground transition-colors">Process</a>
            <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
          </nav>
          <p className="text-xs text-muted/70">
            © {year} SnzwLabs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
