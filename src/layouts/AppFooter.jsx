export default function AppFooter() {
  return (
    // shrink 0 impedisce di al footer di essere ristretto
    <footer className="shrink-0  py-4 px-4 text-xs text-ink/70 text-center">
      <p>
        &copy; {new Date().getFullYear()} &bull; Made with
        {/* area label per accessibilità */}
        <span className="text-accent" aria-label="amore">
          &hearts;
        </span>
      </p>
    </footer>
  );
}

// Entità html, codici testuali per caratteri speciali non presenti in tastiera. Il compilatore di React li decodifica in automatico durante il rendering solo se sono dentro testo, quando sono in stringhe javascript bisogna usare il carattere diretto
// 	• &copy; → © (simbolo di copyright)
// 	• &bull; → • (puntino separatore / bullet)
// 	• &hearts; → ♥ (cuore)
