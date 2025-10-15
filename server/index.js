//

require("dotenv").config();

const express = require("express");
const app = express();
const appService = require("./services/appsService.js");

const { asyncHandlerWrapper } = require("./utils/asyncHandler.js");

const morgan = require("morgan");

//endpiont : get /apps/search?query=&status=&page=&limit=

//endpoint : post /apps {application}

//endpiont : get /apps/count

//endpoint : put /apps/{id}

//endpoint : delete /apps/{id}

morgan.token("body", (req) => {
        return JSON.stringify(req.body);
});

app.use(
        morgan(":method :url :status :res[content-length] - :response-time ms :body"),
);

app.use(express.static("dist"));
app.use(express.json());

app.get("/", (req, res) => {
        res.send("<h1> hello world </h1>");
});
const defFettchingHandler = asyncHandlerWrapper((req, res) => {
        appService.getAllApps().then((apps) => {
                console.log(apps[0]);
                res.json(apps);
        });
});

const paginateHandler = asyncHandlerWrapper(async (req, res, next) => {
        //endpiont : get /apps?page=&limit=
        if (req.query.page && !req.query.query && !req.query.status) {
                const defLimit = 9;

                const page = req.query.page;
                const limit = req.query.limit || defLimit;

                console.log("we got both page and limit :: ", page, limit);
                const pageApps = await appService.getPage(page, limit);
                console.log("ayo we got the page :: ", pageApps);
                return res.json(pageApps);
        }

        next();
});

const queryAndStatusHandler = asyncHandlerWrapper(async (req, res, next) => {
        //endpiont : get /apps?query=&status=&page=&limit=
        if (req.query.query || req.query.status) {
                const defLimit = 9;

                const page = req.query.page;
                const limit = req.query.limit || defLimit;
                const query = req.query.query;

                const status = req.query.status;

                console.log(
                        `query : ${query} :: status ${status} :: page ${page} :: limit :: ${limit}`,
                );

                const qeuryApps = await appService.searchWithQueryAndStatus(
                        query,
                        status,
                        page,
                        limit,
                );
                return res.json(qeuryApps);
        }
        next();
});

//endpoint : get /apps?page=&limit
app.get(
        "/api/apps",
        paginateHandler,
        asyncHandlerWrapper(async (req, res) => {
                appService.getAllApps().then((apps) => {
                        res.json(apps);
                });
        }),
);

app.get("/api/apps/search", queryAndStatusHandler);

const PORT = process.env.PORT;

console.log(PORT);
app.listen(PORT, () => {
        console.log("ayo server is listenning on ", PORT);
});
