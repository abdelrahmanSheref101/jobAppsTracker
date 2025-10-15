import { useEffect, useState } from "react";
import appsService from "./services/appsService";

import Header from "./features/header";
import SearchFilterBar from "./features/SearchFilterBar";
import Dashboard from "./features/dashboard/Dashboard";
import AppForm from "./features/AppForm/AppForm";
import { AddAppButton } from "./components/Button";

//TODO: notification div for general purpose notifications

function App() {
        const [apps, setApps] = useState([]);
        const [curPage, setCurPage] = useState(1);
        const [filters, setFilters] = useState({ query: "", status: "" });
        const [pagesNum, setPagesNum] = useState(1);
        const [displayForm, setDisplayForm] = useState(false);
        const [reload, setReload] = useState(0);

        const [editedApp, setEditedApp] = useState("");

        const pageLimit = 9;

        console.log(`
                curPage : ${curPage}
                filters :: query : ${filters.query} status : ${filters.status}
`);

        useEffect(() => {
                let cancelled = false;
                const run = async () => {
                        try {
                                // const isSearch =
                                //         !!filters.query && (filters.status && filters.status !== "all");
                                const isSearch = !!filters.query || !!filters.status;

                                if (isSearch) {
                                        appsService
                                                .search(filters.query, filters.status, curPage, pageLimit)
                                                .then((searchRes) => {
                                                        if (!cancelled) {
                                                                setApps(searchRes.apps);
                                                                setPagesNum(searchRes.totalPages);
                                                        }
                                                });
                                } else {
                                        appsService.getPage(curPage, pageLimit).then((searchRes) => {
                                                if (!cancelled) {
                                                        setApps(searchRes.apps);
                                                        setPagesNum(searchRes.totalPages);
                                                }
                                        });
                                }
                        } catch (error) {
                                console.log(error.message);
                        }
                };
                run();
                window.scrollTo({ top: 0, behavior: "smooth" });

                return () => {
                        cancelled = true;
                }; //cleanup function : it's a function ran by the effect when it's issued to quite
        }, [filters, curPage, reload]);

        function handleAppCreated() {
                setDisplayForm(false);
                setEditedApp("");
                setReload((t) => t + 1);
        }

        function toggleDisplayForm() {
                setDisplayForm(!displayForm);
        }

        function handleOnEdit(editingApp) {
                setEditedApp(editingApp);
                setDisplayForm(true);
        }

        //TODO: integrate with general notification system later
        function handleOnDelete(id) {
                console.log("ayo i got the id :: ", id);
                appsService.deleteApp(id).then((delApp) => {
                        setReload((t) => t + 1);
                });
        }

        return (
                <div className="grid grid-cols-12 space-y-4 p-4">
                        <Header />

                        <SearchFilterBar
                                onSubmit={({ query, status }) => {
                                        setFilters({ query: query ?? "", status: status ?? "all" });
                                        setCurPage(1);
                                }}
                        />
                        <Dashboard
                                apps={apps}
                                curPage={curPage}
                                setCurPage={setCurPage}
                                pagesNum={pagesNum}
                                limit={pageLimit}
                                onEditApp={handleOnEdit}
                                onDeleteApp={handleOnDelete}
                        />

                        {displayForm ? (
                                <AppForm
                                        addCreatedApp={handleAppCreated}
                                        onClose={toggleDisplayForm}
                                        formObj={editedApp}
                                />
                        ) : null}

                        {!displayForm ? <AddAppButton toggleForm={toggleDisplayForm} /> : null}
                </div>
        );
}

export default App;
