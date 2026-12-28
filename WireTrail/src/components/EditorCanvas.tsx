import Battery from "./electrical/Battery";
import { useState } from "react";

let currentId: number = 4;

interface BatteryInstance {
    id: number;
    x: number;
    y: number;
    reverse: boolean;
}

const  initialBatteries: BatteryInstance[] = [
    {id: 1, x: 10, y: 10, reverse: false },
    {id: 2, x: 120, y: 10, reverse: true },
    {id: 3, x: 230, y: 10, reverse: false },
];





export default function EditorCanvas() {
const [batteries, setBatteries] = useState<BatteryInstance[]>(initialBatteries);

    function addBattery() {
        const lastX = (batteries[batteries.length - 1]?.x ?? 0) + 110;
        const lastRev = batteries[batteries.length - 1]!.reverse;  
        
        const newBattery : BatteryInstance = {
            id: currentId,
            x: lastX,
            y: 10,
            reverse:lastRev
        }

        currentId++;
        setBatteries(previous => [...previous, newBattery]);
    }

    return (
        <div className="editor-canvas">
            <button onClick={() => addBattery()} >Add battery</button>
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
    )
}