# Morph de cartão da categoria — design

- **Intenção:** aplicar ao cartão existente de camisetas o efeito de cartão que se transforma descrito no anexo, dando mais destaque à coleção sem mudar o visual geral da Approve.
- **Abordagem escolhida:** adaptar o cartão HTML atual com CSS e JavaScript puro; ativação por hover e foco, com toque em telas sem hover. Preservar o destino do link, oferecer movimento reduzido e reaproveitar imagem e conteúdo existentes.
- **Alternativas consideradas:** (1) adaptar um cartão existente, escolhido por encaixar na grade e manter o conteúdo; (2) criar outro cartão inspirado no exemplo, que duplicaria a interface; (3) portar o componente React literalmente, incompatível com a estrutura atual sem instalar e configurar React.
- **Objetivos:** transformação visual responsiva, interação acessível por teclado/toque e compatibilidade com o comportamento de movimento reduzido do site.
- **Fora de escopo:** migrar para React, instalar dependências, alterar os destinos dos links ou refazer as demais seções.
- **Restrições:** manter HTML/CSS/JS atuais; usar as imagens e fontes já disponíveis no projeto; não depender das imagens remotas do componente original.
- **Decisões restantes ao implementar:** definir os detalhes da transição dentro dos estilos existentes e preservar a leitura do cartão em dispositivos estreitos.
