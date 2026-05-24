import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';

interface DDDResponse {
  state: string;      
  cities: string[];   
}

export default function App() {
  const [dddInput, setDddInput] = useState<string>('');     
  const [data, setData] = useState<DDDResponse | null>(null); 
  const [loading, setLoading] = useState<boolean>(false);    

  const fetchDDD = async (ddd: string) => {
    if (!/^\d{2}$/.test(ddd)) {
      Alert.alert('Erro', 'Digite um DDD válido com 2 dígitos (ex: 11, 21, 31)');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`https://brasilapi.com.br/api/ddd/v1/${ddd}`);
      
      if (!response.ok) {
        if (response.status === 404) {
          Alert.alert('Não encontrado', 'Nenhuma localidade para esse DDD');
        } else {
          Alert.alert('Erro', 'Falha na requisição');
        }
        setData(null);
        return;
      }

      const json: DDDResponse = await response.json();
      setData(json);
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível conectar à API');
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (dddInput.length !== 2) {
      setData(null);
    }
  }, [dddInput]);

  const handleSearch = () => {
    if (dddInput.length === 2) {
      fetchDDD(dddInput);
    } else {
      Alert.alert('Atenção', 'O DDD deve ter exatamente 2 números');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Consulta de Localidades por DDD</Text>

      <TextInput
        style={styles.input}
        placeholder="Ex: 11, 13, 21"
        keyboardType="numeric"
        maxLength={2}
        value={dddInput}
        onChangeText={setDddInput}
      />

      <TouchableOpacity style={styles.button} onPress={handleSearch}>
        <Text style={styles.buttonText}>Buscar</Text>
      </TouchableOpacity>

      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text>Carregando...</Text>
        </View>
      )}

      {!loading && data && (
        <View style={styles.resultContainer}>
          <Text style={styles.uf}>Estado: {data.state}</Text>
          <Text style={styles.citiesTitle}>Cidades atendidas:</Text>
          {data.cities.length === 0 ? (
            <Text>Nenhuma cidade listada</Text>
          ) : (
            data.cities.map((city, index) => (
              <Text key={index} style={styles.cityItem}>
                • {city}
              </Text>
            ))
          )}
        </View>
      )}

      {!loading && !data && dddInput.length === 2 && (
        <Text style={styles.placeholder}>Nenhuma localidade encontrada</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#FDF8F0',  
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#C4451C',            
    textAlign: 'center',
    marginBottom: 40,
    backgroundColor: '#FCE8D9',  
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 40,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F0BCA5',
  },
  input: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#F4A261',       
    paddingHorizontal: 20,
    fontSize: 24,
    textAlign: 'center',
    fontWeight: '600',
    color: '#C4451C',
    height: 70,
    marginBottom: 24,
    shadowColor: '#E9C46A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  button: {
    backgroundColor: '#E76F51',    
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 32,
    width: '70%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D05A3A',
    shadowColor: '#B84A2C',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1.2,
  },
  loadingContainer: {
    marginTop: 30,
    alignItems: 'center',
    backgroundColor: '#FFF5E6',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#F4A261',
  },
  resultContainer: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    marginTop: 16,
    shadowColor: '#D9A87C',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#F7D9C4',
  },
  uf: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#C4451C',
    backgroundColor: '#FFEFE0',
    paddingVertical: 12,
    marginBottom: 24,
    borderRadius: 16,
    borderLeftWidth: 8,
    borderLeftColor: '#E76F51',
    borderRightWidth: 2,
    borderRightColor: '#F4A261',
  },
  citiesTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
    color: '#C45A2C',
    textAlign: 'center',
    backgroundColor: '#FFF0E6',
    paddingVertical: 6,
    borderRadius: 30,
  },
  cityItem: {
    fontSize: 16,
    marginVertical: 8,
    color: '#5E3A2C',
    paddingVertical: 4,
    paddingHorizontal: 12,
    backgroundColor: '#FFFBF5',
    borderRadius: 20,
    textAlign: 'center',
    borderWidth: 1,
    borderColor: '#F7D5BC',
  },
  placeholder: {
    marginTop: 28,
    fontSize: 18,
    color: '#D68B5C',
    textAlign: 'center',
    fontStyle: 'italic',
    backgroundColor: '#FFF0E6',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 40,
  },
});