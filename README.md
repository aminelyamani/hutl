# HUTL 3.0 — Understand the connection

HUTL evoluciona de una página de guías a un laboratorio educativo de conectividad, redes y privacidad digital.

## Qué incluye

- **Connection Inspector:** muestra el estado online/offline y, cuando el navegador lo permite, tipo de red, RTT y downlink estimados. No realiza un test de velocidad ni mide el rendimiento real.
- **IPv4 Subnet Calculator:** calcula dirección de red, broadcast, máscara y número de hosts útiles a partir de IPv4/CIDR.
- **Password Forge:** genera contraseñas con `crypto.getRandomValues()` en el dispositivo. No se transmiten ni almacenan.
- **Knowledge Base:** estructura inicial para guías de redes, conectividad móvil y seguridad.
- Diseño responsive, accesible mediante teclado y sin dependencias JavaScript externas.

## Ejecutar

Abre `index.html` en un navegador moderno. No requiere instalación, backend ni cuenta.

## Privacidad y límites

Las herramientas de subred y contraseña funcionan localmente. El inspector utiliza únicamente información expuesta por el navegador; Network Information API no está disponible en todos los navegadores y sus cifras son estimaciones. HUTL no recopila resultados.

## Stack

HTML semántico · CSS · JavaScript vanilla · Web Crypto API

## Principios

Información verificable, herramientas transparentes y aprendizaje abierto. HUTL no promete acceso gratuito universal ni configuraciones mágicas de operadores.
