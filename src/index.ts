import { SchemaRegistryLiteStore, seedSchemaRegistryLite } from "./domain.js";

const store = new SchemaRegistryLiteStore();
store.seed(seedSchemaRegistryLite);
console.log(JSON.stringify(store.summary(), null, 2));
