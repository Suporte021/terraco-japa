# Terraço Japa — site institucional

Site em HTML + CSS + JavaScript puro. O visual continua o mesmo: preto, vinho e dourado.

Hoje o Render ainda pode servir o site com Python (Flask + Gunicorn). Esse tipo de serviço **hiberna** no plano gratuito: a primeira visita pode demorar vários segundos. Como o site é só página pronta, ele também pode ser publicado como **Static Site**, que não hiberna.

O servidor Python **não foi removido**. Os dois jeitos funcionam.

## Estrutura

```
app.py                 servidor Flask (continua servindo o site atual)
requirements.txt       dependências (flask, gunicorn)
public/                pasta publicada no navegador
  index.html           página única
  css/style.css        estilos
  js/main.js           menu, carrosséis, galeria
  img/                 logo, fotos leves em WebP e a capa de compartilhamento
fotos-originais/       fotos maiores, usadas só para gerar as versões leves
scripts/otimizar-fotos.py
```

O `index.html` precisa ficar junto de `css/`, `js/` e `img/`. Por isso tudo isso está dentro de `public/`.

O arquivo `netlify.toml` diz ao Netlify para publicar essa mesma pasta. Assim a prévia do Netlify continua abrindo na página inicial.

## Ver no computador

```
python app.py
```

Depois abra http://localhost:5000.

Se quiser só os arquivos, sem Python:

```
python3 -m http.server 8765 --directory public
```

## Publicar no Render do jeito atual (Web Service)

Esse é o serviço que já existe. Ele continua funcionando.

1. Em render.com, abra o Web Service do Terraço Japa.
2. **Build Command:** `pip install -r requirements.txt`
3. **Start Command:** `gunicorn app:app`
4. A pasta publicada pelo Flask agora é `public/`. Não precisa mudar o comando de start.

## Publicar como Static Site (recomendado, sem hibernação)

Não apague o serviço antigo antes de o novo estar funcionando.

1. No GitHub, confira se `public/index.html` está junto das pastas `img`, `css` e `js`.
2. No painel do Render, clique em **New > Static Site** e conecte o mesmo repositório.
3. Dê um nome, por exemplo `terraco-japa-site`, e escolha a mesma branch usada hoje.
4. Em **Build Command**, deixe em branco ou use `echo "site pronto"`, se o campo for obrigatório. Se o Render tentar instalar as bibliotecas Python por causa do `requirements.txt`, defina a variável `SKIP_INSTALL_DEPS` como `true`.
5. Em **Publish Directory**, coloque `public`. Essa é a pasta que tem o `index.html`.
6. Clique em **Deploy Static Site** e abra o novo endereço.
7. Confira as fotos, o delivery, o WhatsApp e o visual no celular. O site estático novo terá outro endereço `onrender.com`. Atualize as tags Open Graph em `public/index.html` (`og:url` e `og:image`) com o endereço novo e troque os links antigos no Instagram, WhatsApp e Google.
8. Só depois de tudo funcionar, suspenda o serviço antigo em **Settings > Suspend**. Apague-o apenas quando tiver certeza. A exclusão não pode ser desfeita.

## Trocar fotos

Cada foto aparece **uma vez só** na página. Não repita o mesmo arquivo em outra seção.

1. Coloque a foto nova em `fotos-originais/` com o mesmo nome do arquivo antigo, por exemplo `sushi.jpg`.
2. Rode `python3 scripts/otimizar-fotos.py`.
3. O site usa o arquivo gerado em `public/img/`, por exemplo `sushi.webp`.

Se preferir trocar na mão, substitua o `.webp` em `public/img/` e mantenha o mesmo nome. No HTML, o caminho da foto está no `src` da tag `<img>`.

Fotos da galeria ficam só em `#galeria`. Quando chegarem fotos novas do Instagram, acrescente um bloco novo nessa seção, sem repetir uma foto que já esteja no carrossel, no Sobre ou em Quem recebe você.

A capa que aparece quando alguém compartilha o link é `public/img/og.jpg`.

## Endereço e horário

O site informa Morro do Chapéu, Bahia, e tem o link **Como chegar** no Google Maps.

Ainda não há rua, número, bairro nem horário confirmados. No `public/index.html`, na seção de contato, há comentários `TODO` marcando onde preencher esses dados. Não invente endereço nem horário.

## Links oficiais

Site: https://terraco-japa-site.onrender.com · Instagram: https://www.instagram.com/terracojapa/ · WhatsApp: https://wa.me/5574999350925 · Delivery: https://instadelivery.com.br/terracojapa · Como chegar: https://www.google.com/maps/search/?api=1&query=Terra%C3%A7o+Japa+Morro+do+Chap%C3%A9u+Bahia
