interface ToolbarProps {
    onAddBattery: () => void;
}

export default function Toolbar({ onAddBattery }: ToolbarProps) {
    return (
        <div className="toolbar">
            <button onClick={onAddBattery}>Add battery</button>
        </div>
    );
}
