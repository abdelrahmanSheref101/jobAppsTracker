function validateForm(form) {
        const errorConstructor = (name, message) => {
                const error = new Error(message);
                error.name = name;
                return error;
        };

        const errors = {};

        if (!form)
                errors.form = errorConstructor(
                        "UndifiendForm",
                        "### Form Is Undifiend ###",
                );
        if (!form.company)
                errors.company = errorConstructor(
                        "MissingCompanyName",
                        "Please add the Company Name",
                );
        if (!form.position)
                errors.position = errorConstructor(
                        "MissingPosition",
                        "Please add the Position Name",
                );
}

export default validateForm;
