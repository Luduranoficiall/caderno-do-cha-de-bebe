# Caderno do Chá de Bebê

Eu sou Lucas Duran, fundador da Luduranoficiall, e criei este produto web original. Eu criei este caderno para você anotar quem foi convidado, quem confirmou, qual presente cada pessoa deu e quem ainda falta agradecer, sem depender da memória depois da festa.

## Preço

* Português: a partir de R$ 47.
* Inglês: from US$ 10.
* Espanhol: desde 8 €.

## O que eu entrego

* Convidado com relação ou grupo, confirmação e acompanhantes.
* Presente e mensagem anotados pela própria pessoa.
* Contagem de pessoas confirmadas já com os acompanhantes.
* Lista clara de quem ainda falta agradecer.
* Filtro por confirmação, edição, exclusão, CSV e impressão.
* Página responsiva, navegável por teclado e sem biblioteca externa.

## Limite importante

Este produto é somente um caderno de anotações. Eu não envio convite, não falo com convidados e não coleto dado de ninguém. Evite registrar documento, endereço completo ou dado sensível de outra pessoa.

## Privacidade honesta

Eu salvo os dados somente no localStorage do navegador usado. Não há conta, servidor de dados, rastreador ou sincronização. Limpar os dados do navegador apaga os registros. O CSV serve como cópia manual.

## Como rodar

Abra `index.html` em um navegador moderno ou sirva a pasta com qualquer servidor estático. Não há etapa de instalação nem dependência de rede.

## Testes

Com Node instalado, rode:

```bash
node tests/test.js
```

A suíte cobre escape de HTML, validações, regras próprias do produto, resumo e CSV seguro contra fórmula de planilha.

## Estrutura

* `index.html`: página e textos.
* `assets/styles.css`: visual responsivo e impressão.
* `assets/core.js`: regras puras e testáveis.
* `assets/app.js`: tela, eventos e localStorage.
* `tests/test.js`: testes em Node.
* `docs/arquitetura.md`: decisões e limites.

## Contato

Eu atendo por texto no WhatsApp: https://wa.me/5512996262600

Luduranoficiall. CNPJ MEI 65.222.435/0001-26.
