import React from "react"
import { Text } from "react-native"

export default function TextBlock({
    value,
    variant,
}: {
    value: string
    variant?: "title" | "body"
}) {
    return (
        <Text
            style={{
                fontSize: variant === "title" ? 24 : 16,
                marginBottom: 12,
            }}
        >
            {value}
        </Text>
    )
}
