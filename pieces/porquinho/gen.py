#!/usr/bin/env python3
"""Guion con marcas -> skript.txt y segundos. ^ sorpresa · @ interacción. Ritmo: 16,5 car/s (medido en julia: 2511 car = 152,2 s)."""
import re
T = """Assiste logo, porque em 2027 esse vídeo some!^
No dia 31 de dezembro, à meia-noite, eu vou trancar ele num cofre. E só abro no fim de 2027.
Até lá, ninguém mais assiste. Nem você. Nem o seu ex.^ Nem a minha mãe. E ela não gostou nada disso.
É que, nesta cidade, o cofre é um porquinho gigante, com porta de aço.^ E ele é guloso: só fecha a porta com 2.027 moedas na barriga. Cada comentário é uma moeda.
Só que sozinho eu não encho esse bicho. Então curte, joga a sua@ e manda pro amigo que só responde “kkk”,@ porque até “kkk” vale!^
A Duda jogou um pedido: um namorado. E vai ganhar! Só que ele vem com a mãe junto.^
Por isso, salva o vídeo,@ porque ele é o recibo. Sem recibo, o porco não aceita devolução.^
Já o Caio só escreveu o que tinha no congelador: “Um pote de sorvete.” Mas, quando ele abriu… era feijão.^
Culpa da avó dele. E ela também jogou uma moeda: “Ano que vem, guarda o meu lugar na mesa.”
Então ele vai guardar. Só que, no fim de 2027, a mesa vai tá cheia… e a cadeira dela, vazia.^
Ninguém vai ter coragem de falar. Até que a porta abre. Ela só tinha ido buscar o sorvete. É feijão.^
E, se aí já é 2027, dá um oi pra gente,@ porque a gente já virou peça de museu!
Mas nada disso acontece se a porta não fechar. E ainda falta uma moeda! Só que 2027 já tá descendo a ladeira… sem freio!^
Por isso, eu entrei no porquinho pra contar de novo. Três. Dois. Um. E aí cai a última moeda. Então a porta fecha… comigo dentro.^
E quem jogou foi a minha mãe: “Só sai daí quando lavar a louça!”^
Pelo menos ela me deixou um pote de sorvete.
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
