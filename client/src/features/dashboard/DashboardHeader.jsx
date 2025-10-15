import { LayoutButton } from "../../components/Button.jsx";

function DashboardHeader({ appsNum, layout, setLayout }) {
        return (
                <div id="dashboardHeader" className="flex justify-between ">
                        <h1 className="text-xl font-semibold ">your Applications({appsNum})</h1>{" "}
                        <div className="flex flex-row space-x-3 ">
                                <LayoutButton
                                        name="Cards"
                                        onClick={() => setLayout("cards")}
                                        layout={layout}
                                />
                                <LayoutButton
                                        name="Table"
                                        onClick={() => setLayout("table")}
                                        layout={layout}
                                />
                        </div>
                </div>
        );
}

export default DashboardHeader;
