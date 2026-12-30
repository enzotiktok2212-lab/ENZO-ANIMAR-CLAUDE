#!/usr/bin/env python3
"""Guion con marcas -> skript.txt y segundos. ^ sorpresa · @ interacción. Ritmo: 16,5 car/s (medido en julia: 2511 car = 152,2 s)."""
import re
T = """Assiste logo, porque em 2027 esse vídeo some!^
Dia 31, à meia-noite, eu tranco ele no cofre da cidade: um porquinho gigante, que só abre no fim de 2027.^
Só que ele é guloso: a porta só fecha com 2.027 moedas. E cada comentário é uma moeda.
Então curte e joga a sua.@ Vale até “kkk”!^ E compartilha com todo mundo que você puder,@ porque sozinho eu não encho esse bicho!
Depois, ninguém mais vê. Nem você. Nem o seu ex.^ Nem a minha mãe. E ela odiou a ideia.
A Duda escreveu: “Quero um namorado.” E vai ganhar! Só que ele vem com a mãe junto.^
Por isso, salva o vídeo:@ é o recibo da devolução.^
Já o Caio escreveu o que tinha no congelador: “Sorvete.” Mas, quando ele abriu o pote… era feijão.^
Culpa da avó dele, que escreveu: “Ano que vem, guarda o meu lugar na mesa.”
E ele vai guardar. Só que, no fim de 2027, a cadeira dela vai tá vazia.^ E ninguém vai ter coragem de falar.
Até que a porta abre: ela só foi buscar o sorvete. É feijão.^
E, se aí já é 2027, dá um oi,@ porque a gente já virou peça de museu!
Mas nada disso acontece se o porquinho não fechar. Falta uma moeda! E 2027 já tá descendo a ladeira… sem freio!^
Então eu entrei pra contar de novo. Três. Dois. Um. Cai a última moeda. E a porta fecha… comigo dentro.^
Quem jogou foi a minha mãe: “Só sai daí quando lavar a louça!”^
Pelo menos ela me deixou um sorvete.
Ah, não…^"""
limpio = re.sub(r'[\^@]', '', T); open('skript.txt', 'w').write(limpio + '\n')
pos = 0; S = []; I = []
for c in T.replace('\n', ' '):
    if c == '^': S.append(pos / 16.5)
    elif c == '@': I.append(pos / 16.5)
    else: pos += 1
print(pos, 'car ≈', round(pos / 16.5), 's (', round(pos / 14), 's si la voz va lenta )')
print('sorpresas', [round(x) for x in S], 'hueco máx', round(max(b - a for a, b in zip([0] + S, S)), 1))
print('interacciones', [round(x) for x in I])
