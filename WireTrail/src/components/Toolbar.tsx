import type { ComponentType } from "../types/ElectricalComponent";

interface ToolbarProps {
    onAddComponent: (type: ComponentType) => void;
}

export default function Toolbar({ onAddComponent }: ToolbarProps) {
    return (
        <div className="toolbar">
            <button onClick={() => onAddComponent("battery")}>Add battery</button>
            <button onClick={() => onAddComponent("fuse")}>Add fuse</button>
        </div>
    );
}
