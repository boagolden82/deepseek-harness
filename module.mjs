// @ts-check
import { appRoot } from "@prisma/composer";
import dshDesktopService from "./apps/desktop/service.mjs";

export default appRoot("dsh", ({ provision }) => {
  provision(dshDesktopService, { id: "dshdesktop" });
});
