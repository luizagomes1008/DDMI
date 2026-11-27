import { Alert } from 'react-native';

// ---------- LOGIN ----------
export function verificarLogin(usuario, senha) {
  if (usuario === 'luiza' && senha === '123456') {
    return true;
  }
  return false;
}

// ---------- LISTA DE COMPRAS ----------
export function adicionarItem(
  nome,
  quantidade,
  itens,
  setItens,
  setNome,
  setQuantidade
) {
  if (nome.trim() === '') {
    Alert.alert('Atenção', 'Digite o nome do item!');
    return;
  }

  const qtd = Number(quantidade);

  if (!qtd || qtd <= 0) {
    Alert.alert('Atenção', 'Digite uma quantidade válida!');
    return;
  }

  const novoItem = {
    id: Date.now().toString(),
    nome: nome.trim(),
    quantidade: qtd,
    comprado: false,
  };

  setItens([...itens, novoItem]);
  setNome('');
  setQuantidade('');
}

export function alternarComprado(id, itens, setItens) {
  const novaLista = itens.map((item) =>
    item.id === id ? { ...item, comprado: !item.comprado } : item
  );
  setItens(novaLista);
}

export function removerItem(id, itens, setItens) {
  setItens(itens.filter((item) => item.id !== id));
}

export function contarComprados(itens) {
  return itens.filter((item) => item.comprado).length;
}
