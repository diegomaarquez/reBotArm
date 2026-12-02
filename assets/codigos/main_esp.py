while True:
    estado_desconectado()
    conn, addr = s.accept()
    print('Cliente intentando conectar desde:', addr)

    try:
        request = conn.recv(1024)
        if hacer_handshake(conn, request):
            estado_conectado()
            print('¡Conexión WebSocket establecida con éxito!')

            while True:
                mensaje = leer_mensaje_ws(conn)
                if mensaje is None:
                    print('Cliente desconectado.')
                    break

                try:
                    comando = ujson.loads(mensaje)
                    if 'actuador' in comando and 'angulo' in comando:
                        mover_actuador(int(comando['actuador']), int(comando['angulo']))
                except ValueError:
                    print('Mensaje recibido (no es JSON):', mensaje)
    except Exception as e:
        print('Error en la conexión:', e)
    finally:
        estado_desconectado()
        conn.close()
        gc.collect()