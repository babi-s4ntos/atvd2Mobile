import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Feather } from "@expo/vector-icons";

export default function HomeScreen() {
  const profile = {
    nome: "",
    sobrenome: "",
    idade: undefined,
    instituicao: "",
    curso: "",
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Seja bem-vindo ao PerfilApp</Text>

      {/* Primeira seção */}
      <View style={styles.card}>
        <Text style={styles.description}>
          Descubra e gerencie suas informações pessoais de forma prática e rápida.
          Use a aba <Text style={styles.highlight}>"Perfil"</Text> para acessar
          todos os seus dados.
        </Text>
      </View>

      {/* Segunda seção */}
      <View style={styles.card}>
        {/* Ícone de perfil roxo com contorno */}
        <View style={styles.iconContainer}>
          <View style={styles.iconBorder}>
            <Feather name="user" size={100} color="#A855F7" />
          </View>
        </View>

        <Text style={styles.text}>
          <Text style={styles.label}>
            O que é o PerfilApp?{"\n\n"}
          </Text>
          É como ter uma ficha digital completa no seu celular. Todas as suas informações importantes ficam organizadas e fáceis de consultar.
        </Text>

        <View style={styles.list}>
          <Text style={styles.listItem}>• Primeiro Nome</Text>
          <Text style={styles.listItem}>• Sobrenome</Text>
          <Text style={styles.listItem}>• Idade</Text>
          <Text style={styles.listItem}>• Instituição de Ensino</Text>
          <Text style={styles.listItem}>• Curso</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0A0A",
    padding: 20,
  },
  title: {
    color: "#A855F7",
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    marginTop: 10,
  },
  card: {
    backgroundColor: "#1A1A1A",
    borderRadius: 15,
    padding: 20,
    marginVertical: 10,
    borderWidth: 2, // contorno roxo
    borderColor: "#A855F7",
    shadowColor: "#A855F7",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 5,
  },
  description: {
    color: "#E0E0E0",
    textAlign: "center",
    fontSize: 16,
    lineHeight: 22,
  },
  highlight: {
    color: "#C084FC",
    fontWeight: "bold",
  },
  iconContainer: {
    alignSelf: "center",
    marginVertical: 15,
  },
  iconBorder: {
    borderWidth: 3,
    borderColor: "#A855F7",
    borderRadius: 80,
    padding: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "#CCCCCC",
    fontSize: 15,
    lineHeight: 22,
    textAlign: "justify",
  },
  label: {
    color: "#C084FC",
    fontWeight: "600",
    fontSize: 16,
  },
  list: {
    marginTop: 10,
    paddingLeft: 10,
  },
  listItem: {
    color: "#E9D5FF",
    fontSize: 15,
    marginBottom: 5,
  },
});
