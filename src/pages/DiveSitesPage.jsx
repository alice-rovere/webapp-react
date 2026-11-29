import DiveSiteHero from "../components/dive-sites/DiveSiteHero";
import DiveSiteCard from "../components/dive-sites/DiveSiteCard";
export default function DiveSitesPage() {
  return (
    <div className="page-wrapper">
      <DiveSiteHero />
      <div className="app-container py-3  ">
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <DiveSiteCard />
          <DiveSiteCard />
          <DiveSiteCard />
          <DiveSiteCard />
          <DiveSiteCard />
          <DiveSiteCard />
          <DiveSiteCard />
          <DiveSiteCard />
        </section>
      </div>
    </div>
  );
}
