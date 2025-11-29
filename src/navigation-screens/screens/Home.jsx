import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, FlatList } from 'react-native';


const data = [
  { id: 1, name: 'Our Statistics' },
  { id: 2, name: 'Get Rewards' },
  { id: 3, name: 'Spend Bazar' },
  { id: 4, name: 'Scrap Bazar' },
];

const Home = () => {
  const renderItem = ({ item }) => {
    if (item.id === 1) {
      return (
        <TouchableOpacity style={styles.card}>
          <View style={styles.leftSection}>
            <Text style={styles.title}>Our Statistics</Text>
            <View style={styles.row}>
              <Image source={require('../assets/Vector.png')} style={styles.smallIcon} />
              <View>
                <Text style={styles.label}>Recovered</Text>
                <Text style={styles.value}>1,163,247,954</Text>
                <Text style={styles.smallValue}>Pet Bottles</Text>
              </View>
            </View>
            <View style={styles.row}>
              <Image source={require('../assets/img.png')} style={styles.smallIcon} />
              <View>
                <Text style={styles.label}>Recovered</Text>
                <Text style={styles.value}>52,575,100</Text>
                <Text style={styles.smallValue}>Plastic (Kg)</Text>
              </View>
            </View>
          </View>
          <Image source={require('../assets/statistics.png')} style={styles.icon} />
        </TouchableOpacity>
      );
    }

    if (item.id === 2) {
      return (
        <TouchableOpacity style={styles.card}>
          <View>
            <Text style={styles.title}>Get Rewards</Text>
            <Text style={styles.label}>
              Please Recycle Through Our {"\n"} RVMs and claim your Reward
            </Text>
          </View>
          <Image source={require('../assets/rvm.png')} style={styles.icon} />
        </TouchableOpacity>
      );
    }

    if (item.id === 3) {
      return (
        <TouchableOpacity style={styles.card}>
          <View>
            <Text style={styles.title}>Spend Reward</Text>
            <Text style={styles.label}>Available Coins</Text>
            <Text style={styles.value}>56</Text>
          </View>
          <Image source={require('../assets/rewards.png')} style={styles.icon} />
        </TouchableOpacity>
      );
    }

    if (item.id === 4) {
      return (
        <TouchableOpacity style={styles.card}>
          <View>
            <Text style={styles.title}>Scrap Bazar</Text>
            <Text style={styles.label}>Available Coins</Text>
            <Text style={styles.value}>56</Text>
          </View>
          <Image source={require('../assets/coin.png')} style={styles.icon} />
        </TouchableOpacity>
      );
    }

      return (
        <View>
          <Text>{item.name}</Text>
        </View>
      );
  };

  return (
    <View style={{ flex: 1, paddingBottom: 70, }}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
      showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#d2e8ff',
    borderRadius: 20,
    padding: 20,
    marginVertical: 10,
    flexDirection: 'row',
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
    fontStyle: 'shadow',
    fontWeight: 'bold',
    color: 'rgba(252, 248, 248, 1)',
  },
  value: {
    fontSize: 18,
    fontStyle: 'shadow',
    fontWeight: 'bold',
    color: '#f2f6faff',
  },
  smallValue: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#102385ff',
    marginBottom: 6,
  },
  icon: {
    width: 120,
    height: 120,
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
});