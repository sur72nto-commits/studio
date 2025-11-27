import Link from "next/link";
import { Logo } from "@/components/logo";
import { Github, Twitter, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background/95">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Logo />
            <span className="font-headline text-xl font-bold text-primary-foreground">
              Jilen Ngaji Online
            </span>
          </div>
          <nav className="flex gap-4 mb-4 md:mb-0">
            <Link href="/courses" className="text-sm text-muted-foreground hover:text-primary">Program</Link>
            <Link href="/teachers" className="text-sm text-muted-foreground hover:text-primary">Guru</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">FAQ</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Kontak</Link>
          </nav>
          <div className="flex gap-4">
            <Link href="#" aria-label="Twitter">
                <Twitter className="w-5 h-5 text-muted-foreground hover:text-primary" />
            </Link>
            <Link href="#" aria-label="Instagram">
                <Instagram className="w-5 h-5 text-muted-foreground hover:text-primary" />
            </Link>
            <Link href="#" aria-label="GitHub">
                <Github className="w-5 h-5 text-muted-foreground hover:text-primary" />
            </Link>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Jilen Ngaji Online. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
