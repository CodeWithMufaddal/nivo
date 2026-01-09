import React, { useState } from "react"
import DynamicScreen from "./screens/DynamicScreen"
import { homeScreen, profileScreen } from "./sdui/mockScreens"
import { SDUIScreen, SDUIAction } from "./sdui/types"

export default function App() {
  const [screen, setScreen] = useState("home")

  const currentScreen: SDUIScreen =
    screen === "home" ? homeScreen : profileScreen

  function handleAction(action: SDUIAction) {
    if (action.type === "navigate") {
      setScreen(action.route)
    }
  }

  return <DynamicScreen screen={currentScreen} onAction={handleAction} />
}
