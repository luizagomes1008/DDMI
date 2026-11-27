import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import styles from './Estilo';
import {
  adicionarItem,
  alternarComprado,
  removerItem,
  contarComprados,
} from './Funcoe';

export default function Home() {
  const [nome, setNome] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [itens, setItens] = useState([
    { id: '1', nome: 'Arroz', quantidade: 2, comprado: false },
    { id: '2', nome: 'Feijão', quantidade: 1, comprado: false },
    { id: '3', nome: 'Leite', quantidade: 6, comprado: false },
  ]);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Minha Lista de Compras</Text>

      <Text style={styles.subtitulo}>
        Toque no item para marcar como comprado
      </Text>

      <View style={styles.linhaInputs}>
        <TextInput
          style={[styles.input, styles.inputNome]}
          placeholder="Item (ex: Pão)"
          value={nome}
          onChangeText={setNome}
        />
        <TextInput
          style={[styles.input, styles.inputQtd]}
          placeholder="Qtd"
          keyboardType="numeric"
          value={quantidade}
          onChangeText={setQuantidade}
        />
      </View>

      <TouchableOpacity
        style={styles.botaoAdicionar}
        onPress={() =>
          adicionarItem(
            nome,
            quantidade,
            itens,
            setItens,
            setNome,
            setQuantidade
          )
        }
      >
        <Text style={styles.textoBotao}>Adicionar item</Text>
      </TouchableOpacity>

      <Text style={styles.contador}>
        Comprados: {contarComprados(itens)} de {itens.length}
      </Text>

      <FlatList
        data={itens}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.vazio}>Sua lista está vazia 🛍️</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => alternarComprado(item.id, itens, setItens)}
          >
            <View style={styles.itemTexto}>
              <Text style={[styles.nome, item.comprado && styles.comprado]}>
                {item.nome}
              </Text>
              <Text style={styles.quantidade}>
                Quantidade: {item.quantidade}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.botaoRemover}
              onPress={() => removerItem(item.id, itens, setItens)}
            >
              <Text style={styles.textoRemover}>X</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
