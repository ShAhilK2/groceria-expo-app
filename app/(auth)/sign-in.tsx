import useSocialAuth from "@/hooks/useSocialAuth";
import { useAuth } from "@clerk/expo";
import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignInScreen() {
  const { isSignedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isSignedIn) {
      router.replace("/(home)");
    }
  }, [isSignedIn, router]);

  const { loadingStrategy, handleSocialAuth } = useSocialAuth();

  const isGoogleLoading = loadingStrategy === "oauth_google";
  const isAppleLoading = loadingStrategy === "oauth_apple";
  const isGithubLoading = loadingStrategy === "oauth_github";

  const isLoading = isGoogleLoading || isAppleLoading || isGithubLoading;

  return (
    <SafeAreaView
      className="flex-1 bg-primary dark:bg-secondary"
      edges={["top"]}
    >
      {/* decorative elements */}

      <View className="absolute -left-16 top-12 h-56 w-56 rounded-full bg-primary/80 dark:bg-background/40" />
      <View className="absolute right-[-74px] top-40 h-72 w-72 rounded-full bg-primary/70 dark:bg-background/35" />

      {/* content */}
      <View className="px-6 pt-4">
        <Text className="text-center text-5xl font-extrabold tracking-tight text-primary-foreground uppercase font-mono dark:text-foreground">
          Groceria
        </Text>
        <Text className="mt-1 text-center text-[14px] text-primary-foreground/75 dark:text-foreground/75">
          Plan Smarter. Shop happier
        </Text>

        <View className="mt-6 rounded-[30px] border border-white/20 bg-white/10 p-2">
          <Image
            source={require("../../assets/images/auth.png")}
            style={{ width: "100%", height: 250 }}
            resizeMode="contain"
          />
        </View>
      </View>

      {/* auth section */}
      <View className="mt-8 flex-1 rounded-t-[36px] bg-card px-6 pb-8 pt-6">
        <View className="self-center rounded-full bg-secondary px-3 py-1">
          <Text className="text-xs font-semibold uppercase tracking-[1px] text-secondary-foreground">
            Welcome Back
          </Text>
        </View>

        <Text className="mt-2 text-center text-sm leading-6 text-muted-foreground">
          Choose a social provider and jump right into your personalized grocery
          experience.
        </Text>

        <View className="mt-6">
          <Pressable
            disabled={isLoading}
            onPress={() => handleSocialAuth("oauth_google")}
            className={`mb-3 h-14 flex-row items-center rouned-2xl border border-border bg-card px-4 active:opacity-90 ${isLoading ? "opacity-70" : ""}`}
          >
            <View className="h-8 w-8 items-center justify-center rounded-full bg-white">
              <Image
                source={require("../../assets/images/google.png")}
                style={{ width: 24, height: 24 }}
                resizeMode="contain"
              />
            </View>
            <Text className="ml-3 flex-1 text-lg font-semibold text-foreground">
              Continue with Google
            </Text>
            <FontAwesome name="angle-right" size={24} color={"gray"} />
          </Pressable>
        </View>

        <Pressable
          disabled={isLoading}
          onPress={() => handleSocialAuth("oauth_apple")}
          className={`mb-3 h-14 flex-row items-center justify-between rouned-2xl border border-border bg-card px-4 active:opacity-90 ${isLoading ? "opacity-70" : ""}`}
        >
          <View className="h-8 w-8 items-center justify-center rounded-full bg-white">
            <Ionicons name="logo-apple" size={24} color="black" />
          </View>
          <Text className="ml-3 flex-1 text-lg font-semibold text-foreground">
            Continue with Apple
          </Text>
          <FontAwesome name="angle-right" size={24} color={"gray"} />
        </Pressable>

        <Pressable
          disabled={isLoading}
          onPress={() => handleSocialAuth("oauth_google")}
          className={`mb-3 h-14 flex-row items-center rouned-2xl border border-border bg-card px-4 active:opacity-90 ${isLoading ? "opacity-70" : ""}`}
        >
          <View className="h-8 w-8 items-center justify-center rounded-full bg-white">
            <Ionicons name="logo-github" size={24} color="black" />
          </View>
          <Text className="ml-3 flex-1 text-lg font-semibold text-foreground">
            Continue with Github
          </Text>
          <FontAwesome name="angle-right" size={24} color={"gray"} />
        </Pressable>
        <Text className="mt-3 text-center text-sm leading-5 text-muted-foreground">
          By continuing, you agree to our Terms and Privacy Policy.
        </Text>
      </View>
    </SafeAreaView>
  );
}
