import "./App.css";
import MenuBar from "./components/MenuBar";
import Toolbar from "./components/Toolbar";
import EditorCanvas from "./components/EditorCanvas";
import { useState } from "react";
import type { ComponentType, ElectricalComponent } from "./types/ElectricalComponent";
import type { FuseInstance } from "./types/FuseInstance";
import { createComponent } from "./model/createComponent";

function App() {
    const [components, setComponents] = useState<ElectricalComponent[]>([]);
    const [fuses, setFuses] = useState<FuseInstance[]>([]);

    function addComponent(type: ComponentType) {
        setComponents(previous => {
            const lastComponent = previous[previous.length - 1];
            const id = Math.max(0, ...previous.map(component => component.id)) + 1;
            const x = lastComponent ? lastComponent.x + 110 : 10;

            const newComponent = createComponent(type, id, x, 10);

            return [...previous, newComponent];
        });
    }

    // Fuse still uses the old approach. Migrate it as the next exercise.
    function addFuse() {
        setFuses(previous => {
            const lastFuse = previous[previous.length - 1];

            const newFuse: FuseInstance = {
                id: Math.max(0, ...previous.map(fuse => fuse.id)) + 1,
                x: lastFuse ? lastFuse.x + 90 : 10,
                y: 90,
                value: 14,
            };

            return [...previous, newFuse];
        });
    }

    return (
        <main className="container">
            <MenuBar />
            <Toolbar onAddComponent={addComponent} onAddFuse={addFuse} />
            <EditorCanvas components={components} fuses={fuses} />
        </main>
    );
}

export default App;
