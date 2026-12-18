import { expect, test } from "@jest/globals";
import createGraphContext from "../../../src/graph/context.mjs";
import buildConnectionEdges from "../../../src/graph/interface/connections.mjs";

test("links reciprocal interfaces only once", () => {
  const first = { id: 1n, name: "eth0", connectsTo: 2n };
  const second = { id: 2n, name: "eth1", connectsTo: 1n };
  const context = createGraphContext([{ data: { interfaces: [first, second] } }]);
  expect(buildConnectionEdges("interface_0_0", first, context)).toEqual([
    "interface_0_0 ---|eth0 ↔ eth1| interface_0_1",
  ]);
  expect(buildConnectionEdges("interface_0_1", second, context)).toEqual([]);
});

test("skips interfaces without a known peer", () => {
  const context = createGraphContext([]);
  expect(buildConnectionEdges("interface_0_0", {}, context)).toEqual([]);
  expect(buildConnectionEdges("interface_0_0", { connectsTo: 9n }, context)).toEqual([]);
});
