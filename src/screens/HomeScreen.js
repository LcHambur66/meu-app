import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const HomeScreen = ({ navigation }) => {
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Home Screen</Text>

            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate('Details')}
            >
                <Text style={styles.buttonText}>Go to Details</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate('Profile')}
            >
                <Text style={styles.buttonText}>Go to Profile</Text>
            </TouchableOpacity>
        </View>
    )
}