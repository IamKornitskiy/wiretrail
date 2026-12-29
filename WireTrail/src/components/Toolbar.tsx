import type { ComponentType } from "../types/ElectricalComponent";

interface ToolbarProps {
    onAddComponent: (type: ComponentType) => void;
    onAddFuse: () => void;
}

export default function Toolbar({ onAddComponent, onAddFuse }: ToolbarProps) {
    return (
        <div className="toolbar">
            <button onClick={() => onAddComponent("battery")}>Add battery</button>
            <button onClick={onAddFuse}>Add fuse</button>
        </div>
    );
}
