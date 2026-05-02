function Input({
                   label,
                   id,
                   type = "text",
                   placeholder,
                   value,
                   onChange,
                   error,
                   hint,
                   icon,
                   required = false,
                   disabled = false,
                   className = "",
                   ...rest
               }) {
    return (
        <div className={`input-group ${className}`}>
            {label && (
                <label htmlFor={id} className={`input-label${required ? " input-label--required" : ""}`}>
                    {label}
                </label>
            )}
            <div className="input-wrapper">
                {icon && <span className="input-icon">{icon}</span>}
                <input
                    id={id}
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    disabled={disabled}
                    className={[
                        "input-field",
                        icon && "input-field--with-icon",
                        error && "input-field--error",
                    ]
                        .filter(Boolean)
                        .join(" ")}
                    {...rest}
                />
            </div>
            {error && <span className="input-error-msg">{error}</span>}
            {hint && !error && <span className="input-hint">{hint}</span>}
        </div>
    );
}

export default Input;