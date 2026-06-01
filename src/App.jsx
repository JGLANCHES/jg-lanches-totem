import React, { useState, useEffect } from "react";
import AdminScreen from "./screens/AdminScreen";

// TELA DE SUCESSO
function SuccessScreen({ nome, voltarAoInicio }) {
  const [elementos, setElementos] = useState([]);
  const [tempoRestante, setTempoRestante] = useState(15);

  useEffect(() => {
    const emojis = ["❤️", "🍔", "🍟", "🎉", "✨", "🥤", "🥳", "🍕"];
    const novosElementos = Array.from({ length: 45 }).map((_, i) => ({
      id: i,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      left: Math.random() * 95,
      delay: Math.random() * 6,
      size: Math.random() * (45 - 25) + 25,
      duration: Math.random() * (6 - 4) + 4
    }));
    setElementos(novosElementos);
  }, []);

  useEffect(() => {
    const countdown = setInterval(() => {
      setTempoRestante((prev) => {
        if (prev <= 1) {
          clearInterval(countdown);
          voltarAoInicio();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(countdown);
  }, [voltarAoInicio]);

  return (
    <div style={styles.successContainer} className="no-print">
      <style>{`
        @keyframes subidaCompleta {
          0% { transform: translateY(0) scale(0.5) rotate(0deg); opacity: 0; }
          5% { opacity: 1; transform: translateY(-5vh) scale(1.1); }
          85% { opacity: 1; }
          100% { transform: translateY(-120vh) scale(0.9) rotate(360deg); opacity: 0; }
        }
        .emoji-flutuante {
          position: absolute;
          bottom: -50px; 
          pointer-events: none;
          animation-name: subidaCompleta;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>

      {elementos.map((el) => (
        <span key={el.id} className="emoji-flutuante" style={{ left: `${el.left}%`, animationDelay: `${el.delay}s`, animationDuration: `${el.duration}s`, fontSize: `${el.size}px`, zIndex: 1 }}>
          {el.emoji}
        </span>
      ))}

      <div style={styles.successCard}>
        <div style={styles.successCheck}>✓</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "25px" }}>
          <span style={{ fontSize: "2rem", color: "#aaa", fontWeight: "bold", letterSpacing: "2px" }}>MUITO OBRIGADO,</span>
          <h1 style={{ fontSize: "3.2rem", color: "#ffcc00", margin: 0, fontWeight: "900", wordBreak: "break-word", lineHeight: "1.2" }}>
            {nome ? nome.toUpperCase() : "CLIENTE"}!
          </h1>
        </div>
        <h2 style={{ fontSize: "1.8rem", color: "#fff", marginBottom: "20px", fontWeight: "700" }}>Seu pedido foi enviado para a cozinha!</h2>
        <p style={{ color: "#aaa", fontSize: "1.2rem", maxWidth: "500px", margin: "0 auto 30px", lineHeight: "1.5" }}>
          Agora é só relaxar. Em breve seu lanche maravilhoso estará pronto. Agradecemos a preferência!
        </p>
        <button style={styles.buttonStart} onClick={voltarAoInicio}>VOLTAR AO INÍCIO</button>
        <p style={{ color: "#666", fontSize: "1rem", marginTop: "20px" }}>
          Voltando à tela inicial automaticamente em <strong>{tempoRestante}s</strong>...
        </p>
      </div>
    </div>
  );
}

function StartScreen({ onStart, onAdmin }) {
  return (
    <div style={styles.container} className="no-print">
      <video autoPlay muted loop playsInline style={styles.bgVideo}>
        <source src="./meuvideo.mp4" type="video/mp4" />
      </video>
      <div style={styles.overlay}>
        <h1 style={styles.mainTitle} onDoubleClick={onAdmin}>
          <span style={{ color: "#fff" }}>JG</span>
          <span style={{ color: "#ffcc00" }}> LANCHES</span>
          <br />
          <small style={styles.subtitle}>QUALIDADE QUE VOCÊ SENTE</small>
        </h1>
        <button style={styles.buttonStart} onClick={onStart}>TOQUE PARA COMEÇAR</button>
      </div>
    </div>
  );
}

function ComandaImpressao({ pedido }) {
  if (!pedido) return null;

  const dataAtual = new Date().toLocaleDateString("pt-BR");
  const horaAtual = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="print-only-container">
      <div style={stylesComanda.comandaCorpo}>
        <h1 style={stylesComanda.titulo}>JG LANCHES</h1>
        <p style={stylesComanda.divisor}>=============================</p>

        <div style={stylesComanda.blocoDestaque}>
          PEDIDO: #{pedido.idPedido || "0000"}
        </div>

        <p style={stylesComanda.divisor}>-----------------------------</p>

        <p style={stylesComanda.textoGrande}><strong>CLIENTE:</strong> {pedido.cliente ? pedido.cliente.toUpperCase() : ""}</p>
        <p style={stylesComanda.textoGrande}><strong>HORA:</strong> {horaAtual} ({dataAtual})</p>
        <p style={stylesComanda.textoGrande}><strong>RETIRADA:</strong> {pedido.tipoEntrega ? pedido.tipoEntrega.toUpperCase() : ""}</p>

        {pedido.tipoEntrega === "Entrega" && pedido.endereco && (
          <div style={stylesComanda.blocoEndereco}>
            <p style={{ margin: "5px 0" }}><strong>RUA:</strong> {pedido.endereco.rua ? pedido.endereco.rua.toUpperCase() : ""}, {pedido.endereco.numero}</p>
            <p style={{ margin: "5px 0" }}><strong>BAIRRO:</strong> {pedido.endereco.bairro ? pedido.endereco.bairro.toUpperCase() : ""}</p>
            {pedido.endereco.complemento && <p style={{ margin: "5px 0" }}><strong>OBS:</strong> {pedido.endereco.complemento.toUpperCase()}</p>}
          </div>
        )}

        <p style={stylesComanda.divisor}>=============================</p>

        <h2 style={{ textAlign: "center", fontSize: "24px", margin: "10px 0", fontWeight: "bold" }}>ITENS DO PEDIDO</h2>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            {pedido.itens && pedido.itens.map((item, idx) => (
              <tr key={idx} style={{ borderBottom: "2px dashed #000", verticalAlign: "top" }}>
                <td style={{ padding: "12px 0", fontSize: "28px", fontWeight: "900", width: "15%" }}>
                  {item.quantidade || 1}x
                </td>
                <td style={{ padding: "12px 0", fontSize: "24px", fontWeight: "bold", width: "85%" }}>
                  <span style={{ textTransform: "uppercase" }}>{item.nome || "Item"}</span>
                  {item.descricao && (
                    <div style={{ fontSize: "16px", fontWeight: "normal", marginTop: "4px", color: "#333" }}>
                      Obs: {item.descricao}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <p style={stylesComanda.divisor}>=============================</p>

        <div style={{ margin: "15px 0", fontSize: "18px" }}>
          <p style={{ margin: "5px 0" }}>SUBTOTAL: R$ {pedido.subtotal ? pedido.subtotal.toFixed(2) : "0.00"}</p>
          {pedido.tipoEntrega === "Entrega" && <p style={{ margin: "5px 0" }}>TAXA ENTREGA: R$ {pedido.taxaEntrega ? pedido.taxaEntrega.toFixed(2) : "0.00"}</p>}
          <p style={{ margin: "5px 0" }}>
            TAXA PAGAMENTO:
            R$ {(pedido.taxaPagamento || 0).toFixed(2)}
          </p>

          <div style={stylesComanda.blocoTotal}>
            TOTAL: R$ {pedido.totalFinal ? pedido.totalFinal.toFixed(2) : "0.00"}
          </div>
        </div>

        <p style={stylesComanda.divisor}>-----------------------------</p>
        <p style={{ ...stylesComanda.textoGrande, textAlign: "center", fontWeight: "bold" }}>
          PAGAMENTO: {pedido.pagamento ? pedido.pagamento.toUpperCase() : ""}
        </p>
        <p style={stylesComanda.divisor}>=============================</p>
        <div style={{ height: "40px" }} />
      </div>
    </div>
  );
}

function TotemScreen({ voltar, onFinalizarSucesso, setDadosImpressao }) {
  const [categorias, setCategorias] = useState([]);
  const [produtos, setProdutos] = useState([]);
  const [grupos, setGrupos] = useState([]);
  // Carregamento preventivo e seguro do LocalStorage
  useEffect(() => {
    try {
      const cats =
        JSON.parse(
          localStorage.getItem("categorias")
        ) || [];

      const produtosBrutos =
        JSON.parse(
          localStorage.getItem("produtos")
        ) || [];
      const gruposSalvos =
        JSON.parse(
          localStorage.getItem("grupos")
        ) || [];
      const produtosTratados =
        produtosBrutos.map((p) => ({
          ...p,

          nome:
            (p.nome || "").trim(),

          categoria:
            (p.categoria || "").trim(),

          gruposVinculados:
            p.gruposVinculados || [],

          grupos:
            p.grupos ||
            p.complementos ||
            []
        }));

      setCategorias(
        cats.map(cat => ({
          ...cat,
          nome: (cat.nome || "").trim()
        }))
      );

      setProdutos(produtosTratados);
      setGrupos(gruposSalvos);
      console.log(
        "Produtos tratados:",
        produtosTratados
      );

    } catch (e) {
      console.error(
        "Erro ao carregar",
        e
      );
    }
  }, []);

  const [categoriaSelecionada, setCategoriaSelecionada] = useState(null);
  const [busca, setBusca] = useState("");
  const [carrinho, setCarrinho] = useState([]);
  const [abrirCarrinho, setAbrirCarrinho] = useState(false);
  const [carrinhoExpandido, setCarrinhoExpandido] = useState(false);
  const [animarCarrinho, setAnimarCarrinho] = useState(false);
  const [nomeCliente, setNomeCliente] = useState("");
  const [mostrarTeclado, setMostrarTeclado] = useState(false);
  const [mostrarTecladoBusca, setMostrarTecladoBusca] = useState(false);
  const [tipoEntrega, setTipoEntrega] = useState("Retirar");
  const [pagamento, setPagamento] = useState("pix");
  const [rua, setRua] = useState("");
  const [numeroCasa, setNumeroCasa] = useState("");
  const [bairro, setBairro] = useState("");
  const [complemento, setComplemento] = useState("");
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);

  const [mostrarGrupos, setMostrarGrupos] =
    useState(false);

  const [selecoesGrupos, setSelecoesGrupos] =
    useState({});
  const [mensagemErro, setMensagemErro] =
    useState("");
  const taxaEntrega = 3;

  const taxas = {
    dinheiro: 0,
    pix: 0,
    debito: 0.02,
    credito: 0.03,
    vale: 0.07
  };

  const taxaPagamento =
    taxas[pagamento] ?? 0;

  // ESTADOS E VALIDAÇÃO DO CUPOM
  const [cupomTexto, setCupomTexto] = useState("");
  const [mostrarTecladoCupom, setMostrarTecladoCupom] = useState(false);
  const [cupomAplicado, setCupomAplicado] = useState(null);
  const [alertaCupom, setAlertaCupom] = useState("");

  const aplicarCupomDesconto = () => {

    const cupomLimpo =
      cupomTexto.replace(/\s+/g, "").toUpperCase();

    const cuponsSalvos =
      JSON.parse(
        localStorage.getItem("cupons")
      ) || [];


    const cupomEncontrado =
      cuponsSalvos.find(c =>

        c.codigo === cupomLimpo &&
        c.ativo === true

      );


    if (!cupomEncontrado) {

      setAlertaCupom(
        "⚠ Cupom inválido ou expirado."
      );

      setTimeout(() =>
        setAlertaCupom("")
        , 4000);

      return;

    }


    setCupomAplicado({

      tipo: cupomEncontrado.tipo,

      valor:
        cupomEncontrado.tipo === "porcentagem"
          ? Number(cupomEncontrado.valor) / 100
          : Number(cupomEncontrado.valor),

      nome: cupomEncontrado.codigo

    });

    setAlertaCupom(

      `Cupom ${cupomEncontrado.codigo} aplicado! 🎉`

    );

    setMostrarTecladoCupom(false);

  };

  const converterPreco = (preco) => {
    if (!preco) return 0;
    if (typeof preco === "number") return preco;
    let limpo = preco.toString().replace("R$", "").replace(/\s/g, "").replace(",", ".");
    return parseFloat(limpo) || 0;
  };

  const alterarQuantidade = (id, mudanca) => {
    setCarrinho(prev => prev.map(item => {
      if (item.id === id) {
        const q = (item.quantidade || 1) + mudanca;
        return q > 0 ? { ...item, quantidade: q } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const removerDoCarrinho = (id) => {
    setCarrinho(prev => prev.filter(item => item.id !== id));
  };

  // SUBTOTAL
  const subtotal = carrinho.reduce((total, item) => {
    const preco = Number(item.preco) || 0;
    const qtd = Number(item.quantidade) || 1;

    return total + (preco * qtd);

  }, 0);

  // ENTREGA
  const valorEntrega =
    tipoEntrega === "Entrega"
      ? taxaEntrega
      : 0;

  // BASE
  const valorBase =
    subtotal + valorEntrega;

  // DESCONTO
  let valorDesconto = 0;

  if (cupomAplicado) {

    valorDesconto =
      cupomAplicado.tipo === "porcentagem"

        ? valorBase *
        Number(cupomAplicado.valor)

        : Math.min(
          Number(cupomAplicado.valor),
          valorBase
        );
  }

  // APÓS CUPOM
  const valorPosCupom = Math.max(
    0,
    valorBase - valorDesconto
  );

  const taxaSelecionada =
    Number(taxas[pagamento]) || 0;

  const valorTaxaPagamento =
    valorPosCupom * taxaSelecionada;

  const totalFinal =
    valorPosCupom + valorTaxaPagamento;

  // CONTADOR DO CARRINHO
  const totalItensCarrinho =
    Array.isArray(carrinho)

      ? carrinho.reduce(
        (total, item) =>
          total + (item?.quantidade || 0),
        0
      )

      : 0;

  useEffect(() => {
    if (animarCarrinho) {
      const tempo = setTimeout(() => setAnimarCarrinho(false), 300);
      return () => clearTimeout(tempo);
    }
  }, [animarCarrinho]);

  function adicionarAoCarrinho(produto) {
    if (!produto) return;

    const gruposDoProduto = grupos.filter(
      grupo =>
        produto.gruposVinculados?.includes(
          grupo.id
        )
    );

    if (gruposDoProduto.length > 0) {

      setProdutoSelecionado({
        ...produto,
        grupos: gruposDoProduto
      });

      setSelecoesGrupos({});
      setMostrarGrupos(true);

      return;
    }
    setAnimarCarrinho(true);

    const produtoComGrupos = {
      ...produto,
      grupos: gruposDoProduto
    };

    setCarrinho(prev => {

      const existe = prev.find(
        item => item.id === produto.id
      );

      if (
        existe &&
        gruposDoProduto.length === 0
      ) {

        return prev.map(item =>
          item.id === produto.id
            ? {
              ...item,
              quantidade:
                (item.quantidade || 1) + 1
            }
            : item
        );

      }

      return [

        ...prev,

        {
          ...produtoComGrupos,
          quantidade: 1
        }

      ];

    });

  }

  const executarImpressaoEPedido = () => {
    if (!nomeCliente || !nomeCliente.trim()) {
      alert("Por favor, digite seu nome antes de finalizar.");
      return;
    }
    if (tipoEntrega === "Entrega" && (!rua || !numeroCasa || !bairro)) {
      alert("Por favor, preencha os campos obrigatórios de endereço (Rua, Número e Bairro).");
      return;
    }

    const itensTratados = carrinho.map(i => {
      const precoItem = typeof i.preco === "number" ? i.preco : (converterPreco(i.preco) || 0);
      let opcionaisTexto = "";
      if (i.selecoes) {
        opcionaisTexto = Object.entries(i.selecoes)
          .map(([grupo, opt]) => `[${grupo}: ${opt.nome}]`)
          .join(" ");
      }
      return {
        nome: i.nome || "Item",
        quantidade: Number(i.quantidade) || 1,
        preco: precoItem,
        descricao: opcionaisTexto ? `${opcionaisTexto} ${i.descricao || ""}` : (i.descricao || "")
      };
    });

    const dadosDoPedido = {
      idPedido: Math.floor(1000 + Math.random() * 9000),
      cliente: nomeCliente,
      tipoEntrega: tipoEntrega,
      pagamento: pagamento,
      itens: itensTratados,
      subtotal: Number(subtotal) || 0,
      taxaEntrega: valorEntrega,
      taxaPagamento: valorTaxaPagamento,
      totalFinal: Number(totalFinal) || 0,
      desconto: Number(valorDesconto) || 0,
      cupomNome: cupomAplicado ? cupomAplicado.nome : null,
      endereco: {
        rua: rua || "",
        numero: numeroCasa || "",
        bairro: bairro || "",
        complemento: complemento || ""
      }
    };

    setDadosImpressao(dadosDoPedido);

    setTimeout(() => {
      window.print();
      onFinalizarSucesso(nomeCliente);
    }, 300);
  };

  return (
    <div style={styles.cardapioContainer} className="no-print">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ color: "#fff", fontSize: "42px", fontWeight: "bold" }}>
          {categoriaSelecionada === null ? "ESCOLHA UMA CATEGORIA" : categoriaSelecionada}
        </h1>
        <div style={{ ...styles.cartIcon, animation: animarCarrinho ? "cartBounce .3s" : "none" }} onClick={() => setAbrirCarrinho(!abrirCarrinho)}>
          🛒 {totalItensCarrinho}
        </div>
      </div>
      {categoriaSelecionada !== null && (

        <div
          style={{
            margin: "20px 0 30px 0"
          }}
        >

          <input
            type="text"
            placeholder="🔍 O que você quer hoje?"
            value={busca}
            readOnly
            onClick={() =>
              setMostrarTecladoBusca(true)
            }

            style={{
              width: "100%",
              padding: "18px 25px",
              borderRadius: "50px",
              border: "2px solid #222",
              background: "#111",
              color: "#fff",
              fontSize: "18px",
              outline: "none"
            }}
          />

        </div>

      )}

      {mostrarTecladoBusca && (

        <div
          style={{
            position: "fixed",
            bottom: "0",
            left: "0",
            width: "100%",

            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "10px",

            padding: "25px",

            background: "#111",

            borderTop: "2px solid #333",

            zIndex: "999999",

            borderRadius: "25px 25px 0 0",

            boxShadow: "0 -8px 30px rgba(0,0,0,.6)"
          }}
        >

          {"QWERTYUIOPASDFGHJKLZXCVBNM".split("").map(letra => (

            <button
              key={letra}
              style={styles.tecla}
              onClick={() =>
                setBusca(busca + letra)
              }
            >

              {letra}

            </button>

          ))}

          <button
            style={styles.teclaEspecial}
            onClick={() =>
              setBusca(
                busca.slice(0, -1)
              )
            }
          >

            ⌫

          </button>

          <button
            style={styles.teclaEspecial}
            onClick={() =>
              setBusca(busca + " ")
            }
          >

            Espaço

          </button>

          <button
            style={styles.teclaEspecial}
            onClick={() =>
              setMostrarTecladoBusca(false)
            }
          >

            OK

          </button>

        </div>

      )}

      {categoriaSelecionada === null ? (
        <div style={styles.categoriaGrid}>
          {categorias.length === 0 ? (
            <h2 style={{ color: "#aaa", gridColumn: "1/-1", textAlign: "center" }}>Nenhuma categoria cadastrada no Painel Admin.</h2>
          ) : (
            categorias.map((categoria, index) => (
              <div key={index} style={styles.categoriaCard} onClick={() => setCategoriaSelecionada(categoria.nome)}>
                <div style={styles.categoriaEmoji}>{categoria.emoji || "🍔"}</div>
                <h2 style={{ fontSize: "28px", marginTop: "10px", wordBreak: "break-word", textAlign: "center", color: "#fff" }}>{categoria.nome || ""}</h2>
              </div>
            ))
          )}
        </div>
      ) : (
        <>

          <div style={styles.grid}>
            {produtos
              .filter(
                p =>

                  p &&

                  p.categoria?.trim() ===
                  categoriaSelecionada?.trim() &&

                  p.ativo !== false &&

                  p.nome
                    ?.toLowerCase()
                    .includes(
                      busca.toLowerCase()
                    )

              )
              .map(produto => (
                <div key={produto.id} style={styles.card}>
                  <img src={produto.imagem || "./placeholder.png"} alt="" style={styles.imagem} />
                  <h2 style={{ color: "#fff" }}>
                    {String(produto.nome || "").trim()}
                  </h2>

                  <p>{produto.descricao || ""}</p>

                  <h3>
                    R$ {converterPreco(produto.preco).toFixed(2)}
                  </h3>
                  <button
                    style={styles.addButton}
                    onClick={() => adicionarAoCarrinho(produto)}
                  >
                    Adicionar
                  </button>
                </div>
              ))}
          </div>
        </>
      )}

      {/* BARRA INFERIOR ESTILO BK (BOTTOM SHEET) */}
      {carrinho.length > 0 && (
        <div
          style={{
            ...styles.carrinhoSidebar,
            transform: "translateY(0)",
            height: carrinhoExpandido ? "80vh" : "90px",
            overflow: carrinhoExpandido ? "auto" : "hidden"
          }}
        >
          {/* TOPO DA BARRA INFERIOR - SEMPRE VISÍVEL */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              height: "40px",
              cursor: "pointer",
              borderBottom: carrinhoExpandido ? "1px dashed #333" : "none",
              paddingBottom: carrinhoExpandido ? "15px" : "0",
              marginBottom: carrinhoExpandido ? "20px" : "0"
            }}
            onClick={() => setCarrinhoExpandido(!carrinhoExpandido)}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <span style={{ fontSize: "28px" }}>{carrinhoExpandido ? "🔽" : "🔼"}</span>
              <h2 style={{ color: "#fff", fontSize: "24px", margin: 0, fontWeight: "bold" }}>
                🛒 MEU PEDIDO ({totalItensCarrinho} {totalItensCarrinho === 1 ? "item" : "itens"})
              </h2>
            </div>

            {/* TOTAL PERMANENTE - VISÍVEL COM O CARRINHO FECHADO */}
            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              <span style={{ color: "#00cc66", fontSize: "28px", fontWeight: "900" }}>
                Total: R$ {(totalFinal || 0).toFixed(2)}
              </span>
              {!carrinhoExpandido && (
                <button
                  style={{ ...styles.finalizarBtn, marginTop: 0, width: "auto", padding: "10px 25px" }}
                  onClick={(e) => {
                    e.stopPropagation(); // Evita conflito de cliques
                    setCarrinhoExpandido(true);
                  }}
                >
                  VER RESUMO
                </button>
              )}
            </div>
          </div>

          {/* CONTEÚDO EXPANSÍVEL (COLUNAS LADO A LADO PARA TELA GRANDE) */}
          {carrinhoExpandido && (
            <div style={{ animation: "fadeIn 0.3s ease", marginTop: "10px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "start" }}>

                {/* LADO ESQUERDO: LISTA DE ITENS COMPRADOS */}
                <div>
                  <h3 style={{ color: "#ffcc00", fontSize: "22px", marginBottom: "15px" }}>Itens Selecionados</h3>
                  <div style={{ maxHeight: "40vh", overflowY: "auto", paddingRight: "10px" }}>
                    {carrinho.map(item => {
                      if (!item) return null;
                      return (
                        <div key={item.id} style={{ ...styles.itemCarrinho, padding: "10px 0" }}>
                          <div>
                            <strong style={{ fontSize: "18px" }}>{item.nome || "Item"}</strong>
                            {item.selecoes && (
                              <div style={{ fontSize: "14px", color: "#aaa", marginTop: "4px" }}>
                                {Object.entries(item.selecoes).map(([_, o]) => `${o.nome}`).join(", ")}
                              </div>
                            )}
                            <div style={{ marginTop: "8px" }}>
                              <button style={styles.qtdBtn} onClick={() => alterarQuantidade(item.id, -1)}>➖</button>
                              <span style={{ margin: "0 12px", fontSize: "18px", fontWeight: "bold" }}>{item.quantidade || 1}</span>
                              <button style={styles.qtdBtn} onClick={() => alterarQuantidade(item.id, 1)}>➕</button>
                            </div>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                            <span style={{ fontSize: "18px", fontWeight: "bold" }}>R$ {(converterPreco(item.preco) * (item.quantidade || 1)).toFixed(2)}</span>
                            <button style={{ background: "#ff4444", border: "none", width: "30px", height: "30px", borderRadius: "50%", color: "#fff", cursor: "pointer" }} onClick={() => removerDoCarrinho(item.id)}>✖</button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ marginTop: "20px", background: "#1a1a1a", padding: "15px", borderRadius: "15px" }}>
                    <p style={{ margin: "5px 0", fontSize: "16px" }}>Subtotal itens: R$ {(subtotal || 0).toFixed(2)}</p>
                    {tipoEntrega === "Entrega" && <p style={{ margin: "5px 0", color: "#ffcc00", fontSize: "16px" }}>Taxa Entrega: R$ {taxaEntrega.toFixed(2)}</p>}
                    {cupomAplicado && <p style={{ margin: "5px 0", color: "#00cc66", fontSize: "16px" }}>Desconto Cupom ({cupomAplicado.nome}): - R$ {valorDesconto.toFixed(2)}</p>}
                    <p style={{ margin: "5px 0", fontSize: "16px" }}>Taxa pagamento: {(taxaPagamento * 100).toFixed(0)}%</p>
                  </div>
                </div>

                {/* LADO DIREITO: DADOS DO CLIENTE E FINALIZAÇÃO */}
                <div>
                  <h3 style={{ color: "#ffcc00", fontSize: "22px", marginBottom: "15px" }}>Dados do Pedido</h3>

                  <label style={{ fontSize: "14px", color: "#aaa" }}>Seu Nome:</label>
                  <input style={styles.inputCheckout} placeholder="Toque para digitar seu nome" value={nomeCliente} readOnly onClick={() => setMostrarTeclado(true)} />

                  {mostrarTeclado && (
                    <div style={{ position: "fixed", bottom: "0", left: "0", width: "100%", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px", padding: "20px", background: "#050505", borderTop: "3px solid #ffcc00", zIndex: 999999, borderRadius: "25px 25px 0 0" }}>
                      {"QWERTYUIOPASDFGHJKLZXCVBNM".split("").map(letra => (
                        <button key={letra} style={{ ...styles.tecla, width: "55px", height: "55px", fontSize: "18px" }} onClick={() => setNomeCliente(nomeCliente + letra)}>{letra}</button>
                      ))}
                      <button style={styles.teclaEspecial} onClick={() => setNomeCliente(nomeCliente.slice(0, -1))}>⌫</button>
                      <button style={styles.teclaEspecial} onClick={() => setNomeCliente(nomeCliente + " ")}>Espaço</button>
                      <button style={styles.teclaEspecial} onClick={() => setMostrarTeclado(false)}>OK</button>
                    </div>
                  )}

                  {tipoEntrega === "Entrega" && (
                    <div style={{ display: "grid", gridTemplateColumns: "3fr 1fr", gap: "10px" }}>
                      <input style={styles.inputCheckout} placeholder="Rua" value={rua} onChange={(e) => setRua(e.target.value)} />
                      <input style={styles.inputCheckout} placeholder="Nº" value={numeroCasa} onChange={(e) => setNumeroCasa(e.target.value)} />
                      <input style={{ ...styles.inputCheckout, gridColumn: "1/-1" }} placeholder="Bairro" value={bairro} onChange={(e) => setBairro(e.target.value)} />
                      <input style={{ ...styles.inputCheckout, gridColumn: "1/-1" }} placeholder="Complemento (opcional)" value={complemento} onChange={(e) => setComplemento(e.target.value)} />
                    </div>
                  )}

                  <label style={{ fontSize: "14px", color: "#aaa" }}>Forma de Pagamento:</label>
                  <select
                    style={styles.inputCheckout}
                    value={pagamento}
                    onChange={(e) => setPagamento(e.target.value)}
                  >
                    <option value="dinheiro">
                      Dinheiro (Pagar no Caixa)
                    </option>

                    <option value="pix">
                      PIX (Pagar no Caixa)
                    </option>

                    <option value="debito">
                      Cartão de Débito
                    </option>

                    <option value="credito">
                      Cartão de Crédito
                    </option>

                    <option value="vale">
                      Vale Alimentação / Refeição
                    </option>
                  </select>

                  {/* CAMPO DE VALIDAÇÃO DE CUPOM */}
                  <label style={{ fontSize: "14px", color: "#aaa", display: "block", marginTop: "15px" }}>Possui Cupom de Desconto?</label>
                  <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <input
                      style={{ ...styles.inputCheckout, marginTop: "5px", marginBottom: "5px" }}
                      placeholder="Toque para inserir cupom"
                      value={cupomTexto}
                      readOnly
                      onClick={() => setMostrarTecladoCupom(true)}
                    />
                    {cupomAplicado && (
                      <button
                        style={{ background: "#ff4444", border: "none", borderRadius: "10px", color: "#fff", padding: "15px", cursor: "pointer", fontWeight: "bold" }}
                        onClick={() => { setCupomAplicado(null); setCupomTexto(""); }}
                      >
                        Remover
                      </button>
                    )}
                  </div>

                  {mostrarTecladoCupom && (
                    <div style={{ position: "fixed", bottom: "0", left: "0", width: "100%", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px", padding: "20px", background: "#050505", borderTop: "3px solid #ffcc00", zIndex: 999999, borderRadius: "25px 25px 0 0" }}>
                      {"QWERTYUIOPASDFGHJKLZXCVBNM0123456789".split("").map(letra => (
                        <button key={letra} style={{ ...styles.tecla, width: "50px", height: "50px", fontSize: "16px" }} onClick={() => setCupomTexto(cupomTexto + letra)}>{letra}</button>
                      ))}
                      <button style={styles.teclaEspecial} onClick={() => setCupomTexto(cupomTexto.slice(0, -1))}>⌫</button>
                      <button style={{ ...styles.teclaEspecial, background: "#ffcc00", color: "#000" }} onClick={aplicarCupomDesconto}>Validar</button>
                      <button style={styles.teclaEspecial} onClick={() => setMostrarTecladoCupom(false)}>OK</button>
                    </div>
                  )}

                  {alertaCupom && (
                    <p style={{ color: alertaCupom.includes("sucesso") ? "#00cc66" : "#ff4444", margin: "5px 0", fontSize: "14px", fontWeight: "bold" }}>
                      {alertaCupom}
                    </p>
                  )}

                  <button style={{ ...styles.finalizarBtn, fontSize: "22px", padding: "20px", marginTop: "20px" }} onClick={executarImpressaoEPedido}>
                    Confirmar e Imprimir Pedido 🚀
                  </button>
                </div>

              </div>
            </div>
          )}
        </div>
      )}

      {mostrarGrupos && produtoSelecionado && (

        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,.95)",
          zIndex: 999999,
          padding: "30px",
          overflowY: "auto"
        }}>

          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "25px"
          }}>

            <button
              style={{
                background: "#ffcc00",
                border: "none",
                padding: "12px 25px",
                borderRadius: "12px",
                fontWeight: "bold",
                cursor: "pointer",
                fontSize: "16px"
              }}

              onClick={() => {

                setMostrarGrupos(false);
                setProdutoSelecionado(null);
                setSelecoesGrupos({});
                setMensagemErro("");

              }}

            >

              ⬅ Voltar

            </button>

          </div>

          <h1 style={{
            color: "#fff",
            marginBottom: "30px"
          }}>
            {produtoSelecionado.nome}
          </h1>

          {mensagemErro && (

            <div style={{
              background: "#ffcc00",
              color: "#000",
              padding: "15px",
              borderRadius: "12px",
              marginBottom: "20px",
              fontWeight: "bold",
              fontSize: "18px",
              textAlign: "center",
              animation: "fadeIn .3s"
            }}>

              {mensagemErro}

            </div>

          )}

          {produtoSelecionado.grupos.map(
            (grupo, index) => (

              <div
                key={index}
                style={{
                  background: "#111",
                  padding: "20px",
                  borderRadius: "15px",
                  marginBottom: "20px"
                }}
              >

                <h2 style={{
                  color: "#ffcc00"
                }}>
                  {grupo.nome}
                </h2>

                {grupo.opcoes.map(
                  (opcao, i) => (

                    <button
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        width: "100%",
                        padding: "15px",
                        margin: "10px 0",
                        background:
                          selecoesGrupos[grupo.nome]?.nome === opcao.nome
                            ? "#ffcc00"
                            : "#222",
                        border: "2px solid #333",
                        borderRadius: "15px",
                        color:
                          selecoesGrupos[grupo.nome]?.nome === opcao.nome
                            ? "#000"
                            : "#fff",
                        cursor: "pointer",
                        fontSize: "18px",
                        fontWeight: "bold"
                      }}

                      onClick={() => {

                        setSelecoesGrupos({

                          ...selecoesGrupos,

                          [grupo.nome]: {
                            nome: opcao.nome,
                            preco: Number(opcao.preco) || 0
                          }

                        });

                        console.log(opcao);

                      }}

                    >

                      <div>
                        {opcao.nome}
                      </div>

                      <div>
                        {Number(opcao.preco) > 0
                          ? `+R$ ${Number(opcao.preco).toFixed(2)}`
                          : "Grátis"}
                      </div>
                    </button>

                  ))

                }

              </div>

            ))

          }

          <button

            style={styles.finalizarBtn}

            onClick={() => {

              const obrigatoriosPendentes =
                produtoSelecionado.grupos.some(

                  grupo =>

                    grupo.obrigatorio &&

                    !selecoesGrupos[grupo.nome]

                );

              if (obrigatoriosPendentes) {

                setMensagemErro(
                  "⚠ Escolha os itens obrigatórios antes de continuar"
                );

                setTimeout(() => {

                  setMensagemErro("");

                }, 3000);

                return;

              }

              setMostrarGrupos(false);

              setCarrinho(prev => [

                ...prev,

                {
                  ...produtoSelecionado,

                  preco:

                    converterPreco(
                      produtoSelecionado.preco
                    )

                    +

                    Object.values(
                      selecoesGrupos
                    ).reduce(

                      (total, item) =>

                        total +
                        (Number(item.preco) || 0),

                      0
                    ),

                  selecoes: selecoesGrupos,

                  quantidade: 1
                }

              ]);

            }}

          >

            Confirmar

          </button>

        </div>

      )}

      <button style={styles.buttonSecondary} onClick={voltar}>VOLTAR</button>
    </div>
  );
}

function carregarMenu() {
  return {
    categorias: []
  };
}

export default function App() {
  const [tela, setTela] = useState("start");
  const [transicao, setTransicao] = useState(false);
  const [logoLoading, setLogoLoading] = useState(false);
  const [nomeSucesso, setNomeSucesso] = useState("");
  const [dadosImpressao, setDadosImpressao] = useState(null);
  const trocarTelaComLogo = (novaTela) => {
    setLogoLoading(true);

    setTimeout(() => {
      setTela(novaTela);

      setTimeout(() => {
        setLogoLoading(false);
      }, 700);

    }, 500);
  };
  // SEED INICIAL E HIGIENIZAÇÃO DE MEMÓRIA ANTERIOR CORROMPIDA
  useEffect(() => {
    // limpa dados antigos
    localStorage.removeItem("carrinho");

    const catsExistentes =
      localStorage.getItem("categorias");

    const prodsExistentes =
      localStorage.getItem("produtos");

    if (!catsExistentes || !prodsExistentes) {
      try {

        const menuOriginal = carregarMenu() || {
          categorias: []
        };

        console.log(menuOriginal);

        if (
          menuOriginal &&
          menuOriginal.categorias
        ) {

          const categoriasProntas =
            menuOriginal.categorias.map(cat => ({
              nome: cat.nome,
              emoji: cat.emoji
            }));

          const produtosProntos = [];

          menuOriginal.categorias.forEach(cat => {

            if (cat.produtos) {

              cat.produtos.forEach(prod => {

                produtosProntos.push({
                  id: prod.id,
                  nome: prod.nome,
                  preco: prod.preco,
                  descricao: prod.descricao,
                  categoria: cat.nome,
                  imagem: "./placeholder.png",
                  ativo: true,

                  grupos: prod.grupos || [],
                  complementos: prod.complementos || []
                });

              });

            }

          });

          localStorage.setItem(
            "categorias",
            JSON.stringify(categoriasProntas)
          );

          localStorage.setItem(
            "produtos",
            JSON.stringify(produtosProntos)
          );
        }

      } catch (err) {

        console.error(
          "Erro na inicialização do menu",
          err
        );

      }
    }

  }, []);
  return (
    <div>

      {logoLoading && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "#000",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999999
          }}
        >
          <img
            src="./logo.png"
            alt="Logo"
            style={{
              width: "250px",
              animation: "pulse 1s infinite"
            }}
          />
        </div>
      )}

      <style>{`
      @media print {
          .no-print { display: none !important; }
          body, html { background: #fff !important; color: #000 !important; margin: 0; padding: 0; }
          .print-only-container { display: block !important; width: 100% !important; }
        }
        @media screen {
          .print-only-container { display: none !important; }
        }
      `}</style>

      {transicao && (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "#000", zIndex: "99999", opacity: 0.95 }} />
      )}

      {tela === "start" && (
        <StartScreen
          onStart={() => trocarTelaComLogo("totem")}
          onAdmin={() => trocarTelaComLogo("admin")}
        />
      )}

      {tela === "admin" && (
        <AdminScreen
          voltar={() => trocarTelaComLogo("start")}
        />
      )}

      {tela === "totem" && (
        <TotemScreen
          voltar={() => trocarTelaComLogo("start")}
          setDadosImpressao={setDadosImpressao}
          onFinalizarSucesso={(nome) => {
            setNomeSucesso(nome);
            setTela("sucesso");
          }}
        />
      )}

      {tela === "sucesso" && (
        <SuccessScreen
          nome={nomeSucesso}
          voltarAoInicio={() => trocarTelaComLogo("start")}
        />
      )}

      <ComandaImpressao pedido={dadosImpressao} />
    </div>
  );
}

// INJEÇÃO SEGURA DE ESTILOS GLOBAIS NO DOM
if (typeof document !== "undefined") {
  const pulse = document.createElement("style");
  pulse.innerHTML = `@keyframes pulse { 0% { transform:scale(1); } 50% { transform:scale(1.08); } 100% { transform:scale(1); } }`;
  document.head.appendChild(pulse);

  const fadeStyle = document.createElement("style");
  fadeStyle.innerHTML = `@keyframes fadeIn { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }`;
  document.head.appendChild(fadeStyle);

  const cartAnimation = document.createElement("style");
  cartAnimation.innerHTML = `@keyframes cartBounce { 0% { transform:scale(1); } 50% { transform:scale(1.3); } 100% { transform:scale(1); } }`;
  document.head.appendChild(cartAnimation);
}

const stylesComanda = {
  comandaCorpo: { fontFamily: "Arial, sans-serif", width: "74mm", color: "#000", background: "#fff", padding: "2px", margin: "0 auto" },
  titulo: { textAlign: "center", fontSize: "32px", margin: "10px 0 0 0", fontWeight: "900", letterSpacing: "1px" },
  divisor: { textAlign: "center", margin: "5px 0", fontSize: "18px", fontWeight: "bold" },
  blocoDestaque: { border: "3px solid #000", padding: "10px", textAlign: "center", fontSize: "34px", fontWeight: "900", margin: "10px 0" },
  textoGrande: { fontSize: "22px", margin: "8px 0", lineHeight: "1.2" },
  blocoEndereco: { marginTop: "10px", padding: "8px", border: "2px solid #000", fontSize: "20px", lineHeight: "1.3" },
  blocoTotal: { background: "#000", color: "#fff", textAlign: "center", padding: "8px", fontSize: "28px", fontWeight: "bold", marginTop: "10px", WebkitPrintColorAdjust: "exact" }
};

const styles = {
  container: { height: "100vh", position: "relative", display: "flex", justifyContent: "center", alignItems: "center" },
  bgVideo: { position: "absolute", width: "100%", height: "100%", objectFit: "cover" },
  overlay: { position: "absolute", width: "100%", height: "100%", background: "rgba(0,0,0,.6)", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" },
  mainTitle: { fontSize: "5rem", fontWeight: "900" },
  subtitle: { fontSize: "1rem", color: "#fff" },
  buttonStart: { padding: "25px 60px", fontSize: "2rem", background: "#ffcc00", border: "none", borderRadius: "50px", cursor: "pointer", fontWeight: "bold", animation: "pulse 1.5s infinite" },
  cardapioContainer: { background: "#050505", minHeight: "100vh", padding: "30px", color: "#fff" },
  categoriaGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "30px", marginTop: "40px", animation: "fadeIn .5s ease" },
  categoriaCard: { background: "linear-gradient(145deg,#1f1f1f,#111)", padding: "35px", borderRadius: "25px", cursor: "pointer", textAlign: "center", minHeight: "220px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", border: "2px solid #222" },
  categoriaEmoji: { fontSize: "70px", marginBottom: "20px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))", gap: "20px", animation: "fadeIn .5s ease" },
  card: { background: "#111", padding: "20px", borderRadius: "20px", transition: "transform .2s" },
  imagem: { width: "100%", height: "200px", objectFit: "cover" },
  addButton: { width: "100%", padding: "12px", background: "#00cc66", border: "none", color: "#fff" },
  buttonSecondary: { marginTop: "30px", padding: "12px 30px", background: "#ffcc00", border: "none", borderRadius: "12px", fontWeight: "bold", cursor: "pointer" },
  cartIcon: { background: "#ffcc00", padding: "12px 25px", borderRadius: "30px", color: "#000", fontWeight: "bold", fontSize: "20px", cursor: "pointer" },
  carrinhoSidebar: {
    position: "fixed",
    bottom: 0,
    left: 0,
    width: "100vw",
    maxHeight: "85vh",
    background: "#111",
    borderTop: "5px solid #ffcc00",
    borderRadius: "35px 35px 0 0",
    padding: "20px 40px",
    zIndex: 99999,
    boxShadow: "0 -10px 40px rgba(0,0,0,0.8)",
    transition: "all 0.3s ease-in-out"
  },
  itemCarrinho: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "15px 0", borderBottom: "1px solid #333" },
  finalizarBtn: { width: "100%", padding: "16px", background: "#00cc66", border: "none", borderRadius: "12px", fontSize: "18px", fontWeight: "bold", color: "#fff", cursor: "pointer", marginTop: "25px" },
  inputCheckout: { width: "100%", padding: "15px", marginTop: "10px", marginBottom: "10px", background: "#1a1a1a", border: "1px solid #333", borderRadius: "10px", color: "#fff", fontSize: "16px" },
  qtdBtn: { background: "#ffcc00", border: "none", width: "30px", height: "30px", borderRadius: "50%", cursor: "pointer", fontWeight: "bold" },
  teclado: { display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "20px", justifyContent: "center", padding: "20px", background: "#111", borderRadius: "15px" },
  tecla: { width: "60px", height: "60px", border: "none", borderRadius: "12px", background: "#ffcc00", fontSize: "22px", fontWeight: "bold", cursor: "pointer" },
  teclaEspecial: { padding: "15px 25px", border: "none", borderRadius: "12px", background: "#00cc66", color: "#fff", fontWeight: "bold", fontSize: "18px", cursor: "pointer" },

  successContainer: { height: "100vh", width: "100vw", background: "#050505", display: "flex", justifyContent: "center", alignItems: "center", position: "relative", overflow: "hidden" },
  successCard: { background: "#111", padding: "50px", borderRadius: "30px", border: "2px solid #222", textAlign: "center", boxShadow: "0 20px 40px rgba(0,0,0,0.5)", zIndex: 10, maxWidth: "600px", width: "90%", animation: "fadeIn 0.6s ease" },
  successCheck: { width: "100px", height: "100px", background: "#00cc66", borderRadius: "50%", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "50px", color: "#fff", margin: "0 auto 20px", fontWeight: "bold" }
};