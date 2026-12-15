# Terraço Japa — site institucional

Site em HTML + CSS + JavaScript puro, servido com Flask para deploy no Render.

## Estrutura

```
app.py            servidor Flask que serve os arquivos estáticos
requirements.txt  dependências (flask, gunicorn)
index.html        página única (todas as seções)
css/style.css     estilos (cores, textura, carrosséis, galeria, responsivo)
js/main.js        menu mobile, animações de rolagem, carrosséis, filtros da galeria
img/              logo e fotos (troque pelos arquivos de maior qualidade quando tiver)
```

## Ver no computador

Rode `python app.py` na pasta e acesse http://localhost:5000.

## Subir no GitHub

```
git add .
git commit -m "Atualizações do projeto"
git push
```

## Publicar no Render

1. Em render.com: **New → Web Service** e conecte o repositório.
2. **Build Command:** `pip install -r requirements.txt`
3. **Start Command:** `gunicorn app:app`
4. Clique em **Create Web Service**. O Render gera um link `https://nome.onrender.com`.

## Trocar fotos

Substitua os arquivos em `img/` mantendo o mesmo nome (ex.: `sushi.jpg`). Fotos quadradas, de pelo menos 1000 px, ficam melhores.

## Links oficiais

Instagram: https://www.instagram.com/terracojapa/ · WhatsApp: https://wa.me/5574999350925 · Delivery: https://instadelivery.com.br/terracojapa
