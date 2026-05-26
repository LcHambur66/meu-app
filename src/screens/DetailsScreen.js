import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const DetailsScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
        <Text style={styles.title}>Details Screen</Text>

        <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.push('Details')}
        >
            <Text style={styles.buttonText}>Go to Details... again</Text>
        </TouchableOpacity>

        <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Home')}
        >
            <Text style={styles.buttonText}>Go to Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.goBack()}
        >
            <Text style={styles.buttonText}>Go Back</Text>
        </TouchableOpacity>
    </View>
  );
};