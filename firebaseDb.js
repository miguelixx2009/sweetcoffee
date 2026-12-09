import { db } from './firebaseConfig';
import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  doc,
  getDoc,
  deleteDoc, 
  updateDoc 
} from 'firebase/firestore';

// ==========================================
// 👤 FUNÇÕES DE USUÁRIOS
// ==========================================

// 1. CADASTRAR USUÁRIO
export async function cadastrarUsuarioFirestore(nome, senha, idade) {
  const idadeNum = parseInt(idade, 10) || 0;

  // Salva na coleção 'usuarios' no Firestore
  return await addDoc(collection(db, 'usuarios'), {
    nome: nome.trim(),
    senha: senha,
    idade: idadeNum,
  
    criadoEm: new Date().toISOString()
  });
}

// 2. BUSCAR TODOS OS USUÁRIOS (Para testes/listagem)
export async function buscarTodosUsuariosFirestore() {
  const querySnapshot = await getDocs(collection(db, 'usuarios'));
  const listaUsuarios = [];

  querySnapshot.forEach((documento) => {
    listaUsuarios.push({
      id: documento.id,
      ...documento.data()
    });
  });

  return listaUsuarios;
}


// BUSCAR USUÁRIO POR ID NO FIRESTORE
export async function buscarUsuarioPorIdFirestore(idDoc) {
  const userRef = doc(db, 'usuarios', idDoc);
  const docSnap = await getDoc(userRef);

  if (docSnap.exists()) {
    return {
      id: docSnap.id,
      ...docSnap.data()
    };
  }

  return null;
}


// 3. AUTENTICAR USUÁRIO (LOGIN)
export async function autenticarUsuarioFirestore(nome, senha) {
  const q = query(
    collection(db, 'usuarios'), 
    where('nome', '==', nome.trim()),
    where('senha', '==', senha)
  );
  
  const querySnapshot = await getDocs(q);

  if (querySnapshot.empty) {
    return null; // Usuário não encontrado ou senha incorreta
  }

  // Retorna os dados do primeiro usuário encontrado com seu ID do Firestore
  const docSnap = querySnapshot.docs[0];
  return {
    id: docSnap.id,
    ...docSnap.data()
  };
}


// ==========================================
