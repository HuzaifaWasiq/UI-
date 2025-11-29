import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { FlatList } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';
import { Image } from 'react-native';

const data = [
  { id: 1, name: 'Scan QR' }
];
const Scanner = () => {
  const renderItem = ({ item }) => {
    if (item.id === 1) {
      return (
        <View>
          <Text style={styles.title}>Scan QR</Text>
          <View>
            <TouchableOpacity style={styles.card}>
              <Text style={styles.label}>Read the QR code in the application if{"\n"}
                this option is available. To do this, click{"\n"}
                on the “Scan” button. Actual Picture picture {"\n"}
                Reverse Vending Machinges</Text>
              <Image source={require('../assets/scan.png')} style={styles.icon} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.title}>Scan</Text>
          </TouchableOpacity>
        </View>
        
      );
    }

    return (
      <View>
        <Text>{item.name}</Text>
      </View>
    );
  }
  return (
    <View>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
      />
    </View>
  )
}

export default Scanner
const styles = StyleSheet.create({
  card: {
    backgroundColor: '#d2e8ff',
    borderRadius: 20,
    padding: 20,
    marginVertical: 10,
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 5,
    width: '90%',
    alignSelf: 'center',
    paddingBottom: 30,
  },
  leftSection: {
    width: '70%',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#003366',
    marginBottom: 6,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 6,
  },
  value: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#004c8c',
  },
  smallValue: {
    fontSize: 12,
    color: '#666',
    marginBottom: 6,
  },
  icon: {
    width: 200,
    height: 200,
    resizeMode: 'contain',


  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  smallIcon: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
    marginRight: 8,
  },
  button:{
    backgroundColor:'#004c8c',
    borderRadius:10,
   padding:10,
   width:150,
  alignItems:'center',
   marginTop:50,
     alignSelf: 'center',  

},
});