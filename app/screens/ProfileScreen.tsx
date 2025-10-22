import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

const ProfileScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/person.png")}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.text}>Selamat datang di halaman Profile</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  image: { width: 200, height: 200, marginBottom: 24 },
  text: { fontSize: 18, fontWeight: "bold" },
});

export default ProfileScreen;
