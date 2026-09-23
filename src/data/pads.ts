import { pads1 } from "./pads1";
import { pads2 } from "./pads2";
import type { Pad } from "./pads1";

export type { Pad };
export const pads: Pad[] = [...pads1, ...pads2];
