import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ImageBackground } from 'react-native';

const Otp = () => {
    const Navigation = useNavigation();
  const [otp, setOtp] = useState(['', '', '', '']);
  const [showCredentials, setShowCredentials] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const refs = [];

  const handleChange = (text, index) => {
    
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
    if (text && index < otp.length - 1) refs[index + 1].focus();
  };
  const handelUpdsatePassword = () => {
     if (!email.trim() || !password.trim()) {
    alert("Please enter both email and password.");
    return;
  }
    Navigation.navigate('Navigation');
  };

  return (
  <ImageBackground source={require('./assets/Start.png')} style={styles.background}>
    <View style={styles.mainContainer}>

      {/* Show Heading only if OTP screen is visible */}
      {!showCredentials && (
        <Text style={styles.heading}>Enter OTP</Text>
      )}

      {/* Hide OTP boxes when credentials show up */}
      {!showCredentials && (
        <View style={styles.otpContainer}>
          {otp.map((value, index) => (
            <TextInput
              key={index}
              ref={(r) => (refs[index] = r)}
              style={styles.otpInput}
              value={value}
              onChangeText={(text) => handleChange(text, index)}
              maxLength={1}
              keyboardType="number-pad"
            />
          ))}
        </View>
      )}

      {/* Verify Button only for OTP screen */}
      {!showCredentials && (
        <TouchableOpacity style={styles.verifyButton} onPress={() => {
  if (otp.includes('')) {
    alert("Please enter full OTP.");
    return;
  }
  alert("OTP Verified Successfully!");
  setShowCredentials(true);
}}
>
          <Text style={styles.verifyButtonText}>Verify</Text>
        </TouchableOpacity>
      )}

      {/* Show credentials screen when verify is clicked */}
      {showCredentials && (
        <View style={styles.credentialContainer}>
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            style={styles.credentialInput}
            keyboardType="email-address"
          />
          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={styles.credentialInput}
          />
          <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.verifyButton} onPress={handelUpdsatePassword}>
            <Text style={styles.verifyButtonText}>Update Password</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.verifyButton}>
            <Text style={styles.verifyButtonText}>Resend Otp</Text>
          </TouchableOpacity>
        </View>
        </View>
      )}

    </View>
  </ImageBackground>
);
}


const styles = StyleSheet.create({
     background: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingTop: 270,
    },
    mainContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent',
        paddingHorizontal: 20,
    },
    heading: {
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 25,
        color: '#2c3e50',
        textAlign: 'center',
    },
    otpContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '80%',
        columnGap: 12,            
        marginBottom: 24,         
    },
    otpInput: {
        width: 58,
        height: 58,
        borderWidth: 2,
        borderRadius: 12,
        textAlign: 'center',
        fontSize: 22,
        backgroundColor: '#fff',
        borderColor: '#53b9f0ff',
        color: '#2c3e50',
        fontWeight: 'bold',
        elevation: 3,
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    verifyButton: {
        backgroundColor: '#53b9f0ff',
        paddingVertical: 12,
        paddingHorizontal: 25,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 3,
        shadowOpacity: 0.2,
        shadowRadius: 4,
        marginTop: 16,           
    },
    verifyButtonText: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: '600',
        alignItems: 'center',
        textAlign: 'center',
    },
  credentialContainer: {
    width: '80%',
    marginTop: 20,
    gap: 12,
  },
  credentialInput: {
    height: 50,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 12,
    backgroundColor: '#53b9f0ff',
  },
  buttonRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  width: '100%',
  marginTop: 2,
  gap: 10,
},

});

export default Otp;
