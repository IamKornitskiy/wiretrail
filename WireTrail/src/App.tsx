import "./App.css";
import MenuBar from "./components/MenuBar";
import Toolbar from "./components/Toolbar";
import EditorCanvas from "./components/EditorCanvas";
import { useState } from "react";
import type { BatteryInstance } from "./types/BatteryInstance";

const initialBatteries: BatteryInstance[] = [
    { id: 1, x: 10, y: 10, reverse: false },
    { id: 2, x: 120, y: 10, reverse: true },
    { id: 3, x: 230, y: 10, reverse: false },
];

function App() {
    const [batteries, setBatteries] = useState<BatteryInstance[]>(initialBatteries);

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

    return (
        <main className="container">
            <MenuBar />
            <Toolbar onAddBattery={addBattery} />
            <EditorCanvas batteries={batteries} />
        </main>
    );
}

export default App;
