import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import type { DummyTask } from './index'
import StatusBar from './StatusBar'

type ListItemsProps = {
    item: DummyTask
}

const ListItems = ({item}: ListItemsProps) => {
  return (
    <View style = {styles.mainContainer}>
      <Text style = {styles.headingContainer}>{item.task}</Text>
      <View style = {styles.statusContainer}>
        <StatusBar status={item.status}/>
      </View>
    </View>
  )
}

export default ListItems

const styles = StyleSheet.create({
    mainContainer : {
        width:"100%",
        marginBottom: 5,
        padding:10,
        backgroundColor: "#c5c5bdff",
        borderWidth: 2,
        borderRadius: 20,
        borderColor: "grey",
    },
    headingContainer : {
        fontSize:20,
    },
    statusContainer : {
        padding: 2,
        width: "40%",
    }
})