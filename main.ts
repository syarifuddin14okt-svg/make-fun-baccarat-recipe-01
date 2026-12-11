// Draft 1: full shopping list, proportions, order, dilution, maceration,
// wearing/storage and safety, but 1,141 chars — over the 1,000 gate.
// Critique/revision 1: tightened supplier wording, removed repeated
// concentrate wording and kept the 103-drop / 26ml maths explicit (1,039,
// then 1,000 chars after further compression).
// Critique/revision 2: cut filler ("original", "supplier" before IFRA)
// without losing any required step or safety note, landing at 982 chars.
// Local revision 1: ambroxan/ethyl maltol are solids, so specified both as
// 10% dilutions (drops now reproducible) and added pipettes/vial (991).
// Local revision 2: fresh pipette per material, next-batch tweak for
// too-sweet/too-sharp results, and child-safe storage (997 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Ruby Amber — inspired-by, not the commercial formula: saffron over amber-balsam.
DIY perfumery: ambroxan & ethyl maltol, sugar-sweet (both 10% in alcohol), amberwood, ambergris sub, saffron/jasmine absolutes, fir balsam, cedarwood, oakmoss sub, perfumer alcohol, 30ml amber spray, pipettes, vial.
Drops (~0.05ml): ambroxan 30, amberwood 24, ambergris sub 8, saffron 6, jasmine 8, fir balsam 10, cedar 8, oakmoss sub 3, ethyl maltol 6 =103 (~5.2ml).
Mix in vial, fresh pipette each: ethyl maltol + ambroxan in 3ml alcohol; add oakmoss/cedar/fir base, then amberwood/ambergris heart, saffron/jasmine last. Rest 48h.
Dilute to 26ml with alcohol (~20% parfum). Macerate sealed/dark/cool 3-4 weeks, shake daily week 1, blotter weekly; ready when saffron softens, bite fades. Next batch: halve ethyl maltol if too sweet, +2 fir if sharp.
Wear 1-2 sprays, pulse points, no rubbing; store upright/dark/cool, from children. Patch-test; avoid eyes/broken skin; obey IFRA limits (oakmoss/jasmine); flammable.`;

if (entry.length < 1 || entry.length > 1000 || entry.trim().length === 0) {
  throw new Error(`Invalid entry length: ${entry.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${join(outputDir, "entry.txt")}`);
