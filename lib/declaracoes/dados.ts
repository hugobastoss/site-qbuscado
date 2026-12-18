import { formatarCep, formatarCnpj, formatarTelefone } from "@/lib/formatters";
import type { DadosEmpresa, Logo, Porte } from "@/lib/declaracoes/tipos";
import type { Empresa } from "@/types/cnpj";

/**
 * Estado inicial, cadastro da Receita -> formulário, e o que fica salvo no
 * aparelho (só quando a pessoa marca "Lembrar neste aparelho").
 */

export const CHAVE_STORAGE = "qbuscado-declaracoes";

export const EMPRESA_VAZIA: DadosEmpresa = {
  razaoSocial: "",
  cnpj: "",
  porte: "",
  endereco: "",
  cidade: "",
  uf: "",
  telefone: "",
  email: "",
  representante: { nome: "", cpf: "", rg: "", cargo: "" },
  credenciado: { nome: "", cpf: "", rg: "", cargo: "" },
};

export function porteDaReceita(empresa: Empresa): Porte {
  if (empresa.mei?.optante) return "MEI";
  const porte = (empresa.porte ?? "").toUpperCase();
  if (porte.includes("MICRO")) return "ME";
  if (porte.includes("PEQUENO")) return "EPP";
  if (porte) return "DEMAIS";
  return "";
}

/** Opção do modelo "regime tributário" que corresponde ao cadastro, ou null. */
export function regimeDaReceita(empresa: Empresa): number | null {
  if (empresa.simples?.optante || empresa.mei?.optante) return 0;
  const forma = (empresa.regimeTributario?.forma ?? "").toUpperCase();
  if (forma.includes("PRESUMIDO")) return 1;
  if (forma.includes("REAL")) return 2;
  return null;
}

/** Preenche o formulário com o cadastro da Receita, sem apagar quem assina. */
export function empresaDaReceita(atual: DadosEmpresa, empresa: Empresa): DadosEmpresa {
  const endereco = [empresa.endereco, empresa.bairro, empresa.cep && `CEP ${formatarCep(empresa.cep)}`]
    .filter(Boolean)
    .join(", ");
  return {
    ...atual,
    razaoSocial: empresa.razaoSocial,
    cnpj: formatarCnpj(empresa.cnpj) ?? empresa.cnpj,
    porte: porteDaReceita(empresa),
    endereco,
    cidade: empresa.municipio ?? "",
    uf: empresa.uf ?? "",
    telefone: formatarTelefone(empresa.telefones[0]) ?? "",
    email: (empresa.email ?? "").toLowerCase(),
  };
}

export interface DadosSalvos {
  empresa: DadosEmpresa;
  logo: Logo | null;
  timbrado: boolean;
}

export function lerDadosSalvos(): DadosSalvos | null {
  try {
    const bruto = localStorage.getItem(CHAVE_STORAGE);
    if (!bruto) return null;
    const salvo = JSON.parse(bruto) as Partial<DadosSalvos>;
    if (!salvo.empresa) return null;
    return {
      // Junta com o vazio para aceitar dados salvos por uma versão anterior.
      empresa: {
        ...EMPRESA_VAZIA,
        ...salvo.empresa,
        representante: { ...EMPRESA_VAZIA.representante, ...salvo.empresa.representante },
        credenciado: { ...EMPRESA_VAZIA.credenciado, ...salvo.empresa.credenciado },
      },
      logo: salvo.logo ?? null,
      timbrado: salvo.timbrado ?? false,
    };
  } catch {
    return null;
  }
}

export function salvarDados(dados: DadosSalvos) {
  try {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(dados));
  } catch {
    // Sem espaço ou em navegação privada: segue sem salvar.
  }
}

export function apagarDadosSalvos() {
  try {
    localStorage.removeItem(CHAVE_STORAGE);
  } catch {
    // nada a fazer
  }
}

/**
 * Lê a imagem do logotipo e reduz para no máximo 600 × 240 px, em PNG.
 * Fica pequena o bastante para guardar no aparelho e para o Word.
 */
export function prepararLogo(arquivo: File): Promise<Logo> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(arquivo);
    const imagem = new Image();
    imagem.onload = () => {
      URL.revokeObjectURL(url);
      const escala = Math.min(1, 600 / imagem.naturalWidth, 240 / imagem.naturalHeight);
      const largura = Math.max(1, Math.round(imagem.naturalWidth * escala));
      const altura = Math.max(1, Math.round(imagem.naturalHeight * escala));
      const canvas = document.createElement("canvas");
      canvas.width = largura;
      canvas.height = altura;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("canvas"));
        return;
      }
      ctx.drawImage(imagem, 0, 0, largura, altura);
      resolve({ dataUrl: canvas.toDataURL("image/png"), largura, altura });
    };
    imagem.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("imagem"));
    };
    imagem.src = url;
  });
}

/** "2026-12-18" de hoje, no fuso do aparelho. */
export function hojeIso(): string {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
}
