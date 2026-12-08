export type FlushTarget = "obsidian-uri" | "icloud-share" | "github";

export interface CaptureNote {
  id: string;
  markdown: string;
  createdAt: string;
  tags: string[];
  audioBlobUrl?: string;
  status: "queued" | "flushed" | "failed";
}

export interface VaultTargetConfig {
  vaultName: string;
  inboxFolder: string;
  defaultFlushTarget: FlushTarget;
}
