import Battery from "./electrical/Battery";
import type { BatteryInstance } from "../types/BatteryInstance";
import Fuse from "./electrical/Fuse";
import { FuseInstance } from "../types/FuseInstance";

interface EditorCanvasProps {
    batteries: BatteryInstance[];
    fuses: FuseInstance[];
}

export default function EditorCanvas({ batteries, fuses }: EditorCanvasProps) {
    return (
        <div className="editor-canvas">
            <svg width="100%" height="100%" viewBox="0 0 800 600">
                {batteries.map(battery => (
                    <Battery
                        key={battery.id}
                        x={battery.x}
                        y={battery.y}
                        reverse={battery.reverse}
                    />
                ))}
                
                {fuses.map(fuses => (
                    <Fuse
                        key={fuses.id}
                        x={fuses.x}
                        y={fuses.y}
                        value={fuses.value}
                    />
                ))}
            </svg>
        </div>
    );
}
