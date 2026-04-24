import React, { useState } from 'react';
import { Eye, EyeOff, Apple, ChevronLeft } from 'lucide-react';
import { auth, googleProvider } from './firebase';
import Dashboard from './Dashboard';
import { 
  signInWithPopup, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  updateProfile 
} from 'firebase/auth';

export default function App() {
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [tela, setTela] = useState('login');
  const [usuario, setUsuario] = useState(null);
  
  // Estados para os inputs
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [nome, setNome] = useState('');

  // 1. LOGIN COM GOOGLE
  const loginComGoogle = async () => {
    try {
      const resultado = await signInWithPopup(auth, googleProvider);
      setUsuario(resultado.user);
      setTela('dashboard');
    } catch (error) {
      alert("Erro no Google: " + error.message);
    }
  };

  // 2. CRIAR CONTA (E-MAIL/SENHA)
  const finalizarCadastro = async () => {
    if (!email || !senha || !nome) {
      alert("Preencha todos os campos!");
      return;
    }
    try {
      const credencial = await createUserWithEmailAndPassword(auth, email, senha);
      await updateProfile(credencial.user, { displayName: nome });
      setUsuario(credencial.user);
      setTela('dashboard');
    } catch (error) {
      alert("Erro ao criar conta: " + error.message);
    }
  };

  // 3. ENTRAR (E-MAIL/SENHA)
  const fazerLoginEmail = async () => {
    try {
      const credencial = await signInWithEmailAndPassword(auth, email, senha);
      setUsuario(credencial.user);
      setTela('dashboard');
    } catch (error) {
      alert("Erro ao entrar: Verifique e-mail e senha.");
    }
  };

  if (tela === 'dashboard') {
  return <Dashboard user={usuario} onLogout={() => setTela('login')} />;
}

  if (tela === 'cadastro') {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8">
          <button onClick={() => setTela('login')} className="flex items-center text-gray-500 mb-6 hover:text-black">
            <ChevronLeft size={20} /> <span className="font-bold text-sm ml-1">Voltar</span>
          </button>
          <h1 className="text-4xl font-black text-center mb-8">Criar Conta</h1>
          <div className="space-y-4">
            <input type="text" placeholder="Seu Nome" onChange={(e) => setNome(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-black" />
            <input type="email" placeholder="E-mail" onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-black" />
            <input type="password" placeholder="Senha" onChange={(e) => setSenha(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-black" />
            <button onClick={finalizarCadastro} className="w-full bg-black text-white font-bold py-4 rounded-xl shadow-lg hover:opacity-90 transition-all">Finalizar Cadastro</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-gray-900 mb-2">Vaulty</h1>
          <p className="text-gray-500 font-medium">Seu futuro financeiro no seu ritmo.</p>
        </div>
        <div className="space-y-4">
          <input type="email" placeholder="E-mail" onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-black" />
          <div className="relative">
            <input 
              type={mostrarSenha ? "text" : "password"} 
              placeholder="Senha" 
              onChange={(e) => setSenha(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-black"
            />
            <button onClick={() => setMostrarSenha(!mostrarSenha)} className="absolute right-3 top-3.5 text-gray-400">
              {mostrarSenha ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <button onClick={fazerLoginEmail} className="w-full bg-black text-white font-bold py-4 rounded-xl shadow-lg hover:opacity-90">Entrar</button>
        </div>
        <div className="mt-8 flex items-center gap-4">
          <div className="h-[1px] bg-gray-200 flex-1"></div>
          <span className="text-xs text-gray-400 font-bold uppercase">Ou</span>
          <div className="h-[1px] bg-gray-200 flex-1"></div>
        </div>
        <button onClick={loginComGoogle} className="w-full mt-6 flex items-center justify-center py-4 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-all font-bold text-red-600">Google</button>
        <p className="text-center text-sm text-gray-500 mt-8">Novo por aqui? <button onClick={() => setTela('cadastro')} className="text-black font-bold hover:underline">Criar conta</button></p>
      </div>
    </div>
  );
}