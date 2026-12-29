import type { BaseComponentInstance } from "./BaseComponentInstance";

export interface BatteryInstance extends BaseComponentInstance {
    type: "battery";
    reverse: boolean;
}
