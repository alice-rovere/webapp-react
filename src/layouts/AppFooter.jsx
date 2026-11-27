export default function AppFooter() {
  return (
    <footer className="shrink-0  py-4 px-4 text-xs text-ink/70 text-center">
      <p>
        &copy; {new Date().getFullYear()} &bull; Made with{" "}
        <span className="text-accent" aria-label="amore">
          &hearts;
        </span>
      </p>
    </footer>
  );
}
