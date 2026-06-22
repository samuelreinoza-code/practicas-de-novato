listNumeros = [30, 1, 55, 23, 9.5, -55]
mayor = listNumeros[0]
menor = listNumeros[0]
for numero in listNumeros:
    # print(numero)
    if numero > mayor:
        mayor = numero
        
    if numero < menor:
        menor = numero
    
print(f"El número mayor es: {mayor}")
print(f"El número menor es: {menor}")