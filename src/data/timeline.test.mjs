import assert from "node:assert/strict";
import test from "node:test";

import {
  currentMonthIndex,
  filterTimeline,
  timeline,
  timelineDuration,
  timelineRange,
} from "./timeline.ts";
import { getTimelineStep } from "../lib/timeline-progress.ts";

test("Tudo includes the complete journey in its original order", () => {
  assert.deepEqual(filterTimeline("Tudo"), timeline);
});

test("side label shows when it ended over when it started", () => {
  assert.deepEqual(
    [
      { period: "out. 2026 – atual", date: "out. 2026" },
      { period: "ago. 2026 – nov. 2026", date: "ago. 2026" },
      { date: "nov. 2026" },
    ].map(timelineRange),
    [
      { start: "out. 2026", end: "Atual" },
      { start: "ago. 2026", end: "nov. 2026" },
      { end: "nov. 2026" },
    ],
  );
});

test("duration counts both ends, in anos and meses", () => {
  const now = currentMonthIndex(new Date(2026, 11, 15)); // dez. 2026
  const duration = (period) => timelineDuration({ period }, now);
  assert.equal(duration("set. 2024 – ago. 2025"), "1 ano");
  assert.equal(duration("ago. 2026 – nov. 2026"), "4 meses");
  assert.equal(duration("dez. 2026 – atual"), "1 mês");
  assert.equal(duration("out. 2025 – atual"), "1 ano e 3 meses");
  assert.equal(duration("mar. 2022 – dez. 2026"), "4 anos e 10 meses");
  assert.equal(timelineDuration({ date: "nov. 2026" }, now), undefined);
  assert.throws(() => duration("sept. 2024 – ago. 2025"));
});

test("every period in the timeline parses", () => {
  for (const event of timeline) timelineDuration(event, currentMonthIndex());
});

const expectedTitles = {
  Experiência: [
    "Engenharia de software na SADI",
    "Produtos e projetos de inovação",
    "Mentoria em inteligência artificial",
    "Automações e desenvolvimento web",
  ],
  Pesquisa: [
    "Pesquisador voluntário",
    "Pesquisa em inteligência artificial",
    "Um veículo autônomo para aprender construindo",
    "Primeiros passos na pesquisa em IA",
  ],
  Formação: [
    "Ciência da Computação",
    "Inovação em uma equipe multidisciplinar",
  ],
  Conquistas: [
    "3º lugar na Olimpíada Brasileira de IA Aplicada",
    "Prata nacional na Olimpíada Brasileira de Robótica",
    "Robótica, programação e a primeira conquista em equipe",
  ],
};

for (const [category, titles] of Object.entries(expectedTitles)) {
  test(`${category} contains only its events, newest first`, () => {
    assert.deepEqual(
      filterTimeline(category).map((event) => event.title),
      titles,
    );
  });
}

test("stages activate when the trace reaches each marker's actual position", () => {
  const positions = [16, 220, 780];

  for (const [progress, expected] of [
    [0, -1],
    [0.015, -1],
    [0.016, 0],
    [0.219, 0],
    [0.22, 1],
    [0.779, 1],
    [0.78, 2],
    [1, 2],
    [0.5, 1],
    [0, -1],
  ]) {
    assert.equal(getTimelineStep(progress, positions, 1000), expected);
  }
});

test("an empty timeline has no active stage", () => {
  assert.equal(getTimelineStep(1, [], 0), -1);
});
