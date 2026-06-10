export type Tool = "pencil" | "rectangle";
export interface ToolbarProps {
    selectedTool: Tool
    setSelectedTool: (tool: Tool) => void
}