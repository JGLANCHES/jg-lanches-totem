import React, { useState, useEffect } from "react";

export default function AdminScreen({ voltar }) {
  const [menu, setMenu] = useState("produtos");

const [categorias, setCategorias] = useState(() => {
  try {
    const dados = JSON.parse(
      localStorage.getItem("categorias")
    );

    return Array.isArray(dados)
      ? dados
      : [];

  } catch {
    return [];
  }
});

  const [novaCategoria, setNovaCategoria] = useState({
nome:"",
emoji:"🍔"
});
const [cupons, setCupons] = useState(() => {
  return JSON.parse(localStorage.getItem("cupons")) || [];
});
const [grupos, setGrupos] = useState(() => {
  try {
    return JSON.parse(
      localStorage.getItem("grupos")
    ) || [];
  } catch {
    return [];
  }
});
const [cupom, setCupom] = useState({
  codigo:"",
  tipo:"porcentagem",
  valor:"",
  ativo:true
});
const [produtos, setProdutos] = useState(() => {
  try {

    const dados = JSON.parse(
      localStorage.getItem("produtos")
    );

    return Array.isArray(dados)
      ? dados
      : [];

  } catch {

    return [];

  }
});

  const produtoInicial = {
    nome: "",
    descricao: "",
    descricaoDetalhada: "",
    sku: "",
    preparo: "",
    preco: "",
    categoria: "",
gruposVinculados: [],
    imagem: "",
    galeria: [],

    ativo: true,
    destaque: false,
    novo: false,
    promocao: false,

    disponibilidade: {
      status: "ativo",
      inicio: "",
      fim: ""
    },

    complementos: []
  };

  const [produto, setProduto] = useState(produtoInicial);

const [produtoEditando,setProdutoEditando] =
useState(null);

const [grupoEditando,setGrupoEditando] =
useState(null);

  const [grupoAtual, setGrupoAtual] = useState({
    nome: "",
    tipo: "unica",
    obrigatorio: false,
    minimo: 0,
    maximo: 1,
    opcoes: []
  });

  const [opcaoAtual, setOpcaoAtual] = useState({
    nome: "",
    preco: "",
    imagem: ""
  });

  useEffect(() => {
    localStorage.setItem(
      "categorias",
      JSON.stringify(categorias)
    );
  }, [categorias]);

  useEffect(() => {
    localStorage.setItem(
      "produtos",
      JSON.stringify(produtos)
    );
  }, [produtos]);
useEffect(() => {
  localStorage.setItem(
    "cupons",
    JSON.stringify(cupons)
  );
}, [cupons]);
useEffect(() => {
  localStorage.setItem(
    "grupos",
    JSON.stringify(grupos)
  );
}, [grupos]);
  function adicionarCategoria(){

if(!novaCategoria.nome.trim()) return;

setCategorias([

...categorias,

{
nome:novaCategoria.nome.toUpperCase(),
emoji:novaCategoria.emoji
}

]);

setNovaCategoria({
nome:"",
emoji:"🍔"
});

}

  function carregarImagem(e) {
    const arquivo = e.target.files[0];
    if (!arquivo) return;

    const reader = new FileReader();

    reader.onload = () => {
      setProduto({
        ...produto,
        imagem: reader.result
      });
    };

    reader.readAsDataURL(arquivo);
  }

  function carregarGaleria(e) {
    const arquivos = Array.from(e.target.files);

    arquivos.forEach((arquivo) => {
      const reader = new FileReader();

      reader.onload = () => {
        setProduto(prev => ({
          ...prev,
          galeria: [
            ...prev.galeria,
            reader.result
          ]
        }));
      };

      reader.readAsDataURL(arquivo);
    });
  }

function adicionarOpcao() {
    if (!opcaoAtual.nome) return;

    // Garante que o preço seja tratado como número decimal puro
    const precoFormatado = parseFloat(String(opcaoAtual.preco).replace(",", ".")) || 0;

    setGrupoAtual({
      ...grupoAtual,
      opcoes:[
        ...grupoAtual.opcoes,
        {
          nome: opcaoAtual.nome,
          preco: precoFormatado,
          imagem: opcaoAtual.imagem
        }
      ]
    });

    setOpcaoAtual({
      nome:"",
      preco:"",
      imagem:""
    });
  }

  function adicionarGrupo() {

    if(!grupoAtual.nome) return;

    setProduto({
      ...produto,
      complementos:[
        ...produto.complementos,
        grupoAtual
      ]
    });

    setGrupoAtual({
      nome:"",
      tipo:"unica",
      obrigatorio:false,
      minimo:0,
      maximo:1,
      opcoes:[]
    });

  }

function salvarProduto(){
    if(!produto.nome || !produto.preco || !produto.categoria){
      alert("Preencha os campos obrigatórios (Nome, Preço e Categoria)");
      return;
    }

    // Buscando os dados dos grupos marcados nas caixinhas para salvar dentro do produto
    const gruposMarcados = grupos.filter(g => 
      produto.gruposVinculados && produto.gruposVinculados.includes(g.id)
    );

    const produtoSalvo = {
      ...produto,
      // Injeta os grupos completos para o Totem conseguir ler automaticamente
      grupos: [...gruposMarcados, ...(produto.complementos || [])],
      id: produtoEditando ? produtoEditando.id : Date.now(),
      preco: Number(produto.preco)
    };

    if(produtoEditando){
      setProdutos(produtos.map(p => p.id === produtoEditando.id ? produtoSalvo : p));
      setProdutoEditando(null);
    } else {
      setProdutos([...produtos, produtoSalvo]);
    }

    alert("Produto salvo com sucesso!");
    setProduto(produtoInicial);
  }
function salvarCupom(){

if(
!cupom.codigo ||
!cupom.valor
){
alert("Preencha os campos");
return;
}

setCupons([

...cupons,

{
...cupom,
id:Date.now(),
valor:Number(cupom.valor)
}

]);

setCupom({

codigo:"",
tipo:"porcentagem",
valor:"",
ativo:true

});

alert("Cupom criado");

}
  return (

<div style={styles.container}>

<div style={styles.sidebar}>

<h1 style={styles.logo}>
JG ADMIN
</h1>

<button
style={styles.menuBtn}
onClick={()=>setMenu("produtos")}
>
📦 Produtos
</button>

<button
style={styles.menuBtn}
onClick={()=>setMenu("categorias")}
>
📁 Categorias
</button>
<button
style={styles.menuBtn}
onClick={()=>setMenu("cupons")}
>
🎟 Cupons
</button>
<button
style={styles.menuBtn}
onClick={()=>setMenu("grupos")}
>
🧩 Grupos
</button>
<button
style={styles.menuBtn}
onClick={voltar}
>
⬅ Voltar
</button>

</div>
{menu==="cupons"&&(

<div style={styles.card}>

<h2>Cupons de desconto</h2>

<input
style={styles.input}
placeholder="Código"
value={cupom.codigo}
onChange={(e)=>
setCupom({
...cupom,
codigo:e.target.value.toUpperCase()
})
}
/>

<select
style={styles.input}
value={cupom.tipo}
onChange={(e)=>
setCupom({
...cupom,
tipo:e.target.value
})
}
>

<option value="porcentagem">
Desconto %
</option>

<option value="fixo">
Valor fixo R$
</option>

</select>

<input
style={styles.input}
placeholder="Valor"
value={cupom.valor}
onChange={(e)=>
setCupom({
...cupom,
valor:e.target.value
})
}
/>

<button
style={styles.save}
onClick={salvarCupom}
>

Salvar Cupom

</button>

<hr/>

<h3>Cupons cadastrados</h3>

{cupons.map(c=>(

<div
key={c.id}
style={styles.item}
>

<div>

<strong>
{c.codigo}
</strong>

<p>

{c.tipo==="porcentagem"
?`${c.valor}%`
:`R$ ${c.valor}`}

</p>

</div>

<button

style={{
background:"#ff4444",
border:"none",
padding:"8px",
borderRadius:"8px",
color:"#fff"
}}

onClick={()=>{

setCupons(

cupons.filter(
x=>x.id!==c.id
)

);

}}

>

Excluir

</button>

</div>

))}

</div>

)}
<div style={styles.main}>

{menu==="categorias"&&(

<div style={styles.card}>

<h2>Categorias</h2>

<input
style={styles.input}
placeholder="Nome categoria"
value={novaCategoria.nome}
onChange={(e)=>
setNovaCategoria({
...novaCategoria,
nome:e.target.value
})
}
/>

<select
  style={styles.input}
  value={novaCategoria.emoji}
  onChange={(e)=>
    setNovaCategoria({
      ...novaCategoria,
      emoji:e.target.value
    })
  }
>

<option value="🍔">🍔 Hambúrguer</option>
<option value="🍕">🍕 Pizza</option>
<option value="🌭">🌭 Hot Dog</option>
<option value="🥤">🥤 Bebidas</option>
<option value="🍟">🍟 Porções</option>
<option value="🍰">🍰 Sobremesas</option>
<option value="🥟">🥟 Pastel</option>
<option value="🍗">🍗 Frango</option>
<option value="⭐">⭐ Destaques</option>
<option value="🔥">🔥 Promoções</option>
<option value="🏷️">🏷️ Ofertas</option>
<option value="💸">💸 Descontos</option>
<option value="🍽️">🍽️ Outros</option>

</select>

<button
style={styles.yellow}
onClick={adicionarCategoria}
>
Adicionar
</button>

{categorias.map((categoria,index)=>(

<div
key={index}
style={{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
padding:"10px",
background:"#1a1a1a",
marginTop:"10px",
borderRadius:"10px"
}}
>

<span>

{categoria.emoji} {categoria.nome}

</span>

<button

style={{
background:"#ff4444",
border:"none",
padding:"8px 12px",
borderRadius:"8px",
color:"#fff",
cursor:"pointer"
}}

onClick={()=>{

const confirmar = window.confirm(

`Deseja excluir ${categoria.nome}?`

);

if(!confirmar)return;

const categoriaRemovida = categoria.nome;

setCategorias(
  categorias.filter(
    (_,i)=>i!==index
  )
);

setProdutos(
  produtos.filter(
    p=>p.categoria!==categoriaRemovida
  )
);

}}

>

Excluir

</button>

</div>

))}

</div>

)}
{menu==="grupos"&&(

<div style={styles.card}>

<h2>
Grupos
</h2>

<input
style={styles.input}
placeholder="Nome grupo"
value={grupoAtual.nome}
onChange={(e)=>
setGrupoAtual({
...grupoAtual,
nome:e.target.value
})
}
/>

<select
style={styles.input}
value={grupoAtual.tipo}
onChange={(e)=>
setGrupoAtual({
...grupoAtual,
tipo:e.target.value
})
}
>

<option value="unica">
Escolha única
</option>

<option value="multipla">
Múltipla escolha
</option>

</select>

<label>

<input
type="checkbox"
checked={grupoAtual.obrigatorio}
onChange={(e)=>
setGrupoAtual({
...grupoAtual,
obrigatorio:e.target.checked
})
}
/>

Obrigatório

</label>

<input
style={styles.input}
placeholder="Nome opção"
value={opcaoAtual.nome}
onChange={(e)=>
setOpcaoAtual({
...opcaoAtual,
nome:e.target.value
})
}
/>

<input
style={styles.input}
placeholder="Preço adicional"
value={opcaoAtual.preco}
onChange={(e)=>
setOpcaoAtual({
...opcaoAtual,
preco:e.target.value
})
}
/>

<button
style={styles.yellow}
onClick={adicionarOpcao}
>

Adicionar opção

</button>

<button
style={styles.save}
onClick={()=>{

if(!grupoAtual.nome) return;

// Garante que todas as opções dentro do grupo tenham seus preços convertidos para números reais antes de salvar
const opcoesComPrecoCorreto = (grupoAtual.opcoes || []).map(opcao => ({
  ...opcao,
  preco: parseFloat(String(opcao.preco).replace(",", ".")) || 0
}));

const grupoPronto = {
  ...grupoAtual,
  opcoes: opcoesComPrecoCorreto
};

if(grupoEditando){
  setGrupos(
    grupos.map(g => g.id === grupoEditando.id ? { ...grupoPronto, id: grupoEditando.id } : g)
  );
  setGrupoEditando(null);
}else{
  setGrupos([
    ...grupos,
    {
      ...grupoPronto,
      id: Date.now()
    }
  ]);
}

setGrupoAtual({
  nome:"",
  tipo:"unica",
  obrigatorio:false,
  minimo:0,
  maximo:1,
  opcoes:[]
});

alert("Grupo de adicionais salvo!");

}}
>
{grupoEditando ? "Atualizar grupo" : "Salvar grupo"}
</button>

<hr/>

<h3>
Grupos cadastrados
</h3>

{grupos.map(grupo=>(

<div
key={grupo.id}
style={styles.item}
>

<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
  <div>
    <strong>{grupo.nome}</strong>
    <p>{grupo.opcoes.length} opções</p>
  </div>

  <div style={{ display: "flex", gap: "10px" }}>
    <button
      style={{
        background: "#ffcc00",
        border: "none",
        padding: "8px 12px",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold"
      }}
      onClick={()=>{
        setGrupoEditando(grupo);
        setGrupoAtual({
          nome: grupo.nome || "",
          tipo: grupo.tipo || "unica",
          obrigatorio: grupo.obrigatorio || false,
          minimo: grupo.minimo || 0,
          maximo: grupo.maximo || 1,
          opcoes: grupo.opcoes || []
        });
      }}
    >
      ✏️ Editar
    </button>

    <button
      style={{
        background: "#ff4444",
        border: "none",
        padding: "8px 12px",
        borderRadius: "8px",
        color: "#fff",
        cursor: "pointer",
        fontWeight: "bold"
      }}
      onClick={()=>{
        const confirmar = window.confirm(`Deseja realmente excluir o grupo "${grupo.nome}"?`);
        if(!confirmar) return;

        // 1. Remove o grupo da lista de grupos
        setGrupos(grupos.filter(g => g.id !== grupo.id));

        // 2. Remove o vínculo desse grupo de dentro dos produtos para não quebrar o totem
        setProdutos(
          produtos.map(p => ({
            ...p,
            gruposVinculados: (p.gruposVinculados || []).filter(id => id !== grupo.id),
            grupos: (p.grupos || []).filter(g => g.id !== grupo.id)
          }))
        );
      }}
    >
      🗑️ Excluir
    </button>
  </div>
</div>

</div>

))}

</div>

)}

{menu==="produtos"&&(

<div style={styles.card}>

<h2>Novo Produto</h2>

<input
style={styles.input}
placeholder="Nome produto"
value={produto.nome}
onChange={(e)=>
setProduto({
...produto,
nome:e.target.value
})
}
/>

<textarea
style={styles.input}
placeholder="Descrição curta"
value={produto.descricao}
onChange={(e)=>
setProduto({
...produto,
descricao:e.target.value
})
}
/>

<textarea
style={styles.input}
placeholder="Descrição detalhada"
value={produto.descricaoDetalhada}
onChange={(e)=>
setProduto({
...produto,
descricaoDetalhada:e.target.value
})
}
/>

<input
style={styles.input}
placeholder="SKU"
value={produto.sku}
onChange={(e)=>
setProduto({
...produto,
sku:e.target.value
})
}
/>

<input
style={styles.input}
placeholder="Tempo preparo (min)"
value={produto.preparo}
onChange={(e)=>
setProduto({
...produto,
preparo:e.target.value
})
}
/>

<input
style={styles.input}
type="number"
placeholder="Preço"
value={produto.preco}
onChange={(e)=>
setProduto({
...produto,
preco:e.target.value
})
}
/>

<select
style={styles.input}
value={produto.categoria}
onChange={(e)=>
setProduto({
...produto,
categoria:e.target.value
})
}
>

<option value="">
Categoria
</option>

{categorias.map((cat,index)=>(

<option
key={index}
value={cat.nome}
>

{cat.emoji} {cat.nome}

</option>

))}

</select>

<h3>Grupos vinculados</h3>

{grupos.map((grupo)=>(

<div
key={grupo.id}
style={{
display:"flex",
alignItems:"center",
gap:"10px",
marginBottom:"10px"
}}
>

<input
type="checkbox"
checked={
produto.gruposVinculados.includes(
grupo.id
)
}
onChange={(e)=>{

if(e.target.checked){

setProduto({

...produto,

gruposVinculados:[

...produto.gruposVinculados,
grupo.id

]

});

}else{

setProduto({

...produto,

gruposVinculados:
produto.gruposVinculados.filter(
id=>id!==grupo.id
)

});

}

}}
/>

<label>
{grupo.nome}
</label>

</div>

))}

<h3>Imagem principal</h3>

<input
type="file"
accept="image/*"
onChange={carregarImagem}
/>

{produto.imagem&&(

<img
src={produto.imagem}
style={styles.preview}
alt=""
/>

)}

<h3>Galeria imagens</h3>

<input
type="file"
multiple
accept="image/*"
onChange={carregarGaleria}
/>

<div style={styles.gallery}>
{produto.galeria.map((img,index)=>(

<img
key={index}
src={img}
style={styles.galleryImg}
alt=""
/>

))}
</div>

<h2>Complementos</h2>

<input
style={styles.input}
placeholder="Nome grupo"
value={grupoAtual?.nome || ""}
onChange={(e)=>
setGrupoAtual({
...grupoAtual,
nome:e.target.value
})
}
/>

<select
style={styles.input}
value={grupoAtual.tipo}
onChange={(e)=>
setGrupoAtual({
...grupoAtual,
tipo:e.target.value
})
}
>

<option value="unica">
Escolha única
</option>

<option value="multipla">
Múltipla escolha
</option>

</select>

<label>

<input
type="checkbox"
checked={grupoAtual.obrigatorio}
onChange={(e)=>
setGrupoAtual({
...grupoAtual,
obrigatorio:e.target.checked
})
}
/>

 Obrigatório

</label>

<input
style={styles.input}
type="number"
placeholder="Mínimo"
value={grupoAtual.minimo}
onChange={(e)=>
setGrupoAtual({
...grupoAtual,
minimo:e.target.value
})
}
/>

<input
style={styles.input}
type="number"
placeholder="Máximo"
value={grupoAtual.maximo}
onChange={(e)=>
setGrupoAtual({
...grupoAtual,
maximo:e.target.value
})
}
/>

<h3>Nova opção</h3>

<input
style={styles.input}
placeholder="Nome opção"
value={opcaoAtual.nome}
onChange={(e)=>
setOpcaoAtual({
...opcaoAtual,
nome:e.target.value
})
}
/>

<input
style={styles.input}
placeholder="Preço adicional"
value={opcaoAtual.preco}
onChange={(e)=>
setOpcaoAtual({
...opcaoAtual,
preco:e.target.value
})
}
/>

<button
style={styles.yellow}
onClick={adicionarOpcao}
>
Adicionar opção
</button>

<button
style={styles.yellow}
onClick={adicionarGrupo}
>
</button>

<hr
style={{
margin:"20px 0",
border:"1px solid #333"
}}
/>

<h3>Grupos adicionados</h3>

{produto.complementos.map((grupo,index)=>(

<div
key={index}
style={{
background:"#1a1a1a",
padding:"15px",
borderRadius:"10px",
marginBottom:"10px"
}}
>

<div
style={{
display:"flex",
justifyContent:"space-between",
alignItems:"center"
}}
>

<div>

<strong>
{grupo.nome}
</strong>

<p>

{grupo.obrigatorio
? "Obrigatório"
: "Opcional"}

{" | "}

{grupo.tipo==="unica"
? "Escolha única"
: "Múltipla escolha"}

</p>

<p>

{grupo.opcoes.length}
 opções cadastradas

</p>

</div>

<div
style={{
display:"flex",
gap:"10px"
}}
>

<button
style={{
background:"#ffaa00",
border:"none",
padding:"8px",
borderRadius:"8px"
}}
onClick={()=>{

setGrupoAtual(grupo);

setProduto({
...produto,
complementos:
produto.complementos.filter(
(_,i)=>i!==index
)
});

}}
>

Editar

</button>

<button
style={{
background:"#ff4444",
border:"none",
padding:"8px",
borderRadius:"8px",
color:"#fff"
}}
onClick={()=>{

setProduto({
...produto,
complementos:
produto.complementos.filter(
(_,i)=>i!==index
)
});

}}
>

Excluir

</button>

</div>

</div>

</div>

))}

<button
style={styles.save}
onClick={salvarProduto}
>
Salvar Produto
</button>
<hr style={{
margin:"30px 0",
border:"1px solid #333"
}}/>

<h2>
Produtos cadastrados
</h2>

{produtos.length===0 ? (

<p>
Nenhum produto cadastrado
</p>

):(

produtos.map(item=>(

<div
key={item.id}
style={{
background:"#1a1a1a",
padding:"15px",
borderRadius:"15px",
marginBottom:"15px",
display:"flex",
alignItems:"center",
justifyContent:"space-between"
}}
>

<div style={{
display:"flex",
alignItems:"center",
gap:"15px"
}}>

<img
src={item.imagem}
alt=""
style={{
width:"70px",
height:"70px",
objectFit:"cover",
borderRadius:"10px"
}}
/>

<div>

<h3>
{item.nome}
</h3>

<p>
{item.categoria}
</p>

<strong>

R$ {item.preco.toFixed(2)}

</strong>

</div>

</div>

<div style={{
display:"flex",
flexDirection:"row",
gap:"10px",
minWidth:"220px",
justifyContent:"flex-end",
alignItems:"center"
}}>

<button

style={{
background:item.ativo
?"#00cc66"
:"#666",
border:"none",
padding:"10px",
borderRadius:"10px",
color:"#fff",
cursor:"pointer"
}}

onClick={()=>{

setProdutos(

produtos.map(p=>

p.id===item.id
?{
...p,
ativo:!p.ativo
}
:p

)

)

}}

>

{item.ativo
?"Ativo"
:"Inativo"}

</button>

<button
style={{
background:"#ffcc00",
border:"none",
padding:"10px",
borderRadius:"10px",
cursor:"pointer"
}}
onClick={()=>{

setProdutoEditando(item);

setProduto({

...produtoInicial,
...item,

gruposVinculados:
Array.isArray(item.gruposVinculados)
? item.gruposVinculados
: [],

galeria:item.galeria || [],
complementos:item.complementos || []

});

window.scrollTo({
top:0,
behavior:"smooth"
});

}}
>

✏️ Editar

</button>

<button

style={{
background:"#ff4444",
border:"none",
padding:"10px",
borderRadius:"10px",
color:"#fff",
cursor:"pointer"
}}

onClick={()=>{

setProdutos(

produtos.filter(
p=>p.id!==item.id
)

);

}}

>

Excluir

</button>

</div>

</div>

))

)}
</div>

)}

</div>

</div>

);

}

