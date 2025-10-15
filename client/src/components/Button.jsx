import { IoMdAdd } from "react-icons/io";

export function LayoutButton({ name, onClick, layout }) {
        const isActive = layout === name.toLowerCase();
        const base =
                "h-10 px-4 rounded-xl text-md font-medium border border-gray-700 shadow-[0_0px_1px_0_#6f83a3] transition-colors duration-200";
        const active = "bg-indigo-600 text-white";
        const inactive =
                "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white";
        return (
                <button
                        aria-pressed={isActive}
                        onClick={onClick}
                        className={`${base} ${isActive ? active : inactive}`}
                >
                        {name}
                </button>
        );
}
export function PaginationButton({
        content,
        disabled = false,
        onClick,
        isActive = false,
        textSize,
}) {
        const base = `${textSize || "text-lg"} h-10 min-w-10 px-3 rounded-xl font-medium border border-gray-700 shadow-[0_0px_1px_0_#6f83a3] transition-colors duration-200 flex items-center justify-center`;

        const active = "bg-indigo-600 text-white";
        const inactive =
                "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white";
        const disabledCls = "opacity-50 cursor-not-allowed";

        return (
                <button
                        aria-current={isActive ? "page" : undefined}
                        disabled={disabled}
                        onClick={!disabled ? onClick : undefined}
                        className={`${base} ${isActive ? active : inactive} ${disabled ? disabledCls : ""}`}
                >
                        {content}
                </button>
        );
}

export function ActionButton({ type, content, className, onClick }) {
        const base = "";
        const typeCls =
                type === "edit"
                        ? "text-blue-400 hover:text-blue-300"
                        : "text-red-400 hover:text-red-300";

        return (
                <button
                        className={`${base} ${typeCls} ${className}`}
                        onClick={onClick ? onClick : null}
                >
                        {content ? content : type}
                </button>
        );
}

export function AddAppButton({ toggleForm }) {
        return (
                <button
                        onClick={toggleForm}
                        aria-label="Add application"
                        className="fixed right-8 bottom-6 z-40 h-14 w-14 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg flex items-center justify-center"
                >
                        <IoMdAdd className="text-3xl" />
                </button>
        );
}
