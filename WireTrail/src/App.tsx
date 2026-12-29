import "./App.css";
import MenuBar from "./components/MenuBar";
import Toolbar from "./components/Toolbar";
import EditorCanvas from "./components/EditorCanvas";
import { useState } from "react";
import type { ComponentType, ElectricalComponent } from "./types/ElectricalComponent";
import { createComponent } from "./model/createComponent";

function App() {
    const [components, setComponents] = useState<ElectricalComponent[]>([]);
    const [selectedComponentId, setSelectedComponentId] = useState<number | null>(null);

    function addComponent(type: ComponentType) {
        setComponents(previous => {
            const lastComponent = previous[previous.length - 1];
            const id = Math.max(0, ...previous.map(component => component.id)) + 1;
            const x = lastComponent ? lastComponent.x + 110 : 10;

            const newComponent = createComponent(type, id, x, 10);

            return [...previous, newComponent];
        });
    }

    return (
        <main className="container">
            <MenuBar />
            <Toolbar onAddComponent={addComponent} />
            <EditorCanvas
                components={components}
                selectedComponentId={selectedComponentId}
                onSelectComponent={setSelectedComponentId}
            />
        </main>
    );
}

export default App;
