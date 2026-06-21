import { View } from "react-native";
import { Button, Text } from "react-native-paper";
export default function Main() {
	return (
		<View style={{ flex: 1, alignItems: "center" }}>
			<Text>Hello</Text>
			<Button icon="camera" mode="contained" onPress={() => console.log("Pressed")}>
				Press me
			</Button>
		</View>
	);
}
