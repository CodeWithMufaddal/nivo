import { SDUIScreen } from "./types"

/* =======================
   HOME SCREEN
======================= */

export const homeScreen: SDUIScreen = {
    screen: "home",
    components: [
        {
            type: "container",
            when: { key: "user", exists: true },
            props: {
                layout: "column",
                items: [
                    {
                        type: "text",
                        props: {
                            value: "Hello, {{user.name}}",
                            variant: "title",
                        },
                    },
                    {
                        type: "text",
                        props: {
                            value: "Welcome to Nivo",
                            variant: "body",
                        },
                    },
                ],
            },
        },
        {
            type: "container",
            when: { key: "hobby", exists: true },
            props: {
                layout: "column",
                items: [
                    {
                        type: "text",
                        props: {
                            value: "My Hobbies",
                            variant: "title",
                        },
                    },
                    {
                        type: "container",
                        props: {
                            layout:'row',
                            items: [{
                                type: "forEach",
                                collection: "hobby",
                                itemName: "hob",
                                template: {
                                    type: "container",
                                    props: {
                                        layout: "row",
                                        items: [
                                            {
                                                type: "text",
                                                props: {
                                                    value: "{{hob.name}}",
                                                    variant: "body",
                                                },
                                            },
                                        ],
                                    },
                                }
                            }]
                        }
                    },
                ],
            },
        },
        {
            type: "container",
            when: { key: "addresses", exists: true },   
            props: {
                layout: "column",
                items: [
                    {
                        type: "text",
                        props: {
                            value: "Addresses",
                            variant: "title",
                        },
                    },

                    // EMPTY STATE
                    {
                        type: "container",
                        when: { key: "hasAddresses", equals: false },
                        props: {
                            items: [
                                {
                                    type: "text",
                                    props: {
                                        value: "No addresses found",
                                        variant: "body",
                                    },
                                },
                            ],
                        },
                    },

                    {
                        type: "container",
                        when: { key: "hasAddresses", equals: true },
                        props: {
                            layout: "row",
                            items: [
                                {
                                    type: "forEach",
                                    collection: "addresses",
                                    itemName: "address",
                                    template: {
                                        type: "container",
                                        props: {
                                            layout: "row",
                                            items: [
                                                {
                                                    type: "text",
                                                    props: {
                                                        value: "{{address.city}}",
                                                        variant: "body",
                                                    },
                                                },
                                            ],
                                        },
                                    },
                                },
                            ],
                        },
                    },

                ],
            },
        },
        // -------- AUTH ACTIONS --------
        {
            type: "container",
            props: {
                layout: "column",
                items: [
                    {
                        type: "button",
                        when: { key: "isLoggedIn", equals: false },
                        props: {
                            label: "Go to Profile",
                            variant: "primary",
                            action: { type: "navigate", route: "profile" },
                        },
                    },
                    {
                        type: "button",
                        when: { key: "isLoggedIn", equals: true },
                        props: {
                            label: "Login",
                            variant: "primary",
                            action: { type: "navigate", route: "profile" },
                        },
                    },
                ],
            },
        },

        // -------- OVERLAY LAYER (FAB) --------
        {
            type: "container",
            when: { key: "isLoggedIn", equals: true },
            props: {
                layout: "stack",
                scope: "screen",
                align: "bottomRight",
                items: [
                    {
                        type: "button",
                        props: {
                            label: "Floating Action",
                            variant: "secondary",
                            action: { type: "navigate", route: "profile" },
                        },
                    },
                ],
            },
        },
    ],
}

/* =======================
   PROFILE SCREEN
======================= */

export const profileScreen: SDUIScreen = {
    screen: "profile",
    components: [
        // -------- CONTENT --------
        {
            type: "container",
            props: {
                layout: "column",
                items: [
                    {
                        type: "text",
                        props: {
                            value: "This is your profile",
                            variant: "title",
                        },
                    },
                    {
                        type: "button",
                        props: {
                            label: "Go Home",
                            variant: "primary",
                            action: { type: "navigate", route: "home" },
                        },
                    },
                ],
            },
        },

        // -------- OVERLAY FAB --------
        {
            type: "container",
            props: {
                layout: "stack",
                scope: "screen",
                align: "bottomRight",
                items: [
                    {
                        type: "button",
                        props: {
                            label: "+",
                            variant: "secondary",
                            action: { type: "navigate", route: "home" },
                        },
                    },
                ],
            },
        },
    ],
}
