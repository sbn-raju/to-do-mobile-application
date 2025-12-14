import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { UserRepoDetails } from "./index";

type RepoListProps = {
  userRepoDetails: UserRepoDetails;
};

const RepoList: React.FC<RepoListProps> = ({ userRepoDetails }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.repoName}>{userRepoDetails.repo_name}</Text>

      {userRepoDetails.repo_language && (
        <Text style={styles.language}>
          Language: {userRepoDetails.repo_language}
        </Text>
      )}

      {userRepoDetails.repo_topis?.length > 0 && (
        <Text style={styles.topics}>
          Topics: {userRepoDetails.repo_topis.join(", ")}
        </Text>
      )}
    </View>
  );
};

export default RepoList;

const styles = StyleSheet.create({
  container: {
    padding: 12,
    marginVertical: 6,
    borderRadius: 6,
    backgroundColor: "#f4f4f4",
  },
  repoName: {
    fontSize: 16,
    fontWeight: "600",
  },
  language: {
    marginTop: 4,
    color: "#555",
  },
  topics: {
    marginTop: 4,
    color: "#777",
    fontSize: 12,
  },
});
