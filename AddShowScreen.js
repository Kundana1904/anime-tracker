import React,{useState} from "react";
import { View,Text,TextInput,Button,StyleSheet,Alert } from "react-native";
import { useDispatch } from "react-redux";
import { addShow } from "./watchlistSlice";
import {v4 as uuidv4} from 'uuid';
export default function AddShowScreen({navigation}){
    const dispatch=useDispatch();
    const [title,setTitle]=useState('');
    const [totalEpisodes,setTotalEpisodes]=useState('');
    const [image,setImage]=useState('');

    const handleAdd=()=>{
        if(!title || !totalEpisodes){
         Alert.alert('Please enter title and number of episodes');
         return;
        }
        dispatch(addShow({
            id:uuidv4(),
            title,
            totalEpisodes:parseInt(totalEpisodes),
            progress:0,
            notes:'',
            image
        }));
        navigation.goBack();
    };
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Add New Anime</Text>
            <TextInput
            placeholder="Anime Title"
            value={title}
            onChangeText={setTitle}
            style={styles.input}
            />
            <TextInput 
            placeholder="Total Episodes"
            keyboardType="numeric"
            value={totalEpisodes}
            onChangeText={setTotalEpisodes}
            style={styles.input}
            />
            <TextInput
            placeholder="Image URL (optional)"
            value={image}
            onChangeText={setImage}
            style={styles.input}
            />
            <Button title="Add to Watchlist" onPress={handleAdd}/>
        </View>
    );
}
const styles=StyleSheet.create({
    container:{padding:20},
    title:{fontSize:20,fontWeight:'bold',marginBottom:20},
    input:{
        borderWidth:1,
        borderColor:'#ccc',
        marginBottom:15,
        padding:10,
        borderRadius:5,
    },
});