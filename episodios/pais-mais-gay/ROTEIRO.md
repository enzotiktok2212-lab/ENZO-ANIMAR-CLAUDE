# Qual é o país mais gay da América Latina? (PT-BR)

Remake de uma referência em espanhol (84 s, 1080×1920, 30 fps) mandada pelo usuário em 2026-12-20.
Transcrição em `referencia/transcricao-es.txt`.

**Formato novo:** ranking regressivo (5.º → 1.º, com o "menos" antes) sobre um **mapa 3D da América Latina**,
mas com **o estilo de «Sobrenomes» e «Onde você vai nascer»** (pedido do usuário, 2026-12-20):
- de «Onde você vai nascer» (`pieces/onde-favela/`): globo da série com alfinete, pílula no alto, cartões tipo
  "Bilhete pra vida", grades de bonequinhos, legendas karaokê em Lilita One, vetor limpo com contorno;
- de «Sobrenomes» (`pieces/sobrenomes-5/`, corpo `s5-body.js`; versão mais nova do mesmo motor em `pieces/por-que-bumbum/`):
  personagens de altura humana com braços contínuos e física, cenários detalhados, corte a cada ~1,5–2 s com transição,
  música alegre, SFX discretos.
- Mapa: Natural Earth 1:50m (domínio público) das Américas em `geo/americas50.json`, desenhado com o d3-geo da série.

## Estrutura da referência (mantida)

| Tempo | Beat | O que se vê na referência |
|---|---|---|
| 0–2,4 | Gancho-pergunta | Globo de noite, bandeira arco-íris, título grande |
| 2,4–5,4 | "Não é o Brasil… mas quase" | Brasil 3D com bandeira, anéis, placa "NÃO É O BRASIL…" |
| 5,4–15 | O menos: Peru 4% | Peru com bandeira, grade de 100 bonecos (4 coloridos), selo no canto |
| 15–20 | Autoridade | Cartões IPSOS / LEIS / IBGE·INEGI entrando |
| 20–23 | Pergunta de novo | Globo girando |
| 23–29 | 5.º Chile 10% | Chile 3D + placa de lugar com barra arco-íris; "casamento desde 2022" |
| 29–36 | 4.º Colômbia 11% | Colômbia 3D; "mais que Chile, Argentina… e México" |
| 36–46 | 3.º Argentina 2010 | Argentina 3D; bolha de comentário "como assim terceiro" sendo digitada |
| 46–60 | 2.º Brasil 15% | Brasil 3D; multidão da Parada; contador IBGE 0,0 → 2,9 M |
| 60–65 | CTA comentário | Comentários falsos ("Brasil, óbvio", "Argentina e não se discute"…) |
| 65–76 | Pistas do 1.º | Silhueta escura do México, "5,0 M", casamento 2009 |
| 76–78 | Revelação | México com bandeira + medalha 1 |
| 78–84 | Fecho-piada | Multidão / mapa, "amigo que todo mundo sabe" |

Legendas tipo karaokê no alto (palavra atual em amarelo), selo fixo no canto superior esquerdo com o lugar atual.

## O que muda na nossa versão

- **Mais cenas chibi** (a referência só tem 2): cada país ganha pelo menos uma cena ilustrada com
  personagens próprios (nenhum repetido de vídeos anteriores), entre os planos de mapa.
- Mapa com mais qualidade: relevo, oceano com brilho, sombras, bandeira "pintada" no país em 3D, câmera que voa de país em país.
- Corte a cada ~1,4–1,8 s; cada frase muda o que se ilustra.

## Versão 6 (2026-12-20)

O usuário pediu trocar "LGBT" em algumas frases por "les gusta el palo". Em PT-BR usou-se a gíria equivalente "gostam da fruta"
(Peru e Brasil); a tradução literal ("pau") é vulgar e pode limitar a monetização. No México continua "LGBT" (é o dado oficial do INEGI).
Texto anterior em `elevenlabs-v5.txt`.
**Descartada:** o usuário pediu voltar à v5 ("LGBT" em todas). O `elevenlabs.txt` é a v5.

