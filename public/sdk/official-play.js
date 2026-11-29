import { createViharId } from "./vihar-id.js?public-handle=1";

/** Connect a standalone VIHAR Original opened with a one-use launch ticket. */
export async function connectOfficialPlay(gameId) {
  const id = createViharId({ gameId });
  if (!await id.resumeLaunch()) return null;
  let started = false;
  let queue = Promise.resolve();
  return {
    username: id.getPlayerHandle(),
    update(inRound, playing) {
      queue = queue.then(async () => {
        if (inRound && playing && !started) {
          await id.startSession();
          started = true;
        }
        if (started) id.setPlaying(inRound && playing);
        if (started && !inRound) {
          await id.stopSession();
          started = false;
        }
      }).catch(() => { /* Gameplay remains available during an activity outage. */ });
    },
  };
}
