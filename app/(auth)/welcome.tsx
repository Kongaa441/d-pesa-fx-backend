import React, { useEffect, useRef } from "react";
import { router } from "expo-router";
import { View, Text, Image, StyleSheet, Animated } from "react-native";

export default function WelcomeScreen() {
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const bounce = (animation: Animated.Value, delay: number) => {
      return Animated.loop(
        Animated.sequence([
          Animated.delay(delay),

          Animated.timing(animation, {
            toValue: -12,
            duration: 300,
            useNativeDriver: true,
          }),

          Animated.timing(animation, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
        ]),
      );
    };

    bounce(dot1, 0).start();
    bounce(dot2, 180).start();
    bounce(dot3, 360).start();

    const timer = setTimeout(() => {
      router.replace("/(auth)/auth");
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/welcome-image.png")}
        style={styles.image}
      />

      <Text style={styles.title}>Welcome to D-PESA FX</Text>

      <Text style={styles.description}>
        Deposit, Withdraw, Trade and Manage your Deriv account instantly from
        one secure application.
      </Text>

      <View style={styles.loader}>
        <Animated.View
          style={[
            styles.dot,
            {
              transform: [{ translateY: dot1 }],
            },
          ]}
        />

        <Animated.View
          style={[
            styles.dot,
            {
              transform: [{ translateY: dot2 }],
            },
          ]}
        />

        <Animated.View
          style={[
            styles.dot,
            {
              transform: [{ translateY: dot3 }],
            },
          ]}
        />
      </View>

      <Text style={styles.loadingText}>Loading...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
  },

  image: {
    width: "100%",
    height: 420,
    resizeMode: "cover",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1565C0",
    marginTop: 35,
    textAlign: "center",
    paddingHorizontal: 20,
  },

  description: {
    fontSize: 18,
    color: "#555",
    textAlign: "center",
    lineHeight: 28,
    marginTop: 15,
    paddingHorizontal: 25,
  },

  loader: {
    flexDirection: "row",
    marginTop: 45,
    alignItems: "center",
    justifyContent: "center",
  },

  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#1565C0",
    marginHorizontal: 8,
  },

  loadingText: {
    marginTop: 18,
    fontSize: 18,
    fontWeight: "600",
    color: "#1565C0",
  },
});
