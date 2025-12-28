import React from "react"
import { Button } from "react-native"

export default function ButtonBlock({
    label,
    onPress,
}: {
    label: string
    onPress: () => void
}) {
    return <Button title={label} onPress={onPress} />
}
