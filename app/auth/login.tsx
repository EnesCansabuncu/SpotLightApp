import { COLORS } from "@/constants/theme";
import { useSSO } from "@clerk/clerk-expo";
import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { styles } from "../../styles/auth.styles";

import { useRouter } from "expo-router";

export default function login() {
  const {startSSOFlow}=useSSO()
  const router=useRouter()
  const handleGoogleSignIn= async()=>{
    try {
      const {createdSessionId,setActive}=await startSSOFlow({strategy:"oauth_google"})
      if(setActive&&createdSessionId){
        setActive({session:createdSessionId})
        router.replace("/")
      }
    } catch (error) {
      console.error(error)
    }

  }
  return (
    <View style={styles.container}>
      <View style={styles.brandSection}>
        <View style={styles.logoContainer}>
          <Ionicons name="leaf" size={30} color={COLORS.primary} />
        </View>
        <Text style={styles.appName}>spotlight</Text>
        <Text style={styles.tagline}>dont miss anything</Text>
      </View>
      <View style={styles.illustrationContainer}>
        <Image
          source={require("../../assets/images/login.png")}
          style={styles.illustration}
          resizeMode="contain"
        />
      </View>
      <View style={styles.loginSection}>
        <TouchableOpacity style={styles.googleButton}
        onPress={handleGoogleSignIn}>
            <View style={styles.googleIconContainer}>
            <Ionicons name="logo-google" size={20} color={COLORS.surface}/>
            </View>
            <Text style={styles.googleButtonText}>Contiune With google</Text>
        </TouchableOpacity>
        <Text style={styles.termsText}>Privacy policy</Text>
      </View>
    </View>
  );
}
