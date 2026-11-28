import { BreadcrumbData, GameCollectionData } from "@/components/structured-data";
import { GameCollections } from "@/components/game-collections";
import { QuickPlayCatalogue } from "@/components/quick-play-catalogue";
import { quickPlayGames, releasedQuickPlayGames } from "@/lib/quick-play";
import { pageMetadata } from "@/lib/site";
import styles from "@/components/quick-play-catalogue.module.css";
import "@/app/content.css";

const description = `Play ${releasedQuickPlayGames().length} free browser games. Share a game of Ludo, solve a Lantern Logic puzzle or steer a comet in Orbit Breaker.`;
export const metadata = pageMetadata("Free Browser Board Games & Puzzles — Quick Play", description, "/games/quick-play", "/images/quick-play/ludo.png");

export default function QuickPlayPage() {
  return <div className={`container catalogue-page ${styles.collection}`}>
    <div className="catalogue-intro"><p className="eyebrow">New games every week</p><h1>Good moves.<br /><em>Great company.</em></h1><p className="collection-description">{description}</p></div>
    <GameCollections selected="quick-play" />
    <QuickPlayCatalogue games={quickPlayGames} />
    <p className={styles.collectionNote}>Quick Play games are VIHAR Originals. Open a game for its rules, controls and player reviews.</p>
    <BreadcrumbData items={[{ name: "Games", path: "/games" }, { name: "Quick Play", path: "/games/quick-play" }]} />
    <GameCollectionData name="Quick Play" path="/games/quick-play" description={description} games={quickPlayGames.map((game) => ({ title: game.title, path: `/games/${game.id}` }))} />
  </div>;
}
