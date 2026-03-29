import { useState, useEffect } from "react";

// ─── Design tokens ──────────────────────────────────────────────────────────
const T = {
  bg0: "#0a0a0b",
  bg1: "#111113",
  bg2: "#18181b",
  bg3: "#222226",
  bg4: "#2c2c32",
  line: "#2e2e34",
  lineHi: "#3e3e46",
  muted: "#52525e",
  sub: "#8b8b9a",
  text: "#e8e8f0",
  textDim: "#a0a0b0",
  accent: "#f97316",
  accentDim: "#7c3a12",
  accentBg: "#1a0f07",
  teal: "#14b8a6",
  tealDim: "#0d6e65",
  tealBg: "#071512",
  red: "#ef4444",
  redBg: "#180a0a",
  green: "#22c55e",
  greenBg: "#071209",
  amber: "#f59e0b",
  amberBg: "#130e02",
  blue: "#3b82f6",
  blueBg: "#070e1a",
  purple: "#a855f7",
};

// ─── Fonte ──────────────────────────────────────────────────────────────────
const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href = "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Syne:wght@400;500;600;700;800&display=swap";
document.head.appendChild(fontLink);

const G = {
  fontMono: "'IBM Plex Mono', monospace",
  fontDisplay: "'Syne', sans-serif",
};

// ─── Dados iniciais de demonstração ─────────────────────────────────────────
const PRODUTOS_DEMO = [
  { id: 1, codigo: "X-BURG-001", nome: "X-Burguer Clássico", categoria: "Hamburguer", preco_venda: 28.90, custo: 12.00, estoque_atual: 40, estoque_minimo: 10, unidade: "un", disponivel_pdv: true },
  { id: 2, codigo: "X-BURG-002", nome: "X-Bacon Duplo", categoria: "Hamburguer", preco_venda: 36.90, custo: 16.00, estoque_atual: 30, estoque_minimo: 8, unidade: "un", disponivel_pdv: true },
  { id: 3, codigo: "X-BURG-003", nome: "X-Veggie", categoria: "Hamburguer", preco_venda: 31.90, custo: 11.00, estoque_atual: 15, estoque_minimo: 5, unidade: "un", disponivel_pdv: true },
  { id: 4, codigo: "FRIT-001", nome: "Batata Frita P", categoria: "Acompanhamento", preco_venda: 12.90, custo: 3.50, estoque_atual: 60, estoque_minimo: 15, unidade: "un", disponivel_pdv: true },
  { id: 5, codigo: "FRIT-002", nome: "Batata Frita G", categoria: "Acompanhamento", preco_venda: 18.90, custo: 5.50, estoque_atual: 50, estoque_minimo: 12, unidade: "un", disponivel_pdv: true },
  { id: 6, codigo: "BEB-001", nome: "Refrigerante Lata", categoria: "Bebida", preco_venda: 6.90, custo: 2.50, estoque_atual: 3, estoque_minimo: 20, unidade: "un", disponivel_pdv: true },
  { id: 7, codigo: "BEB-002", nome: "Suco Natural 400ml", categoria: "Bebida", preco_venda: 11.90, custo: 4.00, estoque_atual: 25, estoque_minimo: 8, unidade: "un", disponivel_pdv: true },
  { id: 8, codigo: "SOBR-001", nome: "Milkshake 400ml", categoria: "Sobremesa", preco_venda: 16.90, custo: 6.00, estoque_atual: 0, estoque_minimo: 5, unidade: "un", disponivel_pdv: false },
  { id: 9, codigo: "COMBO-001", nome: "Combo Burguer + Frita P + Refri", categoria: "Combo", preco_venda: 42.90, custo: 18.00, estoque_atual: 99, estoque_minimo: 5, unidade: "un", disponivel_pdv: true },
];

const CONCORRENTES_DEMO = [
  { id: 1, nome: "Burguer Palace", tipo_cozinha: "Hamburguer", rating: 4.8, num_avaliacoes: 3240, tempo_min: 25, tempo_max: 40, taxa: 0, itens: 42, capturado_em: "2026-03-23T06:00:00" },
  { id: 2, nome: "Top Smash", tipo_cozinha: "Hamburguer", rating: 4.6, num_avaliacoes: 1870, tempo_min: 30, tempo_max: 45, taxa: 4.99, itens: 28, capturado_em: "2026-03-23T06:00:00" },
  { id: 3, nome: "Fast & Good", tipo_cozinha: "Hamburguer", rating: 4.3, num_avaliacoes: 920, tempo_min: 20, tempo_max: 35, taxa: 0, itens: 19, capturado_em: "2026-03-23T06:00:00" },
  { id: 4, nome: "Grill Master", tipo_cozinha: "Hamburguer", rating: 4.7, num_avaliacoes: 2150, tempo_min: 35, tempo_max: 50, taxa: 3.99, itens: 35, capturado_em: "2026-03-23T06:00:00" },
];

const PEDIDOS_DEMO = [
  { id: 1, numero: "PED-20260323-0001", cliente: "João Silva", canal: "balcao", status: "entregue", total: 71.80, data_pedido: "2026-03-23T10:15:00", forma_pagamento: "pix" },
  { id: 2, numero: "PED-20260323-0002", cliente: "Maria Souza", canal: "ifood", status: "entregue", total: 42.90, data_pedido: "2026-03-23T11:02:00", forma_pagamento: "cartao_credito" },
  { id: 3, numero: "PED-20260323-0003", cliente: "Pedro Costa", canal: "whatsapp", status: "preparando", total: 65.70, data_pedido: "2026-03-23T11:48:00", forma_pagamento: "dinheiro" },
  { id: 4, numero: "PED-20260323-0004", cliente: "Ana Lima", canal: "balcao", status: "pronto", total: 36.90, data_pedido: "2026-03-23T12:10:00", forma_pagamento: "cartao_debito" },
];

// ─── localStorage store ──────────────────────────────────────────────────────
function useStore() {
  const load = (k: string, def: any) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch { return def; } };
  const save = (k: string, v: any) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  const [produtos, setProdutosRaw] = useState(() => load("erp_produtos", PRODUTOS_DEMO));
  const [pedidos, setPedidosRaw] = useState(() => load("erp_pedidos", PEDIDOS_DEMO));
  const [concorrentes] = useState(CONCORRENTES_DEMO);

  const setProdutos = (v: any) => { const n = typeof v === "function" ? v(produtos) : v; setProdutosRaw(n); save("erp_produtos", n); };
  const setPedidos = (v: any) => { const n = typeof v === "function" ? v(pedidos) : v; setPedidosRaw(n); save("erp_pedidos", n); };

  const proxNumero = () => {
    const hoje = new Date().toISOString().slice(0,10).replace(/-/g,"");
    const seq = pedidos.filter((p: any) => p.numero.includes(hoje)).length + 1;
    return `PED-${hoje}-${String(seq).padStart(4,"0")}`;
  };

  return { produtos, setProdutos, pedidos, setPedidos, concorrentes, proxNumero };
}

