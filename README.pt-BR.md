<p align="center"><img src="assets/demo.gif" alt="ARA 1449 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1449 logo" width="120"></p>

# ARA 1449 — Venus Explorer

**Desça pelas nuvens de ácido de Vênus: temperatura, pressão e missões do topo das nuvens à superfície esmagadora.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1449/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1449 explora Vênus camada por camada. Deslize até qualquer altitude e veja temperatura e pressão interpoladas, a camada atmosférica, notas sobre as nuvens de ácido sulfúrico e a famosa faixa de 50–60 km onde as condições são quase terrestres — além do catálogo de missões que visitaram, orbitaram ou pousaram em Vênus.

- Pilha de camadas de nuvens ácidas com sonda de altitude
- Interpolação de temperatura/pressão entre 0–100 km
- Catálogo de missões filtrável por tipo (pouso/órbita/sobrevoo)
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo determinística offline, gráfico do próprio código

## Interface

![ARA 1449](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

Sem dependências externas. TypeScript no Node 22+ (type stripping nativo), só biblioteca padrão.

```bash
./bin/ara1449 demo
./bin/ara1449 explore exemplo/altitude.json
./bin/ara1449 grafico > assets/grafico.svg
./bin/ara1449 serve   # http://127.0.0.1:14490
make check
```

## Demo determinística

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

## Exemplo de entrada

Veja [`exemplo/`](exemplo/) — dados de referência fixos (2026-12-18), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1449","porta":14490}` — verificação de saúde |
| GET | `/api/demo` | dados da demo determinística |
| POST | `/api/explore` | comando principal (JSON entra, JSON sai) |

## Testes

```bash
make check
```

Os testes cobrem o núcleo, a CLI/API e a regra trilíngue (dicionários EN/PT/ES com as mesmas chaves, seletor de idioma, três READMEs linkados).

## Privacidade

Local e privado: o servidor escuta só em `127.0.0.1:14490`, sem rede externa, sem CDN e sem telemetria. Só biblioteca padrão, zero dependências.

## Limites honestos

O perfil é uma atmosfera de referência arredondada (médias estilo VIRA), não medição ao vivo; valores reais variam com latitude e hora local. As missões são resumos — confira os arquivos das agências para dados primários.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
