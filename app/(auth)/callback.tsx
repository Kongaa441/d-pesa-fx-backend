import { useEffect } from "react";
import { router, useLocalSearchParams } from "expo-router";
import {
    ActivityIndicator,
    View,
    StyleSheet
} from "react-native";

export default function Callback() {

    const {

        token,

        existingUser,

        signupSessionId,

        error

    } = useLocalSearchParams();

    useEffect(() => {

        // OAuth failed

        if (error) {

            alert(error);

            router.replace("/(auth)/connect-deriv");

            return;

        }

        // Existing User

        if (existingUser === "true" && token) {

            // Later we'll save JWT securely

            router.replace("/(tabs)/dashboard");

            return;

        }

        // New User

        if (signupSessionId) {

            router.replace({

                pathname: "/(auth)/complete-signup",

                params: {

                    signupSessionId

                }

            });

            return;

        }

        // Invalid callback

        router.replace("/(auth)/connect-deriv");

    }, []);

    return (

        <View style={styles.container}>

            <ActivityIndicator
                size="large"
                color="#1565C0"
            />

        </View>

    );

}

const styles = StyleSheet.create({

    container: {

        flex: 1,

        justifyContent: "center",

        alignItems: "center",

        backgroundColor: "#FFFFFF"

    }

});





