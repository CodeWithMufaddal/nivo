import { SDUIScreen } from "./types"

export const homeScreen: SDUIScreen = {
    screen: "home",
    components: [
        {
            type: "text",
            props: {
                value: "Welcome to Nivo",
                variant: "title",
            },
        },
        {
            type: "button",
            props: {
                label: "Go to Profile",
                action: {
                    type: "navigate",
                    route: "profile",
                },
            },
        },
    ],
}

export const profileScreen: SDUIScreen = {
    screen: "profile",
    components: [
        {
            type: "text",
            props: {
                value: "This is your profile",
                variant: "title",
            },
        },
    ],
}
