export type SDUIScreen = {
    screen: string
    components: SDUIComponent[]
}

export type SDUIComponent =
    | {
        type: "text"
        props: {
            value: string
            variant?: "title" | "body"
        }
    }
    | {
        type: "button"
        props: {
            label: string
            action: SDUIAction
        }
    }

export type SDUIAction =
    | {
        type: "navigate"
        route: string
    }
