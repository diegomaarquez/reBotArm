
# --- 3. BUCLE PRINCIPAL DE RECEPCIÓN Y EJECUCIÓN ---
while True:
    if uart1.any():
        linea = uart1.readline()
        if linea:
            try:
                texto = linea.decode('utf-8').strip()
                print('Recibido por UART:', texto)

                datos = ujson.loads(texto)
                actuador = int(datos.get('actuador', -1))
                angulo = int(datos.get('angulo', -1))

                if actuador == 4:
                    set_servo_angle(angulo, servo_gripper)
                    print('-> Actuador 4 (Gripper) movido a {}°'.format(angulo))
                elif actuador == 5:
                    set_servo_angle(angulo, servo_muneca_1)
                    print('-> Actuador 5 (Muñeca 1) movido a {}°'.format(angulo))
                elif actuador == 6:
                    set_servo_angle(angulo, servo_muneca_2)
                    print('-> Actuador 6 (Muñeca 2) movido a {}°'.format(angulo))
                elif 1 <= actuador <= 3:
                    print('-> Actuador {} recibido ({}°), aún no asignado en este script.'.format(actuador, angulo))
                else:
                    print('-> Actuador no válido:', actuador)

            except Exception as e:
                print('Error al procesar trama UART:', e, '| Crudo:', linea)

    time.sleep_ms(10)