from PIL import Image
o=Image.new('RGB',(1480,960))
for i in (1,2): im=Image.open(f'renders/portada-{i}.png').convert('RGB'); o.paste(im.resize((540,960)),((i-1)*560,0)); o.paste(im.resize((120,213)).crop((0,26,120,186)),(1130+(i-1)*140,50))
o.save('/tmp/claude-0/s/575757408910/scratchpad/c.jpg')
