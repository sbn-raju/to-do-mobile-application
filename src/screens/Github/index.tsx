import Loader from "@/src/components/Loader";
import React, { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import RepoList from "./RepoList";
import UserDetailsCard from "./UserDetailsCard";

/* NOTE: In this page we will be having the user's github name we will fetch and display the following features.
# Fetch the user details #
1. Username -> take it from the state it self.
2. Avatar -> Take it from the first componen of the first repo.
3. Followers -> Take the url from the above data and again call the fetch to get the followers list.
4. Total Repos Count -> length of the repos.

# Fetch the user's followers details #
1. Follower name (username)
2. Follower avatar
3. Follower id

# User's Repo details
1. Repos id -> get it from the data we get.
2. Repos name -> get it from the data we get.
3. Repos topic 
4. Repos Language 
*/
export interface UserDetails {
  username: string,
  avatar: string,
  followers: string,
  repos_count: number | null
}

export interface UserRepoDetails {
  repo_id: string,
  repo_name: string,
  repo_topis: string[],
  repo_language: string
}


const Github = () => {
  const [isLoading, setIsloading] = useState<boolean>(false);
  const [repos, setRepos] = useState("");
  const [username, setUsername] = useState<string>("");
  const [userDetails, setUserDetails] = useState<UserDetails>({
    username: "",
    repos_count: null,
    avatar: "",
    followers: ""
  });
  const [userRepoDetails, setUserRepoDetails] = useState<UserRepoDetails[]>([]);

  //Fetch the repos from the github api.
  const handleRepos = () => {
    if(!username){
        alert("Please Enter github username")
        return;
    }

    //Setting loading to true.
    setIsloading(true);

    //Fetching the data from the github
    fetch(`https://api.github.com/users/${username}/repos`)
      .then((data) => data.json())
      .then((data) => {
  
        setRepos(data[Math.floor(Math.random() * data?.length)]?.name);
        console.log(data[0]?.owner?.login)
        setUserDetails({
            username: data[0]?.owner?.login,
            repos_count: data?.length,
            avatar: data[0]?.owner?.avatar_url,
            followers: data[0]?.owner?.followers_url
        });
        const mappedRepos: UserRepoDetails[] = data?.map((repo: any) => ({
          repo_id: repo.id,
          repo_name: repo.name,
          repo_topics: repo.topics ?? [],
          repo_language: repo.language,
        }));

  setUserRepoDetails(mappedRepos);
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setIsloading(false);
      });
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <SafeAreaView style={{flex: 1}}>
      <View style={styles.mainContainer}>
        <Text style={styles.headingContainer}>Github Repos</Text>

        <TextInput
          placeholder="Enter your github username"
          style={styles.inputContainer}
          value={username}
          onChangeText={setUsername}
        />
        <Pressable style={styles.buttonContainer} onPress={handleRepos}>
          <Text style={styles.buttonTextContainer}>Fetch Repository List</Text>
        </Pressable>

        <View>
          {userDetails.username && <UserDetailsCard userDetails={userDetails}/>}
        </View>

        <View style={{flex: 1}}>
          {userDetails.username && <FlatList data={userRepoDetails} keyExtractor={(item) => item.repo_id} renderItem={({item}) => <RepoList userRepoDetails={item}/>}  showsVerticalScrollIndicator={false}/>}
        </View>

      </View>
    </SafeAreaView>
  );
};

export default Github;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    padding: 10,
  },
  headingContainer: {
    padding: 10,
    fontSize: 20,
    fontWeight: "600",
  },
  inputContainer: {
    padding: 8,
    borderWidth: 2,
    borderColor: "blue",
    borderRadius: 4,
    marginBottom: 10,
    marginTop: 10,
  },
  buttonContainer: {
    width: "50%",
    display: "flex",
    alignItems: "center",
    padding: 10,
    backgroundColor: "#4eb5f5",
    borderWidth: 2,
    borderColor: "#03619c",
    borderRadius: 4,
  },
  buttonTextContainer: {
    color: "white",
  },
});
