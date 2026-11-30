import { useParams } from "react-router";
import DiveSiteHero from "../components/dive-sites/DiveSiteHero";
import InfoCard from "../components/ui/InfoCard";
// const endpoint = import.meta.env.VITE_API_URL;

export default function SingleDiveSitePage() {
  const { id } = useParams();

  return (
    <div className="page-wrapper">
      <DiveSiteHero
        title={`Single dive number ${id}`}
        subtitle="ccccc"
        imgAlt="Boa con pesciolini"
        imgSrc="/images/hero-dive4.jpg"
      />

      <section className="app-container py-3  ">
        <InfoCard label="dfadsasdasd" title="asdasdasd" description="asfasfS">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quaerat,
            assumenda quo nulla atque illum, odio fuga, recusandae qui nesciunt
            eius vero iste temporibus aliquid fugit voluptate saepe eum
            reiciendised Lo. Lorem ipsum dolor, sit amet consectetur adipisicing
            elit. Beatae, provident. Unde corporis debitis deserunt deleniti,
            voluptates dignissimos saepe distinctio soluta quibusdam quasi. Iste
            earum libero ea. Cumque dolores accusamus explicabo?
          </p>
          <img src="" alt="Immagine della mappa dell'immersione" />
        </InfoCard>
      </section>
    </div>
  );
}
