function StatusSelector({
        displayAll,
        id,
        className = "",
        name,
        value,
        setValue,
        onChange,
}) {
        return (
                <select
                        className={`w-full primary-text-clr placeholder-gray-400 border border-gray-600 rounded-xl px-4  appearance-none bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-500/60 transition-colors ${className}`}
                        name={name}
                        id={id}
                        value={value}
                        onChange={onChange ? onChange : (e) => setValue(e.target.value)}
                >
                        {displayAll ? <option value="allStatus">All Status</option> : null}
                        <option value="Applied">Applied</option>
                        <option value="Phone Screen">Phone Screen</option>
                        <option value="On-site Interview">On-site Interview</option>
                        <option value="Offer">Offer</option>
                        <option value="Rejected">Rejected</option>
                </select>
        );
}

export default StatusSelector;

// function StatusSelector({ displayAll, id, className = "" }) {
//         return (
//                 <select
//                         className={`w-full primary-text-clr placeholder-gray-400 border border-gray-700 rounded-xl px-4 h-12 appearance-none bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-500/60 transition-colors ${className}`}
//                         id={id}
//                 >
//                         {displayAll ? <option value="allStatus">All Status</option> : null}
//                         <option value="applied">Applied</option>
//                         <option value="interview">Interview</option>
//                         <option value="offer">Offer</option>
//                         <option value="rejected">Rejected</option>
//                 </select>
//         );
// }
