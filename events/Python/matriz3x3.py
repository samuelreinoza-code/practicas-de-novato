matriz = [
    [0, 13, 7],
    [5, 1, 9],
    [13, 0, 3]
]
totalSuma = 0

for puestos in matriz:
    # print(puestos)
    for numeros in puestos:
        # print(numeros)
        totalSuma += numeros
print("la suma total de la matriiz 3x3 es:", totalSuma)

    