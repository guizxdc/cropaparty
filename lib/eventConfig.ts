import fs from "fs";
import path from "path";

export type EventConfig = {
  date: string;
  location: string;
  price: number;
};

const CONFIG_PATH = path.join(process.cwd(), "data", "event.json");

const DEFAULT_CONFIG: EventConfig = {
  date: "12 de Setembro — Sábado",
  location: "Casa Alugada",
  price: 15,
};

export function getEventConfig(): EventConfig {
  try {
    const raw = fs.readFileSync(CONFIG_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return {
      date: typeof parsed.date === "string" ? parsed.date : DEFAULT_CONFIG.date,
      location: typeof parsed.location === "string" ? parsed.location : DEFAULT_CONFIG.location,
      price: typeof parsed.price === "number" ? parsed.price : DEFAULT_CONFIG.price,
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function saveEventConfig(config: EventConfig) {
  fs.mkdirSync(path.dirname(CONFIG_PATH), { recursive: true });
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2), "utf-8");
}
