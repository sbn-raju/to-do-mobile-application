import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const StatusBar = ({status} : {status: string}) => {
    const changeColorStatus = (status: string): string =>{
        if(status === "pending"){
            return "Pending";
        }else if(status === "in_progress"){
            return "In Progress"
        }else{
            return "Completed"
        }
    }
  return (
    <View style = {styles.mainConatiner}>
      <Text style = {[styles.textContainer, status === "pending" && styles.textStatusPending, status === "completed" && styles.textStatusCompleted, status === "in_progress" && styles.textStatusInProgress]}>{changeColorStatus(status)}</Text>
    </View>
  )
}

export default StatusBar

const styles = StyleSheet.create({
    mainConatiner: {
        alignItems: "flex-start"
    },
    textContainer: {
        padding: 4,
        borderWidth: 2,
        borderRadius: 14,
    },
    textStatusPending : {
        color:"#700404",
        backgroundColor:"#f7baba",
        borderColor: "red"
    },
    textStatusInProgress : {
        color:"#5e5e02ff",
        backgroundColor:"#f0f0a2ff",
        borderColor: "yellow"
    },
    textStatusCompleted : {
        color:"#024a06",
        backgroundColor:"#b8f2c8",
        borderColor: "green"
    }

})