// ─── Utilitários ─────────────────────────────────────────────────────────────
const fmt = (v: any) => `R$ ${Number(v||0).toFixed(2).replace(".",",")}`;
const fmtN = (v: any) => Number(v||0).toLocaleString("pt-BR");
const fmtDt = (s: string) => { try { return new Date(s).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}); } catch { return s; } };

const CANAL_LABEL: Record<string,string> = { balcao:"Balcão", ifood:"iFood", whatsapp:"WhatsApp", telefone:"Telefone" };
const STATUS_LABEL: Record<string,string> = { aberto:"Aberto", preparando:"Preparando", pronto:"Pronto", entregue:"Entregue", cancelado:"Cancelado" };
const STATUS_COLOR: Record<string,string> = { aberto:T.blue, preparando:T.amber, pronto:T.teal, entregue:T.green, cancelado:T.red };
const PAG_LABEL: Record<string,string> = { dinheiro:"Dinheiro", cartao_credito:"Cartão Crédito", cartao_debito:"Cartão Débito", pix:"PIX" };
const CATEGORIAS = ["Hamburguer","Acompanhamento","Bebida","Sobremesa","Combo","Outro"];

// ─── Componentes base ────────────────────────────────────────────────────────
const Badge = ({ children, color = T.sub, bg }: any) => (
  <span style={{ fontSize: 10, fontFamily: G.fontMono, fontWeight: 600, padding: "2px 7px", borderRadius: 4, background: bg || color + "22", color, letterSpacing: "0.04em", whiteSpace: "nowrap" }}>
    {children}
  </span>
);

const Btn = ({ children, onClick, variant = "ghost", disabled, style = {}, small }: any) => {
  const base: any = {
    fontFamily: G.fontMono, fontWeight: 500, cursor: disabled ? "not-allowed" : "pointer",
    border: "none", borderRadius: 6, display: "inline-flex", alignItems: "center", gap: 6,
    transition: "all 0.15s", opacity: disabled ? 0.45 : 1,
    fontSize: small ? 11 : 13, padding: small ? "5px 10px" : "8px 16px",
  };
  const variants: any = {
    primary: { background: T.accent, color: "#fff" },
    danger: { background: T.red + "22", color: T.red, border: `1px solid ${T.red}44` },
    teal: { background: T.teal + "22", color: T.teal, border: `1px solid ${T.teal}44` },
    ghost: { background: T.bg3, color: T.textDim, border: `1px solid ${T.line}` },
    active: { background: T.accent + "22", color: T.accent, border: `1px solid ${T.accent}66` },
  };
  return <button onClick={disabled ? undefined : onClick} style={{ ...base, ...variants[variant], ...style }}>{children}</button>;
};

const Input = ({ value, onChange, placeholder, type = "text", style = {} }: any) => (
  <input
    type={type} value={value} onChange={(e: any) => onChange(e.target.value)} placeholder={placeholder}
    style={{ fontFamily: G.fontMono, fontSize: 13, background: T.bg3, border: `1px solid ${T.line}`, borderRadius: 6, color: T.text, padding: "8px 12px", outline: "none", width: "100%", boxSizing: "border-box", ...style }}
  />
);

const Select = ({ value, onChange, children, style = {} }: any) => (
  <select value={value} onChange={(e: any) => onChange(e.target.value)}
    style={{ fontFamily: G.fontMono, fontSize: 13, background: T.bg3, border: `1px solid ${T.line}`, borderRadius: 6, color: T.text, padding: "8px 12px", outline: "none", width: "100%", ...style }}>
    {children}
  </select>
);

const Card = ({ children, style = {} }: any) => (
  <div style={{ background: T.bg2, border: `1px solid ${T.line}`, borderRadius: 10, padding: 16, ...style }}>{children}</div>
);

