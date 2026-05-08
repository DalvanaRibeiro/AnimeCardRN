

/*
import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';

// Importando todos os componentes criados
import Header from '@/components/ui/Header';
import Card from '@/components/ui/Card';
import ButtonPrimary from '@/components/ui/ButtonPrimary';
import InputField from '@/components/ui/InputField';
import Footer from '@/components/ui/Footer';

export default function Index() {
  // useState cria um estado para armazenar o nome digitado
  const [name, setName] = useState<string>('');

  // Função chamada ao clicar no botão
  const handlePress = () => {
    Alert.alert('Mensagem', `Olá, ${name}`);
  };

  return (
    <View style={styles.container}>
      {/* Cabeçalho 
      <Header title="Home 2026" />

      {/* Scroll permite rolar a tela 
      <ScrollView contentContainerStyle={styles.content}>
        {/* Campo de input 
        <InputField
          placeholder="Digite seu nome"
          value={name}
          onChangeText={setName}
        />

        {/* Botão *
        <ButtonPrimary
          title="Enviar"
          onPress={handlePress}
        />

        {/* Cards de exemplo *
        <Card
          title="Bem-vindo"
          content="Este é um exemplo moderno de React Native."
        />

        <Card
          title="Aprendizado"
          content="Você está usando componentes reutilizáveis!"
        />
      </ScrollView>

      {/* Rodapé 
      <Footer />
    </View>
  );
}

// Estilos da tela principal
const styles = StyleSheet.create({
  container: {
    flex: 1, // ocupa toda a tela
    backgroundColor: '#F3F4F6',
  },
  content: {
    padding: 16,
  },
});

*/


// APP CARDSANIME


  import { ScrollView, StyleSheet, Text} from 'react-native'


  // Importamos o componente AnimeCard
  import AnimeCard from '@/components/ui/AnimeCard'
  // Cria e exporta a tela 
  export default function Index(){
    return(
      // ScrollView para a rolagem vertical da tela
      // contentContainerStyle estiliza o conteúdo interno
      <ScrollView contentContainerStyle={styles.container}>

        {/** título da tela */}
        <Text style={styles.title}>
          Classificador de Anime 
        </Text>

        {/** Card de anime que criamos */}
        <AnimeCard 

        // Nome que será mostrado
        nome="Naruto"
        // Caminho da imagem local
        imagem={require('../../assets/images/naruto.jpg')}

        />
      </ScrollView>
    )
  }
  const styles = StyleSheet.create({
    container: { 
      padding: 20,
      alignItems: 'center',
      backgroundColor: '#F3F4F6',
      flexGrow: 1 // faz o conteúdo ocupar toda a tela
    },
    title:{
      fontSize: 28,
      fontWeight: 'bold',
      marginBottom:20,
      color: '#111827'
    }
  })