import React from "react"
import { View, StyleSheet } from "react-native"
import { SDUIComponent, SDUIAction } from "../sdui/types"
import { renderComponent } from "../sdui/renderer"

type Props = {
    layout?: "column" | "row" | "stack"
    scope?: "screen" | "local"
    align?: "start" | "center" | "end" | "bottomRight"
    width?: "auto" | "full"
    items: SDUIComponent[]
    onAction: (action: SDUIAction) => void
    screenData: Record<string, any>
}

export default function ContainerBlock({
    layout,
    scope = "local",
    align,
    width,
    items,
    onAction,
    screenData
}: Props) {
    /**
     * -------------------------
     * 1. Derive defaults
     * -------------------------
     */
    const effectiveLayout =
        layout ?? (scope === "screen" ? "stack" : "column")

    const effectiveWidth =
        width ?? (scope === "screen" ? "full" : "auto")

    /**
     * -------------------------
     * 2. Base container style
     * -------------------------
     */
    const containerStyle = [
        styles.base,
        effectiveLayout === "row" && styles.row,
        effectiveLayout === "column" && styles.column,
        effectiveLayout === "stack" && styles.stack,
        effectiveWidth === "full" && styles.fullWidth,
    ]

    /**
     * -------------------------
     * 3. Render
     * -------------------------
     */
    return (
        <View style={containerStyle}>
            {items.map((item, index) => {
                // Overlay positioning only for screen-level stacks
                if (
                    effectiveLayout === "stack" &&
                    scope === "screen" &&
                    align === "bottomRight"
                ) {
                    return (
                        <View key={index} style={styles.bottomRight}>
                            {renderComponent(item, onAction, screenData)}
                        </View>
                    )
                }

                return (
                    <React.Fragment key={index}>
                        {renderComponent(item, onAction, screenData)}
                    </React.Fragment>
                )
            })}
        </View>
    )
}

const styles = StyleSheet.create({
    base: {
        position: "relative",
    },

    row: {
        borderWidth:1,
        flexDirection: "row",
    },

    column: {
        flexDirection: "column",
    },

    stack: {
        // important: only stacks MAY overlay
        // flex is applied ONLY when scope === "screen"
        flex: 1,
    },

    fullWidth: {
        width: "100%",
    },

    bottomRight: {
        position: "absolute",
        bottom: 16,
        right: 16,
    },
})
