import { PaginationButton } from "../../components/Button.jsx";
import { MdOutlineNavigateNext, MdOutlineNavigateBefore } from "react-icons/md";

function DashboardFooter({ pagesNum, curPage, setCurPage }) {
        const startPage = 1;
        const endPage = pagesNum;
        const winSize = 1;

        const disabledStart = curPage === startPage ? true : false;
        const disabledEnd = curPage === endPage ? true : false;

        let renderedButtons = [];

        if (endPage !== startPage) {
                [-1, 0, 1].forEach((dir) => {
                        const page = curPage + dir;
                        if (startPage < page && page < endPage) {
                                renderedButtons.push(page);
                        }
                });
                renderedButtons.sort();
        }

        return (
                <div className="flex gap-2 justify-center">
                        <PaginationButton
                                content={<MdOutlineNavigateBefore />}
                                textSize={"text-xl"}
                                disabled={disabledStart}
                                onClick={() => {
                                        setCurPage(curPage - 1);
                                }}
                        />

                        <PaginationButton
                                content={startPage}
                                isActive={curPage === startPage}
                                onClick={() => setCurPage(startPage)}
                        />

                        {curPage - winSize > startPage ? (
                                <p className="muted-text-clr">...</p>
                        ) : null}

                        {renderedButtons.map((btnNum, i) => (
                                <PaginationButton
                                        key={i}
                                        content={btnNum}
                                        isActive={btnNum === curPage}
                                        onClick={() => setCurPage(btnNum)}
                                />
                        ))}

                        {curPage + winSize < endPage ? (
                                <p className="muted-text-clr">...</p>
                        ) : null}
                        <PaginationButton
                                content={endPage}
                                isActive={curPage === endPage}
                                onClick={() => setCurPage(endPage)}
                        />

                        <PaginationButton
                                content={<MdOutlineNavigateNext />}
                                disabled={disabledEnd}
                                textSize={"text-xl"}
                                onClick={() => setCurPage(curPage + 1)}
                        />
                </div>
        );
}
export default DashboardFooter;
