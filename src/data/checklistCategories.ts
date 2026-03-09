import type { ChecklistCategory } from "@/types";

export const checklistCategories: ChecklistCategory[] = [
  {
    id: "version-control",
    title: "Controle de versão",
    description: "Escolha uma ferramenta para controle de versão.",
    options: [
      { id: "git", name: "Git", command: "winget install Git.Git" },
      { id: "github-desktop", name: "GitHub Desktop", command: "winget install GitHub.GitHubDesktop" },
      { id: "sourcetree", name: "SourceTree", command: "winget install Atlassian.Sourcetree" },
    ],
  },
  {
    id: "ide",
    title: "IDEs e editores",
    description: "Escolha uma IDE ou editor para desenvolvimento.",
    options: [
      { id: "vscode", name: "VS Code", command: "winget install Microsoft.VisualStudioCode" },
      { id: "intellij", name: "IntelliJ IDEA", command: "winget install JetBrains.IntelliJIDEA.Community" },
      { id: "webstorm", name: "WebStorm", command: "winget install JetBrains.WebStorm" },
      { id: "cursor", name: "Cursor (IA)", command: "winget install Anysphere.Cursor" },
      { id: "eclipse", name: "Eclipse", command: "winget install Eclipse.Eclipse" },
      { id: "notepadpp", name: "Notepad++", command: "winget install Notepad++.Notepad++" },
    ],
  },
  {
    id: "database",
    title: "Banco de dados",
    description: "Escolha um banco de dados ou cliente de visualização.",
    options: [
      { id: "dbeaver", name: "DBeaver", command: "winget install dbeaver.dbeaver" },
      { id: "postgresql", name: "PostgreSQL", command: "winget install PostgreSQL.PostgreSQL" },
      { id: "mysql", name: "MySQL", command: "winget install Oracle.MySQL" },
      { id: "mongodb", name: "MongoDB", command: "winget install MongoDB.Server" },
      { id: "redis", name: "Redis", command: "winget install Redis.Redis" },
      { id: "datagrip", name: "DataGrip", command: "winget install JetBrains.DataGrip" },
    ],
  },
  {
    id: "api-tools",
    title: "Ferramentas para APIs",
    description: "Ferramentas para testar APIs REST e documentação.",
    options: [
      { id: "insomnia", name: "Insomnia", command: "winget install Kong.Insomnia" },
      { id: "postman", name: "Postman", command: "winget install Postman.Postman" },
      { id: "bruno", name: "Bruno", command: "winget install usebruno.bruno" },
    ],
  },
  {
    id: "build-tools",
    title: "Ferramentas de build",
    description: "Runtimes, JDKs e gerenciadores de pacotes.",
    options: [
      { id: "node", name: "Node.js LTS", command: "winget install OpenJS.NodeJS.LTS" },
      { id: "temurin-17", name: "JDK 17 (Temurin)", command: "winget install EclipseAdoptium.Temurin.17.JDK" },
      { id: "temurin-21", name: "JDK 21 (Temurin)", command: "winget install EclipseAdoptium.Temurin.21.JDK" },
      { id: "maven", name: "Maven", command: "winget install Apache.Maven" },
      { id: "gradle", name: "Gradle", command: "winget install Gradle.Gradle" },
    ],
  },
  {
    id: "containers",
    title: "Containers / virtualização",
    description: "Ambientes isolados e Linux no Windows.",
    options: [
      { id: "docker", name: "Docker Desktop", command: "winget install Docker.DockerDesktop" },
      { id: "wsl", name: "WSL 2", command: "winget install Microsoft.WSL" },
      { id: "podman", name: "Podman", command: "winget install RedHat.Podman" },
    ],
  },
  {
    id: "terminal-produtividade",
    title: "Terminal e produtividade",
    description: "Melhore sua experiência no terminal do Windows.",
    options: [
      { id: "windows-terminal", name: "Windows Terminal", command: "winget install Microsoft.WindowsTerminal" },
      { id: "oh-my-posh", name: "Oh My Posh", command: "winget install JanDeDobbeleer.OhMyPosh" },
      { id: "powertoys", name: "PowerToys", command: "winget install Microsoft.PowerToys" },
    ],
  },
  {
    id: "utilidades",
    title: "Utilitários e IA",
    description: "Outras ferramentas essenciais e assistentes.",
    options: [
      { id: "7zip", name: "7-Zip", command: "winget install 7zip.7zip" },
      { id: "everything", name: "Everything", command: "winget install voidtools.Everything" },
      { id: "github-copilot", name: "GitHub Copilot CLI", command: "winget install GitHub.Copilot" },
      { id: "chatgpt-desktop", name: "ChatGPT desktop", command: "winget install lencx.ChatGPT" },
      { id: "filezilla", name: "FileZilla", command: "winget install TimKosse.FileZilla.Client" },
      { id: "winscp", name: "WinSCP", command: "winget install WinSCP.WinSCP" },
    ],
  },
];
