export function resolveButtonProps(props: {
    variant?: "primary" | "secondary" | "ghost"
}) {
    const variant = props.variant ?? "primary"

    const styles = {
        primary: {
            backgroundColor: "#2563eb",
            textColor: "#fff",
        },
        secondary: {
            backgroundColor: "#e5e7eb",
            textColor: "#000",
        },
        ghost: {
            backgroundColor: "transparent",
            textColor: "#2563eb",
        },
    }[variant]

    return {
        backgroundColor: styles.backgroundColor,
        textColor: styles.textColor,
    }
}
