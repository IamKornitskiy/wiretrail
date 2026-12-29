import type { BatteryInstance } from "./BatteryInstance";
import type { FuseInstance } from "./FuseInstance";

// Add more instance types here as they migrate to the shared model.
export type ElectricalComponent = BatteryInstance | FuseInstance;

export type ComponentType = ElectricalComponent["type"];
