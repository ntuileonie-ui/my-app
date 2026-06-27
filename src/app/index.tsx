import{useState} from "react";
import { ThemedText } from "@/components/themed-text";
import { SafeAreaView} from "react-native-safe-area-context";
import { Text,TouchableOpacity,StyleSheet } from "react-native";
import Welcome from '../components/welcome';
import { Link } from "expo-router";

export default function Homepage() {
  const [count, setCount] = useState(0);
  function handleIncreaseCount() {
    setCount(count + 1);
  }

  return (
    <SafeAreaView>
      <Welcome PageName="Homepage" />
      <Text>the value of count is {count}</Text>

     
      <Link href="/explore" style={{ marginTop: 20 }}>
        <ThemedText>Go to Explore</ThemedText>
      </Link>
    </SafeAreaView>
  );

};
