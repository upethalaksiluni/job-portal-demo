function Button({
                    children,
                    variant = "primary",
                    size = "",
                    full = false,
                    loading = false,
                    disabled = false,
                    onClick,
                    type = "button",
                    className = "",
                    as: Tag = "button",
                    href,
                    to,
                    ...rest
                }) {
    const classes = [
        "btn",
        `btn--${variant}`,
        size && `btn--${size}`,
        full && "btn--full",
        loading && "btn--loading",
        className,
    ]
        .filter(Boolean)
        .join(" ");

    if (Tag === "a" || href) {
        return (
            <a href={href} className={classes} {...rest}>
                {loading && <span className="btn__spinner" />}
                {children}
            </a>
        );
    }

    return (
        <Tag
            type={type}
            className={classes}
            disabled={disabled || loading}
            onClick={onClick}
            {...rest}
        >
            {loading && <span className="btn__spinner" />}
            {children}
        </Tag>
    );
}

export default Button;