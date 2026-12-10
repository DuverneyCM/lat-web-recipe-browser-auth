import { useFormWithValidation } from "../hooks/useFormWithValidation";

export default function RegisterPage() {
  const { values, errors, isValid, handleChange } = useFormWithValidation();

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!isValid) return;
    // La lógica de registro se añadirá más adelante.
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <h1 className="form__title">Registrarse</h1>
      <div className="form__input-container">
        <label className="form__label" htmlFor="registerEmail">
          Correo electrónico
          <input
            id="registerEmail"
            name="email"
            type="email"
            required
            className="form__input"
            value={values.email ?? ""}
            onChange={handleChange}
          />
        </label>
        {errors.email && <p className="form__error">{errors.email}</p>}
      </div>
      <div className="form__input-container">
        <label className="form__label" htmlFor="registerPassword">
          Contraseña
          <input
            id="registerPassword"
            name="password"
            type="password"
            minLength={8}
            required
            className="form__input"
            value={values.password ?? ""}
            onChange={handleChange}
          />
        </label>
        {errors.password && <p className="form__error">{errors.password}</p>}
      </div>
      <button className="form__submit-btn" type="submit" disabled={!isValid}>
        Registrarse
      </button>
    </form>
  );
}
