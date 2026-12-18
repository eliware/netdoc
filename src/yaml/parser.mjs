import fs from "node:fs";
import YAML from "yaml";

export default function parseYamlFile(file, intAsBigInt = false, fileSystem = fs) {
  const documents = YAML.parseAllDocuments(fileSystem.readFileSync(file, "utf8"), {
    intAsBigInt,
    uniqueKeys: true,
    prettyErrors: false,
  });
  const errors = documents.flatMap((document) => document.errors);
  if (errors.length > 0) {
    throw new Error(errors.map((error) => error.code).join(", "));
  }
  if (documents.length !== 1) {
    throw new Error(`Expected one YAML document, found ${documents.length}.`);
  }
  let value;
  try {
    value = documents[0].toJS();
  } catch {
    throw new Error("Could not resolve YAML values.");
  }
  if (containsCycle(value)) throw new Error("YAML aliases must not create cycles.");
  return value;
}

function containsCycle(value, ancestors = new Set()) {
  if (value === null || typeof value !== "object") return false;
  if (ancestors.has(value)) return true;
  ancestors.add(value);
  const cyclic = Object.values(value).some((child) => containsCycle(child, ancestors));
  ancestors.delete(value);
  return cyclic;
}
