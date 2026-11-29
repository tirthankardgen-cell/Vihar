"use client";

import { useRef, useState } from "react";
import { games } from "@/lib/games";
import Link from "./site-link";

export function OfficialPlayLink({ id, className, children, ariaLabel }: { id: string; className?: string; children: React.ReactNode; ariaLabel?: string }) {
  const [error, setError] = useState("");
  const game = games.find((item) => item.slug === id);
  const recording = useRef(false);
  async function launched(event: React.MouseEvent<HTMLAnchorElement>, url: string) {
    if (event.type === "auxclick" && event.button !== 1) return;
    event.preventDefault();
    if (recording.current) return;
    setError("");
    const tab = window.open("about:blank", "_blank");
    if (!tab) { setError("Allow Vihar to open the game in a new tab and try again."); return; }
    tab.opener = null;
    recording.current = true;
    try {
      // Some discovery pages defer Firebase until the first account action.
      const [{ getFirebase }, { accountIdAction }, { recordLaunch, rememberGuestLaunch }] = await Promise.all([
        import("@/lib/firebase/client"), import("@/lib/vihar-id/client"), import("@/lib/community"),
      ]);
      const { auth } = getFirebase();
      await auth.authStateReady();
      const user = auth.currentUser;
      if (!user) {
        tab.location.replace(url);
        rememberGuestLaunch(id, "officialGames");
        window.dispatchEvent(new CustomEvent("vihar:game-opened", { detail: { gameId: id, source: "officialGames" } }));
        return;
      }
      const result = await accountIdAction("launch", { gameId: id, showPlayer: true }, user.uid);
      tab.location.replace(result.url);
      void recordLaunch(id, user.uid, "officialGames")
        .catch(() => setError("The game opened, but its activity record could not be saved."));
    } catch {
      tab.location.replace(url);
      setError("The game opened as a guest because your Vihar ID could not connect.");
    } finally { recording.current = false; }
  }
  if (!game || game.status !== "playable") return null;
  if (game.collection === "quick-play") return <Link href={`/games/${game.slug}`} className={className} aria-label={ariaLabel}>{children}</Link>;
  return <><a href={game.playUrl} target="_blank" rel="noopener noreferrer" className={className} aria-label={ariaLabel} onClick={(event) => void launched(event, game.playUrl)} onAuxClick={(event) => void launched(event, game.playUrl)}>{children}</a>{error && <span role="alert" className="account-error">{error}</span>}</>;
}
