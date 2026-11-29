import React from 'react'

const emptyForm = {
    cover_photo_url: "",
    name: "",
    species: "",
    breed: "",
    age_years: "",
    age_months: "",
    gender: "",
    is_neutered: false,
    is_vaccinated: false,
    is_available: true,
    personality: "",
    story: "",
    adopter_responsibilities: "",
};

const TEXT_FIELDS = [
    "cover_photo_url",
    "name",
    "species",
    "breed",
    "gender",
    "personality",
    "story",
    "adopter_responsibilities",
];
const NUMBER_FIELDS = ["age_years", "age_months"];
const BOOLEAN_FIELDS = ["is_neutered", "is_vaccinated", "is_available"];

/* Datos de la API -> valores del formulario (los inputs no aceptan null) */
const toFormData = (animal) => {
    if (!animal) return emptyForm;

    const formData = {};
    [...TEXT_FIELDS, ...NUMBER_FIELDS].forEach((field) => {
        formData[field] = String(animal[field] ?? "");
    });
    BOOLEAN_FIELDS.forEach((field) => {
        formData[field] = Boolean(animal[field]);
    });
    return formData;
};

/* Valores del formulario -> body del POST / PUT. Los campos vacíos no se envían */
const buildPayload = (formData) => {
    const payload = {};

    TEXT_FIELDS.forEach((field) => {
        const value = formData[field].trim();
        if (value !== "") payload[field] = value;
    });
    NUMBER_FIELDS.forEach((field) => {
        const value = formData[field].trim();
        if (value !== "") payload[field] = Number(value);
    });
    BOOLEAN_FIELDS.forEach((field) => {
        payload[field] = formData[field] ? 1 : 0;
    });

    return payload;
};

/* Mismos límites que valida el backend (schemas/animal.py) */
const validate = (formData, isNew) => {
    const errors = {};
    const url = formData.cover_photo_url.trim();
    const name = formData.name.trim();
    const breed = formData.breed.trim();

    if (isNew && !url) errors.cover_photo_url = "La URL de la imagen es obligatoria.";
    else if (url && (url.length < 3 || url.length > 700)) errors.cover_photo_url = "Debe tener entre 3 y 700 caracteres.";

    if (!name) errors.name = "El nombre es obligatorio.";
    else if (name.length < 3 || name.length > 100) errors.name = "Debe tener entre 3 y 100 caracteres.";

    if (!formData.species) errors.species = "Selecciona una especie.";
    if (!formData.gender) errors.gender = "Selecciona un género.";

    if (breed && (breed.length < 3 || breed.length > 100)) errors.breed = "Debe tener entre 3 y 100 caracteres.";

    const isValidNumber = (value, max) => value === "" || (/^\d+$/.test(value) && Number(value) <= max);

    if (!isValidNumber(formData.age_years.trim(), 30)) errors.age_years = "Ingresa un número entero entre 0 y 30.";
    if (!isValidNumber(formData.age_months.trim(), 11)) errors.age_months = "Ingresa un número entero entre 0 y 11.";

    return errors;
};

