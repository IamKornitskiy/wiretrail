import type { BatteryInstance } from "./BatteryInstance";

// Add more instance types here as they migrate to the shared model.
export type ElectricalComponent = BatteryInstance;

export type ComponentType = ElectricalComponent["type"];
