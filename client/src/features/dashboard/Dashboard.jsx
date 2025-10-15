import { useEffect, useState } from "react";
import Card from "../../components/Card.jsx";
import TableEngine from "../../components/TableEngine.jsx";
import Badge from "../../components/Badge.jsx";
import DashboardHeader from "./DashboardHeader.jsx";
import DashboardFooter from "./DashboardFooter.jsx";
import appsService from "../../services/appsService.js";
import { ActionButton } from "../../components/Button.jsx";

function Dashboard({
        apps,
        curPage,
        setCurPage,
        pagesNum,
        limit,
        onEditApp,
        onDeleteApp,
}) {
        const [appsNum, setAppsNum] = useState(0);

        useEffect(() => {
                appsService.getAppsNum().then((num) => setAppsNum(num));
        }, []);

        const [layout, setLayout] = useState("cards");

        apps = apps.slice(0, limit);

        const tableStructure = [
                { header: "Company", accessor: "company" },
                { header: "Position", accessor: "position" },
                {
                        header: "Status",
                        accessor: "status",
                        render: (status) => {
                                return <Badge badge={status} />;
                        },
                        className: "text-center align-middle justify-center flex",
                },
                { header: "Date", accessor: "appliedDate" },
                {
                        header: "Actions",
                        accessor: "actions",
                        render: (_value, row) => {
                                return (
                                        <div className="flex space-x-2  justify-center">
                                                <ActionButton
                                                        type="edit"
                                                        content="Edit"
                                                        className={"text-xl"}
                                                        onClick={() => onEditApp?.(row)}
                                                />
                                                <ActionButton
                                                        type="delete"
                                                        content="Delete"
                                                        className={"text-xl"}
                                                        onClick={() => onDeleteApp?.(row.id)}
                                                />
                                        </div>
                                );
                        },
                },
        ];

        if (apps && apps.length !== 0)
                return (
                        <div className="comp-base-layout flex flex-col space-y-3 text-lg">
                                <DashboardHeader
                                        appsNum={appsNum}
                                        layout={layout}
                                        setLayout={setLayout}
                                />
                                {layout === "cards" ? (
                                        <div className="cards-layout space-y-3">
                                                {apps.map((application) => (
                                                        <Card
                                                                key={application.id}
                                                                app={application}
                                                                onEdit={onEditApp}
                                                                onDelete={() => onDeleteApp?.(application.id)}
                                                        />
                                                ))}
                                        </div>
                                ) : (
                                        <div className="w-full overflow-x-auto ">
                                                <TableEngine
                                                        tableStructure={tableStructure}
                                                        tableRows={apps}
                                                        tableClassName="min-w-[640px] border-collapse bg-gray-800 rounded-xl"
                                                        defCellClassName="whitespace-nowrap text-center justify-center content-center py-4 px-4  text-white"
                                                        rowClassName="border-b border-gray-600"
                                                />
                                        </div>
                                )}

                                <DashboardFooter
                                        pagesNum={pagesNum}
                                        curPage={curPage}
                                        setCurPage={setCurPage}
                                />
                        </div>
                );
        else
                return (
                        <div className="flex justify-center">
                                <h1>No Applications are added yet</h1>
                                <p>Add applications from blus button</p>
                        </div>
                );
}

export default Dashboard;
