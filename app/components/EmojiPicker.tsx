import { Modal, Pressable, Text, View } from "react-native";

export default function EmojiPicker({ isVisible, children, onClose }: any) {
  return (
    <Modal animationType="slide" transparent visible={isVisible}>
      <View style={{ flex: 1, backgroundColor: "#000000aa" }}>
        <View style={{ marginTop: "auto", backgroundColor: "#25292e" }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              padding: 16,
            }}
          >
            <Text style={{ color: "#fff" }}>Choose a sticker</Text>
            <Pressable onPress={onClose}>
              <Text style={{ color: "#fff" }}>✕</Text>
            </Pressable>
          </View>
          {children}
        </View>
      </View>
    </Modal>
  );
}
