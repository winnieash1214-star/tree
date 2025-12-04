export interface TreeConfig {
  color: string;
  metalness: number;
  roughness: number;
  height: number;
}

export interface OrnamentData {
  position: [number, number, number];
  color: string;
  scale: number;
}

export interface GreetingResponse {
  message: string;
  tone: string;
}