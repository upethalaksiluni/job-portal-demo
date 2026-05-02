function Card({ children, hoverable = false, flat = false, elevated = false, className = "", ...rest }) {
    const classes = [
        "card",
        hoverable && "card--hoverable",
        flat && "card--flat",
        elevated && "card--elevated",
        className,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div className={classes} {...rest}>
            {children}
        </div>
    );
}

export function CardBody({ children, className = "" }) {
    return <div className={`card-body ${className}`}>{children}</div>;
}

export function CardHeader({ children, className = "" }) {
    return <div className={`card-header ${className}`}>{children}</div>;
}

export function CardFooter({ children, className = "" }) {
    return <div className={`card-footer ${className}`}>{children}</div>;
}

export default Card;