from flask import Flask, send_from_directory
import os

# O site publicado fica em public/. O mesmo conteúdo pode ir para um Static Site no Render.
PUBLIC = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'public')

app = Flask(__name__)

@app.route('/')
def index():
    return send_from_directory(PUBLIC, 'index.html')

@app.route('/<path:path>')
def static_files(path):
    return send_from_directory(PUBLIC, path)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=int(os.environ.get('PORT', 5000)))
