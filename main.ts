// Describe Your Cat in One Line — make.fun entry
// Writes a single line (<=200 chars) describing one unmistakable cat.
const fs = require("fs");

const line =
  "Milo, my grey tabby with one torn ear, drags my phone charger off the nightstand at 4:12 every morning, drops it in his water bowl, then stares at me like I am the one who drowned it — and waits.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n", "utf8");
