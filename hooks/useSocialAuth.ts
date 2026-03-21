import { useSSO } from "@clerk/expo";
import * as Linking from "expo-linking";
import * as WebBrowser from "expo-web-browser";
import { useState } from "react";
import { Alert } from "react-native";

// Required — warms up the browser for faster OAuth on Android
WebBrowser.maybeCompleteAuthSession();

const useSocialAuth = () => {
  const [loadingStrategy, setLoadingStrategy] = useState<string | null>(null);
  const { startSSOFlow } = useSSO();

  const handleSocialAuth = async (
    strategy: "oauth_google" | "oauth_github" | "oauth_apple",
  ) => {
    if (loadingStrategy) return;
    setLoadingStrategy(strategy);

    try {
      const redirectUrl = Linking.createURL("/"); // ← this was missing

      const { createdSessionId, setActive } = await startSSOFlow({
        strategy,
        redirectUrl, // ← required for Android to return to your app
      });

      if (!createdSessionId || !setActive) {
        Alert.alert("Error", "Failed to create session");
        return;
      }

      await setActive({ session: createdSessionId });
    } catch (error) {
      console.error(error); // ← log the real error first
      Alert.alert("Error", "Failed to authenticate, try again");
    } finally {
      setLoadingStrategy(null);
    }
  };

  return {
    loadingStrategy,
    handleSocialAuth,
  };
};

export default useSocialAuth;
