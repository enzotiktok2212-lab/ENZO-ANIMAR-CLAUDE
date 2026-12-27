# ayuda: sub(archivo, [(viejo, nuevo), …]) — avisa si el texto viejo no aparece exactamente una vez
def sub(f, L):
    t = open(f).read()
    for a, b in L:
        n = t.count(a)
        if n != 1: print('!!', f, n, a[:80])
        if n: t = t.replace(a, b)
    open(f, 'w').write(t)
