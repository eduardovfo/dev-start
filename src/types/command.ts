export type CommandCategory =
  | "winget"
  | "validacao"
  | "git"
  | "node"
  | "java"
  | "docker"
  | "wsl"
  | "linux"
  | "outros";

export interface UsefulCommand {
  id: string;
  title: string;
  description: string;
  command: string;
  category: CommandCategory;
}
