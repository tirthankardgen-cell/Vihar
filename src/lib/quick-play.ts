import type { GameCategory } from "./game-categories";

// Confirmed by the owner and /api/games on 9 November 2026. Paths below are
// explicit entries from that manifest, not slugs inferred from display names.
export const quickPlayOrigin = "https://games.vihar.online";
const november29Release = {
  status: "playable",
  verifiedAt: "2026-11-29T03:23:35+05:30",
  devices: ["Desktop", "Tablet", "Phone"],
} as const;
export const quickPlayUpdated = "2026-11-30T00:00:00+05:30";
export const quickPlayModes = {
  solo: "Solo",
  computer: "Vs computer",
  practice: "Practice",
  "pass-and-play": "Pass & Play",
  online: "Online Rooms",
} as const;

export type QuickPlayMode = keyof typeof quickPlayModes;
export type QuickPlayRelease =
  | { status: "upcoming" }
  | {
      status: "playable";
      // Change a release only after checking the deployed game, bridge, SDK,
      // device support and modes. A resolving coming-soon URL is not a release.
      verifiedAt: string;
      modes: readonly QuickPlayMode[];
      devices: readonly ("Desktop" | "Tablet" | "Phone")[];
      controls: string;
    };

export type QuickPlayGame = {
  id: string;
  title: string;
  description: string;
  about: string;
  genre: "Board & Table" | "Puzzles & Quick Play" | "Arcade";
  categories: readonly GameCategory[];
  tags: readonly string[];
  source: "officialGames";
  collection: "quick-play";
  embedUrl: string;
  allowedOrigin: typeof quickPlayOrigin;
  artwork: string;
  artworkAlt: string;
  artworkLabel: "Game illustration" | "Game screenshot";
  visual: { theme: "courtyard" | "pool" | "cloth" | "toybox" | "keepsakes" | "desktop" | "garden" | "folk" | "journal" | "notebook" | "airmail" | "silk" | "rain" | "desert" | "lantern" | "ceramic" | "optical" | "market" | "brass" | "riverstone" | "chalk" | "celestial"; name: string; description: string; hindi?: string };
  screenshot?: { src: string; alt: string; caption: string };
  instructions: readonly string[];
  faqs?: readonly { question: string; answer: string }[];
  tip: string;
  release: QuickPlayRelease;
};

