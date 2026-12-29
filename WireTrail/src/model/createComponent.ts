import type { ComponentType, ElectricalComponent } from "../types/ElectricalComponent";

export function createComponent(
    type: ComponentType,
    id: number,
    x: number,
    y: number,
): ElectricalComponent {
    switch (type) {
        case "battery":
            return { id, type, x, y, reverse: false };
        case "fuse":
            return { id, type, x, y, amperage: 10 };
    }
}
