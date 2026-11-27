import { StyleSheet } from 'react-native';

const VERDE = '#2E7D32';
const VERDE_CLARO = '#E8F5E9';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: VERDE_CLARO,
    padding: 20,
    paddingTop: 50,
  },

  // ----- Login -----
  logo: {
    fontSize: 70,
    textAlign: 'center',
    marginBottom: 10,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: VERDE,
    textAlign: 'center',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    color: '#333',
    marginBottom: 4,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#A5D6A7',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    fontSize: 16,
  },
  botao: {
    marginTop: 10,
    borderRadius: 8,
    overflow: 'hidden',
  },

  // ----- Home -----
  subtitulo: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginBottom: 16,
  },
  linhaInputs: {
    flexDirection: 'row',
    gap: 8,
  },
  inputNome: {
    flex: 3,
  },
  inputQtd: {
    flex: 1,
  },
  botaoAdicionar: {
    backgroundColor: VERDE,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  textoBotao: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  contador: {
    fontSize: 15,
    color: VERDE,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  vazio: {
    textAlign: 'center',
    color: '#777',
    marginTop: 30,
    fontSize: 16,
  },

  // ----- Item da lista -----
  item: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderLeftWidth: 5,
    borderLeftColor: VERDE,
  },
  itemTexto: {
    flex: 1,
  },
  nome: {
    fontSize: 17,
    color: '#222',
  },
  quantidade: {
    fontSize: 13,
    color: '#666',
  },
  comprado: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  botaoRemover: {
    backgroundColor: '#E53935',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  textoRemover: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
