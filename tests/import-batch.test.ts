import test from "node:test";
import assert from "node:assert/strict";
import { findConflicts, validateBatch, type Batch } from "../prisma/import-batch-core";
import { batch20261229 } from "../prisma/batches/lot-2026-12-29";

test("lotul probă: 3 publicabile, 2 reținute pentru aprobare", () => {
  const { publishable, held } = validateBatch(batch20261229);
  assert.equal(publishable.length, 3);
  assert.equal(held.length, 2);
  assert.ok(held.every((p) => p.state === "NECESITA_APROBARE"));
  assert.ok(publishable.every((p) => !p.photoUrl));
});

const clone = (): Batch => structuredClone(batch20261229);

test("foto fără drepturi/credit este respinsă", () => {
  const batch = clone();
  batch.providers[0].photoUrl = "https://example.invalid/foto.jpg";
  assert.throws(() => validateBatch(batch), /fotografie fără/);
});

test("preț fără sursă/dată este respins", () => {
  const batch = clone();
  const service = batch.providers[1].practices[0].services[0];
  delete service.priceSourceUrl;
  assert.throws(() => validateBatch(batch), /preț fără sursă/);
});

test("urolog fără serviciu andrologic nominal este respins", () => {
  const batch = clone();
  batch.providers[0].practices[0].services =
    batch.providers[0].practices[0].services.filter((s) => s.category === "UROLOGIE");
  assert.throws(() => validateBatch(batch), /urolog fără serviciu/);
});

test("slug duplicat și conflict cu baza existentă sunt raportate", () => {
  const batch = clone();
  batch.providers[1].slug = batch.providers[0].slug;
  assert.throws(() => validateBatch(batch), /duplicat/);
  const conflicts = findConflicts(batch20261229, [{
    slug: "alt-slug", name: "Ion Dragomirișteanu", professionalId: null,
    isPublished: true, clinicNames: ["Ovidius Clinical Hospital"], alreadyImported: false,
  }]);
  assert.equal(conflicts.length, 1);
  assert.match(conflicts[0], /duplicat nume\+afiliere/);
});

test("reluarea aceluiași lot importat nu e conflict (idempotent)", () => {
  const existing = validateBatch(batch20261229).publishable.map((p) => ({
    slug: p.slug, name: p.name, professionalId: null, isPublished: true,
    clinicNames: p.practices.map((practice) => practice.clinicName), alreadyImported: true,
  }));
  assert.deepEqual(findConflicts(batch20261229, existing), []);
});
