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

## Plano de cenas (por frase)

1. **Gancho** — globo noturno com luzes das cidades, câmera desce até a América Latina; bandeira arco-íris tremulando.
2. **"Não é o Brasil"** — Brasil sobe em 3D com a bandeira; carimbo vermelho "NÃO" + placa; sussurro "mas passou perto": o Brasil treme e quase sobe no pódio.
3. **Peru** — câmera voa até o Peru; grade de 100 bonequinhos, 4 acendem em arco-íris.
4. **"Guarda segredo"** — cena chibi: peruano de poncho em Machu Picchu com o dedo nos lábios, uma lhama olha desconfiada; o Peru fica escuro com um cadeado.
5. **Autoridade** — três cartões entrando com som: IPSOS (pesquisa 2023) / LEIS (casamento igualitário) / IBGE · INEGI (contagens oficiais).
6. **Pergunta de novo** — globo girando rápido, pódio vazio aparece.
7. **5.º Chile 10%** — Chile 3D + placa. Cena chibi: casamento de dois noivos em Valparaíso (casas coloridas no morro), mesa com empanadas.
8. **4.º Colômbia 11%** — Colômbia 3D + placa; barras comparando Colômbia > Chile > Argentina, e México piscando.
9. **3.º Argentina** — Argentina 3D + placa "2010". Cena chibi: Congresso em Buenos Aires, multidão comemorando; depois argentino de camisa da seleção digitando no celular, bolha "Como assim terceiro, boludo?".
10. **2.º Brasil 15%** — Brasil 3D + placa (a maior). Cena chibi: Parada na Avenida Paulista (MASP, bandeiras, trio elétrico) com centenas de pessoas.
11. **IBGE** — recenseador do IBGE de colete com tablet batendo de porta em porta; contador 0,0 M → 2,9 M.
12. **CTA** — tela de comentários falsos subindo: "Brasil, óbvio", "Argentina e não se discute", "Colômbia, parceiro", "Eu digo México 👀".
13. **Pistas** — México em silhueta escura com "?"; contador 5,0 M; cena chibi: casamento na Cidade do México 2009 (Zócalo, papel picado).
14. **Revelação** — México acende com a bandeira, medalha de ouro 1 cai, confete.
15. **Fecho** — argentino bravo apontando "MENTIRA!" e, no fim, um amigo de óculos escuros assobiando enquanto os outros olham para ele.

## Fontes (dados do texto)

- Ipsos, *LGBT+ Pride 2023 Global Survey* (fev–mar 2023): Brasil 15 % (o maior), Peru 4 % (o menor). Chile 10 % e Colômbia 11 % tirados da referência (mesma pesquisa), não reconferidos um a um.
- IBGE, PNS 2019 (divulgada em 2022): 2,9 milhões de adultos se declararam homossexuais ou bissexuais.
- INEGI, ENDISEG 2021: 5,0 milhões de pessoas LGBTI+ com 15 anos ou mais no México.
- Argentina: Lei 26.618, julho de 2010, primeiro país da América Latina com casamento igualitário nacional.
- Cidade do México: casamento igualitário aprovado em dezembro de 2009.
- Chile: lei aprovada em dezembro de 2021, em vigor desde março de 2022.

## Texto para o ElevenLabs

Em `elevenlabs.txt` (inteiro, com tags v3). ~255 palavras → ~85–90 s.

## Descrição para postar

Qual é o país mais gay da América Latina? 🏳️‍🌈 O Brasil ficou perto… mas não levou. Comenta qual você achava que era 👇
#americalatina #curiosidades #ranking #brasil #mexico #argentina #lgbt #paises
