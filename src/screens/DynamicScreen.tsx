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
    const screenData = {
        isLoggedIn: false,
        user: {
            name: "John Doe",
            age: 23,
        },
        hobby: [{
            name: "Cricket",
            level: "BASIC",
            tags: ['sports', 'hobby', 'national-game']
        },
        {
            name: "Swimming",
            level: "MEDIUM",
             
            tags: ['sports', 'fun', 'national-game']
        },
        {
            name: "Chess",
            level: "ADVANCE",
            tags: ['indoor', 'love', 'game']
        }],
        hasAddresses: true,
        addresses: [
            {
                id: "addr_1",
                city: "Mumbai",
                state: "MH",
                country: "India",
            },
            {
                id: "addr_2",
                city: "Pune",
                state: "MH",
                country: "India",
            },
        ],

        showAddAddressCTA: true,
    }
    return (
        <View style={{ flex: 1, padding: 20, backgroundColor: 'white' }}>
            {screen.components.map((c, index) => (
                <View key={index}>{renderComponent(c, onAction, screenData)}</View>
            ))}
        </View>
    )
}
