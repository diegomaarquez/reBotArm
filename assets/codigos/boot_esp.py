import network
import esp
import gc
import uhashlib
import ubinascii
import ujson
import machine

try:
    import usocket as socket
except ImportError:
    import socket

# --- LED RGB ---
led_rojo = machine.Pin(4, machine.Pin.OUT)
led_verde = machine.Pin(26, machine.Pin.OUT)
led_azul = machine.Pin(25, machine.Pin.OUT)
ANODO_COMUN = False

def set_rgb(r, g, b):
    if ANODO_COMUN:
        led_rojo.value(0 if r else 1)
        led_verde.value(0 if g else 1)
        led_azul.value(0 if b else 1)
    else:
        led_rojo.value(1 if r else 0)
        led_verde.value(1 if g else 0)
        led_azul.value(1 if b else 0)

def estado_desconectado():
    set_rgb(1, 0, 0)

def estado_conectado():
    set_rgb(0, 1, 0)

# --- UART HACIA EL RP2040 ---
uart0 = machine.UART(1, baudrate=115000, tx=machine.Pin(17, machine.Pin.OUT), rx=machine.Pin(16, machine.Pin.IN))

esp.osdebug(None)
gc.collect()

# --- ACCESS POINT ---
ssid = 'MicroPython-AP'
password = '123456789'

ap = network.WLAN(network.AP_IF)
ap.active(True)
ap.config(essid=ssid, password=password)

while not ap.active():
    pass

print('Access Point activo. IP:', ap.ifconfig()[0])
estado_desconectado()

def mover_actuador(actuador, angulo):
    if 1 <= actuador <= 6 and 0 <= angulo <= 300:
        paquete = ujson.dumps({'actuador': actuador, 'angulo': angulo}) + '\n'
        uart0.write(paquete.encode('utf-8'))
        print('Enviado por UART ->', paquete.strip())
    else:
        print('Valor fuera de rango ignorado:', actuador, angulo)

def hacer_handshake(conn, request):
    key = None
    for linea in request.decode('utf-8').split('\r\n'):
        if linea.lower().startswith('sec-websocket-key:'):
            key = linea.split(':', 1)[1].strip()
            break
    if not key:
        return False

    magic = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11'
    sha1 = uhashlib.sha1((key + magic).encode('utf-8')).digest()
    accept_key = ubinascii.b2a_base64(sha1).decode('utf-8').strip()

    respuesta = (
        'HTTP/1.1 101 Switching Protocols\r\n'
        'Upgrade: websocket\r\n'
        'Connection: Upgrade\r\n'
        'Sec-WebSocket-Accept: ' + accept_key + '\r\n\r\n'
    )
    conn.send(respuesta.encode('utf-8'))
    return True

def leer_mensaje_ws(conn):
    header = conn.recv(2)
    if not header or len(header) < 2:
        return None

    opcode = header[0] & 0x0F
    if opcode == 0x08:
        return None

    longitud = header[1] & 0x7F
    if longitud == 126:
        ext = conn.recv(2)
        longitud = (ext[0] << 8) | ext[1]

    mascara = conn.recv(4)
    datos_cifrados = conn.recv(longitud)

    datos = bytearray(longitud)
    for i in range(longitud):
        datos[i] = datos_cifrados[i] ^ mascara[i % 4]

    return datos.decode('utf-8')

s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
s.bind(('', 81))
s.listen(1)
print('Esperando conexión WebSocket en el puerto 81...')