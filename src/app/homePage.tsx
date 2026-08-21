import {Text , View} from 'react-native';
import { Ionicons} from '@react-native-vector-icons/ionicons';
export default function HomePage(){
    return(
        <View style={{ flex:1, justifyContent: 'center' , alignItems: 'center'}}>
            <Ionicons name="person" size={24} color="blue"/>
            <Text style= {{ fontSize: 20, marginTop: 10}}> User Profile Working!</Text>
        </View>
    );
}