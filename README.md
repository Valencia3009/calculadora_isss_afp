
# Calculadora de ISSS y AFP

## Descripción

Aplicación web desarrollada como proyecto universitario para facilitar el cálculo de los descuentos salariales correspondientes al Seguro Social (ISSS) y al fondo de pensiones (AFP) en El Salvador.

El sistema permite ingresar un salario bruto, calcular los descuentos correspondientes y conocer el salario neto sin incluir el impuesto sobre la renta (ISR).

## Funcionalidades

- Cálculo del descuento de ISSS.
- Cálculo de la aportación a la AFP.
- Cálculo del total de descuentos.
- Visualización del salario neto.
- Reinicio de los valores ingresados.
- Consulta del fundamento legal utilizado en el proyecto.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript

## Fórmulas implementadas

| Concepto | Cálculo |
|---|---|
| ISSS | 3% del salario bruto, con un máximo de $30 |
| AFP | 7.25% del salario bruto |
| Total de descuentos | ISSS + AFP |
| Salario neto | Salario bruto - Total de descuentos |

## Estructura del proyecto

    calculadora-isss-afp/
    ├── css/
    │   └── estilos.css
    ├── js/
    │   └── calculadora.js
    ├── Imagenes/
    ├── index.html
    └── README.md

## Ejecución

Clonar el repositorio:

    git clone https://github.com/Valencia3009/calculadora-isss-afp.git

Abrir el archivo `index.html` desde cualquier navegador web.

No requiere instalación de dependencias ni configuración de un servidor.

## Capturas del sistema

Las imágenes de la interfaz y las pruebas de funcionamiento se encuentran en la carpeta [Imagenes](./Imagenes).

## Consideraciones

Este proyecto fue desarrollado con fines académicos. Los porcentajes y fundamentos legales corresponden a los utilizados durante su desarrollo y no han sido verificados frente a posibles reformas posteriores.

## Autor

Jonathan Alexander Carrillo Valencia
