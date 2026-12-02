from machine import UART, Pin, PWM
import ujson
import time

# --- 1. CONFIGURACIÓN UART (DESDE ESP32) ---
uart1 = UART(0, baudrate=115000, tx=Pin(0, Pin.OUT), rx=Pin(1, Pin.IN))

# --- 2. CONFIGURACIÓN DE ACTUADORES (4, 5 Y 6) ---
# Ajusta PAUSA_MOVIMIENTO_MS según qué tan largo sea el giro o qué tan rápido responda tu servo


servo_gripper = PWM(Pin(15))
servo_gripper.freq(50)

servo_muneca_1 = PWM(Pin(11))
servo_muneca_1.freq(50)

servo_muneca_2 = PWM(Pin(3))
servo_muneca_2.freq(50)

def set_servo_angle(angle, servo):
    # Restricción de seguridad: ángulos válidos de 0° a 300°
    if not (0 <= angle <= 300):
        print('Ángulo fuera de rango (0-300):', angle)
        return

    duty_cycle = int(1638 + (angle / 360) * 8191)
    servo.duty_u16(duty_cycle)

# Posición inicial en 150° (respetando la pausa entre cada actuador)
valor_inicial = 150
set_servo_angle(valor_inicial, servo_gripper)
set_servo_angle(valor_inicial, servo_muneca_1)
set_servo_angle(valor_inicial, servo_muneca_2)

print('RP2040 listo. Esperando comandos UART del ESP32...')