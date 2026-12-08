# Terraço Japa — site institucional

Site estático (HTML + CSS + JavaScript puros). **Não usa Flask nem servidor**: basta hospedar os arquivos.

## Estrutura
```
index.html        página única (todas as seções)
css/style.css     estilos (cores, textura, carrosséis, galeria, responsivo)
js/main.js        menu mobile, animações de rolagem, carrosséis, filtros da galeria
img/              logo e fotos (troque pelos arquivos de maior qualidade quando tiver)
```

## Ver no computador
Abra `index.html` no navegador, ou rode `python3 -m http.server` na pasta e acesse http://localhost:8000.

## Subir no GitHub
```
git init
git add .
git commit -m "Site Terraço Japa"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/terraco-japa.git
git push -u origin main
```

## Publicar no Render (grátis)
1. Em render.com: **New → Static Site** e conecte o repositório.
2. **Build Command:** deixe vazio. **Publish Directory:** `.` (ponto).
3. Clique em **Create Static Site**. O Render gera um link `https://nome.onrender.com`.

## Trocar fotos
Substitua os arquivos em `img/` mantendo o mesmo nome (ex.: `sushi.jpg`). Fotos quadradas, de pelo menos 1000 px, ficam melhores.

## Links oficiais
Instagram: https://www.instagram.com/terracojapa/ · WhatsApp: https://wa.me/5574999350925 · Delivery: https://instadelivery.com.br/terracojapa
