import { useEffect, useRef, useState } from "react";
import ToolsBox from "./components/ToolsBox";
import type { Tool } from "./types";

interface Rect {
    x: number;
    y: number;
    width: number;
    height: number;
}

interface Point {
    x: number;
    y: number;
}

type Stroke = Point[];

function App() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
    const isMoving = useRef(false);
    const lastX = useRef<number>(0);
    const lastY = useRef<number>(0);
    const startX = useRef<number>(0);
    const startY = useRef<number>(0);
    const currWidth = useRef<number>(0);
    const currHeight = useRef<number>(0);
    const [rectangles, setRectangles] = useState<Rect[]>([]);
    const [pencilDrawings, setPencilDrawings] = useState<Stroke[]>([]);
    const [selectedTool, setSelectedTool] = useState<Tool>("pencil");

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.strokeStyle = "white";
        ctxRef.current = ctx;
    }, []);

    function redraw() {
        const ctx = ctxRef.current;
        if (!ctx) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        rectangles.forEach((rect) => {
            ctx.strokeRect(rect.x, rect.y, rect.width, rect.height);
        });

        ctx.beginPath();
        ctx.lineWidth = 4;
        ctx.lineCap = "round";
        pencilDrawings.forEach((stroke) => {
            ctx.moveTo(stroke[0].x, stroke[0].y);
            for (let i = 1; i < stroke.length; i++) {
                ctx.lineTo(stroke[i].x, stroke[i].y);
            }
        });
        ctx.stroke();
    }

    const handleMouseDown = (event: React.MouseEvent<HTMLCanvasElement>) => {
        isMoving.current = true;
        if (selectedTool === "pencil") {
            lastX.current = event.clientX;
            lastY.current = event.clientY;
            setPencilDrawings((prev) => [
                ...prev,
                [
                    {
                        x: event.clientX,
                        y: event.clientY,
                    },
                ],
            ]);
        } else if (selectedTool === "rectangle") {
            startX.current = event.clientX;
            startY.current = event.clientY;
        }
    };

    const handleMouseMove = (event: React.MouseEvent<HTMLCanvasElement>) => {
        if (isMoving.current) {
            const ctx = ctxRef.current;
            if (!ctx) return;
            if (selectedTool === "pencil") {
                ctx.lineWidth = 4;
                ctx.lineCap = "round";

                ctx.beginPath();
                ctx.moveTo(lastX.current, lastY.current);
                ctx.lineTo(event.clientX, event.clientY);
                ctx.stroke();
                setPencilDrawings((prev) => {
                    const copy = [...prev];
                    copy[copy.length - 1] = [
                        ...copy[copy.length - 1],
                        {
                            x: event.clientX,
                            y: event.clientY,
                        },
                    ];
                    return copy;
                });
                lastX.current = event.clientX;
                lastY.current = event.clientY;
            } else if (selectedTool === "rectangle") {
                redraw();
                currWidth.current = event.clientX - startX.current;
                currHeight.current = event.clientY - startY.current;
                ctx.strokeRect(
                    startX.current,
                    startY.current,
                    currWidth.current,
                    currHeight.current,
                );
            }
        }
    };

    const handleMouseUp = () => {
        isMoving.current = false;
        if (selectedTool === "rectangle") {
            setRectangles((prev) => [
                ...prev,
                {
                    x: startX.current,
                    y: startY.current,
                    width: currWidth.current,
                    height: currHeight.current,
                },
            ]);
        }
    };
    return (
        <div className="flex relative justify-center items-end h-dvh">
            <canvas
                ref={canvasRef}
                className="absolute top-0 left-0 bg-black"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
            ></canvas>
            <ToolsBox
                setSelectedTool={setSelectedTool}
                selectedTool={selectedTool}
            />
        </div>
    );
}

export default App;
