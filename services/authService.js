import * as SecureStore from "expo-secure-store";

import { API_BASE_URL } from "../constants/config";

export async function getProfile() {

    const token = await SecureStore.getItemAsync("jwt");

    const response = await fetch(

        `${API_BASE_URL}/api/auth/profile`,

        {

            headers: {

                Authorization: `Bearer ${token}`

            }

        }

    );

    return await response.json();

}
