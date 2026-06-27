import { SafeAreaView } from "react-native-safe-area-context";
import { Text, Image, StyleSheet, TouchableOpacity} from "react-native";
import Welcome from '../components/welcome';
import nature from '../../assets/images/nature.jpg';
import { Link } from "expo-router";
import { ThemedText } from "@/components/themed-text";

export default function Explore() {
 const styles = {
  image: {
    width: "90%",
    height: 200,
    alignSelf: 'center',
    marginTop: 15,
    borderRadius: 10
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 10,
    width: 150,
    height: 50,
    alignSelf: 'center',
    marginTop: 10,
    marginLeft: 20,
    borderRadius: 50,
  },
 };

  return ( 
    <SafeAreaView>
      <Welcome PageName="Explore" />
      {/*<Image source={nature} style={{ width:"90%", height: 200 ,alignSelf:'center', marginTop:15, borderRadius: 10 }} /> */}
      <Image source={nature} style={styles.image} />

      <TouchableOpacity style={styles.button}>
       <Text
       style={{alignself: "center", fontWeight: 600, color: "red"}}
       >
        explore more
        </Text>
      </TouchableOpacity>

      <Link href="/" style={{ marginTop: 20 }}>
        <ThemedText>Go to Homepage</ThemedText>
      </Link>

    </SafeAreaView>
  );

}