const AnimalForm = ({ initialData, isNew = false, submitLabel, onSubmit, isBusy = false }) => {

    const [formData, setFormData] = React.useState(() => toFormData(initialData));
    const [errors, setErrors] = React.useState({});
    const [failedImageURL, setFailedImageURL] = React.useState(null);

    const imageURL = formData.cover_photo_url.trim();

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate(formData, isNew);
        setErrors(validationErrors);
        if (Object.keys(validationErrors).length > 0) return;
        onSubmit(buildPayload(formData));
    };

    /* Props comunes de inputs, selects y textareas */
    const fieldProps = (name) => ({
        id: name,
        name,
        value: formData[name],
        onChange: handleChange,
        "aria-invalid": Boolean(errors[name]),
        className: `w-full px-3 py-2 rounded-xl border bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 transition-all ${
            errors[name] ? "border-red-300 focus:ring-red-300" : "border-gray-200 focus:ring-pink-300 focus:border-pink-400"
        }`,
    });

    return (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col items-center gap-3 w-full">

            {/* Vista previa de la foto */}
            {!imageURL || failedImageURL === imageURL ? (
                <div className="photo-placeholder text-center p-4">
                    {imageURL ? "No se pudo cargar la imagen, revisa la URL." : "Aquí se verá la foto de la mascota. 🐶🐱"}
                </div>
            ) : (
                <div className="rounded-xl overflow-hidden shadow-lg border border-white max-w-9/10">
                    <img
                        src={imageURL}
                        alt={formData.name || "Vista previa de la mascota"}
                        onError={() => setFailedImageURL(imageURL)}
                        className="max-h-60 w-auto object-cover"
                    />
                </div>
            )}

            {/* Campos de la mascota */}
            <div className="bg-white m-5 rounded-lg shadow-md p-6 w-full max-w-9/10 md:max-w-3xl flex flex-col gap-4">

                <p className="text-xs text-gray-500"><span className="text-red-400">*</span> Campos obligatorios</p>

                <Field label="URL de la imagen de perfil" htmlFor="cover_photo_url" required={isNew} error={errors.cover_photo_url}>
                    <input type="url" maxLength={700} placeholder="https://..." {...fieldProps("cover_photo_url")} />
                </Field>

                <Field label="Nombre" htmlFor="name" required error={errors.name}>
                    <input type="text" maxLength={100} {...fieldProps("name")} />
                </Field>

                <Field label="Especie" htmlFor="species" required error={errors.species}>
                    <select {...fieldProps("species")}>
                        <option value="" disabled>Selecciona...</option>
                        <option value="dog">Perro</option>
                        <option value="cat">Gato</option>
                    </select>
                </Field>

                <Field label="Raza" htmlFor="breed" error={errors.breed}>
                    <input type="text" maxLength={100} {...fieldProps("breed")} />
                </Field>

                <Field label="Edad (años)" htmlFor="age_years" error={errors.age_years}>
                    <input type="text" inputMode="numeric" maxLength={2} {...fieldProps("age_years")} />
                </Field>

                <Field label="Edad (meses)" htmlFor="age_months" error={errors.age_months}>
                    <input type="text" inputMode="numeric" maxLength={2} {...fieldProps("age_months")} />
                </Field>

                <Field label="Género" htmlFor="gender" required error={errors.gender}>
                    <select {...fieldProps("gender")}>
                        <option value="" disabled>Selecciona...</option>
                        <option value="male">Masculino</option>
                        <option value="female">Femenino</option>
                    </select>
                </Field>

                <Toggle label="Castrado" name="is_neutered" checked={formData.is_neutered} onChange={handleChange} />
                <Toggle label="Vacunado" name="is_vaccinated" checked={formData.is_vaccinated} onChange={handleChange} />
                <Toggle label="Disponible" name="is_available" checked={formData.is_available} onChange={handleChange} />

                <Field label="Personalidad" htmlFor="personality">
                    <textarea rows={3} {...fieldProps("personality")} />
                </Field>

                <Field label="Historia" htmlFor="story">
                    <textarea rows={5} {...fieldProps("story")} />
                </Field>

                <Field label="Responsabilidades del adoptante" htmlFor="adopter_responsibilities">
                    <textarea rows={3} {...fieldProps("adopter_responsibilities")} />
                </Field>

                {Object.values(errors).some(Boolean) && (
                    <p role="alert" className="text-red-500 text-sm text-center bg-red-50 py-2 rounded-xl">
                        Revisa los campos marcados en rojo.
                    </p>
                )}

                <div className="text-center mt-2">
                    <button
                        type="submit"
                        disabled={isBusy}
                        className="bg-teal-400 text-custom-text-color px-6 py-2 rounded cursor-pointer hover:bg-pink-primary hover:text-white hover:font-bold transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {submitLabel}
                    </button>
                </div>
            </div>
        </form>
    )
}

/* ── Sub-componentes ── */

function Field({ label, htmlFor, required, error, children }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-[14rem_1fr] gap-1 sm:gap-4 sm:items-start">
            <label htmlFor={htmlFor} className="text-gray-700 font-bold sm:pt-2">
                {label}:
                {required && <span className="text-red-400 ml-1">*</span>}
            </label>
            <div>
                {children}
                {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
            </div>
        </div>
    );
}

function Toggle({ label, name, checked, onChange }) {
    return (
        <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[14rem_1fr] gap-4 items-center">
            <label htmlFor={name} className="text-gray-700 font-bold">{label}:</label>
            <label className="flex items-center gap-2 cursor-pointer w-fit">
                <input
                    type="checkbox"
                    id={name}
                    name={name}
                    checked={checked}
                    onChange={onChange}
                    className="sr-only peer"
                />
                <span className="relative w-11 h-6 rounded-full bg-gray-300 transition peer-checked:bg-teal-400 peer-focus-visible:ring-2 peer-focus-visible:ring-pink-400 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-5 after:h-5 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5"></span>
                <span className="text-sm text-gray-600 w-6">{checked ? "Sí" : "No"}</span>
            </label>
        </div>
    );
}

export default AnimalForm;
