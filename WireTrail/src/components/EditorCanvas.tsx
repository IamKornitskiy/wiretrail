import type { ReactElement } from "react";
import Battery from "./electrical/Battery";
import Fuse from "./electrical/Fuse";
import type { ElectricalComponent } from "../types/ElectricalComponent";

interface EditorCanvasProps {
    components: ElectricalComponent[];
    selectedComponentId: number | null;
    onSelectComponent: (id: number | null) => void;
}

function renderComponent(
    component: ElectricalComponent,
    selected: boolean,
    onSelect: () => void,
): ReactElement {
    switch (component.type) {
        case "battery":
            return (
                <Battery
                    key={component.id}
                    x={component.x}
                    y={component.y}
                    reverse={component.reverse}
                    selected={selected}
                    onSelect={onSelect}
                />
            );
        case "fuse":
            return (
                <Fuse
                    key={component.id}
                    x={component.x}
                    y={component.y}
                    amperage={component.amperage}
                />
            );
    }
}

export default function EditorCanvas({
    components,
    selectedComponentId,
    onSelectComponent,
}: EditorCanvasProps) {
    return (
        <div className="editor-canvas">
            <svg
                width="100%"
                height="100%"
                viewBox="0 0 800 600"
                onClick={event => {
                    if (event.target === event.currentTarget) {
                        onSelectComponent(null);
                    }
                }}
            >
                {components.map(component => renderComponent(
                    component,
                    component.id === selectedComponentId,
                    () => onSelectComponent(component.id),
                ))}
            </svg>
        </div>
    );
}
