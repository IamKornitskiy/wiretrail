import "./App.css";
import MenuBar from "./components/MenuBar";
import Toolbar from "./components/Toolbar";
import EditorCanvas from "./components/EditorCanvas";
import { useState } from "react";
import type { BatteryInstance } from "./types/BatteryInstance";
import type { FuseInstance } from "./types/FuseInstance";

const initialBatteries: BatteryInstance[] = [
];
const initialFuses: FuseInstance[] = [
]

function App() {
    const [batteries, setBatteries] = useState<BatteryInstance[]>(initialBatteries);
    const [fuses, setFuses] = useState<FuseInstance[]>(initialFuses);

    function addBattery() {
        setBatteries(previous => {
            const lastBattery = previous[previous.length - 1];

            const newBattery: BatteryInstance = {
                id: Math.max(0, ...previous.map(battery => battery.id)) + 1,
                x: lastBattery ? lastBattery.x + 110 : 10,
                y: 10,
                reverse: lastBattery?.reverse ?? false,
            };

            return [...previous, newBattery];
        });
    }

    function addFuse() {
      setFuses(previous => {
        const lastFuse = previous[previous.length -1];

        const newFuse: FuseInstance = {
          id: Math.max(0, ...previous.map(fuse => fuse.id)) + 1,
          x: lastFuse ? lastFuse.x + 90 : 10,
          y: 10,
          value: 14,
        };

        return [...previous, newFuse];
      });
    }

    return (
        <main className="container">
            <MenuBar />
            <Toolbar onAddBattery={addBattery} onAddFuse={addFuse} />
            <EditorCanvas batteries={batteries} fuses={fuses} />
        </main>
    );
}

export default App;
