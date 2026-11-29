"use client";

import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { useAuth } from "./account/auth-provider";
import Link from "./site-link";
import { getFirebase } from "@/lib/firebase/client";
import { playTime } from "@/lib/account/model";
import styles from "./game-player-status.module.css";

export function GamePlayerStatus({ gameId }: { gameId: string }) {
  const { user, profile, loading } = useAuth();
  if (loading) return null;
  return <div className={styles.player}>
    {user ? <>
      <span>{profile ? <>Playing as <strong>@{profile.username}</strong></> : "Playing with your Vihar ID"}</span>
      <PlayerActivity key={user.uid + gameId} uid={user.uid} gameId={gameId} />
    </> : <span>Playing as a guest. <Link href={`/login?next=${encodeURIComponent(`/games/${gameId}`)}`}>Sign in to record your play.</Link></span>}
  </div>;
}

function PlayerActivity({ uid, gameId }: { uid: string; gameId: string }) {
  const [activity, setActivity] = useState("");
  useEffect(() => onSnapshot(doc(getFirebase().db, "players", uid, "gameStats", gameId), (snap) => {
    const data = snap.data();
    if (!data?.sessions) { setActivity(""); return; }
    const time = data.playMilliseconds > 0 && data.playMilliseconds < 60_000 ? "under 1m" : playTime(data.playMilliseconds / 1000);
    setActivity(`${data.sessions} ${data.sessions === 1 ? "session" : "sessions"} · ${time} played`);
  }, () => setActivity("")), [uid, gameId]);
  return <Link href="/dashboard">{activity || "View my play activity"}</Link>;
}
