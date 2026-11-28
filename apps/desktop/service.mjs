// @ts-check
import node from "@prisma/composer/node";
import { compute } from "@prisma/composer-prisma-cloud";

export default compute({
  name: "dsh-desktop",
  deps: {},
  build: node({ module: import.meta.url, dir: "scripts", entry: "dev.ts", dependencies: "external" }),
});
