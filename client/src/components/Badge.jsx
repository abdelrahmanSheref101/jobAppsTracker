function Badge({ badge }) {
        const badgesStyling = {
                Applied: "bg-yellow-600 text-yellow-100",
                PhoneScreen: "bg-blue-600 text-blue-100",
                OnlineInterview: "bg-indigo-600 text-indigo-100",
                OnsiteInterview: "bg-pink-600 text-pink-100",
                Offer: "bg-green-600 text-green-100",
                Rejected: "bg-red-600 text-red-100",
        };

        const badgeAccessor = badge.replace(" ", "").replace("-", "");

        return (
                <div
                        className={`px-2 py-1 flex  grow-0  rounded-2xl  flex-grow-0 ${badgesStyling[badgeAccessor]}`}
                >
                        {badge}
                </div>
        );
}

export default Badge;
