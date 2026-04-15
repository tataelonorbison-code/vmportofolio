import http.server
import socketserver
import os
import cgi

PORT = 8080
UPLOAD_DIR = "/home/nothing/build-vmm-portfolio/public/assets/projects/"

class SimpleHTTPRequestHandler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.send_header("Content-type", "text/html")
        self.end_headers()
        html = f"""
        <html>
        <head>
            <title>BUILD-VMM Upload Server</title>
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <style>
                body {{ font-family: sans-serif; text-align: center; padding: 2rem; background: #0f0f0f; color: #fff; }}
                input {{ padding: 1rem; margin: 1rem; display: block; width: 100%; max-width: 300px; margin-inline: auto; }}
                button {{ background: #f5a623; color: #000; padding: 1rem 2rem; border: none; border-radius: 4px; font-weight: bold; cursor: pointer; }}
            </style>
        </head>
        <body>
            <h1>BUILD-VMM Media Upload</h1>
            <p>Select your construction photos and videos to add to the portfolio.</p>
            <form enctype="multipart/form-data" method="post">
                <input name="files" type="file" multiple />
                <button type="submit">UPLOAD ALL FILES</button>
            </form>
        </body>
        </html>
        """
        self.wfile.write(html.encode("utf-8"))

    def do_POST(self):
        form = cgi.FieldStorage(
            fp=self.rfile,
            headers=self.headers,
            environ={'REQUEST_METHOD': 'POST'}
        )
        
        if 'files' in form:
            files = form['files']
            if not isinstance(files, list):
                files = [files]
            
            for fileitem in files:
                if fileitem.filename:
                    fn = os.path.basename(fileitem.filename)
                    with open(os.path.join(UPLOAD_DIR, fn), 'wb') as f:
                        f.write(fileitem.file.read())
            
            self.send_response(200)
            self.send_header("Content-type", "text/html")
            self.end_headers()
            self.wfile.write(b"<h1>SUCCESS! Files uploaded.</h1><a href='/'>Upload more</a>")

with socketserver.TCPServer(("", PORT), SimpleHTTPRequestHandler) as httpd:
    print(f"Server started at port {PORT}")
    httpd.serve_forever()
