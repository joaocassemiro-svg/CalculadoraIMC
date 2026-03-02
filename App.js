import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';

export default function App() {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [imc, setImc] = useState(null);
  const [classificacao, setClassificacao] = useState('');
  const [mensagem, setMensagem] = useState('');

  function classificarIMC(valor) {
    if (valor < 18.5)
      return { nivel: 'Abaixo do peso', msg: 'Atenção à sua alimentação.' , cor: '#3498db'};
    if (valor < 25)
      return { nivel: 'Peso normal', msg: 'Parabéns! Continue mantendo hábitos saudáveis.' , cor: '#2ecc71'};
    if (valor < 30)
      return { nivel: 'Sobrepeso', msg: 'Fique atento à alimentação e exercícios.' , cor: '#f1c40f'};
    if (valor < 35)
      return { nivel: 'Obesidade Grau I', msg: 'Atenção: procure orientação profissional.' , cor: '#e67e22'};
    if (valor < 40)
      return { nivel: 'Obesidade Grau II', msg: 'Risco elevado. Procure acompanhamento médico.' , cor: '#e74c3c'};
    
    return { nivel: 'Obesidade Grau III (Mórbida)', msg: 'Risco muito alto. Procure orientação médica urgente.' , cor: '#c0392b'};
  }

  function calcularIMC() {
    if (!peso || !altura) {
      Alert.alert('Erro', 'Preencha todos os campos.');
      return;
    }

    const pesoNum = parseFloat(peso.replace(',', '.'));
    let alturaNum = parseFloat(altura.replace(',', '.'));

    if (isNaN(pesoNum) || isNaN(alturaNum) || pesoNum <= 0 || alturaNum <= 0) {
      Alert.alert('Erro', 'Digite valores válidos e positivos.');
      return;
    }

    // Converter altura automaticamente se digitada em cm
    if (alturaNum > 3) {
      alturaNum = alturaNum / 100;
    }

    const resultado = pesoNum / (alturaNum * alturaNum);
    const dados = classificarIMC(resultado);

    setImc(resultado.toFixed(2));
    setClassificacao(dados.nivel);
    setMensagem(dados.msg);
  }

  function limparCampos() {
    setPeso('');
    setAltura('');
    setImc(null);
    setClassificacao('');
    setMensagem('');
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.titulo}>Calculadora de IMC</Text>

        <TextInput
          style={styles.input}
          placeholder="Digite seu peso (kg)"
          keyboardType="numeric"
          value={peso}
          onChangeText={setPeso}
        />

        <TextInput
          style={styles.input}
          placeholder="Digite sua altura (m ou cm)"
          keyboardType="numeric"
          value={altura}
          onChangeText={setAltura}
        />

        <TouchableOpacity style={styles.botao} onPress={calcularIMC}>
          <Text style={styles.textoBotao}>Calcular IMC</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.botao, styles.botaoLimpar]} onPress={limparCampos}>
          <Text style={styles.textoBotao}>Limpar</Text>
        </TouchableOpacity>

        {imc && (
          <View style={styles.card}>
            <Text style={styles.resultado}>Seu IMC: {imc}</Text>
            <Text style={styles.classificacao}>{classificacao}</Text>
            <Text style={styles.mensagem}>{mensagem}</Text>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f4f6f8',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#2c3e50'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    backgroundColor: '#fff'
  },
  botao: {
    backgroundColor: '#3498db',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10
  },
  botaoLimpar: {
    backgroundColor: '#4CAF50'
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold'
  },
  card: {
    marginTop: 25,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 4
  },
  resultado: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10
  },
  classificacao: {
    fontSize: 18,
    marginBottom: 5
  },
  mensagem: {
    fontSize: 16,
    color: '#555'
  }
});