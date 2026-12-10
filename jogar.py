#!/usr/bin/env python3
"""Hollow Manor - lançador multiplataforma (Windows 11 / macOS / Linux).

Usa apenas a biblioteca padrão do Python 3.8+. Serve a pasta do jogo num
servidor local (127.0.0.1) e abre o navegador. Feche esta janela para sair.
"""
import http.server
import os
import socket
import socketserver
import subprocess
import sys
import threading
import webbrowser
from functools import partial

AQUI = os.path.dirname(os.path.abspath(__file__))

# Pasta do jogo: "jogo/" no pacote distribuído, ou "../dist" dentro do projeto.
CANDIDATAS = [os.path.join(AQUI, "jogo"), os.path.join(AQUI, "..", "dist")]

# No Windows, o mimetypes lê o registro e pode servir .js como text/plain,
# o que faz o navegador recusar os módulos. Fixamos os tipos aqui.
TIPOS = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".ico": "image/x-icon",
    ".wasm": "application/wasm",
    ".mp3": "audio/mpeg",
    ".ogg": "audio/ogg",
    ".wav": "audio/wav",
}


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, **TIPOS}

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, *args):  # silencioso
        pass


class Servidor(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


def achar_pasta():
    for p in CANDIDATAS:
        if os.path.isfile(os.path.join(p, "index.html")):
            return os.path.abspath(p)
    # Dentro do projeto sem build: tenta compilar com npm, se existir.
    projeto = os.path.abspath(os.path.join(AQUI, ".."))
    if os.path.isfile(os.path.join(projeto, "package.json")):
        npm = "npm.cmd" if os.name == "nt" else "npm"
        try:
            print("Compilando o jogo (primeira vez)...")
            if not os.path.isdir(os.path.join(projeto, "node_modules")):
                subprocess.run([npm, "install"], cwd=projeto, check=True)
            subprocess.run([npm, "run", "build"], cwd=projeto, check=True)
            dist = os.path.join(projeto, "dist")
            if os.path.isfile(os.path.join(dist, "index.html")):
                return dist
        except (OSError, subprocess.CalledProcessError) as e:
            print("Não consegui compilar:", e)
    return None


def porta_livre(preferida=4173):
    for p in [preferida] + list(range(4174, 4200)):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(("127.0.0.1", p))
                return p
            except OSError:
                continue
    return 0


def abrir_navegador(url):
    """No Windows prefere Edge/Chrome em modo app (janela limpa, sem abas)."""
    if os.name == "nt":
        pf = [os.environ.get(k, "") for k in ("ProgramFiles(x86)", "ProgramFiles", "LocalAppData")]
        nav = [
            os.path.join(b, r"Microsoft\Edge\Application\msedge.exe") for b in pf
        ] + [os.path.join(b, r"Google\Chrome\Application\chrome.exe") for b in pf]
        for exe in nav:
            if exe and os.path.isfile(exe):
                try:
                    subprocess.Popen([exe, "--app=" + url, "--start-maximized", "--autoplay-policy=no-user-gesture-required"])
                    return
                except OSError:
                    pass
    webbrowser.open(url)


def main():
    pasta = achar_pasta()
    if not pasta:
        print("ERRO: pasta do jogo não encontrada (esperava 'jogo/index.html' ao lado deste arquivo).")
        input("Enter para sair...")
        return 1
    porta = porta_livre()
    srv = Servidor(("127.0.0.1", porta), partial(Handler, directory=pasta))
    url = f"http://127.0.0.1:{srv.server_address[1]}/"
    print("=" * 52)
    print("  HOLLOW MANOR")
    print(f"  Jogo rodando em {url}")
    print("  Feche esta janela (ou Ctrl+C) para encerrar.")
    print("=" * 52)
    if "--sem-navegador" not in sys.argv:
        threading.Timer(0.6, abrir_navegador, args=(url,)).start()
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        srv.server_close()
    return 0


if __name__ == "__main__":
    sys.exit(main())
