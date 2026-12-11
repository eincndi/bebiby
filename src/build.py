import json,os
d=os.path.dirname(os.path.abspath(__file__))+'/'
logo=open(d+'logo.txt').read()
js='const LOGO_SVG='+json.dumps(logo)+';\n'+''.join(open(d+f).read()+'\n' for f in ['03_data.js','02_art.js','04_store.js','05_flow.js','055_club.js','06_panel.js','08_live.js','085_track.js','086_scene.js','087_scene2.js','088_3d.js','09_grow.js','07_app.js'])
html=open(d+'01_head.html').read()+'<script>\n'+js+'</script>\n</body>\n</html>\n'
open(d+'../index.html','w').write(html);print(len(html))
