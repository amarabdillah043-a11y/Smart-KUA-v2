export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface WarisInput {
  totalHarta: number;
  hasSuami: boolean;
  hasIstri: boolean;
  numIstri: number;
  numAnakLaki: number;
  numAnakPerempuan: number;
  hasAyah: boolean;
  hasIbu: boolean;
}

export interface WarisResult {
  heir: string;
  portionString: string;
  portionValue: number;
  amount: number;
}
