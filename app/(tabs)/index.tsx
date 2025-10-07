import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.view}>
      <Text>Hello this is the home screen</Text>
      <Link href="/login" style={styles.navButton}>
        Login
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  view: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  navButton: {
    width: 200,
    height: 20,
    backgroundColor: "coral",
    textAlign: "center",
    borderRadius: 8,
  },
});
