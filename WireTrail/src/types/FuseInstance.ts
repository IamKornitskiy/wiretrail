import type { BaseComponentInstance } from "./BaseComponentInstance";

export interface FuseInstance extends BaseComponentInstance {
    type: "fuse"
    amperage: number;
}
