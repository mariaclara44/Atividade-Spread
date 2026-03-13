

import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';


export default function App() {
  const [contador, setContador] = useState(0); 

  const incrementar = () => {
    setContador(contador + 1); 
  }

  const decrementar = () => {
    setContador(contador - 1); 
  }

  const resetar = () => {
    setContador(0); 
  }

  return (
   <View style={styles.container} >
    <Text style={styles.titulo}>Contador Digital</Text> 
    <Text style={styles.numero}>{contador}</Text>

  <View style={styles.linhaDeBotoes} >
        <TouchableOpacity style={[styles.botao, styles.botaoMenos]} onPress={decrementar}>
            <Text style={styles.botaoTexto}>-</Text>
          </TouchableOpacity>

        <TouchableOpacity style={[styles.botao, styles.botaoMais]} onPress={incrementar}>
            <Text style={styles.botaoTexto}>-</Text>
          </TouchableOpacity>

        <TouchableOpacity style={[styles.botao, styles.botaoReset]} onPress={resetar}>
            <Text style={styles.botaoTexto}>Reset</Text>
          </TouchableOpacity>
    </View>
</View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffc5d7',
    padding: 20, 
  },
  titulo: {
    fontSize: 28, 
    fontWeight: 'bold', 
    marginBotton: 20, 
    color: '#75394d', 
  }, 
  numero: {
    fontSize: 48, 
    fontWeight: 'bold', 
    marginBotton: 30, 
    colorr: '#311b92'
  }, 
  linhaBotoes: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    width: '60%', 
    marginBottom: 20, 
  },
  botao: {
    width: 60, 
    height: 60,
    borderRadius: 30, 
    justifyContent: 'center', 
    elevation: 4, 
  }, 
  botaoMais: {
    backgroundColor: '#ff8393', 
  },
  botaoMenos: {
    backgroundColor: '#ff8393', 
  },
  botaoTexto: {
    fontSize: 24, 
    color: '#fff', 
    fontWeight: 'bold', 
  },
  botaoReset: {
    marginTop: 10, 
    paddingVertical: 10, 
    paddingHorizontal: 20, 
    backgroundColor: '#ff8696', 
    borderRadius: 5, 
  },
  botaoTextoReset: {
    fontSize: 18, 
    color: '#fff', 
    fontWeight: 'bold', 
  }
});