## Versão 5 (2026-12-20)

O usuário não gostou do CTA final ("manda pro teu amigo argentino… ou praquele amigo que todo mundo sabe"). Trocado por uma
pergunta que gera debate nos comentários sobre o próprio número do vídeo. A Argentina fica só no gancho, no adiantamento da Colômbia e no
bloco dela (2.º). Texto anterior em `elevenlabs-v4.txt`.

## Versão 4 (2026-12-20): retenção

Pedido do usuário: palavras de causalidade, mini-ganchos, cortar o que não aporta, tudo interessante; cada ideia abre antes de fechar
a anterior; o espectador não sabe o que vem e tem um motivo para assistir até o fim. Mesma ordem da v3. Texto anterior em `elevenlabs-v3.txt`.

| Momento | Técnica |
|---|---|
| Gancho (0–6 s) | Pergunta + "não é a Argentina, chegou perto" + **promessa**: "o primeiro lugar esconde um número que nem o governo conseguiu explicar" (paga no final, no IBGE) |
| Peru | Dado + piada ("ou o peruano só não contou pra pesquisa") |
| 5.º México | "**Porque** o governo foi contar…", virada "**Só que** … só 5 em cada 100", mini-gancho "**E o próximo país tem o dobro**" |
| 4.º Chile | Paga o dobro (10 %), "**Tanto que**…", mini-gancho "**Mas o terceiro passou o Chile por muito pouco**" |
| 3.º Colômbia | Paga (11 %), abre a Argentina: "**não chega nem perto do que a Argentina fez**" |
| 2.º Argentina | "**Porque** em 2010…", pergunta aberta "**por que ela ficou em segundo?**" + piada do boludo |
| CTA | Comentar antes do 1.º, "Já escreveu? Então lá vai." |
| 1.º Brasil | "**Porque** esse país tem…" (responde a pergunta da Argentina), revelação, e "**lembra do número do começo?**" paga a promessa: 2,9 milhões contra mais de 20 milhões, "cadê o resto? ainda tá no armário" |
| Fecho | (v5) Pergunta para comentar: "no Brasil são 2,9 milhões ou mais de 20?" — o usuário não gostou do CTA do amigo argentino |

Cortado da v3: o bloco de autoridade ("pesquisas, leis e contagens"), a repetição da pergunta do gancho, "o menor número da região",
o casamento de 2009 no México e "mais que o Chile". ~320 palavras → ~100 s.
Conta do final: 15 % dos ~160 milhões de adultos do Brasil ≈ 24 milhões, por isso "mais de 20 milhões".

Mudanças no plano de cenas: saem as cenas 5 (cartões de autoridade) e 6 (pergunta de novo) e o casamento no Zócalo; entram
"de casa em casa" (recenseador do INEGI batendo na porta), a seta "x2" do México para o Chile, e no final o contador do IBGE parado em
2,9 M ao lado de um contador fantasma de 20 M+ e uma fila de gente dentro de um armário gigante.

## Versão 3 (2026-12-20): Brasil 1.º, Argentina 2.ª

Pedidos do usuário: **o Brasil em primeiro** e depois **a Argentina em segundo**, os demais em ordem adequada.
Textos anteriores: `elevenlabs-v1.txt` (ordem da referência) e `elevenlabs-v2.txt` (Brasil 1.º, Colômbia 2.ª).

| Lugar | País | Critério / dado |
|---|---|---|
| Menos | Peru | Ipsos 2023: 4 %, o menor da região |
| 5.º | México | INEGI: 5 milhões, mas só 5,1 % da população; capital com casamento em 2009 |
| 4.º | Chile | Ipsos 10 % (conforme a referência); casamento desde 2022 |
| 3.º | Colômbia | Ipsos 11 % (conforme a referência): mais que o Chile, o dobro do México (INEGI) |
| 2.º | Argentina | Leis: 1.º país da AL com casamento igualitário nacional (Lei 26.618, 2010) e Lei de Identidade de Gênero 26.743 (2012) |
| **1.º** | **Brasil** | **Ipsos 15 %, a maior da região; Parada de SP no Guinness (2006) como a maior do mundo** |

