from http.server import HTTPServer, BaseHTTPRequestHandler
import json

class TestServeur(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/erreur-500":
            self.send_response(500)
            self.send_header("Content-Type", "application/json")
            self.end_headers()

            reponse = {
                "status": 500,
                "message": "Erreur interne du serveur"
            }

            self.wfile.write(json.dumps(reponse).encode("utf-8"))

serveur = HTTPServer(("localhost", 8000), TestServeur)

print("Serveur de test démarré sur http://localhost:8000")

serveur.serve_forever()
