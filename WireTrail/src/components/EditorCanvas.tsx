import Battery from "./electrical/Battery";
import type { BatteryInstance } from "../types/BatteryInstance";

interface EditorCanvasProps {
    batteries: BatteryInstance[];
}

export default function EditorCanvas({ batteries }: EditorCanvasProps) {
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
            </svg>
        </div>
    );
}
