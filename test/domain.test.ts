import assert from "node:assert/strict";
import test from "node:test";
import { SchemaRegistryLiteStore, seedSchemaRegistryLite } from "../src/domain.js";

test("summarizes schemas", () => {
  const store = new SchemaRegistryLiteStore();
  store.seed(seedSchemaRegistryLite);
  const summary = store.summary();
  assert.equal(summary.total, 3);
  assert.ok(Object.keys(summary.states).length >= 1);
});

test("lists seeded schemas", () => {
  const store = new SchemaRegistryLiteStore();
  store.seed(seedSchemaRegistryLite);
  assert.equal(store.list().length, 3);
});
