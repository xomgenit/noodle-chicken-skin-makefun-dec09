// One sentence, one upgrade: last-second chicken-skin crackling.
import { mkdirSync, writeFileSync } from "node:fs";

const topping =
  "Crumble a handful of crisp rotisserie-chicken skin over the steaming bowl at the last second,";
const contrast =
  "so its salty shatter crackles against silky noodles and glosses the broth with gold.";

const entry = `${topping} ${contrast}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
