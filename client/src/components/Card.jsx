import { LuTrash } from "react-icons/lu";
import { HiOutlinePencilAlt } from "react-icons/hi";
import Badge from "./Badge.jsx";
import { ActionButton } from "./Button.jsx";
function Card({ app, onEdit, onDelete }) {
        const { company, position, appliedDate, notes, status } = app;

        return (
                <div className="flex flex-col bg-gray-800 rounded-xl p-4 h-full space-y-2">
                        <div id="cardTitle" className="flex justify-between">
                                <h1 className="text-lg font-bold">{company}</h1>
                                <div>
                                        <Badge badge={status} />
                                </div>
                        </div>
                        <p id="position">{position}</p>
                        <p id="date" className="muted-text-clr">
                                Applied: {appliedDate}
                        </p>
                        <p id="note" className="muted-text-clr">
                                {notes}
                        </p>
                        <div
                                id="cardFooter"
                                className="flex space-x-2 justify-end border-t border-gray-700 pt-2 text-xl  mt-2"
                        >
                                <ActionButton
                                        type="edit"
                                        content={<HiOutlinePencilAlt />}
                                        className="text-2xl"
                                        onClick={() => onEdit?.(app)}
                                />
                                <ActionButton
                                        type="delete"
                                        content={<LuTrash />}
                                        className="text-2xl"
                                        onClick={() => onDelete?.(app)}
                                />
                        </div>
                </div>
        );
}

export default Card;
