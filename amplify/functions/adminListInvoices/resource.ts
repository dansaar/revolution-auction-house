import { defineFunction } from "@aws-amplify/backend";

export const adminListInvoices = defineFunction({
  name: "adminListInvoices",
  entry: "./handler.ts",
  runtime: 24,
  resourceGroupName: "data",
  timeoutSeconds: 30,
});
