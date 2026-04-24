import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  LayoutDashboard, PieChart as PieIcon, Settings, LogOut, Plus, Wallet, 
  Trash2, Pencil, X, ArrowUpCircle, ArrowDownCircle, Shield, Lock, 
  Moon, Sun, User as UserIcon, Tag, Target, TrendingUp, Camera, Bell, BellOff
} from 'lucide-react';

export default function Dashboard({ user, onLogout }) {
  const [aba, setAba] = useState('resumo');
  const [subAbaAjustes, setSubAbaAjustes] = useState('perfil');
  const [corTema, setCorTema] = useState('#db2777');
  const [darkMode, setDarkMode] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showMetaModal, setShowMetaModal] = useState(false);
  const [editSaldo, setEditSaldo] = useState(false);
  
  // PERSISTÊNCIA DE DADOS (Para não resetar ao clicar ou atualizar)
  const [transacoes, setTransacoes] = useState(() => {
    const salvo = localStorage.getItem('vaulty_transacoes');
    return salvo ? JSON.parse(salvo) : [];
  });

  const [metas, setMetas] = useState(() => {
    const salvo = localStorage.getItem('vaulty_metas');
    return salvo ? JSON.parse(salvo) : [{ id: 1, nome: 'Viagem', alvo: 5000 }];
  });

  const [saldoInicial, setSaldoInicial] = useState(() => {
    const salvo = localStorage.getItem('vaulty_saldo');
    return salvo ? parseFloat(salvo) : 0;
  });

  // Salvar sempre que mudar
  useEffect(() => { localStorage.setItem('vaulty_transacoes', JSON.stringify(transacoes)); }, [transacoes]);
  useEffect(() => { localStorage.setItem('vaulty_metas', JSON.stringify(metas)); }, [metas]);
  useEffect(() => { localStorage.setItem('vaulty_saldo', saldoInicial.toString()); }, [saldoInicial]);

  // Perfil
  const [nomeUsuario, setNomeUsuario] = useState(user?.displayName || 'Kayla');
  const [avatar, setAvatar] = useState('✨');
  const [fotoPerfil, setFotoPerfil] = useState(null);
  const [notificacoesAtivas, setNotificacoesAtivas] = useState(true);
  const fileInputRef = useRef(null);

  const [categorias, setCategorias] = useState(['Lazer', 'Mercado', 'Fixo', 'Saúde', 'Meta']);
  const [novaCat, setNovaCat] = useState('');
  const [mNome, setMNome] = useState('');
  const [mAlvo, setMAlvo] = useState('');

  // Form Transação
  const [desc, setDesc] = useState('');
  const [val, setVal] = useState('');
  const [tipo, setTipo] = useState('saida');
  const [cat, setCat] = useState('Lazer');

  const adicionarTransacao = () => {
    if (!desc || !val) return;
    setTransacoes([{ id: Date.now(), descricao: desc, valor: parseFloat(val), tipo, categoria: cat }, ...transacoes]);
    setDesc(''); setVal(''); setShowModal(false);
  };

  const totais = useMemo(() => {
    const entradas = transacoes.filter(t => t.tipo === 'entrada').reduce((acc, t) => acc + t.valor, 0);
    const saidas = transacoes.filter(t => t.tipo === 'saida').reduce((acc, t) => acc + t.valor, 0);
    
    // Lógica Corrigida: Soma valores de transações que têm o exato nome da meta
    const progressoMetas = {};
    transacoes.filter(t => t.categoria === 'Meta').forEach(t => {
      const nomeLimpo = t.descricao.trim().toLowerCase();
      progressoMetas[nomeLimpo] = (progressoMetas[nomeLimpo] || 0) + t.valor;
    });

    return { entradas, saidas, saldoFinal: saldoInicial + entradas - saidas, progressoMetas };
  }, [transacoes, saldoInicial]);

  const handleFotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) setFotoPerfil(URL.createObjectURL(file));
  };

  const temaPadrao = darkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900';
  const cardPadrao = darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100';

  return (
    <div className={`min-h-screen flex font-sans transition-all duration-300 ${temaPadrao}`}>
      <aside className={`w-72 border-r p-8 flex flex-col ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
        <div className="flex items-center gap-4 mb-10 p-2">
          <div className="w-12 h-12 rounded-2xl flex-shrink-0 overflow-hidden bg-slate-100 flex items-center justify-center text-2xl shadow-lg border-2" style={{borderColor: corTema}}>
            {fotoPerfil ? <img src={fotoPerfil} className="w-full h-full object-cover" /> : avatar}
          </div>
          <div className="overflow-hidden">
            <p className="font-black text-sm truncate">{nomeUsuario}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Premium</p>
          </div>
        </div>
        
        <nav className="flex-1 space-y-2">
          {[{ id: 'resumo', icon: <LayoutDashboard size={20}/>, label: 'Painel' }, { id: 'relatorios', icon: <PieIcon size={20}/>, label: 'Análises' }, { id: 'ajustes', icon: <Settings size={20}/>, label: 'Ajustes' }].map(item => (
            <button key={item.id} onClick={() => setAba(item.id)} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all ${aba === item.id ? 'text-white shadow-lg' : 'text-slate-400 hover:bg-slate-100/10'}`} style={{ backgroundColor: aba === item.id ? corTema : '' }}>
              {item.icon} {item.label}
            </button>
          ))}
        </nav>
        <button onClick={onLogout} className="flex items-center gap-4 px-6 py-4 text-red-400 font-bold mt-auto hover:bg-red-50/10 rounded-2xl transition-all"><LogOut size={20} /> Sair</button>
      </aside>

      <main className="flex-1 p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <h2 className="text-4xl font-black tracking-tighter">Vaulty</h2>
          <div className="flex items-center gap-4">
             <button onClick={() => setDarkMode(!darkMode)} className={`p-3 rounded-2xl shadow-sm ${cardPadrao}`}>{darkMode ? <Sun className="text-yellow-400"/> : <Moon/>}</button>
             <input type="color" value={corTema} onChange={e => setCorTema(e.target.value)} className="w-10 h-10 cursor-pointer bg-transparent border-none" />
          </div>
        </header>

        {aba === 'resumo' && (
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-8 space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="p-8 rounded-[40px] text-white shadow-2xl relative overflow-hidden" style={{ backgroundColor: corTema }}>
                  <button onClick={() => setEditSaldo(!editSaldo)} className="absolute top-6 right-6 p-2 hover:bg-white/20 rounded-xl"><Pencil size={18}/></button>
                  <p className="font-bold opacity-70 text-[10px] uppercase mb-1">Saldo em Conta</p>
                  {editSaldo ? <input type="number" value={saldoInicial} onChange={e => setSaldoInicial(parseFloat(e.target.value) || 0)} onBlur={() => setEditSaldo(false)} className="bg-transparent text-4xl font-black outline-none border-b-2 w-full" autoFocus /> : <h3 className="text-5xl font-black">R$ {totais.saldoFinal.toLocaleString('pt-BR')}</h3>}
                </div>
                <div className={`p-8 rounded-[40px] border shadow-sm flex flex-col justify-center ${cardPadrao}`}>
                  <div className="flex justify-around text-center">
                    <div><p className="text-[10px] font-black text-emerald-500 uppercase">Entradas</p><h4 className="text-xl font-black text-emerald-600">+ R${totais.entradas}</h4></div>
                    <div className="w-[1px] bg-slate-200"></div>
                    <div><p className="text-[10px] font-black text-red-500 uppercase">Saídas</p><h4 className="text-xl font-black text-red-600">- R${totais.saidas}</h4></div>
                  </div>
                </div>
              </div>

              <div className={`p-10 rounded-[45px] border shadow-sm ${cardPadrao}`}>
                <div className="flex justify-between items-center mb-8"><h3 className="text-2xl font-black">Atividade Recente</h3><button onClick={() => setShowModal(true)} className="w-12 h-12 rounded-2xl text-white flex items-center justify-center shadow-lg" style={{ backgroundColor: corTema }}><Plus/></button></div>
                <div className="space-y-3">
                  {transacoes.length === 0 ? <p className="text-center text-slate-400 py-10 font-bold italic">Sem lançamentos ainda...</p> : transacoes.map(t => (
                    <div key={t.id} className={`flex justify-between items-center p-5 rounded-3xl ${darkMode ? 'bg-slate-700/40' : 'bg-slate-50'}`}>
                      <div className="flex items-center gap-4">
                        <div className={t.tipo === 'entrada' ? 'text-emerald-500' : 'text-red-400'}>{t.tipo === 'entrada' ? <ArrowUpCircle size={20}/> : <ArrowDownCircle size={20}/>}</div>
                        <div><p className="font-bold text-sm">{t.descricao}</p><p className="text-[9px] text-slate-400 font-black uppercase tracking-tighter">{t.categoria}</p></div>
                      </div>
                      <div className="flex items-center gap-4"><span className="font-black text-sm">R$ {t.valor}</span><button onClick={() => setTransacoes(transacoes.filter(x => x.id !== t.id))} className="text-red-300 hover:text-red-500 transition-all"><Trash2 size={16}/></button></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-span-4">
              <div className={`p-8 rounded-[40px] border shadow-sm ${cardPadrao}`}>
                <div className="flex justify-between items-center mb-6"><h3 className="text-xl font-black">Metas</h3><button onClick={() => setShowMetaModal(true)} className="p-2 bg-slate-100 rounded-xl text-slate-500 hover:text-black"><Plus size={20}/></button></div>
                <div className="space-y-6">
                  {metas.map(m => {
                    const investido = totais.progressoMetas[m.nome.trim().toLowerCase()] || 0;
                    const perc = Math.min((investido / m.alvo) * 100, 100);
                    return (
                      <div key={m.id} className="group">
                        <div className="flex justify-between text-[10px] font-black mb-2 uppercase"><span>{m.nome}</span><span>{perc.toFixed(0)}%</span></div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden"><div className="h-full transition-all duration-700" style={{ width: `${perc}%`, backgroundColor: corTema }}></div></div>
                        <div className="flex justify-between mt-1 items-center">
                          <p className="text-[9px] text-slate-400 font-bold">R$ {investido} acumulados</p>
                          <button onClick={() => setMetas(metas.filter(x => x.id !== m.id))} className="text-red-300 opacity-0 group-hover:opacity-100 transition-all"><Trash2 size={12}/></button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {aba === 'relatorios' && (
          <div className={`p-12 rounded-[50px] border shadow-sm ${cardPadrao} grid grid-cols-2 gap-10`}>
            <div>
              <h3 className="text-2xl font-black mb-8">Estatísticas por Categoria</h3>
              <div className="space-y-6">
                {categorias.map(cat => {
                  const val = transacoes.filter(t => t.categoria === cat && t.tipo === 'saida').reduce((acc, t) => acc + t.valor, 0);
                  return (
                    <div key={cat}>
                      <div className="flex justify-between text-[10px] font-black mb-1"><span>{cat}</span><span>R$ {val}</span></div>
                      <div className="h-3 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-slate-400" style={{ width: val > 0 ? '45%' : '0%', backgroundColor: corTema }}></div></div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="flex flex-col items-center justify-center border-l border-slate-100/10">
               <PieIcon size={80} className="text-slate-100 mb-4" />
               <p className="text-slate-400 font-bold text-center">Gere relatórios em PDF<br/><span className="text-[10px] opacity-50 uppercase font-black">Em Breve</span></p>
            </div>
          </div>
        )}

        {aba === 'ajustes' && (
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-4 space-y-2">
               {[{id:'perfil', label:'Perfil', icon:<UserIcon/>}, {id:'seguranca', label:'Segurança', icon:<Lock/>}, {id:'categorias', label:'Categorias', icon:<Tag/>}, {id:'notificacoes', label:'Alertas', icon:<Bell/>}].map(b => (
                 <button key={b.id} onClick={() => setSubAbaAjustes(b.id)} className={`w-full flex items-center gap-4 p-5 rounded-3xl font-black text-sm transition-all ${subAbaAjustes === b.id ? 'bg-white shadow-md' : 'text-slate-400'}`} style={{color: subAbaAjustes === b.id ? corTema : ''}}>{b.icon} {b.label}</button>
               ))}
            </div>
            <div className={`col-span-8 p-10 rounded-[45px] border shadow-sm ${cardPadrao}`}>
               {subAbaAjustes === 'perfil' && (
                 <div className="space-y-8">
                   <div className="flex items-center gap-8">
                     <div className="relative w-28 h-28 rounded-[35px] bg-slate-100 overflow-hidden flex items-center justify-center text-5xl">
                        {fotoPerfil ? <img src={fotoPerfil} className="w-full h-full object-cover" /> : avatar}
                        <button onClick={() => fileInputRef.current.click()} className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 flex items-center justify-center text-white"><Camera size={20}/></button>
                        <input type="file" ref={fileInputRef} onChange={handleFotoUpload} className="hidden" accept="image/*" />
                     </div>
                     <div className="flex-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase">Nome no Vaulty</label>
                        <input value={nomeUsuario} onChange={e => setNomeUsuario(e.target.value)} className="w-full bg-transparent text-3xl font-black outline-none border-b-2 border-slate-100 focus:border-pink-500" />
                     </div>
                   </div>
                   <div className="grid grid-cols-6 gap-2">
                      {['✨', '💸', '🐱', '🚀', '🔥', '💎'].map(e => <button key={e} onClick={() => {setAvatar(e); setFotoPerfil(null);}} className="text-xl p-3 bg-slate-50 rounded-xl hover:scale-110 transition-all">{e}</button>)}
                   </div>
                 </div>
               )}
               {subAbaAjustes === 'categorias' && (
                 <div className="space-y-4">
                    {categorias.map(c => (
                      <div key={c} className="p-4 bg-slate-50/50 border rounded-2xl flex justify-between items-center"><span className="text-[10px] font-black uppercase tracking-widest">{c}</span><button onClick={() => setCategorias(categorias.filter(x => x !== c))} className="text-red-400"><Trash2 size={16}/></button></div>
                    ))}
                    <div className="flex gap-2 pt-4 border-t border-slate-100/10">
                      <input value={novaCat} onChange={e => setNovaCat(e.target.value)} placeholder="Nova Categoria" className="flex-1 p-4 bg-slate-50 rounded-2xl outline-none text-sm font-bold" />
                      <button onClick={() => {if(novaCat) setCategorias([...categorias, novaCat]); setNovaCat('');}} className="p-4 rounded-2xl text-white" style={{backgroundColor: corTema}}><Plus/></button>
                    </div>
                 </div>
               )}
               {subAbaAjustes === 'notificacoes' && (
                 <div className="space-y-4">
                    <div className="flex justify-between items-center p-6 bg-slate-50/50 border rounded-3xl">
                      <span className="font-bold">Notificações Push</span>
                      <button onClick={() => setNotificacoesAtivas(!notificacoesAtivas)} className={`w-12 h-6 rounded-full transition-all relative ${notificacoesAtivas ? 'bg-emerald-500' : 'bg-slate-300'}`}>
                        <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${notificacoesAtivas ? 'right-1' : 'left-1'}`}></div>
                      </button>
                    </div>
                 </div>
               )}
               {subAbaAjustes === 'seguranca' && (
                 <div className="space-y-4"><button className="w-full p-6 bg-slate-50/50 border rounded-3xl font-bold flex justify-between">Alterar Senha <Lock size={18}/></button><button className="w-full p-6 bg-slate-50/50 border rounded-3xl font-bold flex justify-between text-red-500">Encerrar Sessão <LogOut size={18}/></button></div>
               )}
            </div>
          </div>
        )}

        {/* Modal de Transação */}
        {showModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-6 z-50">
            <div className={`w-full max-w-lg rounded-[50px] p-12 shadow-3xl ${darkMode ? 'bg-slate-800' : 'bg-white'}`}>
              <div className="flex justify-between items-center mb-10 text-3xl font-black"><h3>Lançamento</h3><button onClick={() => setShowModal(false)}><X/></button></div>
              <div className="flex bg-slate-100 p-1 rounded-2xl mb-8">
                <button onClick={() => setTipo('saida')} className={`flex-1 py-3 rounded-xl font-black text-xs ${tipo === 'saida' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400'}`}>Gasto</button>
                <button onClick={() => setTipo('entrada')} className={`flex-1 py-3 rounded-xl font-black text-xs ${tipo === 'entrada' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400'}`}>Ganho</button>
              </div>
              <input placeholder="Descrição (Se for meta, use o nome da meta)" value={desc} onChange={e => setDesc(e.target.value)} className="w-full p-6 bg-slate-50 rounded-3xl mb-4 font-bold outline-none" />
              <input type="number" placeholder="R$ 0,00" value={val} onChange={e => setVal(e.target.value)} className="w-full p-6 bg-slate-50 rounded-3xl mb-6 font-black text-3xl outline-none" />
              <select value={cat} onChange={e => setCat(e.target.value)} className="w-full p-6 bg-slate-50 rounded-3xl mb-10 font-black text-slate-400 uppercase text-xs">
                {categorias.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <button onClick={adicionarTransacao} className="w-full py-6 rounded-[30px] text-white font-black text-xl shadow-xl" style={{ backgroundColor: corTema }}>Salvar</button>
            </div>
          </div>
        )}

        {/* Modal de Nova Meta */}
        {showMetaModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-6 z-50">
            <div className={`w-full max-w-sm rounded-[40px] p-10 shadow-3xl ${darkMode ? 'bg-slate-800' : 'bg-white'}`}>
              <h3 className="text-2xl font-black mb-8">Nova Meta</h3>
              <input placeholder="Nome da Meta (Ex: PC)" value={mNome} onChange={e => setMNome(e.target.value)} className="w-full p-4 bg-slate-50 rounded-2xl mb-4 font-bold outline-none" />
              <input type="number" placeholder="Valor Alvo R$" value={mAlvo} onChange={e => setMAlvo(e.target.value)} className="w-full p-4 bg-slate-50 rounded-2xl mb-8 font-black outline-none" />
              <button onClick={() => { if(mNome && mAlvo) setMetas([...metas, {id: Date.now(), nome: mNome, alvo: parseFloat(mAlvo)}]); setMNome(''); setMAlvo(''); setShowMetaModal(false); }} className="w-full py-4 rounded-2xl text-white font-bold" style={{backgroundColor: corTema}}>Criar Meta</button>
              <button onClick={() => setShowMetaModal(false)} className="w-full mt-2 text-slate-400 font-bold text-xs uppercase">Cancelar</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}