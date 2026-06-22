# 1. Debe ingresar una contraseña.
# 2. Si la contraseña es "Python123", muestra "Acceso concedido".
# 3. Si la contraseña no es la correcta, muestra "Acceso denegado".
# 5. Si escribe la contraseñ 3 veces errada muestra "usuario bloqueado”

print("-----------------bienvenido a tu cuenta virtual-----------------")

print("---------introcuces la contraseña 3 veces mal y se te bloquea la cuenta---------")
contraseña = "Python123" 
intentos = 0

while True:
    registro = input(str("contraseña: "))
    if registro == contraseña:
        print("Acceso concedido")
        break
    else:
        print("contraseña incorrecta intenta nuevamente: ")
        intentos += 1
        if intentos >= 3:
            print("tu cuenta se bloqueo!!")
            break

print("acceso denegado")
salirSistema = input(" pulsa enter para salir del sistema ")
            
