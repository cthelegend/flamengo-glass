# flamengo-glass 🔴⚫

Tema **iOS Glass** para **Spicetify** inspirado no **Clube de Regatas do Flamengo** — base preta fosca e limpa, painéis translúcidos arredondados e vermelho Flamengo (`#E30613`) nos controles e detalhes que importam.

![Preview do tema flamengo-glass](preview.png)

## ✨ Recursos

- **Base preta limpa em estilo iOS Glass** com bordas finas e cantos arredondados.
- **Vermelho Flamengo nos detalhes certos:** botões de play, barra de progresso/volume fixa em vermelho, equalizador animado (substituindo o verde do Spotify), chip ativo, ícone da Home e controles ativos.
- **Painel *Now Playing* / Letras** com glow vermelho interno sutil.
- **Escudo oficial do Flamengo em PNG** (zero SVG inline, embutido em `theme.js` para não quebrar por CSP) como marca d'água centralizada e selo **CRF** na barra superior.
- **Alternador de fundo integrado:** clique no selo **CRF** no topo para alternar entre:
  - `iOS Glass • Base Preta Limpa`
  - `Manto Sutil • Listras Discretas`
  - `Obsidiana • Ultra Limpo`
- **2 esquemas de cores** em `color.ini`:
  - `RubroNegro` *(padrão)*
  - `OuroMundial` *(acentos em dourado)*

---

## 📦 Instalação pelo Spicetify Marketplace

1. Abra o **Spotify** com o Spicetify Marketplace instalado.
2. Vá em **Marketplace → Themes**.
3. Pesquise por **`flamengo-glass`** e clique em **Install**.

*(Ou adicione manualmente o repositório via **Settings → Custom Apps / Marketplace → Repository URL** usando o link do seu repositório no GitHub.)*

---

## 🛠️ Instalação manual

### Windows (PowerShell)
```powershell
git clone https://github.com/cthelegend/flamengo-glass.git "$env:APPDATA\spicetify\Themes\flamengo-glass"
spicetify config current_theme flamengo-glass color_scheme RubroNegro inject_css 1 inject_theme_js 1 replace_colors 1
spicetify apply
```

### Linux / macOS
```bash
git clone https://github.com/cthelegend/flamengo-glass.git "$(spicetify -c | xargs dirname)/Themes/flamengo-glass"
spicetify config current_theme flamengo-glass color_scheme RubroNegro inject_css 1 inject_theme_js 1 replace_colors 1
spicetify apply
```

### Trocar de esquema de cor
```powershell
spicetify config color_scheme OuroMundial
spicetify apply
```

### Reverter para o tema anterior
```powershell
spicetify config current_theme marketplace
spicetify apply
```

---

## 📁 Estrutura

```text
flamengo-glass/
├── assets/
│   └── flamengo-crest.png   # Escudo em PNG transparente
├── color.ini                # Esquemas de cores (RubroNegro / OuroMundial)
├── manifest.json            # Manifesto oficial para o Spicetify Marketplace
├── theme.js                 # Selo CRF + alternador de fundo + PNG embutido
├── user.css                 # Estilos iOS Glass Rubro-Negro
├── preview.png              # Print do tema aplicado (adicione antes de publicar)
└── README.md
```

---

## 📝 Aviso

Projeto feito de fã para fã, sem vínculo oficial com o Clube de Regatas do Flamengo ou com o Spotify. O escudo utilizado pertence ao Clube de Regatas do Flamengo.
