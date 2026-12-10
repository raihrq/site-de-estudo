# Morph das categorias Implementation Plan

> **For agentic workers:** Execute task-by-task in the current session. Steps use checkbox (- [ ]) syntax for tracking.

**Goal:** Trocar a paleta do site por #000000, #ffffff e #CBF615 e substituir a grade por um cartão morph único para as três categorias.

**Architecture:** Manter o site estático. A seção existente continua no HTML e ganha um cartão com três cenas locais; o CSS define as duas faces e o JavaScript controla abertura, navegação e categoria ativa.

**Tech Stack:** HTML, CSS e JavaScript já existentes; sem dependências novas.

**Spec:** docs/superpowers/specs/2026-12-10-morph-categorias-design.md

## Global Constraints

- Usar #000000, #ffffff e #CBF615 como paleta.
- Manter as três categorias, imagens locais e links existentes.
- Respeitar teclado, toque, foco e prefers-reduced-motion.
- Não alterar o stack nem adicionar estatísticas ou sinopses.

## Review Focus

- Teclado: permitir abrir e percorrer cenas com controles focáveis e nomeados.
- Toque: controles de cena não devem alternar a abertura do cartão acidentalmente.
- Movimento reduzido: transição deve ficar instantânea ou desativada.
- Links: cada cena deve apontar para a categoria correspondente já existente.
- Responsividade: o cartão único deve caber em telas estreitas sem cortar controles.

---

### Task 1: Atualizar a paleta

**Files:**
- Modify: styles.css
- Modify: index.html

- [ ] Definir tokens de preto, branco e verde em :root e atualizar superfícies, textos, bordas, estados de foco e destaques existentes para usá-los. Transparências devem derivar das três cores.
- [ ] Atualizar meta[name="theme-color"] para #000000.
- [ ] Remover usos de cores antigas da interface que conflitem com a paleta.

### Task 2: Adaptar a seção de categorias ao cartão morph

**Files:**
- Modify: index.html
- Modify: styles.css
- Modify: script.js

**Interfaces:**
- Consome: estrutura e ativos existentes das categorias Camisetas, Moletons e Bonés.
- Produz: controles do cartão acessíveis que percorrem as três cenas, atualizam imagem/título/link e abrem/fecham as faces do morph.

- [ ] Trocar o category-grid por um cartão e controles de cena, mantendo os três destinos atuais.
- [ ] Construir estados fechado/aberto, moldura de imagem, tipografia e botão de ação com a paleta definida.
- [ ] Implementar navegação por anterior/próximo, indicadores, teclado, toque, foco e movimento reduzido sem interferir nos controles.
- [ ] Manter o cartão adaptável à largura de tela; preservar heading da seção.

**Verificação solicitada:** Nenhum teste automatizado foi pedido; não adicionar nem executar testes.
