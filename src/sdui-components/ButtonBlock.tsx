import React from "react"
import { TouchableOpacity, Text } from "react-native"

export default function ButtonBlock({
  label,
  variant = "primary",
  onPress,
}: {
  label: string
  variant?: "primary" | "secondary" | "ghost"
  onPress: () => void
}) {
  const styles = {
    primary: {
      backgroundColor: "#2563eb",
      color: "#fff",
    },
    secondary: {
      backgroundColor: "#e5e7eb",
      color: "#000",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "#2563eb",
    },
  }[variant]

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        padding: 12,
        borderRadius: 8,
        backgroundColor: styles.backgroundColor,
        marginVertical: 6,
      }}
    >
      <Text style={{ color: styles.color, textAlign: "center" }}>
        {label}
      </Text>
    </TouchableOpacity>
  )
}
