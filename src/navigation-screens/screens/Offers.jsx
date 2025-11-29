import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, FlatList } from 'react-native';

const data = [
  { id: 1, name: 'Remaining Points' },
  { id: 2, name: 'Categories' },
  { id: 3, name: 'Promotions' },
];

const Offers = () => {
  const renderItem = ({ item }) => {
    if (item.id === 1) {
      return (
          <View>
            <Text style={styles.title}>Remaining Points</Text>
             return (
      <TouchableOpacity style={styles.card}>
        <View style={styles.leftSection}>
          <Text style={styles.title}>
            Get 25% OFF on Online{'\n'}
            Shopping at ...............
          </Text>
        </View>
        <Image source={require('../assets/phone.png')} style={styles.icon} />
      </TouchableOpacity>
);
          </View>
          
      );
    }

   
    if (item.id === 2 ){
      return (
          <View>
            <Text style={styles.title}>Categories</Text>
            <View style={styles.rowContainer}>
            <TouchableOpacity style={styles.card1}>
                <Image source={require('../assets/foodpanda.png')} style={styles.icon1} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.card1}>
                    <Image source={require('../assets/abc.png')} style={styles.icon1} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.card1}>
                        <Image source={require('../assets/joyland.png')} style={styles.icon1} />
                        </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.title} >Show More</Text>
          </TouchableOpacity>
          </View>
      );
    }
    if (item.id === 3 ){
      return (
          <View>
            <Text style={styles.title}>Promotions</Text>
              <Image source={require('../assets/bcd.png')} style={styles.image} />
          </View>
      );
      
    }
    return (
          <View>
            <Text>{item.name}</Text>
          </View>
        );

    
  };

  return (
    <View style={{ flex: 1, paddingBottom: 70 }}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default Offers;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#d2e8ff',
    borderRadius: 20,
    padding: 50,
    marginVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 5,
    width: '90%',
    alignSelf: 'center',
    paddingBottom: 30,
  },
  card1: {
    backgroundColor: '#d2e8ff',
    borderRadius: 10,
    padding: 20,
    marginVertical: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    width:100,
  },
  leftSection: {
    width: '70%',
  },
  title: {
    fontSize: 20,
    paddingLeft:10,
     fontWeight: 'bold',
    color: '#003366',
    fontWeight: 'bold',
    color: '#003366',
    marginBottom: 6,
  },
  label: {
    fontSize: 14,
    color: '#666',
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
    width: 150,
    height: 150,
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
   icon1: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },
  rowContainer: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  width: '100%',
  marginTop: 10,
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
image: {
    width: '100%',
    height: 150,
    resizeMode: 'contain',
  },
});