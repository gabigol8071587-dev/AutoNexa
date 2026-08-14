import base64
import http.client
import http.server
import urllib.parse

TARGET_HOST = '127.0.0.1'
TARGET_PORT = 5175
USERNAME = 'user'
PASSWORD = '1307'

class AuthProxyHandler(http.server.BaseHTTPRequestHandler):
    def do_AUTHHEAD(self):
        self.send_response(401)
        self.send_header('WWW-Authenticate', 'Basic realm="Protected"')
        self.send_header('Content-Type', 'text/html')
        self.end_headers()
        self.wfile.write(b'Authentication required.')

    def check_auth(self):
        auth_header = self.headers.get('Authorization')
        if not auth_header or not auth_header.startswith('Basic '):
            return False
        encoded = auth_header.split(' ', 1)[1].strip()
        try:
            decoded = base64.b64decode(encoded).decode('utf-8')
        except Exception:
            return False
        return decoded == f'{USERNAME}:{PASSWORD}'

    def proxy_request(self):
        if not self.check_auth():
            self.do_AUTHHEAD()
            return

        url = urllib.parse.urlsplit(self.path)
        path = self.path if self.path.startswith('/') else '/' + self.path
        body = None
        if 'Content-Length' in self.headers:
            length = int(self.headers['Content-Length'])
            body = self.rfile.read(length)

        conn = http.client.HTTPConnection(TARGET_HOST, TARGET_PORT, timeout=10)
        headers = {key: value for key, value in self.headers.items() if key.lower() not in ('host', 'connection', 'proxy-connection')}
        headers['Host'] = f'{TARGET_HOST}:{TARGET_PORT}'
        conn.request(self.command, path, body=body, headers=headers)
        response = conn.getresponse()

        self.send_response(response.status, response.reason)
        for key, value in response.getheaders():
            if key.lower() in ('transfer-encoding', 'connection'):
                continue
            self.send_header(key, value)
        self.end_headers()
        self.wfile.write(response.read())
        conn.close()

    def do_GET(self):
        self.proxy_request()

    def do_HEAD(self):
        self.proxy_request()

    def do_POST(self):
        self.proxy_request()

    def do_PUT(self):
        self.proxy_request()

    def do_DELETE(self):
        self.proxy_request()

    def do_PATCH(self):
        self.proxy_request()

    def do_OPTIONS(self):
        self.proxy_request()

    def log_message(self, format, *args):
        return

if __name__ == '__main__':
    server_address = ('', 5180)
    httpd = http.server.ThreadingHTTPServer(server_address, AuthProxyHandler)
    print(f'Auth proxy running on http://127.0.0.1:5180 (user={USERNAME}, pass={PASSWORD})')
    httpd.serve_forever()
