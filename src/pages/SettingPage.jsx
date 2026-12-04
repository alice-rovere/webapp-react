import { Link } from "react-router";
import HeroSection from "../components/ui/HeroSection";
import GlassyCard from "../components/ui/GlassyCard";
import InfoCard from "../components/ui/InfoCard";

export default function SettingsPage() {
  // Segnaposto temporaneo: quando si userà Auth0, questo arriverà da useAuth0()
  const isAuthenticated = false;

  return (
    <div className="page-wrapper">
      <HeroSection
        imgSrc="/images/hero-dive4.jpg"
        imgAlt="Fondale marino"
        waveVariant="soft"
        size="sm"
      >
        <GlassyCard
          size="sm"
          badge="Rotta & Account"
          title="Impostazioni e Profilo"
          description="Gestisci il tuo accesso a DeepSheep, il tuo ruolo e le preferenze dell'app."
        />
      </HeroSection>

      <div className="app-container space-y-6 pt-4">
        {/* Blocco 1: Area Account (pronta per Auth0) */}
        <InfoCard
          label="Account"
          title={
            isAuthenticated ? "Il tuo profilo subacqueo" : "Accedi a DeepSheep"
          }
          description={
            isAuthenticated
              ? "Sei connesso e pronto a interagire con il catalogo."
              : "Effettua l'accesso per salvare i tuoi siti preferiti, lasciare valutazioni o gestire le schede tecniche."
          }
        >
          <div className="pt-2 flex flex-wrap items-center gap-3">
            {!isAuthenticated ? (
              <button
                type="button"
                onClick={() => alert("Integrazione Auth0 in arrivo!")}
                className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold shadow-sm hover:opacity-90 transition-opacity cursor-pointer"
              >
                Accedi / Registrati
              </button>
            ) : (
              <button
                type="button"
                className="px-5 py-2.5 rounded-xl border border-ink/20 text-ink text-sm font-semibold hover:bg-ink/5 transition-colors cursor-pointer"
              >
                Esci dall&apos;account
              </button>
            )}
            <span className="tag-chip px-3 py-1 text-xs">
              Autenticazione sicura con Auth0
            </span>
          </div>
        </InfoCard>

        {/* Blocco 2: Area dedicata ai Dive Center */}
        <InfoCard
          label="Partner & Centri Sub"
          title="Gestisci un Dive Center?"
          description="I Dive Center verificati potranno creare e aggiornare le schede tecniche dei punti di immersione, garantendo dati sicuri e affidabili per tutta la community."
        >
          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-ink/65">
              Vuoi saperne di più sui ruoli e sulle prossime funzioni per i
              centri sub?
            </p>
            <Link
              to="/about"
              className="text-sm font-semibold text-primary hover:underline"
            >
              Scopri la Roadmap →
            </Link>
          </div>
        </InfoCard>

        {/* Blocco 3: Info rapide & Utility */}
        <InfoCard
          label="Informazioni"
          title="Versione & Stato App"
          description="DeepSheep v1.0 • Modalità consultazione pubblica attiva."
        >
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="tag-chip px-3 py-1 text-xs">Lingua: Italiano</span>
            <span className="tag-chip px-3 py-1 text-xs">Unità: Metri (m)</span>
          </div>
        </InfoCard>
      </div>
    </div>
  );
}
