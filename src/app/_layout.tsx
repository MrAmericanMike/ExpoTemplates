import { DefaultTheme, Stack, ThemeProvider } from "expo-router";
import type { MD3Theme } from "react-native-paper";
import { MD3DarkTheme, PaperProvider } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

const TEXT_COLOR = "aliceblue";
const BG_COLOR = "#101020";

const PAPER_THEME: MD3Theme = {
	...MD3DarkTheme,
	colors: {
		...MD3DarkTheme.colors,
		background: BG_COLOR,
		onBackground: TEXT_COLOR,
		onSurface: TEXT_COLOR
	}
};

const NAV_THEME = {
	...DefaultTheme,
	colors: {
		...DefaultTheme.colors,
		background: BG_COLOR,
		text: TEXT_COLOR,
		primary: MD3DarkTheme.colors.primary
	}
};

export default function StackLayout() {
	return (
		<PaperProvider theme={PAPER_THEME}>
			<ThemeProvider value={NAV_THEME}>
				<SafeAreaView style={{ flex: 1, backgroundColor: BG_COLOR }}>
					<Stack
						screenOptions={{
							contentStyle: {
								backgroundColor: BG_COLOR
							},
							headerStyle: { backgroundColor: BG_COLOR },
							headerTintColor: TEXT_COLOR
						}}>
						<Stack.Screen name="index" options={{ headerShown: false }} />
					</Stack>
				</SafeAreaView>
			</ThemeProvider>
		</PaperProvider>
	);
}
