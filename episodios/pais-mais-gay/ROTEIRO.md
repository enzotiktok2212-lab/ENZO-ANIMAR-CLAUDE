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

## Versão 2 (2026-12-20): o Brasil em 1.º

Pedido do usuário: **o Brasil em primeiro e os demais em ordem adequada**. Texto v1 guardado em `elevenlabs-v1.txt`.

| Lugar | País | Critério / dado |
|---|---|---|
| Menos | Peru | Ipsos 2023: 4 %, o menor da região |
| 5.º | Argentina | Ipsos abaixo da Colômbia (conforme a referência); pioneira do casamento em 2010 |
| 4.º | México | Ipsos abaixo da Colômbia (conforme a referência); maior contagem oficial (INEGI, 5 milhões) |
| 3.º | Chile | Ipsos 10 % (conforme a referência) |
| 2.º | Colômbia | Ipsos 11 % (conforme a referência) |
| **1.º** | **Brasil** | **Ipsos 15 %, a maior da região; Parada de SP no Guinness (2006) como a maior do mundo** |

Ressalva: Brasil 15 % e Peru 4 % estão confirmados pela Ipsos; o resto do ranking vem dos números da referência. Os percentuais exatos de
México e Argentina na Ipsos não foram encontrados (o site da Ipsos não abre a partir daqui), então a ordem entre 3.º, 4.º e 5.º não está confirmada por número.

Gancho: "não é a Colômbia, mas passou perto" (a Colômbia é a 2.ª). O IBGE (2,9 milhões) virou a piada final do Brasil: "o resto ainda tá no armário".

## Plano de cenas (v2, por frase)

1. **Gancho** — globo noturno da série com luzes das cidades, câmera desce até a América Latina; bandeira arco-íris tremulando.
2. **"Não é a Colômbia"** — Colômbia sobe em 3D com a bandeira; carimbo vermelho "NÃO"; sussurro "passou perto": ela quase sobe no pódio.
3. **Peru** — alfinete cai no Peru; grade de 100 bonequinhos, 4 acendem em arco-íris.
4. **"Guarda segredo"** — peruano de poncho em Machu Picchu com o dedo nos lábios, uma lhama olhando desconfiada.
5. **Autoridade** — três cartões entrando: IPSOS (pesquisa 2023) / LEIS (casamento igualitário) / IBGE · INEGI (contagens oficiais).
6. **Pergunta de novo** — globo girando, pódio vazio de 5 degraus.
7. **5.º Argentina** — Argentina 3D + placa "2010"; Congresso em Buenos Aires com multidão comemorando; argentino de camisa da seleção digitando "Como assim quinto, boludo?".
8. **4.º México** — México 3D + placa "5 milhões"; recenseador do INEGI contando gente; casamento na Cidade do México 2009 (Zócalo, papel picado).
9. **3.º Chile 10 %** — Chile 3D + placa; casamento em Valparaíso (casas coloridas no morro), mesa de empanadas.
10. **2.º Colômbia 11 %** — Colômbia 3D + placa; barras Colômbia > Chile > Argentina > México.
11. **CTA** — comentários falsos subindo: "Colômbia, parceiro", "Argentina e não se discute", "Eu digo México 👀", "Brasil, óbvio".
12. **Pistas do 1.º** — silhueta escura com "?"; contador 15 %; troféu do Guinness; Parada na Avenida Paulista (MASP, trios, bandeiras) com centenas de pessoas.
13. **Revelação** — o Brasil acende com a bandeira, medalha de ouro 1 cai, confete, a multidão pula.
14. **IBGE** — recenseador do IBGE de colete com tablet, contador para em 2,9 M; um cara se escondendo dentro de um armário de verdade.
15. **Fecho** — argentino bravo apontando "MENTIRA!"; no fim, um amigo de óculos escuros assobiando enquanto os outros olham para ele.

## Fontes (dados do texto)

- Guinness: Parada de São Paulo 2006 reconhecida como a maior parada LGBT do mundo.
- Ipsos, *LGBT+ Pride 2023 Global Survey* (fev–mar 2023): Brasil 15 % (o maior), Peru 4 % (o menor). Chile 10 % e Colômbia 11 % tirados da referência (mesma pesquisa), não reconferidos um a um.
- IBGE, PNS 2019 (divulgada em 2022): 2,9 milhões de adultos se declararam homossexuais ou bissexuais.
- INEGI, ENDISEG 2021: 5,0 milhões de pessoas LGBTI+ com 15 anos ou mais no México.
- Argentina: Lei 26.618, julho de 2010, primeiro país da América Latina com casamento igualitário nacional.
- Cidade do México: casamento igualitário aprovado em dezembro de 2009.
- Chile: lei aprovada em dezembro de 2021, em vigor desde março de 2022.

## Texto para o ElevenLabs

Em `elevenlabs.txt` (inteiro, com tags v3). v2: ~290 palavras → ~95 s.

## Descrição para postar

Qual é o país mais gay da América Latina? 🏳️‍🌈 Deu Brasil… mas o IBGE tem uma coisa pra contar. Comenta qual você achava que era 👇
#americalatina #curiosidades #ranking #brasil #mexico #argentina #lgbt #paises
