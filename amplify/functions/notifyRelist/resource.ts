import { defineFunction } from "@aws-amplify/backend";

export const notifyRelist = defineFunction({
  name: "notifyRelist",
  entry: "./handler.ts",
  runtime: 24,
  resourceGroupName: "data",
  timeoutSeconds: 120,
});
