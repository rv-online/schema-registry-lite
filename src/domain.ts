export interface SchemaRecord {
  subject: string | number;
  version: string | number;
  compatibility: string | number;
  status: string | number;
}

export class SchemaRegistryLiteStore {
  private items: SchemaRecord[] = [];

  seed(records: SchemaRecord[]): void {
    this.items = [...records];
  }

  list(): SchemaRecord[] {
    return [...this.items];
  }

  summary(): { total: number; states: Record<string, number> } {
    const states: Record<string, number> = {};
    for (const item of this.items) {
      const key = String((item as Record<string, unknown>).status ?? "unknown");
      states[key] = (states[key] ?? 0) + 1;
    }
    return { total: this.items.length, states };
  }
}

export const seedSchemaRegistryLite: SchemaRecord[] = [
  {"subject": "orders", "version": 4, "compatibility": "backward", "status": "active"},
  {"subject": "payments", "version": 2, "compatibility": "full", "status": "active"},
  {"subject": "sessions", "version": 8, "compatibility": "none", "status": "review"}
];