O ranking mistura critérios (pesquisa, leis, contagens oficiais), como a própria referência. A Argentina sobe pelas leis, não pelo percentual.
O gancho virou "não é a Argentina, mas passou perto", e a piada do argentino ficou "Como assim segundo, boludo?".

## Plano de cenas (v3, por frase)

1. **Gancho** — globo noturno da série com luzes das cidades, câmera desce até a América Latina; bandeira arco-íris tremulando.
2. **"Não é a Argentina"** — Argentina sobe em 3D com a bandeira; carimbo vermelho "NÃO"; sussurro "passou perto": ela quase sobe no pódio.
3. **Peru** — alfinete cai no Peru; grade de 100 bonequinhos, 4 acendem em arco-íris.
4. **"Guarda segredo"** — peruano de poncho em Machu Picchu com o dedo nos lábios, uma lhama olhando desconfiada.
5. **Autoridade** — três cartões entrando: IPSOS (pesquisa 2023) / LEIS (casamento igualitário) / IBGE · INEGI (contagens oficiais).
6. **Pergunta de novo** — globo girando, pódio vazio de 5 degraus.
7. **5.º México** — México 3D + placa "5 milhões"; recenseador do INEGI contando; grade 5 em 100; casamento no Zócalo 2009 (papel picado).
8. **4.º Chile 10 %** — Chile 3D + placa; casamento em Valparaíso (casas coloridas no morro), mesa de empanadas.
9. **3.º Colômbia 11 %** — Colômbia 3D + placa; barras Colômbia > Chile > México (o dobro).
10. **2.º Argentina** — Argentina 3D + placa "2010"; Congresso em Buenos Aires com multidão comemorando; 2012: documento novo entregue; argentino de camisa da seleção digitando "Como assim segundo, boludo?".
11. **CTA** — comentários falsos subindo: "Argentina e não se discute", "Colômbia, parceiro", "Eu digo México 👀", "Brasil, óbvio".
12. **Pistas do 1.º** — silhueta escura com "?"; contador 15 %; troféu do Guinness; Parada na Avenida Paulista (MASP, trios, bandeiras) com centenas de pessoas.
13. **Revelação** — o Brasil acende com a bandeira, medalha de ouro 1 cai, confete, a multidão pula.
14. **IBGE** — recenseador do IBGE de colete com tablet, contador para em 2,9 M; um cara se escondendo dentro de um armário de verdade.
15. **Fecho** (v5) — dois contadores lado a lado, 2,9 M × 20 M+, com um "?" pulando entre eles e caixas de comentário subindo.

## Fontes (dados do texto)

- Guinness: Parada de São Paulo 2006 reconhecida como a maior parada LGBT do mundo.
- Ipsos, *LGBT+ Pride 2023 Global Survey* (fev–mar 2023): Brasil 15 % (o maior), Peru 4 % (o menor). Chile 10 % e Colômbia 11 % tirados da referência (mesma pesquisa), não reconferidos um a um.
- IBGE, PNS 2019 (divulgada em 2022): 2,9 milhões de adultos se declararam homossexuais ou bissexuais.
- INEGI, ENDISEG 2021: 5,0 milhões de pessoas LGBTI+ com 15 anos ou mais no México (5,1 %).
- Argentina: Lei 26.618, julho de 2010, primeiro país da América Latina com casamento igualitário nacional; Lei 26.743 de Identidade de Gênero, maio de 2012.
- Cidade do México: casamento igualitário aprovado em dezembro de 2009.
- Chile: lei aprovada em dezembro de 2021, em vigor desde março de 2022.

## Texto para o ElevenLabs

Em `elevenlabs.txt` (inteiro, com tags v3). v4: ~320 palavras → ~100 s.

## Descrição para postar

Qual é o país mais gay da América Latina? 🏳️‍🌈 Deu Brasil… mas o IBGE tem uma coisa pra contar. Comenta qual você achava que era 👇
#americalatina #curiosidades #ranking #brasil #mexico #argentina #lgbt #paises
