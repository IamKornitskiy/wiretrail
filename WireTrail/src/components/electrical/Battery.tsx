interface BatteryProps {
    x: number;
    y: number;
    reverse: boolean;
}

export default function Battery({ x, y, reverse }: BatteryProps) {
    return (
        
            <g transform={`translate(${x} ${y})`}>
                <g stroke="black" strokeWidth={1} fill="none">
                    <rect x={0} y={0} width="100" height="60"/>
                    <rect x={0} y={0} width="10" height="15"/>
                    <rect x={90} y={0} width="10" height="15"/>
                </g>
                <g fill="black">
                    <text x = {76} y={17} fontSize={25}>{reverse ? "-" : "+"}</text>
                    <text x = {13} y={17} fontSize={25}>{reverse ? "+" : "-"}</text>
                </g>            
            </g>      
    );
}