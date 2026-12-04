export function InputField({
  fieldName,
  fields,
  handleChange,
  type = "text",
  children,
  ...rest
}) {
  return (
    <div className="form-field">
      <label htmlFor={`site-${fieldName}`} className="form-label">
        {children}
      </label>
      <input
        type={type}
        autoComplete="off"
        className="form-input"
        id={`site-${fieldName}`}
        name={fieldName}
        value={fields[fieldName]} //non posso usare il template literal perchè l'oggetto verrebbe convertito in stringa ([object Object].name)
        onChange={handleChange}
        {...rest}
      />
    </div>
  );
}

export function TextAreaField({
  fieldName,
  fields,
  handleChange,
  children,
  ...rest
}) {
  return (
    <div className="form-field">
      <label htmlFor={`site-${fieldName}`} className="form-label">
        {children}
      </label>
      <textarea
        name={fieldName}
        value={fields[fieldName]}
        onChange={handleChange}
        id={`site-${fieldName}`}
        autoComplete="off"
        className="form-input min-h-24 resize-y"
        {...rest}
      ></textarea>
    </div>
  );
}

export function CheckedInputField({
  fieldName,
  fields,
  handleChange,
  children,
  ...rest
}) {
  return (
    <div className="flex items-center gap-2.5 pt-1">
      <input
        name={fieldName}
        checked={fields[fieldName]}
        onChange={handleChange}
        type="checkbox"
        id={`site-${fieldName}`}
        className="form-checkbox"
        {...rest}
      />
      <label htmlFor={`site-${fieldName}`} className="form-checkbox-label">
        {children}
      </label>
    </div>
  );
}
export function FileUploadField({
  fieldName,
  handleChange,
  children,
  ...rest
}) {
  return (
    <div className="flex items-center gap-2.5 pt-1">
      <label htmlFor={`site-${fieldName}`} className="form-label">
        {children}
      </label>
      <input
        name={fieldName}
        onChange={handleChange}
        type="file"
        id={`site-${fieldName}`}
        accept="image/*"
        className="form-upload"
        {...rest}
      />
    </div>
  );
}

export function SelectField({
  fieldName,
  fields,
  handleChange,
  statoDaMappare,
  children,
  ...rest
}) {
  return (
    <div className="form-field">
      <label htmlFor={`site-${fieldName}`} className="form-label">
        {children}
      </label>
      <select
        name={fieldName}
        value={fields[fieldName]}
        onChange={handleChange}
        id={`site-${fieldName}`}
        autoComplete="off"
        className="form-input"
        {...rest}
      >
        <option value="">-- Seleziona --</option>
        {statoDaMappare.map((elem) => (
          <option key={elem.id} value={elem.id}>
            {elem.name}
          </option>
        ))}
      </select>
    </div>
  );
}
