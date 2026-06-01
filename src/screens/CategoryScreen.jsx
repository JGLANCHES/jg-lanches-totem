import React, { useState, useEffect } from "react";

export default function CategoryScreen({ voltar }) {

const [categorias,setCategorias]=useState([]);
const [produtos,setProdutos]=useState([]);

useEffect(()=>{

const categoriasSalvas=
JSON.parse(
localStorage.getItem("categorias")
)||[];

const produtosSalvos=
JSON.parse(
localStorage.getItem("produtos")
)||[];

setCategorias(categoriasSalvas);

setProdutos(
produtosSalvos.filter(
p=>p.ativo!==false
)
);

},[]);

return(

<div style={styles.container}>

<div style={styles.header}>

<h1 style={styles.logo}>
JG TOTEM
</h1>

<button
style={styles.backBtn}
onClick={voltar}
>
⬅ Voltar
</button>

</div>

{categorias.length===0 ? (

<div style={styles.empty}>

<h2>
Nenhuma categoria encontrada
</h2>

<p>
Cadastre categorias no painel administrativo
</p>

</div>

):(

categorias.map((categoria)=>(

<div
key={categoria}
style={styles.section}
>

<h2 style={styles.categoryTitle}>
{categoria}
</h2>

<div style={styles.grid}>

{produtos
.filter(
produto =>
produto.categoria===categoria
)

.map(produto=>(

<div
key={produto.id}
style={styles.card}
>

{produto.imagem && (

<img
src={produto.imagem}
alt=""
style={styles.image}
/>

)}

<h3>
{produto.nome}
</h3>

<p style={styles.description}>
{produto.descricao}
</p>

<h2>
R$ {produto.preco.toFixed(2)}
</h2>

<button
style={styles.buyBtn}
onClick={()=>
alert(
`${produto.nome} adicionado`
)
}
>

Adicionar

</button>

</div>

))

}

</div>

</div>

))

)}

</div>

)

}

const styles={

container:{
background:"#050505",
minHeight:"100vh",
color:"#fff",
padding:"30px"
},

header:{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
marginBottom:"30px"
},

logo:{
color:"#ffcc00"
},

backBtn:{
padding:"12px",
background:"#222",
border:"none",
borderRadius:"10px",
color:"#fff",
cursor:"pointer"
},

section:{
marginBottom:"50px"
},

categoryTitle:{
color:"#ffcc00",
borderBottom:"2px solid #333",
paddingBottom:"10px",
marginBottom:"20px"
},

grid:{
display:"grid",
gridTemplateColumns:
"repeat(auto-fill,minmax(250px,1fr))",
gap:"20px"
},

card:{
background:"#111",
padding:"20px",
borderRadius:"20px"
},

image:{
width:"100%",
height:"180px",
objectFit:"cover",
borderRadius:"15px",
marginBottom:"15px"
},

description:{
color:"#aaa"
},

buyBtn:{
width:"100%",
padding:"15px",
background:"#00cc66",
border:"none",
borderRadius:"12px",
color:"#fff",
fontWeight:"bold",
cursor:"pointer",
marginTop:"15px"
},

empty:{
textAlign:"center",
padding:"100px"
}

};