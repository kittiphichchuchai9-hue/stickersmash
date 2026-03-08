import {
    FlatList,
    Image,
    ImageSourcePropType,
    TouchableOpacity,
} from "react-native";

type Props = {
  onSelect: (image: ImageSourcePropType) => void;
  onCloseModal: () => void;
};

export default function EmojiList({ onSelect, onCloseModal }: Props) {
  const emoji = [
    require("../../assets/images/emoji1.png"),
    require("../../assets/images/emoji2.png"),
    require("../../assets/images/emoji3.png"),
    require("../../assets/images/emoji4.png"),
    require("../../assets/images/emoji5.png"),
    require("../../assets/images/emoji6.png"),
    require("../../assets/images/emoji7.png"),
    require("../../assets/images/emoji8.png"),
    require("../../assets/images/emoji9.png"),
    require("../../assets/images/emoji10.png"),
    require("../../assets/images/emoji11.png"),
  ];

  return (
    <FlatList
      horizontal
      data={emoji}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() => {
            onSelect(item);
            onCloseModal();
          }}
        >
          <Image
            source={item}
            style={{ width: 100, height: 100, margin: 10 }}
          />
        </TouchableOpacity>
      )}
    />
  );
}
