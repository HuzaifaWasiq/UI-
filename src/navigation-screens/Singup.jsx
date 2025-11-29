import { View, Text, TextInput, StyleSheet, ImageBackground } from 'react-native'
import React from 'react'
import { TouchableOpacity } from 'react-native';
import { useState } from 'react';

const Singup = ({ navigation }) => {
    const [email, setEmail] = useState('');
    // const [password, setPassword] = useState('');
    const handleLogin = () => {
        if (!email.trim()) {
    alert('Please enter a valid email address.');
    return;
  }
        console.log('User-Name', email );
        // console.log('Password', password );
        setEmail('');
        // setPassword('');
        navigation.navigate('Otp');
    }
  return (
    <ImageBackground source={require('./assets/Start.png')} style={styles.background}>
      <View style={styles.container}>
        {/* <Text style={styles.heading}>Please Recycle</Text> */}
        <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />
        {/* <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry /> */}
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Find</Text>
        </TouchableOpacity>
        {/* <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Signup</Text>
        </TouchableOpacity> */}
      </View>
    </ImageBackground>
  )
}
const styles = StyleSheet.create({
    background: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingTop: 300,
        backgroundColor: 'transparent',
    },
    container: {
      width: '100%',
        justifyContent: 'center',
        paddingHorizontal: 20,
        alignItems: 'center',
        paddingTop: 40,
        backgroundColor: 'transparent',
    },
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        color: '#333', 
    },
    input: {
      width: '100%',
        height: 50,
        borderColor: 'gray',
        borderWidth: 1,
        marginBottom: 20,
        paddingHorizontal: 15,
        borderRadius :12,
        backgroundColor: '#53b9f0ff',
        fontSize :16,
        color: '#333',
    },
    button: {
        backgroundColor: '#53b9f0ff',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius:12,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
})

export default Singup