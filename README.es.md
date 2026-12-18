<p align="center"><img src="assets/demo.gif" alt="ARA 1449 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1449 logo" width="120"></p>

# ARA 1449 — Venus Explorer

**Desciende por las nubes de ácido de Venus: temperatura, presión y misiones desde las nubes hasta la superficie aplastante.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1449/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1449 explora Venus capa por capa. Desliza hasta cualquier altitud y obtén temperatura y presión interpoladas, la capa atmosférica, notas sobre las nubes de ácido sulfúrico y la famosa franja de 50–60 km donde las condiciones son casi terrestres — además del catálogo de misiones que visitaron, orbitaron o aterrizaron en Venus.

- Pila de capas de nubes ácidas con sonda de altitud
- Interpolación de temperatura/presión entre 0–100 km
- Catálogo de misiones filtrable por tipo (aterrizaje/órbita/sobrevuelo)
- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión, gráfico del propio código

## Interfaz

![ARA 1449](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutarlo

Sin dependencias externas. TypeScript en Node 22+ (type stripping nativo), solo biblioteca estándar.

```bash
./bin/ara1449 demo
./bin/ara1449 explore exemplo/altitude.json
./bin/ara1449 grafico > assets/grafico.svg
./bin/ara1449 serve   # http://127.0.0.1:14490
make check
```

## Demo determinista

```text
ARA 1449 — Venus Explorer (demo, 2026-12-18)
-   0 km   464°C  92 bar
-  10 km   385°C  47 bar
-  20 km   306°C  22 bar
-  30 km   220°C  9.4 bar
-  40 km   143°C  3.7 bar
-  45 km   110°C  2 bar
-  50 km    75°C  1.07 bar
-  55 km    47°C  0.53 bar
-  60 km    20°C  0.24 bar
-  65 km   -10°C  0.1 bar
-  70 km   -43°C  0.04 bar
-  80 km   -80°C  0.005 bar
-  90 km   -95°C  0.0004 bar
- 100 km  -110°C  0.00003 bar
probe at 55 km: 47°C, 0.53 bar, middle cloud deck, earthlike=true
surface 464°C · 92 bar · 10 missions · first landing Venera 7 (1970)
```

## Ejemplo de entrada

Ver [`exemplo/`](exemplo/) — datos de referencia fijos (2026-12-18), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1449","porta":14490}` — comprobación de salud |
| GET | `/api/demo` | datos de la demo determinista |
| POST | `/api/explore` | comando principal (JSON entra, JSON sale) |

## Pruebas

```bash
make check
```

Las pruebas cubren el núcleo, la CLI/API y la regla trilingüe (diccionarios EN/PT/ES con las mismas claves, selector de idioma, tres README enlazados).

## Privacidad

Local y privado: el servidor escucha solo en `127.0.0.1:14490`, sin red externa, sin CDN y sin telemetría. Solo biblioteca estándar, cero dependencias.

## Límites honestos

El perfil es una atmósfera de referencia redondeada (promedios estilo VIRA), no una medición en vivo; los valores reales varían con latitud y hora local. Las misiones son resúmenes — consulta los archivos de las agencias para datos primarios.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Ver [LICENSE](LICENSE).
