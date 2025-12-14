import { Image } from "expo-image";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { UserDetails } from "./index";

type UserDetailsProps = {
  userDetails: UserDetails;
};

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

const UserDetailsCard = ({ userDetails }: UserDetailsProps) => {
  return (
    <View style={styles.mainConatiner}>
      <View style={styles.imageConatiner}>
        <Image
          source={{ uri: userDetails.avatar }}
          placeholder={{ blurhash }}
          contentFit="fill"
          transition={1000}
          style={styles.image}
        />
      </View>
      <View style={styles.detailsContainer}>
        <Text style={styles.usernamBlock}>{userDetails.username}</Text>
        <Text>{userDetails.repos_count} Repositries </Text>
      </View>
    </View>
  );
};

export default UserDetailsCard;

const styles = StyleSheet.create({
  mainConatiner: {
    display: "flex",
    flexDirection: "row",
    padding: 8,
    marginTop: 4,
    borderWidth: 2,
    borderColor: "black",
    borderRadius: 12,
    backgroundColor: "#c2d4f0"
  },
  imageConatiner: {
    width: "25%", 
    height: 100,
  },
  image:{
    width: "100%", 
    height: "100%" ,
    borderRadius: 12
  },
  detailsContainer: {
    padding:10,
    marginLeft: 8,
  },
  usernamBlock: {
    fontSize: 20
  },

});
