import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { supabase } from "@/lib/supabase";

export default function Index() {
  const [email, setEmail] = useState("");

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setEmail(data.user?.email ?? "");
    });
  }, []);

  async function sair() {
    await supabase.auth.signOut();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Você entrou como:</Text>
      <Text style={styles.email}>{email}</Text>

      <Pressable style={styles.botao} onPress={sair}>
        <Text style={styles.textoBotao}>Sair</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 24,
  },
  texto: {
    fontSize: 16,
    color: "#666",
  },
  email: {
    fontSize: 18,
    fontWeight: "bold",
  },
  botao: {
    marginTop: 24,
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#c62828",
  },
  textoBotao: {
    color: "#c62828",
    fontWeight: "bold",
  },
});