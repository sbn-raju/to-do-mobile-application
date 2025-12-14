import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import ListItems from "./ListItems";

//Making the types of task dummy list.
export interface DummyTask {
  id: number;
  task: string;
  status: "pending" | "in_progress" | "completed";
}

//This is the home screen where we will add the list of the different tasks.
const DUMMY_TASKS: DummyTask[] = [
  {
    id: 1,
    task: "Learn Typscripts",
    status: "pending",
  },
  {
    id: 2,
    task: "Learn React Native",
    status: "pending",
  },
  {
    id: 3,
    task: "Learn React",
    status: "in_progress",
  },
  {
    id: 4,
    task: "Get Vegtables from the market",
    status: "completed",
  },
  {
    id: 5,
    task: "Practice JavaScript ES6 features",
    status: "pending",
  },
  {
    id: 6,
    task: "Build a simple React Native Todo App",
    status: "pending",
  },
  {
    id: 7,
    task: "Learn Git and GitHub basics",
    status: "pending",
  },
  {
    id: 8,
    task: "Read about REST APIs and HTTP methods",
    status: "pending",
  },
  {
    id: 9,
    task: "Prepare a daily learning schedule",
    status: "pending",
  },
];
const Home = () => {
  const [visible, setVisible] = useState(false);
  const [task, setTask] = useState("");
  const [allTask, setAllTask] = useState(DUMMY_TASKS);

  const addTask = () => {
    if (!task.trim()) return;

  const newTask: DummyTask = {
    id: Date.now(),
    task: task,
    status: "pending",
  };

  setAllTask((prev) => [newTask, ...prev]); 
  setTask("");    
  setVisible(false);
  }


  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.mainConatiner}>
        <View style={styles.headingContainer}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Ionicons name="checkmark-done-outline" size={24} color="#333" />
            <Text style={styles.textContainer}>Tasks</Text>
          </View>
          <Pressable style={styles.button} onPress={() => setVisible(true)}>
            <Ionicons name="add" size={20} color="#fff" />
            <Text style={styles.buttonText}>Add Task</Text>
          </Pressable>
        </View>
        <View style={styles.listContainer}>
          <FlatList
            data={allTask}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => <ListItems item={item} />}
          />
        </View>

        {/* Modal */}
        <Modal
          visible={visible}
          transparent
          animationType="fade"
          onRequestClose={() => setVisible(false)}
        >
          <View style={styles.overlay}>
            <View style={styles.popup}>
              <Text style={styles.title}>Add New Task</Text>
              <TextInput placeholder="Add Task" style={styles.input} value={task} onChangeText={setTask}/>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Pressable
                  style={styles.addBtn}
                  onPress={addTask}
                >
                  <Text style={{ color: "#fff" }}>Add Task</Text>
                </Pressable>
                <Pressable
                  style={styles.closeBtn}
                  onPress={() => setVisible(false)}
                >
                  <Text style={{ color: "#fff" }}>Close</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  mainConatiner: {
    flex: 1,
    padding: 10,
    marginTop: 10,
  },
  headingContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: "10%",
  },
  textContainer: {
    marginLeft: 2,
    fontSize: 25,
    fontWeight: "bold",
  },
  listContainer: {
    width: "100%",
    height: "100%",
    overflow: "scroll",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#4F46E5",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  popup: {
    width: "80%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
  },
  input: {
    padding: 4,
    borderWidth: 2,
    borderColor: "#b8b8b8",
    borderRadius: 4,
  },
  closeBtn: {
    margin: 5,
    backgroundColor: "#EF4444",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  addBtn: {
    margin: 5,
    backgroundColor: "#00ff00ff",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
});
