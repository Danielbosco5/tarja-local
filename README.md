# Tarja Local

Oculte dados em capturas de tela antes de anexá-las a um relatório de pentest.

*Redact screenshots locally and export a flattened PNG.*

[**Abrir demonstração**](https://danielbosco5.github.io/tarja-local/) · [Ver testes](teste.cjs) · [Outros projetos de segurança](https://github.com/Danielbosco5#pentest)

[![Interface do Tarja Local com dados fictícios](previa.png)](https://danielbosco5.github.io/tarja-local/)

## Como usar

1. Abra uma captura PNG, JPEG ou WebP de até 20 MB, 16 megapixels e 8192 pixels por lado.
2. Arraste sobre cada trecho sensível. Para corrigir um retângulo, desfaça a seleção e marque novamente.
3. Baixe o PNG e confira o resultado em tamanho real. Guarde o original separadamente para a revisão interna.

O navegador desenha a imagem sobre fundo branco e pinta os retângulos em preto opaco. O arquivo exportado contém a composição plana. O recorte arredonda as bordas para fora, inclusive quando a prévia está reduzida. A seleção é manual, por isso revise também abas, notificações e reflexos no restante da captura.

## Executar localmente

Baixe o repositório e abra `index.html` em uma versão atual do Chrome ou Edge. Todos os recursos da aplicação estão nesta pasta. Os dados da sessão ficam na memória da aba.

Para executar os testes do motor com Node.js 20 ou mais recente, rode `node --test teste.cjs` na raiz do projeto.