type Entry = Omit<QuickPlayGame, "source" | "collection" | "allowedOrigin" | "artwork" | "artworkLabel" | "visual" | "release"> & { artwork?: string; artworkLabel?: QuickPlayGame["artworkLabel"]; release?: QuickPlayRelease };
const visuals: Record<string, QuickPlayGame["visual"]> = {
  paperwing: { theme: "airmail", name: "Airmail Atelier", description: "Letter paper, navy folds and postal coral. An original paper swallow flies through a quiet faded-blue sky." },
  "silk-trail": { theme: "silk", name: "Silk Garden", description: "A parchment silk panel, mulberry-green stitches and copper-stemmed leaves. A little garden, one turn at a time." },
  "monsoon-blocks": { theme: "rain", name: "Rain Window", description: "Flat patterned glass swatches in slate, rain blue, sea glass, plum and amber. A quiet window into a falling-block puzzle." },
  "dune-dash": { theme: "desert", name: "Desert Field Notes", description: "Sand paper, a rust fox and hand-cut sandstone silhouettes. A clear horizon from an illustrated field guide." },
  "lantern-logic": { theme: "lantern", name: "Lantern Workshop", description: "Rice paper, plum clues and flat amber squares. A hidden stencil comes into view in a quiet lantern workshop." },
  "mosaic-shift": { theme: "ceramic", name: "Ceramic Studio", description: "Cobalt borders, cream numbered tiles and original ceramic motifs. A small studio study waiting to be restored." },
  "prism-paths": { theme: "optical", name: "Optical Print Room", description: "Drafting paper, graphite mirrors and amber and blue beams. A crisp optical diagram with room to think." },
  "crate-courtyard": { theme: "market", name: "Morning Market", description: "Limestone floor joints, indigo walls and rust crates with produce stamps. An overhead delivery puzzle in the morning market." },
  "tide-turn": { theme: "brass", name: "Brass Water Study", description: "Matte brass vessels, umber outlines and crisp teal waterlines. A measuring study on warm ivory paper." },
  "pebble-solitaire": { theme: "riverstone", name: "Riverstone Tray", description: "A flat cross-shaped tray, engraved river pebbles and reed-green margins. Thirty-three holes for a patient plan." },
  "rangoli-loops": { theme: "chalk", name: "Chalk Threshold", description: "Limestone paper, aubergine clues and a crisp chalk loop. Rangoli motifs sit quietly outside the logical grid." },
  "orbit-breaker": { theme: "celestial", name: "Celestial Instrument", description: "Midnight ink, aged-gold instruments and flat celestial glyphs. A small comet crosses a quiet star chart." },
  billiards: { theme: "pool", name: "Vintage Pool Club", description: "Deep green felt, numbered balls and quiet club lettering. A clear view of every angle." },
  carrom: { theme: "courtyard", name: "The Veranda Club", hindi: "कैरम", description: "The game's evening veranda: deep teal walls, warm brass, a wooden board and the shared red queen. The click of a coin. The comfort of good company." },
  checkers: { theme: "cloth", name: "Block Print Cloth", description: "Indigo and cream squares on a block-print cloth, with terracotta counters and printed crowns." },
  chess: { theme: "courtyard", name: "Indian Courtyard", hindi: "शतरंज", description: "Cream and deep-teal squares, familiar chess silhouettes and the warmth of a neighbourhood courtyard." },
  "connect-four": { theme: "toybox", name: "Retro Toybox", description: "A muted blue frame, coral and mustard discs, and a little childhood colour on warm cream." },
  ludo: { theme: "courtyard", name: "Indian Courtyard", hindi: "लूडो", description: "A cotton-ground board with terracotta, neem, saffron and indigo tokens. Four colours, four familiar paths home." },
  "memory-match": { theme: "keepsakes", name: "Illustrated Keepsakes", description: "Mangoes, kites, chai and everyday treasures. Friendly picture cards with one shared printed back." },
  minesweeper: { theme: "desktop", name: "Retro Desktop", description: "A charcoal surround, flat grey cells and teal flags. Familiar number clues, clearly printed." },
  reversi: { theme: "garden", name: "Quiet Garden", description: "Sage squares, charcoal and ivory discs, and a small leaf at the margin. Space to think." },
  "snakes-and-ladders": { theme: "folk", name: "Folk Art Journey", description: "Warm paper, bamboo ladders and friendly folk-art snakes along the numbered journey to 100." },
  sudoku: { theme: "journal", name: "Puzzle Journal", description: "Graphite clues, blue entries and small pencil notes. A carefully ruled page for a little order." },
  "tic-tac-toe": { theme: "notebook", name: "Notebook Doodles", description: "Blue crosses, red loops and four uneven pen lines. A quiet ruled notebook, ready for another round." },
};
const entries: readonly Entry[] = [
  {
    id: "paperwing", title: "Paperwing", genre: "Arcade", categories: ["arcade", "solo"], tags: ["Flight", "Obstacle course"],
    embedUrl: "https://games.vihar.online/paperwing/play",
    description: "A little paper. A lot of sky. Tap your folded swallow through the airmail openings.",
    about: "Find a flying rhythm with an original paper swallow. Play opens straight into a fresh flight; click Paperwing to choose Standard or Practice. Practice offers wider openings and a gentler speed rise. Each passed gate earns one point, while moving shutters and wax-seal hazards bring new challenges as the sky gets quicker. A collision ends the flight. Personal records and paused flights save on this device when browser storage is available. No download or account is required.",
    artworkAlt: "Original folded paper swallow on a faded-blue airmail postcard with navy fold lines, coral postal edging and a gold stamp",
    instructions: ["Play starts a fresh flight immediately. Click Paperwing to choose Standard or Practice, then Start flight. Saved unfinished flights return paused.", "Tap the sky or press Space, Up or W to flap. Each new press gives one flap; holding a key does not keep flapping.", "Fly through the openings and around the wax seals. Each gate passed earns one point; hitting a panel, seal or sky boundary ends the run. Speed rises gradually, and later gates include moving shutters.", "Pause with the pause control. Resume after the three-count countdown, retry a finished run, or return to mode selection. Standard and Practice keep separate personal bests."],
    tip: "Short, deliberate taps keep your flight steadier than a burst of frantic flaps.",
    release: { status: "playable", verifiedAt: "2026-11-14T16:10:00.000Z", modes: ["solo"], devices: ["Desktop", "Tablet", "Phone"], controls: "Tap or click the sky, or press Space, Up or W to flap. Choose Standard or Practice. Pause and resume with the game controls; hidden tabs pause the flight. Exit to Vihar returns to this page. Saved flights and personal bests stay on this device when storage is available." },
  },
  {
    id: "silk-trail", title: "Silk Trail", genre: "Arcade", categories: ["arcade", "solo"], tags: ["Snake", "Grid movement"],
    embedUrl: "https://games.vihar.online/silk-trail/play",
    description: "Guide a stitched garden snake. Gather leaves and leave yourself room to turn.",
    about: "A classic growing-snake challenge woven into a Silk Garden. Choose Calm, Flow or Swift and guide a mulberry-green snake around a 20 × 20 panel. Each leaf earns one point and lengthens your trail; the walls and your own body end the run. Start and Resume use a three-count countdown. Optional device saves return paused and keep a separate personal best for each pace. Sound effects and original music have independent controls. No account or download is required.",
    artworkAlt: "Mulberry-green stitched snake and a copper leaf on a parchment grid with a woven silk border",
    instructions: ["Choose Calm, Flow or Swift, then Enter the garden and Start. After the three-count countdown, the snake moves at a fixed 5, 8 or 11 cells per second.", "Use arrow keys, WASD, the labelled direction pad or a clear swipe inside the garden to turn. The snake cannot reverse directly. Gather leaves to grow by one cell and earn one point each.", "Avoid the solid walls and your occupied trail; the garden does not wrap. A collision ends the run. Fill all 400 cells to complete the garden.", "Space, Escape or Pause freezes movement and active time. Resume uses another countdown. Unfinished gardens restore paused on this device when storage is available; each pace keeps its own best. Use Exit to Vihar to return here."],
    tip: "Keep an open route around your own trail.",
    release: {
      status: "playable", verifiedAt: "2026-11-15T06:22:08.558Z",
      modes: ["solo"], devices: ["Desktop", "Tablet", "Phone"],
      controls: "Choose Calm, Flow or Swift. Turn with arrow keys, WASD, the labelled direction pad or swipes within the garden. Space, Escape or Pause pauses; Start and Resume use a three-count countdown. Larger garden expands the board. Sound and music have separate switches. Optional device saves restore paused. Exit to Vihar returns to this page.",
    },
  },
  {
    id: "monsoon-blocks", title: "Monsoon Blocks", genre: "Arcade", categories: ["arcade", "solo"], tags: ["Falling blocks", "Line clearing"],
    embedUrl: "https://games.vihar.online/monsoon-blocks/play",
    description: "Arrange falling glass swatches. Clear a row and make room for the next shape.",
    about: "Seven patterned falling shapes meet a Rain Window with ten columns and twenty rows. Choose Standard or the slower Practice preset, fit the glass swatches into complete rows, and plan with three upcoming shapes and a hold slot. Row clears raise your score and gradually increase the pace. A blocked spawn or a shape locking above the window ends the run. Optional device saves return paused and keep separate mode records. Glass sounds and original music have independent controls. No account or download is required.",
    artworkAlt: "Flat rain-window grid with blue, sea-glass, plum and amber block swatches and thin mullion lines",
    instructions: ["Choose Standard or Practice and start a window. Practice gives each gravity step twice as much time, with the same scoring and controls.", "Left and Right move a shape. Down soft-drops, Up or X rotates clockwise, Space hard-drops and locks, and C holds a shape once before it locks. Use the labelled controls on touch screens.", "Fill complete rows to clear them. Clearing one, two, three or four rows earns 100, 300, 500 or 800 points times the current level; every ten total rows raises the level. Watch the next three shapes and keep space near the top.", "Escape or Pause freezes the window and active time; Resume continues after a three-count countdown. Unfinished windows restore paused with their hold and preview intact when device storage is available. Restart asks before replacing progress. Use Exit to Vihar to return here."],
    tip: "A level stack leaves more options for the next shape.",
    release: {
      status: "playable", verifiedAt: "2026-11-15T06:22:08.558Z",
      modes: ["solo"], devices: ["Desktop", "Tablet", "Phone"],
      controls: "Choose Standard or Practice. Left/Right moves; Down soft-drops; Up or X rotates; Space hard-drops; C holds. Touch players use the labelled movement, rotate, drop and hold controls. Escape or Pause freezes play; Resume uses a three-count countdown. Sound and music have separate switches. Optional device saves restore paused. Exit to Vihar returns to this page.",
    },
  },
  {
    id: "dune-dash", title: "Dune Dash", genre: "Arcade", categories: ["arcade", "solo"], tags: ["Endless runner", "Jump and duck"],
    embedUrl: "https://games.vihar.online/dune-dash/play",
    description: "Run the desert horizon. Help a little fox jump and duck past the next obstacle.",
    about: "An original rust fox runs across a sand-paper field guide. Jump hand-cut sandstone and duck beneath ink swifts, with the full horizon visible on every screen. Endless gradually gets faster; Practice keeps a gentler, fixed pace. One collision ends the run, and distance sets the score. Optional device saves restore paused, and each mode keeps its own local best when browser storage is available. Music and sound effects have separate controls and start off. No account or download is required.",
    artworkAlt: "Rust fox with a cream-tipped tail running past sandstone silhouettes on a flat sand-paper field-guide horizon",
    instructions: ["Choose Endless or Practice and pack your field notes. Press Space or Start run to begin; Endless gets faster over time, while Practice stays at a gentler pace.", "Press Space, Up or W, tap the horizon, or use Jump to clear sandstone. Each new press gives one grounded jump; holding a key does not repeat it.", "Hold Down, S or the separate Duck control to pass beneath low birds. Release to stand. Duck works only on the ground, and jumping from Duck first stands the fox.", "Escape or Pause freezes the run; Resume continues after a three-count countdown. One collision ends the journey. Press Space or Try again to replay the same mode with a fresh horizon. Use Exit to Vihar to return here. Music and effects are optional and stop while paused."],
    tip: "Watch the approach distance and keep your next action deliberate.",
    release: {
      status: "playable", verifiedAt: "2026-11-14T18:57:14.000Z",
      modes: ["solo"], devices: ["Desktop", "Tablet", "Phone"],
      controls: "Choose Endless or Practice. Space starts, jumps and replays; Up or W also jumps. Tap the horizon or use Jump. Hold Down, S or Duck while grounded to duck. Escape or Pause freezes the run; Resume uses a three-count countdown. Music and sound effects have separate optional controls, start off and stop on pause or Exit. Device saves restore paused and keep separate mode records. Exit to Vihar returns to this page.",
    },
  },
  {
    id: "lantern-logic", title: "Lantern Logic", genre: "Puzzles & Quick Play", categories: ["puzzles", "solo"], tags: ["Nonogram", "Picture logic"],
    embedUrl: "https://games.vihar.online/lantern-logic/play",
    description: "Read the row and column clues. Light a hidden picture, one square at a time.",
    about: "A picture-logic puzzle on rice paper. Row and column clues describe groups of filled cells. Classify every square on a 5 × 5, 10 × 10 or 15 × 15 grid to reveal the stencil on a lantern.",
    artworkAlt: "Plum-lined rice-paper stencil grid with amber cells, number clues and lantern tassels outside the grid",
    instructions: ["Read each clue as a run of filled cells in that row or column.", "Keep separate runs apart with at least one empty cell.", "Mark filled and empty cells until all row and column clues agree."],
    tip: "Start with long runs that have little room to move.",
    release: { ...november29Release, modes: ["solo"], controls: "Choose Lit, Empty or Erase, then tap a cell or drag across the grid. Arrow keys move focus, Space lights a cell, X marks it empty and Delete clears it." },
  },
  {
    id: "mosaic-shift", title: "Mosaic Shift", genre: "Puzzles & Quick Play", categories: ["puzzles", "solo"], tags: ["Sliding tiles", "Number puzzle"],
    embedUrl: "https://games.vihar.online/mosaic-shift/play",
    description: "Slide numbered ceramic tiles into place and restore a miniature mosaic.",
    about: "A sliding-tile puzzle from an imagined ceramic studio. Choose a 3 × 3 Miniature, 4 × 4 Studio or 5 × 5 Wall panel. Slide neighbours into the empty square until the tiles read in order and the gap sits at the bottom right.",
    artworkAlt: "Cream numbered ceramic tiles with cobalt borders, teal and terracotta floral motifs, and one dashed empty square",
    instructions: ["Slide a tile next to the empty square into that space.", "Keep rearranging the tiles until the numbered pattern is in order.", "Use the empty space to move groups of tiles without losing completed sections."],
    tip: "Work on one row at a time while keeping room to manoeuvre.",
    release: { ...november29Release, modes: ["solo"], controls: "Tap or click a tile beside the gap to slide it. Arrow keys move focus and Enter or Space slides the focused tile. Reference shows the finished mosaic." },
  },
  {
    id: "prism-paths", title: "Prism Paths", genre: "Puzzles & Quick Play", categories: ["puzzles", "solo"], tags: ["Mirrors", "Light paths"],
    embedUrl: "https://games.vihar.online/prism-paths/play",
    description: "Turn mirrored tiles and guide a beam of light to every matching receiver.",
    about: "An optical puzzle drawn as a clean instrument diagram. Rotate mirrors to route labelled beams around walls and into their matching receivers. Choose First light, Study or Spectrum.",
    artworkAlt: "Graphite optical grid on drafting paper with slash mirrors, labelled receivers and amber and dashed blue beam paths",
    instructions: ["Trace each labelled beam from its emitter.", "Turn mirrors to redirect the beam around blocked cells.", "Light every matching receiver to complete the diagram."],
    tip: "Trace backwards from a receiver to find a useful mirror position.",
    release: { ...november29Release, modes: ["solo"], controls: "Tap or click a mirror to turn it and see where the beam goes. On the board, use the arrow keys to focus a mirror and Enter or Space to turn it." },
  },
  {
    id: "crate-courtyard", title: "Crate Courtyard", genre: "Puzzles & Quick Play", categories: ["puzzles", "solo"], tags: ["Sokoban", "Box pushing"],
    embedUrl: "https://games.vihar.online/crate-courtyard/play",
    description: "Push market crates onto their chalk marks. Think ahead; crates cannot be pulled.",
    about: "A top-down delivery puzzle in a quiet morning market. Guide the keeper and push crates onto their targets without trapping them in a corner. Choose Delivery, Market or Courtyard.",
    artworkAlt: "Flat limestone market map with indigo walls, rust produce crates, chalk targets and a small keeper symbol",
    instructions: ["Walk the keeper through open floor cells.", "Push a crate into the empty square beyond it; crates cannot be pulled.", "Place every crate on a target to finish the delivery."],
    tip: "Keep crates away from corners unless a target is there.",
    release: { ...november29Release, modes: ["solo"], controls: "Use the direction buttons, arrow keys or WASD to move one step. Step toward a crate to push it into a free square. Undo lets you take back a push." },
  },
  {
    id: "tide-turn", title: "Tide Turn", genre: "Puzzles & Quick Play", categories: ["puzzles", "solo"], tags: ["Water pouring", "Logic"],
    embedUrl: "https://games.vihar.online/tide-turn/play",
    description: "Fill, pour and empty brass vessels until their water matches the exact target.",
    about: "A measuring puzzle using labelled brass vessels. Fill a vessel, empty it or pour until the source empties or the destination fills. Find the sequence that matches every target volume.",
    artworkAlt: "Flat outlined brass measuring vessels with litre labels, fine ticks, target notches and crisp teal waterlines on ivory paper",
    instructions: ["Read each vessel's capacity, current volume and target volume.", "Fill or empty a vessel, or pour into another until the source is empty or the destination is full.", "Match the complete set of target volumes to finish."],
    tip: "The difference between two capacities can create a useful remainder.",
    release: { ...november29Release, modes: ["solo"], controls: "Use a vessel’s Fill or Empty button to change its level. To transfer water, select the source, choose the destination and confirm the pour." },
  },
  {
    id: "pebble-solitaire", title: "Pebble Solitaire", genre: "Puzzles & Quick Play", categories: ["puzzles", "solo"], tags: ["Peg solitaire", "Jump puzzle"],
    embedUrl: "https://games.vihar.online/pebble-solitaire/play",
    description: "Jump one river pebble over another. Finish with a single stone in the centre.",
    about: "English peg solitaire imagined as a flat riverstone tray. Start with First stones or River study, or take on the full 33-hole Classic cross. Each horizontal or vertical jump removes a pebble.",
    artworkAlt: "Cross-shaped riverstone tray with 33 circular holes, dark engraved pebbles, an empty centre ring and reed strokes in the margins",
    instructions: ["Jump a pebble over an adjacent pebble into the empty hole beyond.", "Remove the jumped pebble. Moves are horizontal or vertical, never diagonal.", "Keep jumping until just one pebble remains in the centre."],
    tip: "Plan how the outer arms will feed stones back towards the centre.",
    release: { ...november29Release, modes: ["solo"], controls: "Select a pebble, then a marked empty hole two spaces away. Use touch, a mouse, or the arrow keys and Enter on the board. Undo lets you try a different jump." },
  },
  {
    id: "rangoli-loops", title: "Rangoli Loops", genre: "Puzzles & Quick Play", categories: ["puzzles", "solo"], tags: ["Loop drawing", "Number clues"],
    embedUrl: "https://games.vihar.online/rangoli-loops/play",
    description: "Follow numbered clues and draw one unbroken loop around a rangoli grid.",
    about: "A loop-drawing logic puzzle on limestone paper. Clues count the surrounding drawn edges. Join them into one closed loop without branches, from a Doorstep puzzle to a Festival pattern.",
    artworkAlt: "Aubergine dotted clue grid and a dark chalk loop on limestone paper with rose and saffron rangoli corner motifs",
    instructions: ["Each number tells you how many of that cell's four edges belong to the loop.", "Draw edges and cross out edges you know are unused.", "Satisfy every clue with one closed loop, without branches or crossings."],
    tip: "A zero rules out all four edges around its cell.",
    release: { ...november29Release, modes: ["solo"], controls: "Tap an edge to cycle through its marks, or choose Line, Cross or Erase and mark the edges you want. Check highlights contradictions in your drawing." },
  },
  {
    id: "orbit-breaker", title: "Orbit Breaker", genre: "Arcade", categories: ["arcade", "solo"], tags: ["Brick breaker", "Paddle"],
    embedUrl: "https://games.vihar.online/orbit-breaker/play",
    description: "Keep a comet in play with your paddle and clear a field of celestial tiles.",
    about: "A brick-breaking challenge drawn as a celestial instrument. Guide an aged-gold paddle, return the comet and clear glyph tiles across five star charts. Choose Standard or Practice.",
    artworkAlt: "Flat midnight star chart with celestial glyph panels, explicit durability pips, a slim gold paddle and a cream comet",
    instructions: ["Move the paddle to return the comet into the tile field.", "Break the tiles; durability marks show which need another hit.", "Keep the comet in play and clear the stage before running out of lives."],
    tip: "Use different paddle positions to change the comet's next angle.",
    release: { ...november29Release, modes: ["solo"], controls: "Use Launch comet or Space to serve. Steer the paddle with Left and Right, A and D, or by dragging in the control strip below the chart." },
  },
  {
    id: "billiards", title: "Billiards", genre: "Board & Table", categories: ["board-table", "simulation"], tags: ["Pool", "Cue sports"],
    embedUrl: "https://games.vihar.online/billiards/play",
    description: "Find the angle. Set up the next shot. Make every pocket count.",
    about: "A game of touch, angles and a little patience. Billiards brings the familiar rhythm of the pool table to Quick Play, where a careful shot can leave you perfectly placed for the next one.",
    artworkAlt: "Flat illustration of a green pool table, cue and coloured billiard balls",
    instructions: ["Use the cue ball to pocket the object balls.", "In 8-ball, clear your assigned group of solids or stripes before the 8-ball.", "Watch where the cue ball will finish, and follow the game's foul and turn rules."],
    tip: "A softer, well-placed shot can be more useful than a powerful one.",
    release: { ...november29Release, modes: ["computer", "practice", "pass-and-play"], controls: "Aim on the table or use the Aim slider. Set Power, then choose Take shot. In a competitive rack, clear your group and select the called pocket before shooting the 8-ball." },
  },
  {
    id: "carrom", title: "Carrom", genre: "Board & Table", categories: ["board-table"], tags: ["Disc flicking", "Tabletop"],
    artwork: "/images/quick-play/styles/carrom-veranda-club.webp",
    embedUrl: "https://games.vihar.online/carrom/play",
    description: "Play Carrom free in your browser. Choose a computer challenge, practise your aim or share the board with a friend.",
    about: "Pull up a chair at the Veranda Club. Choose Easy, Medium or Hard against Ravi, share a device with a friend, or find your aim in Practice. Slide the striker, pull back and release to shoot. Competitive boards use singles house rules: pocket your nine coins and cover the queen before clearing your last coin. Settled boards save on this device when storage is available; online rooms are coming soon.",
    artworkAlt: "Carrom's original wooden board, cream and dark coins, red queen and brass striker in the game's deep-teal evening Veranda Club",
    instructions: ["Slide the striker along your baseline, pull backward to aim and set power, then release to shoot. Board options also offers keyboard controls and Confirm shot.", "Pocketing an own coin in a legal shot earns another turn. An empty shot or an opponent's coin passes the turn; Pass & Play waits for the next player to accept.", "After pocketing an own coin on an earlier shot, pocket the queen with an own coin or cover it on the next legal shot. Clear your nine coins after the queen is covered to win.", "Pocketing the striker or sending a piece out of bounds is a foul: your pocketed coins return, a penalty coin or debt applies, and the turn ends. Practice has no penalties or winner."],
    tip: "Use the cushions when a direct route to the pocket is blocked.",
    faqs: [
      { question: "Can I play Carrom for free without an account?", answer: "Yes. Carrom runs free inside Vihar in your browser, with no download or account required. Guest play is available; a signed-in launch can record activity and enable player reviews." },
      { question: "Which Carrom modes are available?", answer: "Play against the computer at Easy, Medium or Hard, practise on your own, or share one device with a friend in two-player Pass & Play. Private online rooms are coming soon." },
      { question: "How do I aim and shoot on a phone or computer?", answer: "Slide the striker along your baseline, pull backward to aim and set power, then release to shoot using touch or a mouse. Board options offers keyboard controls for position, aim and power, followed by Confirm shot." },
      { question: "Does Carrom save my board?", answer: "Settled boards save on this device when browser storage is available. Return to the game and choose Resume board. Reloading during a moving shot restores the previous settled board. If storage is blocked, you can keep playing in the current tab; cross-device cloud saves are not available." },
      { question: "How do I win and cover the queen?", answer: "Competitive singles boards use Vihar's casual house rules. After pocketing an own coin on an earlier legal shot, pocket the queen with an own coin or cover it on the next legal shot. Clear your nine coins after the queen is covered to win. Practice has no penalties or winner." },
    ],
    release: {
      status: "playable", verifiedAt: "2026-11-14T08:16:00.000Z",
      modes: ["computer", "practice", "pass-and-play"], devices: ["Desktop", "Tablet", "Phone"],
      controls: "Slide the striker, pull backward to aim and add power, then release to strike with a mouse or touch. Use Board options for keyboard position, aim and power controls, then Confirm shot. Choose a computer level, Practice or Pass & Play; pause, resume and return to Vihar at any time. Only settled boards save on this device.",
    },
  },
  {
    id: "checkers", title: "Checkers", genre: "Board & Table", categories: ["board-table"], tags: ["Strategy", "Draughts"],
    embedUrl: "https://games.vihar.online/checkers/play",
    description: "Take the diagonal. Spot the jump. Turn a small move into a big advantage.",
    about: "Easy to recognise and rewarding to think through. Checkers turns a board of simple pieces into a contest of timing, trades and carefully protected diagonals.",
    artworkAlt: "Indigo and cream eight-by-eight checkerboard with terracotta and ivory counters and a block-print cloth border",
    instructions: ["Move your pieces diagonally along the playable squares.", "Jump over opposing pieces to capture them, following the game's capture rules.", "Reach the far side to crown a king and aim to leave your opponent without a legal move."],
    tip: "Look for the second jump before committing to the first.",
    release: { ...november29Release, modes: ["computer", "pass-and-play"], controls: "Select a piece, then a marked destination. Use touch, a mouse, or the arrow keys and Enter. Captures are compulsory. Continue jumping with the same piece when another capture is available." },
  },
  {
    id: "chess", title: "Chess", genre: "Board & Table", categories: ["board-table"], tags: ["Strategy", "Checkmate"],
    artwork: "/images/quick-play/styles/chess-neem-courtyard.webp",
    embedUrl: "https://games.vihar.online/chess/play",
    description: "A quiet board. A clever plan. A new story with every move.",
    about: "Pull up a chair in a quiet Indian courtyard. Play Easy, Medium or Hard against Acharya Dev, your chess mentor, or share a device with a friend. Develop your pieces, protect your king and find the move that changes the whole position. Games are untimed and can be saved on this device.",
    artworkAlt: "Flat cream and deep-teal eight-by-eight chessboard in a terracotta courtyard with neem leaves, teal shutters and a woven charpoy",
    screenshot: { src: "/images/quick-play/chess-gameplay.webp", alt: "The playable Chess board with cream and dark pieces and Acharya Dev", caption: "The playable Chess board and Acharya Dev, your computer opponent." },
    instructions: ["Each kind of piece moves differently; White makes the first move.", "Develop your pieces and protect your king from check.", "Win by checkmating the opposing king: a check with no legal escape."],
    tip: "Before moving, check what your opponent is threatening.",
    release: {
      status: "playable", verifiedAt: "2026-11-09T16:02:02.362Z",
      modes: ["computer", "pass-and-play"], devices: ["Desktop", "Tablet", "Phone"],
      controls: "Tap or click a piece, then a marked legal destination. Use arrow keys and Enter on the board. Choose a computer level or Pass & Play; games are untimed. Pause, resume or save and leave at any time.",
    },
  },
  {
    id: "connect-four", title: "Connect Four", genre: "Board & Table", categories: ["board-table"], tags: ["Strategy", "Four in a row"],
    embedUrl: "https://games.vihar.online/connect-four/play",
    description: "Drop a disc. Build a line. Keep one eye on the next move.",
    about: "A small board with plenty of room for a surprise. Connect Four is a race to build your own line while noticing the one your opponent is quietly setting up.",
    artworkAlt: "Flat illustration of a Connect Four grid with gold and terracotta discs",
    instructions: ["Take turns dropping a disc into an open column.", "Discs fall to the lowest empty space in that column.", "Connect four of your discs horizontally, vertically or diagonally to win."],
    tip: "The centre columns give you more directions to build a line.",
    release: { ...november29Release, modes: ["computer", "pass-and-play"], controls: "Tap or click an open column to drop a disc, or use the arrow keys and Enter on the board. In Pass & Play, hand the device to the other player between turns." },
  },
  {
    id: "ludo", title: "Ludo", genre: "Board & Table", categories: ["board-table"], tags: ["Dice", "Token racing"],
    artwork: "/images/quick-play/styles/ludo-family-courtyard.webp",
    embedUrl: "https://games.vihar.online/ludo/play",
    description: "Roll, race and find your way home. Every token has a chance.",
    about: "A family favourite full of small decisions and sudden changes of fortune. Ludo mixes the luck of the die with choosing which token to move, protect or send into the chase.",
    artworkAlt: "Flat illustration of a four-colour Ludo board with tokens and a die",
    instructions: ["Roll a six to bring a token out of the yard.", "Choose an eligible token after each roll. Landing on an opponent outside a safe square sends their token back to the yard.", "Bring all four tokens home. Each needs an exact roll to finish."],
    tip: "Keeping more than one token moving gives you options on your next roll.",
    release: { ...november29Release, modes: ["computer", "pass-and-play"], controls: "Choose your seats, then use Roll die. When you have a choice, select the token on the board or use its numbered button. Two to four players can share one device." },
  },
  {
    id: "memory-match", title: "Memory Match", genre: "Puzzles & Quick Play", categories: ["puzzles", "cards", "solo"], tags: ["Cards", "Matching pairs"],
    embedUrl: "https://games.vihar.online/memory-match/play",
    description: "Turn two cards. Find a pair. See what a little attention can do.",
    about: "A gentle test of observation that grows more satisfying with each remembered pair. Memory Match invites you to slow down, notice the patterns and put a scattered board back together.",
    artworkAlt: "Flat illustration of patterned cards with matching sun and leaf symbols",
    instructions: ["Turn over two cards to reveal their pictures.", "Matching pictures stay revealed; remember the positions of cards that do not match.", "Keep finding pairs until the board is clear."],
    tip: "Give each picture a name to make its position easier to remember.",
    release: { ...november29Release, modes: ["solo", "pass-and-play"], controls: "Select two covered cards by touch or mouse, or use the arrow keys and Enter. Choose Easy, Medium or Hard. In Pass & Play, a match scores a point and earns another turn." },
  },
  {
    id: "minesweeper", title: "Minesweeper", genre: "Puzzles & Quick Play", categories: ["puzzles", "solo"], tags: ["Deduction", "Number clues"],
    embedUrl: "https://games.vihar.online/minesweeper/play",
    description: "Read the numbers. Follow the clues. Uncover a safe way through.",
    about: "A puzzle of deduction, one square at a time. Minesweeper asks you to connect the clues around each hidden space and decide what you know before taking another step.",
    artworkAlt: "Flat illustration of Minesweeper squares with number clues and small flags",
    instructions: ["Reveal squares to discover number clues.", "Each number counts the mines in the eight surrounding squares.", "Mark suspected mines and reveal every safe square to finish."],
    tip: "A flag records your guess; it does not confirm that a mine is there.",
    release: { ...november29Release, modes: ["solo"], controls: "Choose Reveal or Flag, then select a covered square. A right-click also toggles a flag. Use the arrow keys and Enter to play from the keyboard." },
  },
  {
    id: "reversi", title: "Reversi", genre: "Board & Table", categories: ["board-table"], tags: ["Strategy", "Disc flipping"],
    embedUrl: "https://games.vihar.online/reversi/play",
    description: "Frame a line. Flip the discs. Change the shape of the game.",
    about: "Every move can turn the board around. Reversi is a contest of position and patience, where having the most discs early is not always the strongest place to be.",
    artworkAlt: "Flat illustration of a green Reversi board with black and cream discs",
    instructions: ["Place a disc so that a line of opposing discs sits between it and one of your own.", "Flip all enclosed opposing discs along valid lines.", "When neither player can move, the player with more discs wins."],
    tip: "Corners cannot be flipped. Think carefully before giving one away.",
    release: { ...november29Release, modes: ["computer", "pass-and-play"], controls: "Select a marked legal square to place a disc and flip the enclosed line. Tap or click, or use the arrow keys and Enter. The turn passes automatically if a player has no legal move." },
  },
  {
    id: "snakes-and-ladders", title: "Snakes and Ladders", genre: "Board & Table", categories: ["board-table"], tags: ["Dice", "Race to 100"],
    embedUrl: "https://games.vihar.online/snakes-and-ladders/play",
    description: "A lucky climb. An unexpected slide. Keep rolling towards 100.",
    about: "A cheerful race where nobody stays ahead for long. Snakes and Ladders makes room for lucky rolls, dramatic tumbles and the pleasure of seeing what happens next.",
    artworkAlt: "Folk-art board numbered one to one hundred, with patterned snakes and bamboo ladders on warm paper",
    instructions: ["Roll the die to move forward. Any roll can bring you onto the board.", "Land at the foot of a ladder to climb, or on a snake's head to slide.", "Reach square 100 to win. If your roll would take you past it, stay where you are."],
    tip: "The next roll can change everything. Enjoy the journey to the top.",
    release: { ...november29Release, modes: ["computer", "pass-and-play"], controls: "Choose your seats and use Roll die on your turn. The board moves your token and follows any snake or ladder you land on. Two to four players can share one device." },
  },
  {
    id: "sudoku", title: "Sudoku", genre: "Puzzles & Quick Play", categories: ["puzzles", "solo"], tags: ["Number placement", "Logic"],
    embedUrl: "https://games.vihar.online/sudoku/play",
    description: "Nine numbers. One clear answer. Find a little order in the grid.",
    about: "A quiet Puzzle Journal with Easy, Medium and Hard solo puzzles. Every 9 × 9 puzzle has one solution and needs logic, not arithmetic. Keep fixed graphite clues, enter blue digits and use pencil notes to narrow the possibilities. Check marks incorrect entries without filling them; Hint fills one cell and labels the attempt as assisted. Pause hides the grid and stops active time. Unfinished puzzles return paused, and completed attempts keep separate assisted, unassisted and restarted records on this device when browser storage is available. No account or download is required.",
    artworkAlt: "Crisp nine-by-nine Sudoku journal grid with graphite clues, a blue entry and small grey pencil notes",
    instructions: ["Choose Easy, Medium or Hard and start a puzzle. Fill the empty squares with digits 1–9; fixed graphite clues cannot be edited.", "Every row, column and 3 × 3 box must contain each digit exactly once. Pencil notes do not count as final answers.", "Select a cell and use the keypad or number keys. Toggle Notes to add possibilities, Erase to clear, and Undo or Redo to revisit an edit. Check marks incorrect entries; Hint supplies one cell. Both count as assistance, even after Undo.", "Pause hides the grid, suspends input and stops the active timer. Returning from another tab or restoring a saved puzzle leaves it paused until you choose Resume. Finish the grid to record the attempt locally; restarting or replacing an unfinished puzzle asks for confirmation."],
    tip: "Look for a row, column or box with only a few empty squares.",
    release: {
      status: "playable", verifiedAt: "2026-11-14T17:52:14.545Z",
      modes: ["solo"], devices: ["Desktop", "Tablet", "Phone"],
      controls: "Choose Easy, Medium or Hard. Tap or click a cell and use the 1–9 keypad, or use arrow keys and number keys. N toggles Notes; Delete erases; Ctrl/⌘ Z undoes. Check and Hint label the attempt as assisted. Pause or Escape hides the grid and stops active time; Resume continues it. Use Larger grid on small screens. Optional device saves restore paused. Exit to Vihar returns to this page.",
    },
  },
  {
    id: "tic-tac-toe", title: "Tic-Tac-Toe", genre: "Board & Table", categories: ["board-table"], tags: ["Strategy", "Three in a row"],
    embedUrl: "https://games.vihar.online/tic-tac-toe/play",
    description: "A familiar doodle. A friendly challenge. Just one more round.",
    about: "A ruled notebook, nine squares and two familiar marks. Play an Easy, Medium or Hard computer, or pass the notebook to a friend on the same device. Choose your marks, block a line and try another round. The notebook keeps your session score and saves your last page on this device when browser storage is available.",
    artworkAlt: "Hand-drawn blue crosses and red circles on a lightly ruled cream notebook page",
    screenshot: { src: "/images/quick-play/tic-tac-toe-gameplay.webp", alt: "The playable Tic-Tac-Toe notebook with a blue cross and red circle", caption: "The playable notebook, with blue X and red O ink." },
    instructions: ["Take turns placing an X or an O in an empty square.", "Make a line of three of your marks across, down or diagonally.", "If all nine squares fill without a line, the round is a draw."],
    tip: "Watch for forks: two possible winning lines created by one move.",
    release: {
      status: "playable", verifiedAt: "2026-11-09T16:02:02.362Z",
      modes: ["computer", "pass-and-play"], devices: ["Desktop", "Tablet", "Phone"],
      controls: "Tap or click an empty square. Use arrow keys and Enter or Space on the board. Choose Easy, Medium or Hard computer play, or Pass & Play; accept the handover between turns. Pause and resume from the game menu.",
    },
  },
];

export const quickPlayGames: QuickPlayGame[] = entries.map<QuickPlayGame>((entry) => ({
  ...entry,
  source: "officialGames",
  collection: "quick-play",
  allowedOrigin: quickPlayOrigin,
  artwork: entry.artwork ?? `/images/quick-play/styles/${entry.id}.webp`,
  artworkLabel: entry.artworkLabel ?? "Game illustration",
  visual: visuals[entry.id],
  // Enable only individually verified releases from the separate games host.
  release: entry.release ?? { status: "upcoming" },
})).sort((a, b) => Number(b.release.status === "playable") - Number(a.release.status === "playable"));

export function getQuickPlayGame(id: string) {
  return quickPlayGames.find((game) => game.id === id);
}

export function releasedQuickPlayGames() {
  return quickPlayGames.filter((game) => game.release.status === "playable");
}

export function quickPlayLabels(game: QuickPlayGame) {
  return [...game.tags, ...(game.release.status === "playable" ? game.release.modes.map((mode) => quickPlayModes[mode]) : [])];
}
