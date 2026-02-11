# Internacionalização (i18n) - POC

## 🎯 Visão Geral

POC de sistema i18n que traduz dados da API para múltiplos idiomas sem alterar o banco de dados.

### Características:
- Traduções em arquivos JSON por idioma
- Detecção via header `Accept-Language`
- Idiomas suportados: `pt-BR`, `en-US`, `es-ES`
- Campo `code` como chave estável
- Busca multilíngue performática

---

## 🏗️ Arquitetura

### Fluxo Básico
```
Request → Plugin i18n → Service → Repository → DB
    ↓         ↓            ↓
  Header   Extrai      Traduz
           idioma      resultado
```

### Estrutura
```
src/
├── locales/
│   ├── index.ts       # i18next + helpers
│   ├── pt-BR.json
│   ├── en-US.json
│   └── es-ES.json
├── plugins/
│   └── i18n.ts
└── modules/device/
    ├── service.ts
    ├── repository.ts
    └── translator.ts
```

---

## ⚙️ Setup

### 1. Instalar
```bash
npm install i18next
```

### 2. Registrar Plugin
```typescript
// server.ts
import i18nPlugin from './plugins/i18n.js';

fastify.register(i18nPlugin); // ANTES das rotas
fastify.register(deviceRoutes, {prefix: "/api/v1"});
```

### 3. Arquivos de Tradução
```json
// pt-BR.json
{
  "device": {
    "smartphone": "Smartphone",
    "tablet": "Tablet"
  },
  "deviceType": {
    "android": "Android",
    "ios": "iOS"
  }
}

// en-US.json
{
  "device": {
    "smartphone": "Smartphone",
    "tablet": "Tablet"
  },
  "deviceType": {
    "android": "Android",
    "ios": "iOS"
  }
}
```

---

## 🚀 Como Usar

### Traduzir Entidade
```typescript
// translator.ts
import { translate } from "@/locales";

export const translateDevice = (device: any) => {
  return {
    ...device,
    name: translate(`device.${device.code}`),
    description: translate(`description.${device.code}`),
    deviceType: device.deviceType ? {
      ...device.deviceType,
      name: translate(`deviceType.${device.deviceType.code}`)
    } : undefined
  };
};
```

### Busca Multilíngue (Performática)
```typescript
// locales/index.ts
export const findCodesByTranslation = (
  searchTerm: string,
  scope: string,
  lang?: string
): string[] => {
  const language = lang || setLocaleLanguage.getStore()?.lang || DEFAULT_LANGUAGE;
  const translations = i18n.getResourceBundle(language, 'translation');
  
  if (!translations || !translations[scope]) return [];
  
  const scopeTranslations = translations[scope];
  const searchLower = searchTerm.toLocaleLowerCase(language);
  const matchingCodes: string[] = [];
  
  for (const [code, translatedValue] of Object.entries(scopeTranslations)) {
    if (typeof translatedValue === 'string') {
      const valueLower = translatedValue.toLocaleLowerCase(language);
      if (valueLower.includes(searchLower)) {
        matchingCodes.push(code);
      }
    }
  }
  
  return matchingCodes;
};

// service.ts
static async searchByName(searchTerm: string) {
  if (!searchTerm?.trim()) {
    const all = await DeviceRepository.findAll();
    return all.map(d => translateDevice(d));
  }

  // 1. Buscar codes no JSON de tradução
  const codes = findCodesByTranslation(searchTerm, 'device');
  if (codes.length === 0) return [];

  // 2. Query apenas os codes encontrados
  const devices = await DeviceRepository.findByCodes(codes);
  
  // 3. Traduzir apenas resultados
  return devices.map(d => translateDevice(d));
}

// repository.ts
static async findByCodes(codes: string[]) {
  return await prisma.device.findMany({
    where: { code: { in: codes } },
    orderBy: { id: "asc" },
    include: { deviceType: true }
  });
}
```

### Exemplo Request
```bash
# Português
curl -H "Accept-Language: pt-BR" http://localhost:9001/api/v1/devices

# Inglês
curl -H "Accept-Language: en-US" http://localhost:9001/api/v1/devices

# Busca
curl -H "Accept-Language: en-US" \
     "http://localhost:9001/api/v1/devices/search?term=Smart"
```

---

## 🎯 Decisões Arquiteturais

### Por que campo `code`?
- Nomes complexos variam entre idiomas
- `code` é chave estável (kebab-case, descritivo)
- Exemplo: `"acionador-manual-ip67-branco"`

### Por que AsyncLocalStorage?
- Evita passar `lang` em cada função
- Contexto isolado por request
- Código mais limpo

### Por que busca via JSON → WHERE IN?
**Fluxo otimizado:**
1. Busca termo no JSON de tradução → retorna `codes`
2. Query: `WHERE code IN (codes)` → busca apenas necessário
3. Traduz apenas resultados encontrados

**Performance:**
- ✅ Query focada (não busca tudo)
- ✅ Traduz apenas ~10 devices ao invés de 1000
- ✅ ~20-50ms vs ~100-150ms da abordagem anterior

---

## ⚠️ Limitações

### 1. Busca apenas em `device.name`
- Não busca em `description` ou outros campos
- Evolução futura: adicionar múltiplos escopos

### 2. Traduções faltantes
- Se chave não existe, i18next retorna a própria chave
- Sempre adicionar traduções para todos idiomas

### 3. Idiomas estáticos
- Definidos em código
- Para adicionar: criar JSON + importar + reiniciar server

---

## ➕ Como Adicionar

### Novo Idioma
1. Criar `src/locales/fr-FR.json`
2. Adicionar em `SUPPORTED_LANGUAGES`
3. Importar em `src/locales/index.ts`
4. Reiniciar servidor

### Nova Entidade
1. Garantir campo `code` no modelo Prisma
2. Adicionar traduções nos JSONs
3. Criar função `translateEntity()`
4. Usar no Service

---

## 🚀 Roadmap Futuro

- Cache Redis para traduções
- Camada Presenter separada
- Busca em múltiplos campos (description, etc)
- Traduções dinâmicas do banco
- Validação CI/CD de traduções

---

## 📝 Teste a POC

Para testar, clone o projeto e execute:

```bash
npm install
npm run dev

# Testar em português
curl -H "Accept-Language: pt-BR" http://localhost:9001/api/v1/devices

# Testar em inglês
curl -H "Accept-Language: en-US" http://localhost:9001/api/v1/devices

# Testar busca
curl -H "Accept-Language: en-US" \
     "http://localhost:9001/api/v1/devices/search?term=Smart"

# Documentação
http://localhost:9001/docs
```

## 🚀 Iniciando o projeto

### 1. Configurando o Banco de Dados

**Opção 1: MySQL local**

1. Abra o **MySQL Workbench**.
2. Execute o comando para criar o banco de dados:

```sql
CREATE DATABASE translate_i18n;
```

**Opção 2: MySQL via Docker**

1. Execute o comando abaixo no terminal para iniciar o container:

```bash
docker compose up -d
```

### 2. Configuração das Tabelas

1. Execute a migração das tabelas com o Prisma:

```bash
npx prisma migrate reset
```

2. Popule as tabelas com os dados iniciais executando o script:

```bash
seed.sql;
```

### 3. Iniciando o Servidor

Inicie o servidor Node.js:

```bash
npm run start
```

---

**POC Version:** 1.0.0  
**Data:** Fevereiro 2026