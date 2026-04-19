export default function Footer() {
  return (
    <footer className="border-t border-border mt-auto py-8 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-muted-foreground text-sm">
          © {new Date().getFullYear()} Portfolio_. All rights reserved.
        </p>
        <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
          <span>Built with</span>
          <span className="text-primary animate-pulse">❤</span>
          <span>using Next.js & Tailwind</span>
        </div>
      </div>
    </footer>
  );
}
