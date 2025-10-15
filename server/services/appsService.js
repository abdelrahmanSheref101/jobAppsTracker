//
const App = require("../model/apps.js");

async function getAllApps() {
        return await App.find({});
}

async function getPage(page, limit) {
        return await App.find({})
                .sort({ updatedAt: -1 })
                .skip((page - 1) * limit)
                .limit(limit);
}

async function getPagesCount(limit) {
        return Math.floor((await App.countDocuments({})) / limit);
}

async function searchWithQueryAndStatus(query, status, page, limit) {
        return await App.find({
                status: status,
                $or: [
                        { company: { $regex: query, $options: "i" } },
                        { position: { $regex: query, $options: "i" } },
                        { location: { $regex: query, $options: "i" } },
                        { notes: { $regex: query, $options: "i" } },
                ],
        })
                .sort({ updatedAt: -1 })
                .skip((page - 1) * limit)
                .limit(limit);
}

module.exports = {
        getAllApps,
        getPage,
        getPagesCount,
        searchWithQueryAndStatus,
};
