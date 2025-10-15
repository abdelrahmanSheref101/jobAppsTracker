import { useEffect, useState } from "react";
import StatusSelector from "../../components/StatusSelector";

function Input({ name, placeholder, type, initValue, fieldError }) {
        const [value, setValue] = useState(initValue ?? "");

        useEffect(() => {
                setValue(initValue ?? "");
        }, [initValue]);

        if (type == "StatusSelector")
                return (
                        <div className="flex flex-col gap-2">
                                <label htmlFor={name} className="font-medium">
                                        {name}
                                </label>
                                <StatusSelector
                                        value={value}
                                        id={name}
                                        displayAll={false}
                                        className="h-13.5"
                                />
                        </div>
                );
        return (
                <div className="flex flex-col gap-2">
                        <label htmlFor={name} className="font-medium">
                                {placeholder}
                        </label>
                        <input
                                name={name}
                                placeholder={placeholder}
                                className="w-full  primary-text-clr placeholder-gray-500 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-500/60 transition-colors bg-gray-700"
                                type={type == "date" ? "date" : null}
                                value={value}
                                onChange={(e) => setValue(e.target.value)}
                        />
                        {fieldError ? <div id="fieldError">{fieldError}</div> : null}
                </div>
        );
}

export default Input;
