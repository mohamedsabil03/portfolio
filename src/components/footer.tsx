export default function Footer() {
  return (
    <footer className="border-t border-border mt-auto py-8 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground text-sm text-center">
          © {new Date().getFullYear()} Portfolio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
