import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {

  const [cuenta,setCuenta] =useState(0)

  const cambiarValor =(cambio :number)=>{
    setCuenta(cuenta+cambio)
    if (cuenta>9)
      setCuenta(0)
    if (cuenta<0)
      setCuenta(9)
  }


  return (
    <View style={styles.container}>
      <Text>bienvenido a mi programa</Text>
      <Text style={styles.estiloCuenta}>{cuenta}</Text>


      <TouchableOpacity style={styles.estiloBoton} 
      onPress={()=>cambiarValor(1)}
      onLongPress={()=>setCuenta(0)}
      >
        <Text>aumentar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.estiloDisminuye}
      onPress={()=>cambiarValor(-1)}
      >
        <Text>Disminuir</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  estiloCuenta: {
    fontSize :50,
    fontWeight:'200',
  },
  estiloBoton:{
    backgroundColor:'blue',
    position:'absolute',
    bottom:50,
    left:50,
    padding: 10,
    borderRadius:20,
    shadowColor: 'black',
    shadowOffset :{width:5, height:8},
    shadowOpacity: 0.30

  },
  estiloDisminuye:{
    backgroundColor:'green',
    position:'absolute',
    bottom:50,
    right:50,
    padding: 10,
    borderRadius:20,
    shadowColor: 'black',
    shadowOffset :{width:5, height:8},
    shadowOpacity: 0.30
  }
  
});
