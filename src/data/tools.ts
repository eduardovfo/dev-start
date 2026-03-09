import type { Tool, ToolCategory } from "@/types";

export const TOOL_CATEGORY_ORDER: ToolCategory[] = [
  "ides-editores",
  "ferramentas-desenvolvimento",
  "banco-dados",
  "apis",
  "terminal-produtividade",
  "build",
  "utilidades",
  "extras",
  "ia",
  "transferencia",
  "linux-windows",
];

export const TOOL_CATEGORY_LABELS: Record<ToolCategory, string> = {
  "ides-editores": "IDEs e editores",
  "ferramentas-desenvolvimento": "Ferramentas de desenvolvimento",
  "banco-dados": "Banco de dados",
  apis: "Ferramentas para APIs",
  "terminal-produtividade": "Terminal e produtividade",
  build: "Ferramentas de build",
  utilidades: "Utilidades",
  extras: "Extras",
  ia: "IA",
  transferencia: "Transferência",
  "linux-windows": "Linux no Windows",
};

export const tools: Tool[] = [
  {
    id: "vscode",
    name: "VS Code",
    description: "Editor leve e muito usado no dia a dia.",
    category: "ides-editores",
    required: true,
    installMethods: [
      { type: "winget", command: "winget install Microsoft.VisualStudioCode", recommended: true },
    ],
  },
  {
    id: "intellij",
    name: "IntelliJ IDEA Community",
    description: "Excelente opção para Java.",
    category: "ides-editores",
    required: false,
    installMethods: [
      { type: "winget", command: "winget install JetBrains.IntelliJIDEA.Community", recommended: true },
    ],
  },
  {
    id: "webstorm",
    name: "WebStorm",
    description: "IDE focada em frontend moderno.",
    category: "ides-editores",
    required: false,
    installMethods: [
      { type: "winget", command: "winget install JetBrains.WebStorm", recommended: true },
    ],
  },
  {
    id: "git",
    name: "Git",
    description: "Controle de versão essencial.",
    category: "ferramentas-desenvolvimento",
    required: true,
    installMethods: [
      { type: "winget", command: "winget install Git.Git", recommended: true },
    ],
  },
  {
    id: "github-desktop",
    name: "GitHub Desktop",
    description: "Interface gráfica opcional para Git.",
    category: "ferramentas-desenvolvimento",
    required: false,
    installMethods: [
      { type: "winget", command: "winget install GitHub.GitHubDesktop", recommended: true },
    ],
  },
  {
    id: "sourcetree",
    name: "Sourcetree",
    description: "Outra opção de interface gráfica para Git.",
    category: "ferramentas-desenvolvimento",
    required: false,
    installMethods: [
      { type: "winget", command: "winget install Atlassian.Sourcetree", recommended: true },
    ],
  },
  {
    id: "node",
    name: "Node.js LTS",
    description: "Essencial para frontend moderno e ferramentas JS.",
    category: "ferramentas-desenvolvimento",
    required: true,
    installMethods: [
      { type: "winget", command: "winget install OpenJS.NodeJS.LTS", recommended: true },
    ],
  },
  {
    id: "temurin-21",
    name: "Temurin JDK 21",
    description: "JDK recomendado para projetos Java atuais.",
    category: "ferramentas-desenvolvimento",
    required: false,
    installMethods: [
      { type: "winget", command: "winget install EclipseAdoptium.Temurin.21.JDK", recommended: true },
    ],
  },
  {
    id: "temurin-17",
    name: "Temurin JDK 17",
    description: "JDK muito usado em projetos Spring Boot.",
    category: "ferramentas-desenvolvimento",
    required: true,
    installMethods: [
      { type: "winget", command: "winget install EclipseAdoptium.Temurin.17.JDK", recommended: true },
    ],
  },
  {
    id: "docker",
    name: "Docker Desktop",
    description: "Para rodar containers localmente.",
    category: "ferramentas-desenvolvimento",
    required: true,
    installMethods: [
      { type: "winget", command: "winget install Docker.DockerDesktop", recommended: true },
    ],
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    description: "Banco relacional muito usado em projetos modernos.",
    category: "banco-dados",
    required: false,
    installMethods: [
      { type: "winget", command: "winget install PostgreSQL.PostgreSQL", recommended: true },
    ],
  },
  {
    id: "mysql",
    name: "MySQL",
    description: "Banco relacional amplamente conhecido.",
    category: "banco-dados",
    required: false,
    installMethods: [
      { type: "winget", command: "winget install Oracle.MySQL", recommended: true },
    ],
  },
  {
    id: "dbeaver",
    name: "DBeaver",
    description: "Cliente universal de banco de dados.",
    category: "banco-dados",
    required: true,
    installMethods: [
      { type: "winget", command: "winget install dbeaver.dbeaver", recommended: true },
    ],
  },
  {
    id: "postman",
    name: "Postman",
    description: "Cliente popular para testar APIs.",
    category: "apis",
    required: false,
    installMethods: [
      { type: "winget", command: "winget install Postman.Postman", recommended: true },
    ],
  },
  {
    id: "insomnia",
    name: "Insomnia",
    description: "Alternativa leve e prática para testar APIs.",
    category: "apis",
    required: true,
    installMethods: [
      { type: "winget", command: "winget install Kong.Insomnia", recommended: true },
    ],
  },
  {
    id: "windows-terminal",
    name: "Windows Terminal",
    description: "Terminal moderno do Windows.",
    category: "terminal-produtividade",
    required: true,
    installMethods: [
      { type: "winget", command: "winget install Microsoft.WindowsTerminal", recommended: true },
    ],
  },
  {
    id: "oh-my-posh",
    name: "Oh My Posh",
    description: "Melhora o visual e contexto do terminal.",
    category: "terminal-produtividade",
    required: false,
    installMethods: [
      { type: "winget", command: "winget install JanDeDobbeleer.OhMyPosh", recommended: true },
    ],
  },
  {
    id: "powertoys",
    name: "PowerToys",
    description: "Ferramentas úteis de produtividade para Windows.",
    category: "terminal-produtividade",
    required: false,
    installMethods: [
      { type: "winget", command: "winget install Microsoft.PowerToys", recommended: true },
    ],
  },
  {
    id: "maven",
    name: "Maven",
    description: "Ferramenta de build comum em projetos Java.",
    category: "build",
    required: false,
    installMethods: [
      { type: "choco", command: "choco install maven -y", recommended: true },
      { type: "winget", command: "winget install Apache.Maven" },
    ],
    validationCommand: "mvn -v",
    notes: ["O pacote pode não aparecer no winget em alguns ambientes."],
  },
  {
    id: "gradle",
    name: "Gradle",
    description: "Ferramenta de build comum em projetos Java modernos.",
    category: "build",
    required: false,
    installMethods: [
      { type: "choco", command: "choco install gradle -y", recommended: true },
      { type: "winget", command: "winget install Gradle.Gradle" },
    ],
    validationCommand: "gradle -v",
  },
  {
    id: "7zip",
    name: "7-Zip",
    description: "Compactador e descompactador de arquivos.",
    category: "utilidades",
    required: false,
    installMethods: [
      { type: "winget", command: "winget install 7zip.7zip", recommended: true },
    ],
  },
  {
    id: "notepadpp",
    name: "Notepad++",
    description: "Editor rápido para arquivos simples.",
    category: "utilidades",
    required: false,
    installMethods: [
      { type: "winget", command: "winget install Notepad++.Notepad++", recommended: true },
    ],
  },
  {
    id: "everything",
    name: "Everything",
    description: "Busca extremamente rápida no Windows.",
    category: "utilidades",
    required: false,
    installMethods: [
      { type: "winget", command: "winget install voidtools.Everything", recommended: true },
    ],
  },
  {
    id: "redis",
    name: "Redis",
    description: "Banco em memória muito usado em cache e filas.",
    category: "extras",
    required: false,
    installMethods: [
      { type: "winget", command: "winget install Redis.Redis", recommended: true },
    ],
  },
  {
    id: "mongodb",
    name: "MongoDB",
    description: "Banco NoSQL bastante usado em alguns cenários.",
    category: "extras",
    required: false,
    installMethods: [
      { type: "winget", command: "winget install MongoDB.Server", recommended: true },
    ],
  },
  {
    id: "angular-cli",
    name: "Angular CLI",
    description: "CLI para projetos Angular.",
    category: "extras",
    required: false,
    installMethods: [
      { type: "npm", command: "npm install -g @angular/cli", recommended: true },
    ],
    notes: ["Instalar depois do Node.js."],
  },
  {
    id: "chatgpt-desktop",
    name: "ChatGPT desktop",
    description: "App desktop do ChatGPT para uso no dia a dia.",
    category: "ia",
    required: false,
    installMethods: [
      { type: "winget", command: "winget install lencx.ChatGPT", recommended: true },
    ],
    notes: ["App comunitário (lencx). Versão oficial disponível na Microsoft Store para assinantes Plus."],
  },
  {
    id: "cursor",
    name: "Cursor",
    description: "Editor de código com IA integrada.",
    category: "ia",
    required: false,
    installMethods: [
      { type: "winget", command: "winget install Anysphere.Cursor", recommended: true },
    ],
  },
  {
    id: "github-copilot",
    name: "GitHub Copilot",
    description: "Assistente de código e CLI com IA (requer assinatura).",
    category: "ia",
    required: false,
    installMethods: [
      { type: "winget", command: "winget install GitHub.Copilot", recommended: true },
    ],
    notes: ["Requer assinatura do GitHub Copilot. No VS Code/Cursor, instale também a extensão Copilot."],
  },
  {
    id: "winscp",
    name: "WinSCP",
    description: "Cliente SFTP, SCP e FTP para transferência de arquivos.",
    category: "transferencia",
    required: false,
    installMethods: [
      { type: "winget", command: "winget install WinSCP.WinSCP", recommended: true },
    ],
  },
  {
    id: "wsl",
    name: "WSL",
    description: "Permite usar ambiente Linux dentro do Windows.",
    category: "linux-windows",
    required: false,
    installMethods: [
      { type: "winget", command: "winget install Microsoft.WSL", recommended: true },
    ],
    notes: ["Depois executar: wsl --install -d Ubuntu"],
  },
];