const KpiCard = ({ label, value, sub, color = T.accent }: any) => (
  <Card style={{ flex: 1, minWidth: 140 }}>
    <div style={{ fontFamily: G.fontMono, fontSize: 11, color: T.muted, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</div>
    <div style={{ fontFamily: G.fontDisplay, fontSize: 24, fontWeight: 700, color }}>{value}</div>
    {sub && <div style={{ fontFamily: G.fontMono, fontSize: 11, color: T.sub, marginTop: 4 }}>{sub}</div>}
  </Card>
);

const SectionTitle = ({ children }: any) => (
  <div style={{ fontFamily: G.fontDisplay, fontSize: 13, fontWeight: 700, color: T.sub, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 14 }}>{children}</div>
);

const Divider = () => <div style={{ height: 1, background: T.line, margin: "16px 0" }} />;

// ─── Modal ───────────────────────────────────────────────────────────────────
const Modal = ({ open, onClose, title, children, width = 560 }: any) => {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div onClick={(e: any) => e.stopPropagation()} style={{ background: T.bg1, border: `1px solid ${T.lineHi}`, borderRadius: 12, width: "100%", maxWidth: width, maxHeight: "90vh", overflow: "auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: `1px solid ${T.line}` }}>
          <span style={{ fontFamily: G.fontDisplay, fontWeight: 700, fontSize: 16, color: T.text }}>{title}</span>
          <Btn onClick={onClose} small>✕</Btn>
        </div>
        <div style={{ padding: 20 }}>{children}</div>
      </div>
    </div>
  );
};

// ════════════════════════════════════════════════════════════════════════════
// MÓDULO: Dashboard
// ════════════════════════════════════════════════════════════════════════════
function ModDashboard({ pedidos, produtos, concorrentes }: any) {
  const hoje = new Date().toISOString().slice(0,10);
  const pedHoje = pedidos.filter((p: any) => p.data_pedido?.startsWith(hoje) && p.status !== "cancelado");
  const faturamento = pedHoje.reduce((a: number, p: any) => a + (p.total || 0), 0);
  const ticket = pedHoje.length ? faturamento / pedHoje.length : 0;
  const criticos = produtos.filter((p: any) => p.estoque_atual > 0 && p.estoque_atual <= p.estoque_minimo);
  const semEstoque = produtos.filter((p: any) => p.estoque_atual <= 0);
  const emAberto = pedidos.filter((p: any) => ["aberto","preparando","pronto"].includes(p.status));
  const ratingMedio = concorrentes.reduce((a: number,c: any) => a + c.rating, 0) / concorrentes.length;

  const canalData = ["balcao","ifood","whatsapp","telefone"].map(c => ({
    canal: CANAL_LABEL[c],
    qtd: pedHoje.filter((p: any) => p.canal === c).length,
    total: pedHoje.filter((p: any) => p.canal === c).reduce((a: number,p: any) => a + p.total, 0),
  })).filter(c => c.qtd > 0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <KpiCard label="Faturamento hoje" value={fmt(faturamento)} sub={`${pedHoje.length} pedidos`} color={T.accent} />
        <KpiCard label="Ticket médio" value={fmt(ticket)} sub="por pedido" color={T.teal} />
        <KpiCard label="Em aberto" value={emAberto.length} sub="pedidos ativos" color={T.amber} />
        <KpiCard label="Rating médio" value={ratingMedio.toFixed(1)} sub={`${concorrentes.length} concorrentes`} color={T.purple} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card>
          <SectionTitle>Pedidos recentes</SectionTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {pedidos.slice(0,5).map((p: any) => (
              <div key={p.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 10px", background: T.bg3, borderRadius: 6 }}>
                <div>
                  <div style={{ fontFamily: G.fontMono, fontSize: 11, color: T.sub }}>{p.numero}</div>
                  <div style={{ fontFamily: G.fontDisplay, fontSize: 13, fontWeight: 600, color: T.text, marginTop: 2 }}>{p.cliente || "—"}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <Badge color={STATUS_COLOR[p.status]}>{STATUS_LABEL[p.status]}</Badge>
                  <div style={{ fontFamily: G.fontMono, fontSize: 13, fontWeight: 600, color: T.accent, marginTop: 4 }}>{fmt(p.total)}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Card style={{ flex: 1 }}>
            <SectionTitle>Alertas de estoque</SectionTitle>
            {semEstoque.length === 0 && criticos.length === 0
              ? <div style={{ fontFamily: G.fontMono, fontSize: 12, color: T.green }}>✓ Estoque saudável</div>
              : <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {semEstoque.map((p: any) => (
                    <div key={p.id} style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", background: T.redBg, borderRadius: 6, border: `1px solid ${T.red}33` }}>
                      <span style={{ fontFamily: G.fontMono, fontSize: 12, color: T.text }}>{p.nome}</span>
                      <Badge color={T.red}>SEM ESTOQUE</Badge>
                    </div>
                  ))}
                  {criticos.map((p: any) => (
                    <div key={p.id} style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", background: T.amberBg, borderRadius: 6, border: `1px solid ${T.amber}33` }}>
                      <span style={{ fontFamily: G.fontMono, fontSize: 12, color: T.text }}>{p.nome}</span>
                      <Badge color={T.amber}>CRÍTICO — {p.estoque_atual} {p.unidade}</Badge>
                    </div>
                  ))}
                </div>
            }
          </Card>

          <Card>
            <SectionTitle>Vendas por canal (hoje)</SectionTitle>
            {canalData.length === 0
              ? <div style={{ fontFamily: G.fontMono, fontSize: 12, color: T.muted }}>Sem vendas hoje ainda</div>
              : <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {canalData.map((c: any) => (
                    <div key={c.canal} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontFamily: G.fontMono, fontSize: 12, color: T.textDim }}>{c.canal}</span>
                      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <span style={{ fontFamily: G.fontMono, fontSize: 11, color: T.sub }}>{c.qtd} ped.</span>
                        <span style={{ fontFamily: G.fontMono, fontSize: 13, fontWeight: 600, color: T.accent }}>{fmt(c.total)}</span>
                      </div>
                    </div>
                  ))}
                </div>
            }
          </Card>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// MÓDULO: PDV / Caixa
// ════════════════════════════════════════════════════════════════════════════
function ModPDV({ produtos, setProdutos, pedidos, setPedidos, proxNumero }: any) {
  const [carrinho, setCarrinho] = useState<any[]>([]);
  const [busca, setBusca] = useState("");
  const [catAtiva, setCatAtiva] = useState("Todos");
  const [canal, setCanal] = useState("balcao");
  const [pagamento, setPagamento] = useState("pix");
  const [cliente, setCliente] = useState("");
  const [desconto, setDesconto] = useState(0);
  const [confirmando, setConfirmando] = useState(false);
  const [sucesso, setSucesso] = useState<string|null>(null);

  const cats = ["Todos", ...new Set(produtos.map((p: any) => p.categoria))];
  const filtrados = produtos.filter((p: any) => p.disponivel_pdv &&
    (catAtiva === "Todos" || p.categoria === catAtiva) &&
    (p.nome.toLowerCase().includes(busca.toLowerCase()) || p.codigo?.toLowerCase().includes(busca.toLowerCase()))
  );

  const adicionar = (prod: any) => {
    setCarrinho(c => {
      const ex = c.find(i => i.id === prod.id);
      if (ex) return c.map(i => i.id === prod.id ? { ...i, qtd: i.qtd + 1 } : i);
      return [...c, { ...prod, qtd: 1 }];
    });
  };

  const remover = (id: number) => setCarrinho(c => c.filter(i => i.id !== id));
  const ajustarQtd = (id: number, delta: number) => setCarrinho(c =>
    c.map(i => i.id === id ? { ...i, qtd: Math.max(1, i.qtd + delta) } : i)
  );

  const subtotal = carrinho.reduce((a, i) => a + i.preco_venda * i.qtd, 0);
  const total = Math.max(0, subtotal - (desconto || 0));

  const finalizar = () => {
    if (carrinho.length === 0) return;
    const novo = {
      id: Date.now(),
      numero: proxNumero(),
      cliente: cliente || "Sem cadastro",
      canal, status: "aberto",
      total, desconto: desconto || 0,
      forma_pagamento: pagamento,
      data_pedido: new Date().toISOString(),
      itens: carrinho.map(i => ({ produto: i.nome, qtd: i.qtd, preco: i.preco_venda })),
    };
    setPedidos((p: any) => [novo, ...p]);
    setProdutos((prods: any) => prods.map((p: any) => {
      const item = carrinho.find(i => i.id === p.id);
      if (!item) return p;
      return { ...p, estoque_atual: Math.max(0, p.estoque_atual - item.qtd) };
    }));
    setSucesso(novo.numero);
    setCarrinho([]); setCliente(""); setDesconto(0); setConfirmando(false);
    setTimeout(() => setSucesso(null), 3500);
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 16, height: "100%" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", gap: 8 }}>
          <Input value={busca} onChange={setBusca} placeholder="Buscar produto ou código..." style={{ flex: 1 }} />
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {(cats as string[]).map(c => (
            <Btn key={c} onClick={() => setCatAtiva(c)} variant={catAtiva === c ? "active" : "ghost"} small>{c}</Btn>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 8 }}>
          {filtrados.map((p: any) => (
            <button key={p.id} onClick={() => adicionar(p)}
              style={{ background: T.bg2, border: `1px solid ${T.line}`, borderRadius: 8, padding: 12, cursor: "pointer", textAlign: "left", transition: "all 0.12s" }}
              onMouseEnter={(e: any) => { e.currentTarget.style.borderColor = T.accent; e.currentTarget.style.background = T.accentBg; }}
              onMouseLeave={(e: any) => { e.currentTarget.style.borderColor = T.line; e.currentTarget.style.background = T.bg2; }}
            >
              <div style={{ fontFamily: G.fontDisplay, fontSize: 13, fontWeight: 600, color: T.text, marginBottom: 4 }}>{p.nome}</div>
              <div style={{ fontFamily: G.fontMono, fontSize: 11, color: T.sub, marginBottom: 8 }}>{p.categoria}</div>
              <div style={{ fontFamily: G.fontMono, fontSize: 16, fontWeight: 700, color: T.accent }}>{fmt(p.preco_venda)}</div>
              <div style={{ fontFamily: G.fontMono, fontSize: 10, color: p.estoque_atual <= p.estoque_minimo ? T.red : T.muted, marginTop: 4 }}>
                Estoque: {p.estoque_atual} {p.unidade}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        <Card style={{ flex: 1, display: "flex", flexDirection: "column", gap: 0 }}>
          {sucesso && (
            <div style={{ background: T.greenBg, border: `1px solid ${T.green}44`, borderRadius: 8, padding: "10px 14px", marginBottom: 12, fontFamily: G.fontMono, fontSize: 12, color: T.green }}>
              ✓ Pedido {sucesso} registrado!
            </div>
          )}
          <SectionTitle>Pedido em andamento</SectionTitle>

          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <Select value={canal} onChange={setCanal} style={{ flex: 1 }}>
              {Object.entries(CANAL_LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </Select>
          </div>
          <Input value={cliente} onChange={setCliente} placeholder="Nome do cliente (opcional)" style={{ marginBottom: 12 }} />

          {carrinho.length === 0
            ? <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: T.muted, fontFamily: G.fontMono, fontSize: 12, minHeight: 100 }}>
                Clique em um produto para adicionar
              </div>
            : <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 6, marginBottom: 12 }}>
                {carrinho.map(item => (
                  <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", background: T.bg3, borderRadius: 6 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: G.fontDisplay, fontSize: 12, fontWeight: 600, color: T.text }}>{item.nome}</div>
                      <div style={{ fontFamily: G.fontMono, fontSize: 11, color: T.accent }}>{fmt(item.preco_venda * item.qtd)}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <Btn onClick={() => ajustarQtd(item.id, -1)} small>−</Btn>
                      <span style={{ fontFamily: G.fontMono, fontSize: 13, color: T.text, minWidth: 24, textAlign: "center" }}>{item.qtd}</span>
                      <Btn onClick={() => ajustarQtd(item.id, 1)} small>+</Btn>
                      <Btn onClick={() => remover(item.id)} variant="danger" small>✕</Btn>
                    </div>
                  </div>
                ))}
              </div>
          }

          <Divider />
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: G.fontMono, fontSize: 12, color: T.sub }}>
              <span>Subtotal</span><span>{fmt(subtotal)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <span style={{ fontFamily: G.fontMono, fontSize: 12, color: T.sub }}>Desconto</span>
              <Input value={desconto} onChange={(v: string) => setDesconto(parseFloat(v) || 0)} type="number" style={{ width: 90, textAlign: "right" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: G.fontDisplay, fontSize: 18, fontWeight: 700 }}>
              <span style={{ color: T.textDim }}>TOTAL</span>
              <span style={{ color: T.accent }}>{fmt(total)}</span>
            </div>
          </div>

          <Select value={pagamento} onChange={setPagamento} style={{ marginBottom: 12 }}>
            {Object.entries(PAG_LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </Select>

          <Btn onClick={() => carrinho.length > 0 && setConfirmando(true)} variant="primary" disabled={carrinho.length === 0}
            style={{ width: "100%", justifyContent: "center", padding: "12px", fontSize: 14, fontWeight: 700 }}>
            Finalizar pedido — {fmt(total)}
          </Btn>
          {carrinho.length > 0 && <Btn onClick={() => setCarrinho([])} variant="danger" style={{ width: "100%", justifyContent: "center", marginTop: 6 }} small>Limpar carrinho</Btn>}
        </Card>
      </div>

      <Modal open={confirmando} onClose={() => setConfirmando(false)} title="Confirmar pedido" width={400}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontFamily: G.fontMono, fontSize: 12, color: T.sub }}>Canal: {CANAL_LABEL[canal]} | Pagamento: {PAG_LABEL[pagamento]}</div>
          {carrinho.map(i => (
            <div key={i.id} style={{ display: "flex", justifyContent: "space-between", fontFamily: G.fontMono, fontSize: 13 }}>
              <span style={{ color: T.textDim }}>{i.qtd}× {i.nome}</span>
              <span style={{ color: T.accent }}>{fmt(i.preco_venda * i.qtd)}</span>
            </div>
          ))}
          <Divider />
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: G.fontDisplay, fontSize: 20, fontWeight: 700 }}>
            <span style={{ color: T.textDim }}>TOTAL</span>
            <span style={{ color: T.accent }}>{fmt(total)}</span>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <Btn onClick={() => setConfirmando(false)} style={{ flex: 1, justifyContent: "center" }}>Cancelar</Btn>
            <Btn onClick={finalizar} variant="primary" style={{ flex: 1, justifyContent: "center", fontWeight: 700 }}>✓ Confirmar</Btn>
          </div>
        </div>
      </Modal>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// MÓDULO: Pedidos
// ════════════════════════════════════════════════════════════════════════════
function ModPedidos({ pedidos, setPedidos }: any) {
  const [filtroStatus, setFiltroStatus] = useState("todos");
  const [filtroCanal, setFiltroCanal] = useState("todos");

  const STATUS_FLOW: Record<string,string> = { aberto: "preparando", preparando: "pronto", pronto: "entregue" };

  const avancar = (id: number) => setPedidos((ps: any) => ps.map((p: any) =>
    p.id === id && STATUS_FLOW[p.status] ? { ...p, status: STATUS_FLOW[p.status] } : p
  ));
  const cancelar = (id: number) => setPedidos((ps: any) => ps.map((p: any) => p.id === id ? { ...p, status: "cancelado" } : p));

  const filtrados = pedidos.filter((p: any) =>
    (filtroStatus === "todos" || p.status === filtroStatus) &&
    (filtroCanal === "todos" || p.canal === filtroCanal)
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {["todos", "aberto", "preparando", "pronto", "entregue", "cancelado"].map(s => (
          <Btn key={s} onClick={() => setFiltroStatus(s)} variant={filtroStatus === s ? "active" : "ghost"} small>
            {s === "todos" ? "Todos" : STATUS_LABEL[s]}
            {s !== "todos" && <span style={{ marginLeft: 4, color: T.muted }}>({pedidos.filter((p: any) => p.status === s).length})</span>}
          </Btn>
        ))}
        <Select value={filtroCanal} onChange={setFiltroCanal} style={{ width: 140 }}>
          <option value="todos">Todos canais</option>
          {Object.entries(CANAL_LABEL).map(([v,l]) => <option key={v} value={v}>{l}</option>)}
        </Select>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {filtrados.length === 0 && <div style={{ fontFamily: G.fontMono, fontSize: 13, color: T.muted, padding: 20, textAlign: "center" }}>Nenhum pedido encontrado</div>}
        {filtrados.map((p: any) => (
          <Card key={p.id} style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 16px" }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span style={{ fontFamily: G.fontMono, fontSize: 12, color: T.sub }}>{p.numero}</span>
                <Badge color={STATUS_COLOR[p.status]}>{STATUS_LABEL[p.status]}</Badge>
                <Badge color={T.blue}>{CANAL_LABEL[p.canal]}</Badge>
              </div>
              <div style={{ fontFamily: G.fontDisplay, fontSize: 15, fontWeight: 600, color: T.text }}>{p.cliente || "—"}</div>
              <div style={{ fontFamily: G.fontMono, fontSize: 11, color: T.muted, marginTop: 2 }}>{fmtDt(p.data_pedido)} · {PAG_LABEL[p.forma_pagamento] || p.forma_pagamento}</div>
            </div>
            <div style={{ fontFamily: G.fontDisplay, fontSize: 18, fontWeight: 700, color: T.accent, minWidth: 80, textAlign: "right" }}>{fmt(p.total)}</div>
            <div style={{ display: "flex", gap: 6 }}>
              {STATUS_FLOW[p.status] && <Btn onClick={() => avancar(p.id)} variant="teal" small>→ {STATUS_LABEL[STATUS_FLOW[p.status]]}</Btn>}
              {!["entregue","cancelado"].includes(p.status) && <Btn onClick={() => cancelar(p.id)} variant="danger" small>Cancelar</Btn>}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// MÓDULO: Produtos
// ════════════════════════════════════════════════════════════════════════════
function ModProdutos({ produtos, setProdutos }: any) {
  const [busca, setBusca] = useState("");
  const [editando, setEditando] = useState<number|null>(null);
  const [criando, setCriando] = useState(false);

  const EMPTY = { codigo: "", nome: "", categoria: "Hamburguer", preco_venda: "", custo: "", estoque_atual: "", estoque_minimo: "", unidade: "un", disponivel_pdv: true, disponivel_ifood: false };
  const [form, setForm] = useState<any>(EMPTY);
  const F = (k: string) => (v: any) => setForm((f: any) => ({ ...f, [k]: v }));

  const abrirEditar = (p: any) => { setForm({ ...p, preco_venda: p.preco_venda.toString(), custo: p.custo.toString(), estoque_atual: p.estoque_atual.toString(), estoque_minimo: p.estoque_minimo.toString() }); setEditando(p.id); };
  const abrirCriar = () => { setForm(EMPTY); setCriando(true); };

  const salvar = () => {
    const p = { ...form, preco_venda: parseFloat(form.preco_venda) || 0, custo: parseFloat(form.custo) || 0, estoque_atual: parseFloat(form.estoque_atual) || 0, estoque_minimo: parseFloat(form.estoque_minimo) || 0 };
    if (criando) {
      setProdutos((ps: any) => [...ps, { ...p, id: Date.now() }]);
      setCriando(false);
    } else {
      setProdutos((ps: any) => ps.map((x: any) => x.id === editando ? { ...x, ...p } : x));
      setEditando(null);
    }
  };

  const excluir = (id: number) => setProdutos((ps: any) => ps.filter((p: any) => p.id !== id));

  const filtrados = produtos.filter((p: any) =>
    p.nome.toLowerCase().includes(busca.toLowerCase()) ||
    (p.codigo || "").toLowerCase().includes(busca.toLowerCase()) ||
    p.categoria.toLowerCase().includes(busca.toLowerCase())
  );

  const FormProduto = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <div><div style={{ fontFamily: G.fontMono, fontSize: 11, color: T.sub, marginBottom: 4 }}>Código</div><Input value={form.codigo} onChange={F("codigo")} placeholder="X-BURG-001" /></div>
        <div><div style={{ fontFamily: G.fontMono, fontSize: 11, color: T.sub, marginBottom: 4 }}>Categoria</div><Select value={form.categoria} onChange={F("categoria")}>{CATEGORIAS.map(c => <option key={c}>{c}</option>)}</Select></div>
      </div>
      <div><div style={{ fontFamily: G.fontMono, fontSize: 11, color: T.sub, marginBottom: 4 }}>Nome do produto</div><Input value={form.nome} onChange={F("nome")} placeholder="X-Burguer Clássico" /></div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
        <div><div style={{ fontFamily: G.fontMono, fontSize: 11, color: T.sub, marginBottom: 4 }}>Preço venda (R$)</div><Input value={form.preco_venda} onChange={F("preco_venda")} type="number" /></div>
        <div><div style={{ fontFamily: G.fontMono, fontSize: 11, color: T.sub, marginBottom: 4 }}>Custo (R$)</div><Input value={form.custo} onChange={F("custo")} type="number" /></div>
        <div><div style={{ fontFamily: G.fontMono, fontSize: 11, color: T.sub, marginBottom: 4 }}>Unidade</div><Select value={form.unidade} onChange={F("unidade")}>{["un","kg","L","cx"].map(u => <option key={u}>{u}</option>)}</Select></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <div><div style={{ fontFamily: G.fontMono, fontSize: 11, color: T.sub, marginBottom: 4 }}>Estoque atual</div><Input value={form.estoque_atual} onChange={F("estoque_atual")} type="number" /></div>
        <div><div style={{ fontFamily: G.fontMono, fontSize: 11, color: T.sub, marginBottom: 4 }}>Estoque mínimo</div><Input value={form.estoque_minimo} onChange={F("estoque_minimo")} type="number" /></div>
      </div>
      <div style={{ display: "flex", gap: 16 }}>
        <label style={{ display: "flex", gap: 8, alignItems: "center", fontFamily: G.fontMono, fontSize: 12, color: T.textDim, cursor: "pointer" }}>
          <input type="checkbox" checked={form.disponivel_pdv} onChange={(e: any) => setForm((f: any) => ({ ...f, disponivel_pdv: e.target.checked }))} /> Disponível PDV
        </label>
        <label style={{ display: "flex", gap: 8, alignItems: "center", fontFamily: G.fontMono, fontSize: 12, color: T.textDim, cursor: "pointer" }}>
          <input type="checkbox" checked={form.disponivel_ifood} onChange={(e: any) => setForm((f: any) => ({ ...f, disponivel_ifood: e.target.checked }))} /> Disponível iFood
        </label>
      </div>
      {form.preco_venda && form.custo && (
        <div style={{ fontFamily: G.fontMono, fontSize: 12, color: T.teal, background: T.tealBg, padding: "8px 12px", borderRadius: 6 }}>
          Margem bruta: {fmt(parseFloat(form.preco_venda) - parseFloat(form.custo))} ({((parseFloat(form.preco_venda) - parseFloat(form.custo)) / parseFloat(form.preco_venda) * 100).toFixed(1)}%)
        </div>
      )}
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <Btn onClick={() => { setEditando(null); setCriando(false); }} style={{ flex: 1, justifyContent: "center" }}>Cancelar</Btn>
        <Btn onClick={salvar} variant="primary" style={{ flex: 1, justifyContent: "center", fontWeight: 700 }}>Salvar produto</Btn>
      </div>
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", gap: 8 }}>
        <Input value={busca} onChange={setBusca} placeholder="Buscar por nome, código ou categoria..." style={{ flex: 1 }} />
        <Btn onClick={abrirCriar} variant="primary">+ Novo produto</Btn>
      </div>

      {(criando || editando) && (
        <Card style={{ border: `1px solid ${T.accent}44` }}>
          <SectionTitle>{criando ? "Novo produto" : "Editar produto"}</SectionTitle>
          <FormProduto />
        </Card>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 0, border: `1px solid ${T.line}`, borderRadius: 10, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 120px 100px 100px 80px 100px 100px", gap: 0, padding: "8px 16px", background: T.bg3, borderBottom: `1px solid ${T.line}` }}>
          {["Produto","Categoria","Preço","Custo","Margem","Estoque",""].map((h,i) => (
            <span key={i} style={{ fontFamily: G.fontMono, fontSize: 11, color: T.muted, textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</span>
          ))}
        </div>
        {filtrados.map((p: any) => {
          const margem = p.preco_venda > 0 ? ((p.preco_venda - p.custo) / p.preco_venda * 100) : 0;
          const estoqueStatus = p.estoque_atual <= 0 ? "zero" : p.estoque_atual <= p.estoque_minimo ? "critico" : "ok";
          const estoqueColor: Record<string,string> = { zero: T.red, critico: T.amber, ok: T.green };
          return (
            <div key={p.id} style={{ display: "grid", gridTemplateColumns: "1fr 120px 100px 100px 80px 100px 100px", gap: 0, padding: "10px 16px", borderBottom: `1px solid ${T.line}`, alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: G.fontDisplay, fontSize: 13, fontWeight: 600, color: T.text }}>{p.nome}</div>
                <div style={{ fontFamily: G.fontMono, fontSize: 10, color: T.muted }}>{p.codigo}</div>
              </div>
              <span style={{ fontFamily: G.fontMono, fontSize: 11, color: T.sub }}>{p.categoria}</span>
              <span style={{ fontFamily: G.fontMono, fontSize: 13, fontWeight: 600, color: T.accent }}>{fmt(p.preco_venda)}</span>
              <span style={{ fontFamily: G.fontMono, fontSize: 12, color: T.sub }}>{fmt(p.custo)}</span>
              <span style={{ fontFamily: G.fontMono, fontSize: 12, color: T.teal }}>{margem.toFixed(0)}%</span>
              <span style={{ fontFamily: G.fontMono, fontSize: 12, color: estoqueColor[estoqueStatus] }}>{p.estoque_atual} {p.unidade}</span>
              <div style={{ display: "flex", gap: 4 }}>
                <Btn onClick={() => abrirEditar(p)} small>Editar</Btn>
                <Btn onClick={() => excluir(p.id)} variant="danger" small>✕</Btn>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// MÓDULO: Concorrentes
// ════════════════════════════════════════════════════════════════════════════
function ModConcorrentes({ concorrentes }: any) {
  const melhorRating = Math.max(...concorrentes.map((c: any) => c.rating));
  const menorTaxa = Math.min(...concorrentes.map((c: any) => c.taxa));
  const menorTempo = Math.min(...concorrentes.map((c: any) => c.tempo_min));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <KpiCard label="Concorrentes monitorados" value={concorrentes.length} sub="via scraper iFood" color={T.blue} />
        <KpiCard label="Melhor rating" value={melhorRating.toFixed(1)} sub={concorrentes.find((c: any) => c.rating === melhorRating)?.nome} color={T.purple} />
        <KpiCard label="Menor taxa entrega" value={menorTaxa === 0 ? "Grátis" : fmt(menorTaxa)} sub={concorrentes.find((c: any) => c.taxa === menorTaxa)?.nome} color={T.teal} />
        <KpiCard label="Menor tempo entrega" value={`${menorTempo} min`} sub={concorrentes.find((c: any) => c.tempo_min === menorTempo)?.nome} color={T.amber} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 0, border: `1px solid ${T.line}`, borderRadius: 10, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 130px 90px 100px 120px 120px 120px", gap: 0, padding: "8px 16px", background: T.bg3, borderBottom: `1px solid ${T.line}` }}>
          {["Restaurante","Cozinha","Rating","Avaliações","Tempo Entrega","Taxa Entrega","Itens Cardápio"].map((h,i) => (
            <span key={i} style={{ fontFamily: G.fontMono, fontSize: 11, color: T.muted, textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</span>
          ))}
        </div>
        {[...concorrentes].sort((a: any,b: any) => b.rating - a.rating).map((c: any) => (
          <div key={c.id} style={{ display: "grid", gridTemplateColumns: "1fr 130px 90px 100px 120px 120px 120px", gap: 0, padding: "12px 16px", borderBottom: `1px solid ${T.line}`, alignItems: "center" }}>
            <div style={{ fontFamily: G.fontDisplay, fontSize: 14, fontWeight: 600, color: T.text }}>{c.nome}</div>
            <span style={{ fontFamily: G.fontMono, fontSize: 11, color: T.sub }}>{c.tipo_cozinha}</span>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ fontFamily: G.fontDisplay, fontSize: 15, fontWeight: 700, color: c.rating === melhorRating ? T.amber : T.text }}>{c.rating}</span>
              <span style={{ color: T.amber, fontSize: 12 }}>★</span>
            </div>
            <span style={{ fontFamily: G.fontMono, fontSize: 12, color: T.sub }}>{fmtN(c.num_avaliacoes)}</span>
            <span style={{ fontFamily: G.fontMono, fontSize: 12, color: c.tempo_min === menorTempo ? T.teal : T.textDim }}>{c.tempo_min}–{c.tempo_max} min</span>
            <span style={{ fontFamily: G.fontMono, fontSize: 12, color: c.taxa === menorTaxa ? T.green : T.textDim }}>{c.taxa === 0 ? "Grátis" : fmt(c.taxa)}</span>
            <span style={{ fontFamily: G.fontMono, fontSize: 12, color: T.sub }}>{c.itens} itens</span>
          </div>
        ))}
      </div>

      <Card>
        <SectionTitle>Posicionamento estratégico</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div style={{ padding: "12px 16px", background: T.greenBg, borderRadius: 8, border: `1px solid ${T.green}33` }}>
            <div style={{ fontFamily: G.fontMono, fontSize: 11, color: T.green, marginBottom: 6 }}>OPORTUNIDADES</div>
            <div style={{ fontFamily: G.fontDisplay, fontSize: 13, color: T.text, lineHeight: 1.6, whiteSpace: "pre-line" }}>
              {menorTaxa > 0 ? "• Todos cobram taxa de entrega — frete grátis pode diferenciar\n" : ""}
              {menorTempo > 25 ? "• Tempo médio acima de 25min — velocidade é vantagem\n" : ""}
              {`• Apenas ${concorrentes.filter((c: any) => c.taxa === 0).length} de ${concorrentes.length} oferecem entrega grátis`}
            </div>
          </div>
          <div style={{ padding: "12px 16px", background: T.amberBg, borderRadius: 8, border: `1px solid ${T.amber}33` }}>
            <div style={{ fontFamily: G.fontMono, fontSize: 11, color: T.amber, marginBottom: 6 }}>ATENÇÃO</div>
            <div style={{ fontFamily: G.fontDisplay, fontSize: 13, color: T.text, lineHeight: 1.6, whiteSpace: "pre-line" }}>
              {`• Rating médio da concorrência: ${(concorrentes.reduce((a: number,c: any) => a + c.rating, 0) / concorrentes.length).toFixed(1)} ★\n`}
              {`• Concorrente mais avaliado: ${[...concorrentes].sort((a: any,b: any) => b.num_avaliacoes - a.num_avaliacoes)[0]?.nome}\n`}
              {`• Atualize o scraper diariamente para dados frescos`}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// MÓDULO: Relatórios
// ════════════════════════════════════════════════════════════════════════════
function ModRelatorios({ pedidos, produtos }: any) {
  const entregues = pedidos.filter((p: any) => p.status === "entregue");
  const cancelados = pedidos.filter((p: any) => p.status === "cancelado");
  const faturamento = entregues.reduce((a: number,p: any) => a + p.total, 0);
  const ticket = entregues.length ? faturamento / entregues.length : 0;

  const porCanal = Object.keys(CANAL_LABEL).map(c => ({
    canal: CANAL_LABEL[c], qtd: entregues.filter((p: any) => p.canal === c).length,
    total: entregues.filter((p: any) => p.canal === c).reduce((a: number,p: any) => a + p.total, 0),
  })).filter(c => c.qtd > 0).sort((a,b) => b.total - a.total);

  const porPag = Object.keys(PAG_LABEL).map(k => ({
    nome: PAG_LABEL[k], qtd: entregues.filter((p: any) => p.forma_pagamento === k).length,
    total: entregues.filter((p: any) => p.forma_pagamento === k).reduce((a: number,p: any) => a + p.total, 0),
  })).filter(c => c.qtd > 0).sort((a,b) => b.total - a.total);

  const margemMedia = produtos.filter((p: any) => p.preco_venda > 0)
    .reduce((a: number,p: any) => a + ((p.preco_venda - p.custo) / p.preco_venda), 0) / produtos.filter((p: any) => p.preco_venda > 0).length * 100;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <KpiCard label="Faturamento total" value={fmt(faturamento)} sub={`${entregues.length} pedidos entregues`} color={T.accent} />
        <KpiCard label="Ticket médio" value={fmt(ticket)} color={T.teal} />
        <KpiCard label="Taxa de cancelamento" value={`${pedidos.length ? (cancelados.length / pedidos.length * 100).toFixed(1) : 0}%`} sub={`${cancelados.length} cancelados`} color={T.red} />
        <KpiCard label="Margem média" value={`${margemMedia.toFixed(1)}%`} sub="sobre preço de venda" color={T.purple} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card>
          <SectionTitle>Vendas por canal</SectionTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {porCanal.map(c => {
              const pct = faturamento > 0 ? c.total / faturamento * 100 : 0;
              return (
                <div key={c.canal}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: G.fontMono, fontSize: 12, color: T.textDim, marginBottom: 4 }}>
                    <span>{c.canal} ({c.qtd} ped.)</span>
                    <span style={{ color: T.accent }}>{fmt(c.total)}</span>
                  </div>
                  <div style={{ height: 4, background: T.bg4, borderRadius: 2 }}>
                    <div style={{ width: `${pct}%`, height: "100%", background: T.accent, borderRadius: 2 }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card>
          <SectionTitle>Formas de pagamento</SectionTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {porPag.map(c => {
              const pct = faturamento > 0 ? c.total / faturamento * 100 : 0;
              return (
                <div key={c.nome}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: G.fontMono, fontSize: 12, color: T.textDim, marginBottom: 4 }}>
                    <span>{c.nome} ({c.qtd} ped.)</span>
                    <span style={{ color: T.teal }}>{fmt(c.total)}</span>
                  </div>
                  <div style={{ height: 4, background: T.bg4, borderRadius: 2 }}>
                    <div style={{ width: `${pct}%`, height: "100%", background: T.teal, borderRadius: 2 }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <Card>
        <SectionTitle>Análise de estoque</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
          <div style={{ textAlign: "center", padding: 12, background: T.bg3, borderRadius: 8 }}>
            <div style={{ fontFamily: G.fontDisplay, fontSize: 28, fontWeight: 700, color: T.text }}>{produtos.length}</div>
            <div style={{ fontFamily: G.fontMono, fontSize: 11, color: T.muted }}>Total produtos</div>
          </div>
          <div style={{ textAlign: "center", padding: 12, background: T.greenBg, borderRadius: 8, border: `1px solid ${T.green}33` }}>
            <div style={{ fontFamily: G.fontDisplay, fontSize: 28, fontWeight: 700, color: T.green }}>{produtos.filter((p: any) => p.estoque_atual > p.estoque_minimo).length}</div>
            <div style={{ fontFamily: G.fontMono, fontSize: 11, color: T.green }}>Estoque OK</div>
          </div>
          <div style={{ textAlign: "center", padding: 12, background: T.amberBg, borderRadius: 8, border: `1px solid ${T.amber}33` }}>
            <div style={{ fontFamily: G.fontDisplay, fontSize: 28, fontWeight: 700, color: T.amber }}>{produtos.filter((p: any) => p.estoque_atual > 0 && p.estoque_atual <= p.estoque_minimo).length}</div>
            <div style={{ fontFamily: G.fontMono, fontSize: 11, color: T.amber }}>Críticos</div>
          </div>
          <div style={{ textAlign: "center", padding: 12, background: T.redBg, borderRadius: 8, border: `1px solid ${T.red}33` }}>
            <div style={{ fontFamily: G.fontDisplay, fontSize: 28, fontWeight: 700, color: T.red }}>{produtos.filter((p: any) => p.estoque_atual <= 0).length}</div>
            <div style={{ fontFamily: G.fontMono, fontSize: 11, color: T.red }}>Sem estoque</div>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// APP PRINCIPAL
// ════════════════════════════════════════════════════════════════════════════
const MODULOS = [
  { id: "dashboard", label: "Dashboard", icon: "▦" },
  { id: "pdv", label: "PDV / Caixa", icon: "⊡" },
  { id: "pedidos", label: "Pedidos", icon: "≡" },
  { id: "produtos", label: "Produtos", icon: "⊞" },
  { id: "concorrentes", label: "Concorrentes", icon: "◈" },
  { id: "relatorios", label: "Relatórios", icon: "◫" },
];

export default function App() {
  const store = useStore();
  const [modulo, setModulo] = useState("dashboard");
  const [hora, setHora] = useState(new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }));

  useEffect(() => {
    const t = setInterval(() => setHora(new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })), 30000);
    return () => clearInterval(t);
  }, []);

  const emAberto = store.pedidos.filter((p: any) => ["aberto","preparando","pronto"].includes(p.status)).length;
  const semEstoque = store.produtos.filter((p: any) => p.estoque_atual <= 0).length;

  return (
    <div style={{ display: "flex", height: "100vh", background: T.bg0, fontFamily: G.fontDisplay, color: T.text, overflow: "hidden" }}>

      {/* Sidebar */}
      <aside style={{ width: 220, background: T.bg1, borderRight: `1px solid ${T.line}`, display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "20px 20px 16px", borderBottom: `1px solid ${T.line}` }}>
          <div style={{ fontFamily: G.fontDisplay, fontWeight: 800, fontSize: 18, color: T.accent, letterSpacing: "-0.02em" }}>delivery</div>
          <div style={{ fontFamily: G.fontMono, fontSize: 10, color: T.muted, marginTop: 1 }}>ERP · PDV · v1.0</div>
        </div>

        <nav style={{ flex: 1, padding: "12px 8px", display: "flex", flexDirection: "column", gap: 2 }}>
          {MODULOS.map(m => {
            const ativo = modulo === m.id;
            const badge = m.id === "pedidos" ? emAberto : m.id === "produtos" && semEstoque > 0 ? semEstoque : 0;
            return (
              <button key={m.id} onClick={() => setModulo(m.id)}
                style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 7, border: "none", cursor: "pointer", textAlign: "left", width: "100%", background: ativo ? T.accent + "22" : "transparent", transition: "all 0.12s", position: "relative" }}
                onMouseEnter={(e: any) => { if (!ativo) e.currentTarget.style.background = T.bg3; }}
                onMouseLeave={(e: any) => { if (!ativo) e.currentTarget.style.background = "transparent"; }}
              >
                <span style={{ fontSize: 14, color: ativo ? T.accent : T.muted }}>{m.icon}</span>
                <span style={{ fontFamily: G.fontDisplay, fontSize: 13, fontWeight: ativo ? 600 : 400, color: ativo ? T.accent : T.textDim }}>{m.label}</span>
                {badge > 0 && <span style={{ marginLeft: "auto", background: ativo ? T.accent : T.red, color: "#fff", fontSize: 10, fontFamily: G.fontMono, fontWeight: 700, padding: "1px 6px", borderRadius: 10 }}>{badge}</span>}
              </button>
            );
          })}
        </nav>

        <div style={{ padding: "12px 16px", borderTop: `1px solid ${T.line}` }}>
          <div style={{ fontFamily: G.fontMono, fontSize: 11, color: T.muted, marginBottom: 6 }}>{new Date().toLocaleDateString("pt-BR")} · {hora}</div>
          <div style={{ display: "flex", gap: 6 }}>
            {emAberto > 0 && <Badge color={T.amber}>{emAberto} abertos</Badge>}
            {semEstoque > 0 && <Badge color={T.red}>{semEstoque} sem estoque</Badge>}
            {emAberto === 0 && semEstoque === 0 && <Badge color={T.green}>Tudo OK</Badge>}
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <header style={{ padding: "14px 24px", borderBottom: `1px solid ${T.line}`, background: T.bg1, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <div>
            <span style={{ fontFamily: G.fontDisplay, fontWeight: 700, fontSize: 16, color: T.text }}>
              {MODULOS.find(m => m.id === modulo)?.label}
            </span>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <Badge color={T.teal}>PostgreSQL ativo</Badge>
            <Badge color={T.green}>Sistema online</Badge>
          </div>
        </header>

        <div style={{ flex: 1, overflow: "auto", padding: 24 }}>
          {modulo === "dashboard"    && <ModDashboard pedidos={store.pedidos} produtos={store.produtos} concorrentes={store.concorrentes} />}
          {modulo === "pdv"          && <ModPDV {...store} />}
          {modulo === "pedidos"      && <ModPedidos pedidos={store.pedidos} setPedidos={store.setPedidos} />}
          {modulo === "produtos"     && <ModProdutos produtos={store.produtos} setProdutos={store.setProdutos} />}
          {modulo === "concorrentes" && <ModConcorrentes concorrentes={store.concorrentes} />}
          {modulo === "relatorios"   && <ModRelatorios pedidos={store.pedidos} produtos={store.produtos} />}
        </div>
      </main>
    </div>
  );
}