const styles={

container:{
display:"flex",
minHeight:"100vh",
background:"#050505",
color:"#fff"
},

sidebar:{
width:"250px",
background:"#111",
padding:"20px",
display:"flex",
flexDirection:"column",
gap:"10px"
},

logo:{
color:"#ffcc00"
},

menuBtn:{
padding:"15px",
background:"#222",
border:"none",
color:"#fff",
borderRadius:"10px",
cursor:"pointer"
},

main:{
flex:1,
padding:"30px"
},

card:{
background:"#111",
padding:"25px",
borderRadius:"20px"
},

input:{
width:"100%",
padding:"12px",
marginBottom:"15px",
background:"#1a1a1a",
border:"1px solid #333",
borderRadius:"10px",
color:"#fff"
},

yellow:{
width:"100%",
padding:"12px",
marginBottom:"10px",
background:"#ffcc00",
border:"none",
borderRadius:"10px"
},

save:{
width:"100%",
padding:"15px",
background:"#00cc66",
border:"none",
borderRadius:"10px",
marginTop:"20px"
},

item:{
padding:"10px",
background:"#1a1a1a",
marginTop:"10px",
borderRadius:"10px"
},

preview:{
width:"180px",
height:"180px",
objectFit:"cover",
margin:"15px 0",
borderRadius:"10px"
},

gallery:{
display:"flex",
gap:"10px",
flexWrap:"wrap",
marginBottom:"20px"
},

galleryImg:{
width:"80px",
height:"80px",
objectFit:"cover",
borderRadius:"10px"
}

};