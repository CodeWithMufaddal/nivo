/* =======================
   SCREEN
======================= */

export type SDUIScreen = {
    screen: string
    components: SDUIComponent[]
}

/* =======================
   BASE TYPES
======================= */
type WhenCondition =
    | { key: string; equals: boolean | string | number }
    | { key: string; exists: true }

export type BaseNode = {
    when?: WhenCondition
}

export type ForEachComponent = BaseNode & {
    type: "forEach"
    collection: string
    itemName: string
    template: SDUIComponent
}

/* =======================
   COMPONENTS
======================= */

export type SDUIComponent = TextComponent | ButtonComponent | ContainerComponent | ForEachComponent

/* ---------- TEXT ---------- */

export type TextComponent = BaseNode & {
    type: "text"
    props: {
        value: string
        variant?: "title" | "body"
    }
}


/* ---------- BUTTON ---------- */

export type ButtonComponent = BaseNode & {
    type: "button"
    props: {
        label: string
        variant?: "primary" | "secondary" | "ghost"
        action: SDUIAction
    }
}


/* ---------- CONTAINER ---------- */

export type ContainerComponent = BaseNode & {
    type: "container"
    props: {
        layout?: "column" | "row" | "stack"
        scope?: "screen" | "local"
        align?: "start" | "center" | "end" | "bottomRight"
        width?: "auto" | "full"
        items: SDUIComponent[]
    }
}



/* =======================
   ACTIONS
======================= */

export type SDUIAction = "goBack" | NavigateAction

export type NavigateAction = {
    type: "navigate"
    route: string
}

