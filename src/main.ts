// ARA 1449 CLI + local JSON API. Binds only to 127.0.0.1:14490.
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { chartSvg, demoData, explore, PORT, REFERENCE_DATE, VERSION } from "./venus.ts";
import { PAGINA } from "./pagina.ts";

function printDemo(): void {
  const d = demoData();
  console.log(`ARA 1449 — Venus Explorer (demo, ${REFERENCE_DATE})`);
  for (const p of d.profile) {
    console.log(`- ${String(p.altitude_km).padStart(3)} km  ${String(p.temp_c).padStart(4)}°C  ${p.pressure_bar} bar`);
  }
  const c = d.conditions;
  console.log(`probe at ${c.altitude_km} km: ${c.temp_c}°C, ${c.pressure_bar} bar, ${c.layer}, earthlike=${c.earthlike}`);
  console.log(`surface ${d.summary.surface_temp_c}°C · ${d.summary.surface_pressure_bar} bar · ${d.summary.missions_total} missions · first landing ${d.summary.first_landing}`);
}

function serve(): void {
  const server = createServer((req, res) => {
    const send = (status: number, type: string, body: string) => {
      res.writeHead(status, { "Content-Type": type });
      res.end(body);
    };
    if (req.method === "GET" && req.url === "/") return send(200, "text/html; charset=utf-8", PAGINA);
    if (req.method === "GET" && req.url === "/api/health") {
      return send(200, "application/json", JSON.stringify({ ok: true, agente: "ara1449", porta: PORT }));
    }
    if (req.method === "GET" && req.url === "/api/demo") {
      return send(200, "application/json", JSON.stringify(demoData()));
    }
    if (req.method === "POST" && req.url === "/api/explore") {
      let raw = "";
      req.on("data", (chunk) => { raw += chunk; });
      req.on("end", () => {
        try {
          const payload = JSON.parse(raw || "{}");
          send(200, "application/json",
            JSON.stringify(explore(payload.altitude_km ?? 55, payload.mission_type ?? "all")));
        } catch (err) {
          send(400, "application/json", JSON.stringify({ error: String(err instanceof Error ? err.message : err) }));
        }
      });
      return;
    }
    return send(404, "application/json", JSON.stringify({ error: "not found" }));
  });
  server.listen(PORT, "127.0.0.1", () => console.log(`ARA 1449 at http://127.0.0.1:${PORT}`));
}

const args = process.argv.slice(2);
if (args.length === 0 || args[0] === "demo") {
  printDemo();
} else if (args[0] === "--version" || args[0] === "-V") {
  console.log(`ara1449 ${VERSION}`);
} else if (args[0] === "serve") {
  serve();
} else if (args[0] === "grafico") {
  process.stdout.write(chartSvg());
} else if (args[0] === "explore" && args.length === 2) {
  const payload = JSON.parse(readFileSync(args[1], "utf-8"));
  console.log(JSON.stringify(explore(payload.altitude_km ?? 55, payload.mission_type ?? "all"), null, 2));
} else {
  console.error("usage: ara1449 [demo|explore <file.json>|grafico|serve|--version]");
  process.exit(2);
}
