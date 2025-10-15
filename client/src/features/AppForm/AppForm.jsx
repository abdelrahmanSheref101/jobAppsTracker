import { IoClose } from "react-icons/io5";
import appFormValidator from "../../validators/appFormValidator.js";
import appsService from "../../services/appsService.js";
import Input from "./Input.jsx";
import { useState } from "react";

function AppForm({ addCreatedApp, onClose, formObj }) {
        const [fieldError, setFieldError] = useState({ field: "", message: "" });

        //TODO: to imporve the validator errors handler to scale for more errors types

        function createForm(event) {
                event.preventDefault();
                const newForm = Object.fromEntries(new FormData(event.currentTarget));

                try {
                        appFormValidator(newForm);
                        if (formObj) {
                                appsService.updateApp(formObj.id, newForm).then((editedApp) => {
                                        addCreatedApp(editedApp);
                                        onClose?.();
                                });
                        } else {
                                appsService.createApp(newForm).then((createdApp) => {
                                        addCreatedApp(createdApp);
                                        onClose?.();
                                });
                        }
                } catch (errors) {
                        if (errors.company)
                                setFieldError({ field: "company", message: errors.company.message });
                        if (errors.position)
                                setFieldError({ field: "position", message: errors.position.message });
                        return;
                }

                addCreatedApp(newForm);
        }

        return (
                <div className="fixed inset-0 z-50 bg-gray-600/90 flex items-center justify-center p-4 sm:p-6">
                        <form
                                className="w-full max-w-2xl bg-gray-800 flex flex-col gap-5 rounded-2xl p-6 border border-gray-800 shadow-xl shadow-gray-800"
                                onSubmit={createForm}
                        >
                                <div className="flex justify-between text-3xl">
                                        <h1 className="font-bold">Add New Job Application</h1>

                                        <button
                                                type="button"
                                                onClick={onClose}
                                                aria-label="Close"
                                                className="text-gray-300 hover:text-white"
                                        >
                                                <IoClose />
                                        </button>
                                </div>

                                <Input
                                        name={"companyName"}
                                        placeholder={"Company Name"}
                                        initValue={formObj ? formObj.company : null}
                                        fieldError={
                                                fieldError.field === "company" ? fieldError.message : null
                                        }
                                />
                                <Input
                                        name={"position"}
                                        placeholder={"Position"}
                                        initValue={formObj ? formObj.position : null}
                                        fieldError={
                                                fieldError.field === "position" ? fieldError.message : null
                                        }
                                />
                                <Input
                                        name={"location"}
                                        placeholder={"Location"}
                                        initValue={formObj ? formObj.location : null}
                                />

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                                type={"StatusSelector"}
                                                name={"Status"}
                                                initValue={formObj ? formObj.status : null}
                                        />
                                        <Input
                                                type={"date"}
                                                name={"applicationDate"}
                                                placeholder={"Application Date"}
                                                initValue={formObj ? formObj.appliedDate : null}
                                        />
                                </div>

                                <div className="flex flex-col gap-2">
                                        <label htmlFor="notes">Notes</label>
                                        <textarea
                                                name="notes"
                                                className="bg-gray-700 rounded-xl pl-2 pt-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-500/60"
                                                defaultValue={formObj ? formObj.notes : null}
                                        ></textarea>
                                </div>

                                <div className="flex justify-end gap-3">
                                        <button
                                                type="button"
                                                className="px-4 py-2 rounded-xl bg-gray-700 hover:bg-gray-600"
                                                onClick={onClose}
                                        >
                                                Cancel
                                        </button>
                                        <button
                                                type="submit"
                                                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white"
                                        >
                                                Submit App
                                        </button>
                                </div>
                        </form>
                </div>
        );
}

export default AppForm;
