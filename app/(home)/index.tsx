import { useAuth } from "@clerk/expo";
import React from "react";
import { Pressable, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const index = () => {
  const { signOut } = useAuth();
  return (
    <SafeAreaView>
      <Text>
        <Pressable onPress={() => signOut()} className="text-white">
          <Text className="text-foreground">Sign Out</Text>
        </Pressable>
      </Text>
    </SafeAreaView>
  );
};

export default index;
