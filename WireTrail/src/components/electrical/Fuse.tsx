interface FuseProps {
    x: number;
    y: number;
    amperage: number;
}

export default function Fuse({ x, y, amperage }: FuseProps) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <g stroke="black" strokeWidth={1} fill="none">
                <rect x={0} y={0} width="80" height="40"/>
            </g>
            <g fill="black" textAnchor="middle" dominantBaseline="central">
                <text x = {40} y={20} fontSize={25}>{amperage}A</text>
            </g>     
        </g>    
    );
}