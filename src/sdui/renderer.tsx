import React from "react"
import TextBlock from "../sdui-components/TextBlock"
import ButtonBlock from "../sdui-components/ButtonBlock"
import ContainerBlock from "../sdui-components/ContainerBlock"
import { SDUIComponent, SDUIAction } from "./types"

function shouldRender(
    component: SDUIComponent,
    screenData: Record<string, any>
): boolean {
    if (!component.when) return true
    if (!screenData) return false

    if ("equals" in component.when) {
        return screenData[component.when.key] === component.when.equals
    }

    if ("exists" in component.when) {
        return screenData[component.when.key] !== undefined
    }

    return true
}

function resolveValue(
    value: string,
    context: Record<string, any>
): string {
    if (typeof value !== "string") return value

    return value.replace(/\{\{(.+?)\}\}/g, (_, expression) => {
        const path = expression.trim().split(".")
        let result = context

        for (const key of path) {
            result = result?.[key]
            if (result === undefined) return ""
        }

        return String(result)
    })
}




export function renderComponent(
    component: SDUIComponent,
    onAction: (action: SDUIAction) => void,
    screenData: Record<string, any>
): React.ReactNode {
    if (!shouldRender(component, screenData)) return null

    switch (component.type) {
        case "text":
            return (
                <TextBlock
                    value={resolveValue(component.props.value, screenData)}
                    variant={component.props.variant}
                />
            )

        case "button":
            return (
                <ButtonBlock
                    label={component.props.label}
                    variant={component.props.variant}
                    onPress={() => onAction(component.props.action)}
                />
            )

        case "container":
            return (
                <ContainerBlock
                    layout={component.props.layout}
                    scope={component.props.scope}
                    align={component.props.align}
                    width={component.props.width}
                    items={component.props.items}
                    onAction={onAction}
                    screenData={screenData}
                />
            )
        case "forEach": {
            const list = screenData?.[component.collection]

            if (!Array.isArray(list)) return null

            return list.map((item, index) => {
                const itemData = {
                    ...screenData,
                    [component.itemName]: item,
                }

                return (
                    <React.Fragment key={index}>
                        {renderComponent(
                            component.template,
                            onAction,
                            itemData
                        )}
                    </React.Fragment>
                )
            })
        }
        default:
            return null
    }
}