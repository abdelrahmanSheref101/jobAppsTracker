//

const mongoose = require("mongoose");
const url = process.env.MONGODB_URI;

mongoose
        .connect(url)
        .then((res) => console.log("Connected to MongoDB"))
        .catch((error) =>
                console.log(`error connecting to MongoDB ${error.message}`),
        );

const historySchema = new mongoose.Schema(
        {
                date: {
                        type: Date,
                        required: [true, "History entry date is required"],
                },
                status: {
                        type: String,
                        enum: {
                                values: [
                                        "Applied",
                                        "Phone Screen",
                                        "On-site Interview",
                                        "Offer",
                                        "Rejected",
                                ],
                                message: "{VALUE} is not a valid status",
                        },
                        required: [true, "History entry status is required"],
                },
                note: {
                        type: String,
                        trim: true,
                        maxlength: [1000, "Note too long"],
                },
        },
        { _id: false },
);

//TODO: add user related info the appSchema , so to handle mutliple users

const appSchema = new mongoose.Schema(
        {
                company: {
                        type: String,
                        required: [true, "Company name is required"],
                        trim: true,
                        maxlength: [200, "Company name too long"],
                },
                position: {
                        type: String,
                        required: [true, "Position name is required"],
                        trim: true,
                        maxlength: [200, "Position name too long"],
                },
                location: {
                        type: String,
                        trim: true,
                        default: "Remote",
                },
                status: {
                        type: String,
                        enum: {
                                values: [
                                        "Applied",
                                        "Phone Screen",
                                        "On-site Interview",
                                        "Offer",
                                        "Rejected",
                                ],
                                message: "{VALUE} is not a valid status",
                        },
                        default: "Applied",
                        required: true,
                },
                appliedDate: {
                        type: Date,
                        required: [true, "Application date is required"],
                },
                notes: {
                        type: String,
                        trim: true,
                        maxlength: [1000, "Notes too long"],
                },
                history: {
                        type: [historySchema],
                        default: [],
                },
        },
        { timestamps: true },
);

appSchema.set("toJSON", {
        transform: (document, returnedDoc) => {
                returnedDoc.id = document._id.toString();
                delete returnedDoc._id;
                delete returnedDoc.__v;
        },
});

appSchema.methods.addHistroyEntry = async ({
        date = new Date(),
        status,
        note = "",
}) => {
        this.history.push({ date, status, note });
        this.status = status;
        await this.save();
        return this;
};

module.exports = mongoose.model("App", appSchema);
