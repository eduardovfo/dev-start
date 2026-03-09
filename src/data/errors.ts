import type { CommonError, ErrorCategory } from "@/types";

export const ERROR_CATEGORY_ORDER: ErrorCategory[] = [
  "winget",
  "path",
  "java",
  "node",
  "docker",
  "wsl",
  "git",
  "projeto",
  "geral",
];

export const ERROR_CATEGORY_LABELS: Record<ErrorCategory, string> = {
  path: "PATH / variáveis",
  winget: "Winget",
  java: "Java",
  node: "Node / npm",
  docker: "Docker",
  wsl: "WSL",
  git: "Git",
  projeto: "Projeto",
  geral: "Geral",
};

export const commonErrors: CommonError[] = [
  {
    id: "winget-not-found",
    title: "Winget não reconhecido",
    category: "winget",
    cause: "O Winget não está instalado ou não está no PATH. No Windows 10/11 ele vem com as Atualizações do Windows.",
    solutionSteps: [
      "Atualize o Windows (Configurações > Atualização e segurança).",
      "Instale o Pacote de Experiência do Desenvolvedor: winget vem junto.",
      "Reinicie o terminal e teste: winget --version.",
    ],
  },
  {
    id: "winget-package-not-found",
    title: "Pacote não encontrado no Winget",
    category: "winget",
    cause: "O ID do pacote pode estar errado ou o pacote não está disponível na sua região/versão do winget.",
    solutionSteps: [
      "Busque o pacote: winget search <nome>.",
      "Confira o ID exato na lista e use: winget install <ID>.",
      "Atualize o winget: em Configurações do Windows, verifique se há atualizações.",
    ],
  },
  {
    id: "node-not-found",
    title: "Node não reconhecido",
    category: "node",
    cause: "Node.js não está instalado ou não foi adicionado ao PATH.",
    solutionSteps: [
      "Instale com: winget install OpenJS.NodeJS.LTS.",
      "Feche e abra o terminal (ou reinicie o VS Code).",
      "Teste: node -v e npm -v.",
    ],
  },
  {
    id: "java-not-found",
    title: "Java não reconhecido",
    category: "java",
    cause: "JDK não está instalado ou não está no PATH.",
    solutionSteps: [
      "Instale o JDK: winget install EclipseAdoptium.Temurin.17.JDK.",
      "Reinicie o terminal.",
      "Confira: java -version e javac -version.",
    ],
  },
  {
    id: "docker-desktop-not-starting",
    title: "Docker Desktop não inicia",
    category: "docker",
    cause: "WSL 2 ou virtualização podem estar desativados; ou o serviço do Docker falhou.",
    solutionSteps: [
      "Ative a virtualização na BIOS (se estiver desativada).",
      "Instale/atualize o WSL: wsl --update.",
      "Reinicie o PC e abra o Docker Desktop de novo.",
      "Se persistir, desinstale e reinstale o Docker Desktop.",
    ],
  },
  {
    id: "port-in-use",
    title: "Porta já está em uso",
    category: "geral",
    cause: "Outra aplicação ou processo está usando a mesma porta (ex.: 3000, 8080).",
    solutionSteps: [
      "Identifique o processo: netstat -ano | findstr :3000 (troque 3000 pela porta).",
      "Encerre o processo no Gerenciador de Tarefas ou com: taskkill /PID <número> /F.",
      "Ou altere a porta na configuração do projeto (variável de ambiente ou arquivo de config).",
    ],
  },
  {
    id: "wsl-not-installed",
    title: "WSL não instalado corretamente",
    category: "wsl",
    cause: "WSL não foi instalado ou a distro padrão não está configurada.",
    solutionSteps: [
      "Instale o WSL: winget install Microsoft.WSL.",
      "Reinicie o PC se solicitado.",
      "Instale uma distro: wsl --install -d Ubuntu.",
      "Confira: wsl --status.",
    ],
  },
  {
    id: "git-not-found",
    title: "Git não reconhecido",
    category: "git",
    cause: "Git não está instalado ou não está no PATH.",
    solutionSteps: [
      "Instale: winget install Git.Git.",
      "Na instalação, marque a opção de adicionar ao PATH.",
      "Feche e abra o terminal e teste: git --version.",
    ],
  },
];
