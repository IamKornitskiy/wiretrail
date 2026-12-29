import type { ReactElement } from "react";
import Battery from "./electrical/Battery";
import Fuse from "./electrical/Fuse";
import type { FuseInstance } from "../types/FuseInstance";
import type { ElectricalComponent } from "../types/ElectricalComponent";

interface EditorCanvasProps {
    components: ElectricalComponent[];
    fuses: FuseInstance[];
}

function renderComponent(component: ElectricalComponent): ReactElement {
    switch (component.type) {
        case "battery":
            return (
                <Battery
                    key={component.id}
                    x={component.x}
                    y={component.y}
                    reverse={component.reverse}
                />
            );
    }
}

export default function EditorCanvas({ components, fuses }: EditorCanvasProps) {
    return (
        <div className="editor-canvas">
            <svg width="100%" height="100%" viewBox="0 0 800 600">
                {components.map(renderComponent)}

                {fuses.map(fuse => (
                    <Fuse
                        key={fuse.id}
                        x={fuse.x}
                        y={fuse.y}
                        value={fuse.value}
                    />
                ))}
            </svg>
        </div>
    );
}
