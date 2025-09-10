import React, { useState } from "react";
import { View, Text, TextInput, Button, ScrollView } from "react-native";

export default function FormScreen({ navigation }) {
  const [student_id, setStudentId] = useState("");
  const [full_name, setFullName] = useState("");
  const [course, setCourse] = useState("");
  const [year_level, setYearLevel] = useState("");
  const [date_registered, setDateRegistered] = useState(new Date().toISOString().slice(0,10));

  const onSubmit = () => {
    const values = { student_id, full_name, course, year_level, date_registered };
    navigation.navigate("Confirm", { values });
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Text>Student ID</Text>
      <TextInput value={student_id} onChangeText={setStudentId} placeholder="e.g. 24-0001" style={{ borderWidth:1, padding:8, borderRadius:8 }} />

      <Text>Full Name</Text>
      <TextInput value={full_name} onChangeText={setFullName} placeholder="e.g. Juan Dela Cruz" style={{ borderWidth:1, padding:8, borderRadius:8 }} />

      <Text>Course</Text>
      <TextInput value={course} onChangeText={setCourse} placeholder="e.g. BSIT" style={{ borderWidth:1, padding:8, borderRadius:8 }} />

      <Text>Year Level</Text>
      <TextInput value={year_level} onChangeText={setYearLevel} keyboardType="numeric" placeholder="e.g. 1" style={{ borderWidth:1, padding:8, borderRadius:8 }} />

      <Text>Date Registered (YYYY-MM-DD)</Text>
      <TextInput value={date_registered} onChangeText={setDateRegistered} style={{ borderWidth:1, padding:8, borderRadius:8 }} />

      <Button title="Submit" onPress={onSubmit} />
    </ScrollView>
  );
}