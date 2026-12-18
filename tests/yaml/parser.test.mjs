import { expect, test } from "@jest/globals";
import path from "node:path";
import { createMemoryFileSystem } from "../../test-fixtures/memory-file-system.mjs";
import parseYamlFile from "../../src/yaml/parser.mjs";

const file = path.resolve("yaml-parser-fixture/record.yaml");

test("reads a repository fixture with default options", () => {
  const fixture = path.resolve("test-fixtures/wireless-inventory/private5.yaml");
  expect(parseYamlFile(fixture).kind).toBe("wireless-network");
});

test("parses YAML with optional BigInt integers and rejects duplicate keys", () => {
  const integerFileSystem = createMemoryFileSystem({ [file]: "id: 1234567890123456789\n" });
  expect(parseYamlFile(file, true, integerFileSystem).id).toBe(1234567890123456789n);
  expect(parseYamlFile(file, false, integerFileSystem).id).toBe(Number("1234567890123456789"));
  const duplicateKeyFileSystem = createMemoryFileSystem({ [file]: "name: first\nname: second\n" });
  expect(() => parseYamlFile(file, false, duplicateKeyFileSystem)).toThrow();
});

test("rejects multiple YAML documents", () => {
  const fileSystem = createMemoryFileSystem({ [file]: "name: first\n---\nname: second\n" });
  expect(() => parseYamlFile(file, false, fileSystem)).toThrow(
    "Expected one YAML document, found 2.",
  );
});

test("does not include source lines in parse errors", () => {
  const fileSystem = createMemoryFileSystem({ [file]: "name: PRIVATE_MARKER\nname: duplicate\n" });
  expect(() => parseYamlFile(file, false, fileSystem)).toThrow("DUPLICATE_KEY");
  expect(() => parseYamlFile(file, false, fileSystem)).not.toThrow("PRIVATE_MARKER");
});

test("rejects cyclic and unresolved aliases while accepting shared values", () => {
  const cyclic = createMemoryFileSystem({ [file]: "value: &a [*a]\n" });
  const unresolved = createMemoryFileSystem({ [file]: "value: *missing\n" });
  const shared = createMemoryFileSystem({ [file]: "first: &a [one]\nsecond: *a\n" });
  expect(() => parseYamlFile(file, false, cyclic)).toThrow("YAML aliases must not create cycles.");
  expect(() => parseYamlFile(file, false, unresolved)).toThrow("Could not resolve YAML values.");
  expect(parseYamlFile(file, false, shared)).toEqual({ first: ["one"], second: ["one"] });
});
