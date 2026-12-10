# Morph das categorias — design

## Intenção
Atualizar a paleta do site Approve para preto (#000000), branco (#ffffff) e verde-lima (#CBF615), e substituir a grade de categorias por um cartão único com cenas interativas.

## Objetivos e limites
O cartão percorre Camisetas, Moletons e Bonés, usando as imagens e destinos já presentes. Em repouso, exibe a categoria sobre a foto; ao abrir por foco, mouse ou toque, enquadra a imagem e revela o título e o link da categoria. Deve manter navegação por teclado, controles acessíveis e respeito a prefers-reduced-motion. Não adicionar estatísticas ou sinopses do componente de leitura, nem trocar o stack estático HTML/CSS/JS.

## Abordagens
- Um morph por cada cartão atual: preserva a grade, mas deixa de ser o cartão único escolhido.
- Um cartão único com as três categorias como cenas: escolhido por preservar os dados e links existentes enquanto aplica o efeito ao conjunto.
- Reescrever o projeto em React para usar o componente original: não se encaixa no stack estático e adicionaria infraestrutura desnecessária.

## Decisões e restrições
Manter a seção e seu cabeçalho; usar as três imagens locais e links existentes. Aplicar as três cores como cores de interface, permitindo transparências dessas cores para sobreposições. Implementar o efeito em CSS e JavaScript existentes. Sem dependências novas.
