# Galeri taslağı (1.3 önerisi, fikirler/11): oyunun bir KOPYASINA taslak tablo bölümlerini ve birkaç yeni süsü ekler; oyun dosyasına dokunmaz.
# Kullanım: python3 araclar/galeri-taslak/yama.py <çıktı.html>   (taslak bölümler kopyada 31-35. sıraya girer)
import sys
import os
kok=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
src=open(os.path.join(kok,'prototipler','01-kum-sisesi.html'),encoding='utf-8').read()
a="function drawDecor(id,x,w,h,v){";assert src.count(a)==1
src=src.replace(a,a+"if(GAL_CIZ[id]){GAL_CIZ[id](x,w,h);return;}")
ek=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'galeri.js'),encoding='utf-8').read()
a="initGfx();resize();";assert src.count(a)==1
src=src.replace(a,ek+"\n"+a)
open(sys.argv[1] if len(sys.argv)>1 else 'galeri.html','w',encoding='utf-8').write(src)
