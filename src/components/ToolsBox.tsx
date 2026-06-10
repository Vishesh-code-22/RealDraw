import { Pencil, RectangleHorizontal } from "lucide-react";
import type { ToolbarProps } from "../types";
const ToolsBox = ({ selectedTool, setSelectedTool }: ToolbarProps) => {
    return (
        <div className="relative z-10 p-8 border-2 rounded-2xl border-gray-200 mb-20 flex gap-6">
            <button
                className={`p-2 border border-gray-200 rounded-2xl cursor-pointer hover:bg-gray-700
                        ${selectedTool === "pencil" ? "bg-green-900" : ""}
                    `}
            >
                <Pencil
                    className="text-white"
                    onClick={() => {
                        setSelectedTool("pencil");
                    }}
                />
            </button>
            <button
                className={`p-2 border border-gray-200 rounded-2xl cursor-pointer hover:bg-gray-700
                        ${selectedTool === "rectangle" ? "bg-green-900" : ""}
                    `}
            >
                <RectangleHorizontal
                    className="text-white"
                    onClick={() => {
                        setSelectedTool("rectangle");
                    }}
                />
            </button>
        </div>
    );
};

export default ToolsBox;
