from PIL import Image
S=Image.new('RGB',(1800,1100),(20,20,20))
for i in (1,2):
    q=Image.open(f'renders/portada-{i}.png').convert('RGB'); w,h=q.size
    S.paste(q.resize((618,1100),3),((i-1)*625,0)); S.paste(q.crop((0,(h-w*4//3)//2,w,(h+w*4//3)//2)).resize((262,349),3),(1260+(i-1)*268,0)); S.paste(q.resize((120,213),3),(1260+(i-1)*140,400))
S.save('rv/cov.jpg',quality=90)
