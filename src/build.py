import json,os
d=os.path.dirname(os.path.abspath(__file__))+'/'
logo=open(d+'logo.txt').read()
js='const LOGO_SVG='+json.dumps(logo)+';\n'+''.join(open(d+f).read()+'\n' for f in ['03_data.js','02_art.js','04_store.js','05_flow.js','055_club.js','06_panel.js','08_live.js','085_track.js','086_scene.js','087_scene2.js','088_3d.js','09_grow.js','10_shop.js','07_app.js'])
html=open(d+'01_head.html').read()+'<script>\n'+js+'</script>\n</body>\n</html>\n'
open(d+'../index.html','w').write(html);print(len(html))
# share pages: WhatsApp/Instagram read the preview here, people land on the product
SITE='https://bebiby.vercel.app/'
P=[('melek','p','Mələk'),('astronavt','p','Astronavt'),('ari','p','Arı'),('kepenek','p','Kəpənək'),('bayqus','p','Bayquş'),('fil','p','Fil'),('aslan','p','Aslan'),('panda','p','Panda'),('xos','qutu','Xoş gəldin'),('qirx','qutu','40 gün'),('dis','qutu','Diş hədiyi'),('ad','qutu','İlk ad günü')]
os.makedirs(d+'../p',exist_ok=True)
for i,r,n in P:
    t=f'{n} — bebiby'+(' hədiyyə qutusu' if r=='qutu' else ' baş qoruyucu')
    x='Hədiyyə qutusu, qırmızı lent və əl ilə yazılmış kart.' if r=='qutu' else 'Körpə arxaya yıxılanda başı yumşaq yastığa düşür. Bakıya ertəsi gün çatdırılma, qapıda ödəniş.'
    open(d+f'../p/{i}.html','w').write(f'''<!DOCTYPE html><html lang="az"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{t}</title><meta name="description" content="{x}"><meta property="og:type" content="product"><meta property="og:site_name" content="bebiby"><meta property="og:title" content="{t}"><meta property="og:description" content="{x}"><meta property="og:url" content="{SITE}p/{i}"><meta property="og:image" content="{SITE}img/og/{i}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><script>location.replace('/'+location.search+'#/{r}/{i}')</script></head><body><a href="/#/{r}/{i}">{t}</a></body></html>''')
