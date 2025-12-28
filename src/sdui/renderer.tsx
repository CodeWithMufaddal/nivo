import React from "react"
import TextBlock from "../sdui-components/TextBlock"
import ButtonBlock from "../sdui-components/ButtonBlock"
import { SDUIComponent } from "./types"

export function renderComponent(
    component: SDUIComponent,
    onAction: (action: any) => void
) {
    switch (component.type) {
        case "text":
            return (
                <TextBlock
                    value={component.props.value}
                    variant={component.props.variant}
                />
            )

        case "button":
            return (
                <ButtonBlock
                    label={component.props.label}
                    onPress={() => onAction(component.props.action)}
                />
            )

        default:
            return null
    }
}
