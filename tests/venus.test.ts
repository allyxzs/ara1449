import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chartSvg, conditionsAt, demoData, explore, layerAt, missionsByType, PROFILE } from "../src/venus.ts";
import { PAGINA } from "../src/pagina.ts";

test("surface is crushing and hot", () => {
  const c = conditionsAt(0);
  assert.equal(c.temp_c, 464);
  assert.equal(c.pressure_bar, 92);
  assert.equal(c.layer, "surface");
  assert.equal(c.earthlike, false);
});

test("55 km is the earthlike sweet spot in acid clouds", () => {
  const c = conditionsAt(55);
  assert.equal(c.temp_c, 47);
  assert.ok(Math.abs(c.pressure_bar - 0.53) < 0.001);
  assert.equal(c.earthlike, true);
  assert.equal(c.acid_clouds, true);
  assert.equal(c.layer, "middle cloud deck");
});

test("interpolation between profile points", () => {
  const c = conditionsAt(52.5);
  assert.ok(c.temp_c > 47 && c.temp_c < 75, String(c.temp_c));
  assert.ok(c.pressure_bar > 0.53 && c.pressure_bar < 1.07, String(c.pressure_bar));
  // pressure falls monotonically with altitude
  let prev = Infinity;
  for (let alt = 0; alt <= 100; alt += 5) {
    const p = conditionsAt(alt).pressure_bar;
    assert.ok(p < prev, `alt ${alt}`);
    prev = p;
  }
});

test("layers by altitude", () => {
  assert.equal(layerAt(10), "lower atmosphere");
  assert.equal(layerAt(48), "lower cloud deck");
  assert.equal(layerAt(60), "upper cloud deck");
  assert.equal(layerAt(90), "mesosphere");
});

test("invalid altitude and mission type rejected", () => {
  assert.throws(() => conditionsAt(-1));
  assert.throws(() => conditionsAt(101));
  assert.throws(() => missionsByType("submarine"));
});

test("missions catalogue", () => {
  assert.equal(missionsByType("all").length, 10);
  assert.equal(missionsByType("lander").length, 3);
  assert.equal(missionsByType("orbiter").length, 4);
  assert.equal(demoData().summary.first_landing, "Venera 7 (1970)");
  assert.equal(explore(55, "lander").missions.length, 3);
});

test("profile sanity and deterministic chart", () => {
  assert.equal(PROFILE.length, 14);
  assert.equal(chartSvg(), chartSvg());
  assert.ok(chartSvg().includes("464°C"));
});

function i18nKeys(lang: string): string[] {
  const m = PAGINA.match(new RegExp(`"${lang}":\\{([^}]*)\\}`));
  assert.ok(m, lang);
  return [...m[1].matchAll(/"(\w+)":/g)].map((x) => x[1]).sort();
}

test("trilingual dictionaries have identical keys", () => {
  const en = i18nKeys("en");
  assert.ok(en.length > 12);
  assert.deepEqual(en, i18nKeys("pt"));
  assert.deepEqual(en, i18nKeys("es"));
  for (const marker of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"',
    'localStorage.getItem("ara1449-lang")', '||"en"']) {
    assert.ok(PAGINA.includes(marker), marker);
  }
});

test("three READMEs exist and link each other", () => {
  for (const name of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL(`../${name}`, import.meta.url), "utf-8");
    for (const other of ["README.md", "README.pt-BR.md", "README.es.md"]) {
      assert.ok(text.includes(other), `${name} -> ${other}`);
    }
  }
});
