import React from "react"
import { View } from "react-native"
import { SDUIScreen } from "../sdui/types"
import { renderComponent } from "../sdui/renderer"

export default function DynamicScreen({
    screen,
    onAction,
}: {
    screen: SDUIScreen
    onAction: (action: any) => void
}) {
    return (
        <View style={{ padding: 20 }}>
            {screen.components.map((c, index) => (
                <View key={index}>{renderComponent(c, onAction)}</View>
            ))}
        </View>
    )
}
