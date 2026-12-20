import pathlib
src = pathlib.Path(__file__).parent
parts = ['content_india.js','content_art.js','content_ap.js','extra1.js','extra2.js','extra3.js','extra4.js','extra5.js','mapdata.js','tl1.js','tl2.js','tl3.js','life.js','art1.js','art2.js','ins.js','questions1.js','questions2.js','questions3.js','kings.js','sum1.js','sum2.js','sum2b.js','sum3.js','qa1.js','qa2.js','qa3.js','pq1.js','pq2.js','pq3.js','pq4.js','pq5.js','pq6.js','notes2.js','classnotes.js','ap2a.js','ap2b.js','ap2c.js','pfacts.js','order.js','order2.js','chr_modern.js','chr_ancient.js','chr_medieval.js','chr_art.js','chr_ap.js','order_master.js','app.js']
js = '\n'.join((src/p).read_text() for p in parts)
html = (src/'shell.html').read_text().replace('/*__DATA__*/', js)
(pathlib.Path(__file__).parent.parent/'index.html').write_text(html)
print(len(html)//1024, 'KB')
