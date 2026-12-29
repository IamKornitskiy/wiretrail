interface BatteryProps {
    x: number;
    y: number;
    reverse: boolean;
    selected: boolean;
    onSelect: () => void;
}

export default function Battery({ x, y, reverse, selected, onSelect }: BatteryProps) {
    return (
        <g transform={`translate(${x} ${y})`} onClick={onSelect} cursor="pointer">
            <g stroke="black" strokeWidth={1} fill="none">
                <rect x={0} y={0} width="100" height="60" fill="transparent"/>
                <rect x={0} y={0} width="10" height="15"/>
                <rect x={90} y={0} width="10" height="15"/>
            </g>
            <g fill="black">
                <text x={76} y={17} fontSize={25}>{reverse ? "-" : "+"}</text>
                <text x={13} y={17} fontSize={25}>{reverse ? "+" : "-"}</text>
            </g>
            {selected && (
                <rect
                    x={-4}
                    y={-4}
                    width={108}
                    height={68}
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth={1.5}
                    strokeDasharray="4 2"
                    pointerEvents="none"
                />
            )}
        </g>
    );
}
