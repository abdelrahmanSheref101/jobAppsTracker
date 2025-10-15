import { useState } from "react";
import StatusSelector from "../components/StatusSelector";
function SearchFilterBar({ onSubmit }) {
        const [query, setQuery] = useState("");
        const [status, setStatus] = useState("all");

        function handleSubmit(e) {
                e.preventDefault();
                onSubmit?.({ query, status });
        }

        return (
                <form
                        className="comp-base-layout flex flex-col gap-3 md:flex-row md:items-center md:gap-4 bg-gray-800 p-4  rounded-xl text-lg font-semibold"
                        onSubmit={handleSubmit}
                >
                        <input
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search companies, positions..."
                                className="w-full md:flex-1 h-12 pl-10 pr-4 rounded-xl bg-gray-700  primary-text-clr placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-500/60 transition-colors"
                        />

                        <div className="flex flex-row gap-3 md:ml-auto md:items-center md:justify-end">
                                <StatusSelector
                                        displayAll={true}
                                        value={status}
                                        onChange={(s) => setStatus(s)}
                                        className="h-12 w-40 md:w-56 bg-gray-700  rounded-xl"
                                />
                                <button
                                        type="submit"
                                        className="h-12 px-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl"
                                >
                                        Search
                                </button>
                        </div>
                </form>
        );
}

export default SearchFilterBar;
