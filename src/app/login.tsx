import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { supabase } from "@/lib/supabase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function entrar() {
    setErro("");
    setCarregando(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: senha,
    });

    setCarregando(false);
    if (error) {
      setErro("E-mail ou senha incorretos.");
    }
  }

  async function criarConta() {
    setErro("");

    if (senha.length < 6) {
      setErro("A senha precisa ter pelo menos 6 caracteres.");
      return;
    }

    setCarregando(true);

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password: senha,
    });

    setCarregando(false);

    if (error) {
      setErro(
        error.message.includes("already registered")
          ? "Este e-mail já tem conta. Toque em Entrar."
          : "Não foi possível criar a conta. Confira o e-mail."
      );
      return;
    }

    if (data.user && data.user.identities?.length === 0) {
      setErro("Este e-mail já tem conta. Toque em Entrar.");
      return;
    }

    if (!data.session) {
      setErro("Conta criada. Confirme seu e-mail para entrar.");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>ValidaFarma</Text>
      <Text style={styles.subtitulo}>Controle de validade da sua farmácia</Text>

      <TextInput
        style={styles.campo}
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.campo}
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      {erro !== "" && <Text style={styles.erro}>{erro}</Text>}

      {carregando ? (
        <ActivityIndicator size="large" />
      ) : (
        <>
          <Pressable style={styles.botao} onPress={entrar}>
            <Text style={styles.textoBotao}>Entrar</Text>
          </Pressable>

          <Pressable style={styles.botaoSecundario} onPress={criarConta}>
            <Text style={styles.textoBotaoSecundario}>Criar conta</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    gap: 12,
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitulo: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 24,
  },
  campo: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
  },
  erro: {
    color: "#c62828",
    textAlign: "center",
  },
  botao: {
    backgroundColor: "#1565c0",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  textoBotao: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  botaoSecundario: {
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1565c0",
  },
  textoBotaoSecundario: {
    color: "#1565c0",
    fontSize: 16,
    fontWeight: "bold",
  },
});