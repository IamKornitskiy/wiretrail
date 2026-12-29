interface ToolbarProps {
    onAddBattery: () => void;
    onAddFuse: () => void;
}

export default function Toolbar({ onAddBattery, onAddFuse }: ToolbarProps) {
    return (
        <div className="toolbar">
            <button onClick={onAddBattery}>Add battery</button>
            <button onClick={onAddFuse}>Add fuse</button>
        </div>
    );
}
