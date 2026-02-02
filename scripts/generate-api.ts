#!/usr/bin/env npx tsx

/**
 * API Code Generator from Swagger/OpenAPI Specification
 *
 * Usage:
 *   npx tsx scripts/generate-api.ts <swagger-url>
 *   yarn generate:api <swagger-url>
 *
 * Example:
 *   npx tsx scripts/generate-api.ts https://petstore.swagger.io/v2/swagger.json
 */

import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Types for OpenAPI spec
interface OpenAPISpec {
  openapi?: string;
  swagger?: string;
  info: { title: string; version: string };
  paths: Record<string, PathItem>;
  components?: { schemas?: Record<string, Schema> };
  definitions?: Record<string, Schema>;
}

interface PathItem {
  get?: Operation;
  post?: Operation;
  put?: Operation;
  patch?: Operation;
  delete?: Operation;
  parameters?: Parameter[];
}

interface Operation {
  operationId?: string;
  summary?: string;
  description?: string;
  tags?: string[];
  parameters?: Parameter[];
  requestBody?: RequestBody;
  responses: Record<string, Response>;
}

interface Parameter {
  name: string;
  in: 'query' | 'path' | 'header' | 'body';
  required?: boolean;
  schema?: Schema;
  type?: string;
}

interface RequestBody {
  content?: Record<string, { schema: Schema }>;
  schema?: Schema;
  required?: boolean;
}

interface Response {
  description: string;
  content?: Record<string, { schema: Schema }>;
  schema?: Schema;
}

interface Schema {
  type?: string;
  format?: string;
  properties?: Record<string, Schema>;
  items?: Schema;
  $ref?: string;
  required?: string[];
  enum?: string[];
  allOf?: Schema[];
  oneOf?: Schema[];
  anyOf?: Schema[];
  description?: string;
  nullable?: boolean;
  additionalProperties?: Schema | boolean;
}

interface GeneratedEndpoint {
  name: string;
  method: string;
  path: string;
  tag: string;
  summary: string;
  requestType: string | null;
  responseType: string;
  pathParams: { name: string; type: string }[];
  queryParams: { name: string; type: string; required: boolean }[];
  hasBody: boolean;
}

// Track all model names for imports
let modelNames: Set<string> = new Set();

// Utility functions
function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function camelCase(str: string): string {
  return str
    .replace(/[-_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : ''))
    .replace(/^(.)/, (c) => c.toLowerCase());
}

function pascalCase(str: string): string {
  const result = str
    .replace(/[-_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : ''))
    .replace(/^(.)/, (c) => c.toUpperCase());
  return result;
}

function kebabCase(str: string): string {
  return str
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    // Remove any non-alphanumeric characters except hyphens
    .replace(/[^a-zA-Z0-9-]/g, '-')
    .replace(/--+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase();
}

function sanitizeTypeName(name: string): string {
  // Remove any non-alphanumeric characters, convert to PascalCase
  const cleaned = name.replace(/[^a-zA-Z0-9]/g, '_').replace(/_+/g, '_');
  return pascalCase(cleaned);
}

function resolveRef(ref: string): string {
  const parts = ref.split('/');
  return parts[parts.length - 1];
}

function mapType(schema: Schema | undefined, spec: OpenAPISpec, depth = 0): string {
  if (!schema) return 'unknown';
  if (depth > 10) return 'unknown'; // Prevent infinite recursion

  if (schema.$ref) {
    const refName = resolveRef(schema.$ref);
    const typeName = sanitizeTypeName(refName);
    modelNames.add(typeName);
    return typeName;
  }

  if (schema.allOf) {
    const types = schema.allOf.map((s) => mapType(s, spec, depth + 1));
    return types.filter(t => t !== 'unknown').join(' & ') || 'unknown';
  }

  if (schema.oneOf || schema.anyOf) {
    const schemas = schema.oneOf || schema.anyOf;
    const types = schemas!.map((s) => mapType(s, spec, depth + 1));
    return types.filter(t => t !== 'unknown').join(' | ') || 'unknown';
  }

  if (schema.enum) {
    return schema.enum.map((e) => `'${e}'`).join(' | ');
  }

  switch (schema.type) {
    case 'string':
      return 'string';
    case 'integer':
    case 'number':
      return 'number';
    case 'boolean':
      return 'boolean';
    case 'array':
      const itemType = mapType(schema.items, spec, depth + 1);
      return `${itemType}[]`;
    case 'object':
      if (schema.additionalProperties) {
        if (typeof schema.additionalProperties === 'boolean') {
          return 'Record<string, unknown>';
        }
        const valueType = mapType(schema.additionalProperties, spec, depth + 1);
        return `Record<string, ${valueType}>`;
      }
      if (schema.properties) {
        const props = Object.entries(schema.properties)
          .map(([key, value]) => {
            const optional = !schema.required?.includes(key) ? '?' : '';
            const propType = mapType(value, spec, depth + 1);
            return `${key}${optional}: ${propType}`;
          })
          .join('; ');
        return `{ ${props} }`;
      }
      return 'Record<string, unknown>';
    default:
      return 'unknown';
  }
}

interface GeneratedModel {
  content: string;
  referencedTypes: Set<string>;
}

function generateInterface(name: string, schema: Schema, spec: OpenAPISpec): GeneratedModel {
  const typeName = sanitizeTypeName(name);
  const referencedTypes = new Set<string>();

  // Helper to collect referenced types from a type string
  const collectRefs = (typeStr: string) => {
    const matches = typeStr.match(/[A-Z][a-zA-Z0-9_]*/g);
    matches?.forEach(m => {
      if (m !== typeName) referencedTypes.add(m);
    });
  };

  if (schema.$ref) {
    const refName = resolveRef(schema.$ref);
    const refTypeName = sanitizeTypeName(refName);
    referencedTypes.add(refTypeName);
    return {
      content: `export type ${typeName} = ${refTypeName};\n`,
      referencedTypes
    };
  }

  if (schema.allOf) {
    const types = schema.allOf.map((s) => {
      if (s.$ref) {
        const refType = sanitizeTypeName(resolveRef(s.$ref));
        referencedTypes.add(refType);
        return refType;
      }
      const t = mapType(s, spec);
      collectRefs(t);
      return t;
    });
    return {
      content: `export type ${typeName} = ${types.join(' & ')};\n`,
      referencedTypes
    };
  }

  if (schema.enum) {
    const enumValues = schema.enum.map((e) => `'${e}'`).join(' | ');
    return {
      content: `export type ${typeName} = ${enumValues};\n`,
      referencedTypes
    };
  }

  if (!schema.properties && schema.type !== 'object') {
    const type = mapType(schema, spec);
    collectRefs(type);
    return {
      content: `export type ${typeName} = ${type};\n`,
      referencedTypes
    };
  }

  const properties = Object.entries(schema.properties || {})
    .map(([propName, propSchema]) => {
      const optional = !schema.required?.includes(propName) ? '?' : '';
      const type = mapType(propSchema, spec);
      collectRefs(type);
      const description = propSchema.description
        ? `  /** ${propSchema.description.replace(/\n/g, ' ')} */\n`
        : '';
      return `${description}  ${propName}${optional}: ${type};`;
    })
    .join('\n');

  if (!properties) {
    return {
      content: `export type ${typeName} = Record<string, unknown>;\n`,
      referencedTypes
    };
  }

  return {
    content: `export interface ${typeName} {\n${properties}\n}\n`,
    referencedTypes
  };
}

function getOperationName(method: string, path: string, operation: Operation): string {
  if (operation.operationId) {
    return camelCase(operation.operationId.replace(/[^a-zA-Z0-9]/g, '_'));
  }

  const pathParts = path
    .split('/')
    .filter((p) => p && !p.startsWith('{'))
    .map(pascalCase);

  return camelCase(`${method}${pathParts.join('')}`);
}

function parseEndpoints(spec: OpenAPISpec): GeneratedEndpoint[] {
  const endpoints: GeneratedEndpoint[] = [];

  for (const [pathUrl, pathItem] of Object.entries(spec.paths)) {
    const methods = ['get', 'post', 'put', 'patch', 'delete'] as const;

    for (const method of methods) {
      const operation = pathItem[method];
      if (!operation) continue;

      const name = getOperationName(method, pathUrl, operation);
      const tag = operation.tags?.[0] || 'default';

      // Parse path parameters
      const pathParams: { name: string; type: string }[] = [];
      const allParams = [...(pathItem.parameters || []), ...(operation.parameters || [])];

      for (const param of allParams) {
        if (param.in === 'path') {
          pathParams.push({
            name: param.name,
            type: mapType(param.schema || { type: param.type }, spec),
          });
        }
      }

      // Parse query parameters
      const queryParams: { name: string; type: string; required: boolean }[] = [];
      for (const param of allParams) {
        if (param.in === 'query') {
          queryParams.push({
            name: param.name,
            type: mapType(param.schema || { type: param.type }, spec),
            required: param.required || false,
          });
        }
      }

      // Parse request body
      let requestType: string | null = null;
      let hasBody = false;

      if (operation.requestBody) {
        hasBody = true;
        const content = operation.requestBody.content;
        const schema = content?.['application/json']?.schema
          || content?.['*/*']?.schema
          || operation.requestBody.schema;
        if (schema) {
          requestType = mapType(schema, spec);
        }
      }

      // Check for body parameter (Swagger 2.0)
      const bodyParam = allParams.find((p) => p.in === 'body');
      if (bodyParam && bodyParam.schema) {
        hasBody = true;
        requestType = mapType(bodyParam.schema, spec);
      }

      // Parse response
      const successResponse = operation.responses['200'] || operation.responses['201'] || operation.responses['default'];
      let responseType = 'void';

      if (successResponse) {
        const content = successResponse.content;
        const schema = content?.['application/json']?.schema
          || content?.['*/*']?.schema
          || successResponse.schema;
        if (schema) {
          responseType = mapType(schema, spec);
        }
      }

      endpoints.push({
        name,
        method,
        path: pathUrl,
        tag,
        summary: operation.summary || operation.description || '',
        requestType,
        responseType,
        pathParams,
        queryParams,
        hasBody,
      });
    }
  }

  return endpoints;
}

interface ModelFile {
  content: string;
  referencedTypes: Set<string>;
  typeName: string;
  category: 'request' | 'response' | 'model';
}

interface CategorizedModels {
  requests: Map<string, ModelFile>;
  responses: Map<string, ModelFile>;
  models: Map<string, ModelFile>;
  typeToFileInfo: Map<string, { fileName: string; category: 'request' | 'response' | 'model' }>;
}

function categorizeType(typeName: string): 'request' | 'response' | 'model' {
  if (typeName.endsWith('Request')) {
    return 'request';
  } else if (typeName.endsWith('Response')) {
    return 'response';
  }
  return 'model';
}

function getCategoryFolder(category: 'request' | 'response' | 'model'): string {
  switch (category) {
    case 'request': return 'requests';
    case 'response': return 'responses';
    case 'model': return 'models';
  }
}

function getFileName(typeName: string, category: 'request' | 'response' | 'model'): string {
  let baseName = kebabCase(typeName);

  // Remove redundant suffix since folder already indicates the type
  if (category === 'request' && baseName.endsWith('-request')) {
    baseName = baseName.slice(0, -8); // Remove '-request'
  } else if (category === 'response' && baseName.endsWith('-response')) {
    baseName = baseName.slice(0, -9); // Remove '-response'
  }

  return baseName;
}

function generateModels(spec: OpenAPISpec): CategorizedModels {
  const allModels = new Map<string, ModelFile>();
  const schemas = spec.components?.schemas || spec.definitions || {};

  // First pass: generate all models without imports and categorize them
  for (const [name, schema] of Object.entries(schemas)) {
    const { content, referencedTypes } = generateInterface(name, schema, spec);
    const typeName = sanitizeTypeName(name);
    const category = categorizeType(typeName);
    const fileName = getFileName(typeName, category);
    allModels.set(typeName, { content, referencedTypes, typeName, category });
  }

  // Create a map of type name to file info for import resolution
  const typeToFileInfo = new Map<string, { fileName: string; category: 'request' | 'response' | 'model' }>();
  for (const [typeName, model] of allModels) {
    const fileName = getFileName(model.typeName, model.category);
    typeToFileInfo.set(model.typeName, { fileName, category: model.category });
  }

  // Second pass: add imports with correct relative paths
  const requests = new Map<string, ModelFile>();
  const responses = new Map<string, ModelFile>();
  const models = new Map<string, ModelFile>();

  for (const [typeName, model] of allModels) {
    const fileName = getFileName(model.typeName, model.category);
    const validRefs = Array.from(model.referencedTypes).filter(t => typeToFileInfo.has(t));

    let finalContent = model.content;
    if (validRefs.length > 0) {
      const imports = validRefs
        .sort()
        .map(t => {
          const refInfo = typeToFileInfo.get(t)!;
          const refFolder = getCategoryFolder(refInfo.category);
          const currentFolder = getCategoryFolder(model.category);

          // Calculate relative path
          let relativePath: string;
          if (refFolder === currentFolder) {
            relativePath = `./${refInfo.fileName}`;
          } else {
            relativePath = `../${refFolder}/${refInfo.fileName}`;
          }

          // Add suffix based on category
          const suffix = refInfo.category === 'request' ? '.request' :
                        refInfo.category === 'response' ? '.response' : '.model';
          return `import type { ${t} } from '${relativePath}${suffix}';`;
        })
        .join('\n');
      finalContent = imports + '\n\n' + model.content;
    }

    const updatedModel = { ...model, content: finalContent };

    switch (model.category) {
      case 'request':
        requests.set(fileName, updatedModel);
        break;
      case 'response':
        responses.set(fileName, updatedModel);
        break;
      case 'model':
        models.set(fileName, updatedModel);
        break;
    }
  }

  return { requests, responses, models, typeToFileInfo };
}

function generateServiceFile(
  tag: string,
  endpoints: GeneratedEndpoint[],
  typeToFileInfo: Map<string, { fileName: string; category: 'request' | 'response' | 'model' }>
): string {
  const usedTypes = new Set<string>();

  // Track which hooks are actually used
  const hasQueries = endpoints.some(e => e.method === 'get');
  const hasMutations = endpoints.some(e => e.method !== 'get');

  // Collect all used types - only for non-DELETE endpoints with body
  for (const endpoint of endpoints) {
    // Only include request type if it's not a DELETE (DELETE shouldn't have body)
    if (endpoint.requestType && endpoint.method !== 'delete') {
      const matches = endpoint.requestType.match(/[A-Z][a-zA-Z0-9_]*/g);
      matches?.forEach(m => {
        if (typeToFileInfo.has(m)) usedTypes.add(m);
      });
    }
    if (endpoint.responseType && endpoint.responseType !== 'void') {
      const matches = endpoint.responseType.match(/[A-Z][a-zA-Z0-9_]*/g);
      matches?.forEach(m => {
        if (typeToFileInfo.has(m)) usedTypes.add(m);
      });
    }
  }

  // Build imports based on what's actually used
  const queryImports: string[] = [];
  if (hasQueries) queryImports.push('useQuery');
  if (hasMutations) queryImports.push('useMutation', 'useQueryClient');

  // Group imports by category
  const requestTypes: string[] = [];
  const responseTypes: string[] = [];
  const modelTypes: string[] = [];

  for (const typeName of Array.from(usedTypes).sort()) {
    const info = typeToFileInfo.get(typeName);
    if (info) {
      switch (info.category) {
        case 'request':
          requestTypes.push(typeName);
          break;
        case 'response':
          responseTypes.push(typeName);
          break;
        case 'model':
          modelTypes.push(typeName);
          break;
      }
    }
  }

  const importStatements: string[] = [];
  if (requestTypes.length > 0) {
    importStatements.push(`import type { ${requestTypes.join(', ')} } from '@/types/requests';`);
  }
  if (responseTypes.length > 0) {
    importStatements.push(`import type { ${responseTypes.join(', ')} } from '@/types/responses';`);
  }
  if (modelTypes.length > 0) {
    importStatements.push(`import type { ${modelTypes.join(', ')} } from '@/types/models';`);
  }
  const importBlock = importStatements.length > 0 ? importStatements.join('\n') + '\n' : '';

  const hooks = endpoints.map((endpoint) => {
    const hookName = endpoint.method === 'get'
      ? `use${pascalCase(endpoint.name)}`
      : `use${pascalCase(endpoint.name)}Mutation`;

    const pathWithParams = endpoint.path.replace(/{(\w+)}/g, '${params.$1}');
    const hasPathParams = endpoint.pathParams.length > 0;
    const hasQueryParams = endpoint.queryParams.length > 0;

    // Build params interface - don't include body for DELETE requests
    const paramParts: string[] = [];

    if (hasPathParams) {
      endpoint.pathParams.forEach((p) => {
        paramParts.push(`${p.name}: ${p.type}`);
      });
    }

    if (hasQueryParams) {
      endpoint.queryParams.forEach((p) => {
        paramParts.push(`${p.name}${p.required ? '' : '?'}: ${p.type}`);
      });
    }

    // Only add body for non-DELETE methods
    if (endpoint.hasBody && endpoint.requestType && endpoint.method !== 'delete') {
      paramParts.push(`body: ${endpoint.requestType}`);
    }

    const hasParams = paramParts.length > 0;
    const paramsType = hasParams ? `{ ${paramParts.join('; ')} }` : '';

    const comment = endpoint.summary ? `/** ${endpoint.summary.replace(/\n/g, ' ')} */\n` : '';

    if (endpoint.method === 'get') {
      // Query hook
      const queryKeyParts = [`'${kebabCase(tag)}'`, `'${endpoint.name}'`];
      if (hasParams) {
        queryKeyParts.push('params');
      }

      const fnParams = hasParams ? `params: ${paramsType}` : '';

      let queryParamsStr = '';
      if (hasQueryParams) {
        const queryParamNames = endpoint.queryParams.map(p => p.name);
        queryParamsStr = `, { params: { ${queryParamNames.map(n => `${n}: params.${n}`).join(', ')} } }`;
      }

      const returnType = endpoint.responseType !== 'void' ? `<${endpoint.responseType}>` : '';

      return `${comment}export function ${hookName}(${fnParams}) {
  return useQuery({
    queryKey: [${queryKeyParts.join(', ')}],
    queryFn: async () => {
      const { data } = await api.get${returnType}(\`${pathWithParams}\`${queryParamsStr});
      return data;
    },
  });
}`;
    } else {
      // Mutation hook
      const fnParams = hasParams ? `params: ${paramsType}` : '';
      // DELETE doesn't take a body in axios
      const bodyArg = endpoint.hasBody && endpoint.method !== 'delete' ? ', params.body' : '';

      let queryParamsStr = '';
      if (hasQueryParams) {
        const queryParamNames = endpoint.queryParams.map(p => p.name);
        queryParamsStr = `, { params: { ${queryParamNames.map(n => `${n}: params.${n}`).join(', ')} } }`;
      }

      const returnType = endpoint.responseType !== 'void' ? `<${endpoint.responseType}>` : '';

      return `${comment}export function ${hookName}() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (${fnParams}) => {
      const { data } = await api.${endpoint.method}${returnType}(\`${pathWithParams}\`${bodyArg}${queryParamsStr});
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['${kebabCase(tag)}'] });
    },
  });
}`;
    }
  });

  return `import { ${queryImports.join(', ')} } from '@tanstack/react-query';
import { api } from './api.service';
${importBlock}
${hooks.join('\n\n')}
`;
}

function generateQueryKeys(tags: string[]): string {
  const keys = tags.map((tag) => {
    const name = camelCase(tag);
    const kebab = kebabCase(tag);
    return `  ${name}: ['${kebab}'] as const,`;
  });

  return `export const queryKeys = {
${keys.join('\n')}
} as const;
`;
}

async function findSpecUrl(baseUrl: string): Promise<string> {
  const url = new URL(baseUrl);
  const basePath = url.origin + url.pathname.replace(/\/swagger-ui.*$/, '').replace(/\/$/, '');

  const commonPaths = [
    '/v3/api-docs',
    '/v2/api-docs',
    '/api-docs',
    '/swagger.json',
    '/openapi.json',
    '/swagger/v1/swagger.json',
    '/api/swagger.json',
    '/docs/swagger.json',
  ];

  console.log('Searching for OpenAPI spec...');

  for (const specPath of commonPaths) {
    const specUrl = basePath + specPath;
    try {
      console.log(`  Trying: ${specUrl}`);
      const response = await fetch(specUrl);
      if (response.ok) {
        const contentType = response.headers.get('content-type') || '';
        if (contentType.includes('json')) {
          const text = await response.text();
          const json = JSON.parse(text);
          if (json.openapi || json.swagger || json.paths) {
            console.log(`  Found spec at: ${specUrl}`);
            return specUrl;
          }
        }
      }
    } catch {
      // Continue to next path
    }
  }

  throw new Error(
    'Could not find OpenAPI spec. Please provide the direct URL to the JSON spec.\n' +
    'Common formats:\n' +
    '  - https://api.example.com/v3/api-docs\n' +
    '  - https://api.example.com/swagger.json'
  );
}

async function fetchSpec(inputUrl: string): Promise<OpenAPISpec> {
  console.log(`Fetching: ${inputUrl}`);

  const response = await fetch(inputUrl);
  if (!response.ok) {
    throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`);
  }

  const contentType = response.headers.get('content-type') || '';
  const text = await response.text();

  if (contentType.includes('html') || text.trim().startsWith('<!') || text.trim().startsWith('<html')) {
    console.log('Detected Swagger UI HTML page, searching for spec URL...');

    const specUrlMatch = text.match(/url:\s*["']([^"']+)["']/);
    if (specUrlMatch) {
      const specPath = specUrlMatch[1];
      const url = new URL(inputUrl);
      const specUrl = specPath.startsWith('http') ? specPath : url.origin + specPath;
      console.log(`Found spec URL in HTML: ${specUrl}`);
      return fetchSpec(specUrl);
    }

    const specUrl = await findSpecUrl(inputUrl);
    return fetchSpec(specUrl);
  }

  try {
    const spec = JSON.parse(text) as OpenAPISpec;
    if (!spec.paths) {
      throw new Error('Invalid OpenAPI spec: missing "paths" property');
    }
    return spec;
  } catch (e) {
    if (e instanceof SyntaxError) {
      throw new Error('Response is not valid JSON.');
    }
    throw e;
  }
}

async function main() {
  const swaggerUrl = process.argv[2];

  if (!swaggerUrl) {
    console.error('Usage: npx tsx scripts/generate-api.ts <swagger-url>');
    console.error('');
    console.error('Examples:');
    console.error('  npx tsx scripts/generate-api.ts https://petstore.swagger.io/v2/swagger.json');
    console.error('  npx tsx scripts/generate-api.ts https://api.example.com/v3/api-docs');
    process.exit(1);
  }

  try {
    // Reset model names tracker
    modelNames = new Set();

    const spec = await fetchSpec(swaggerUrl);
    console.log(`\nParsed API: ${spec.info.title} v${spec.info.version}`);

    const srcDir = path.resolve(__dirname, '../src');
    const typesDir = path.join(srcDir, 'types');
    const servicesDir = path.join(srcDir, 'services');
    const requestsDir = path.join(typesDir, 'requests');
    const responsesDir = path.join(typesDir, 'responses');
    const modelsDir = path.join(typesDir, 'models');

    // Ensure directories exist
    [requestsDir, responsesDir, modelsDir, servicesDir].forEach(dir => {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
    });

    // Generate models categorized by type
    console.log('\nGenerating types...');
    const { requests, responses, models, typeToFileInfo } = generateModels(spec);

    // Write request files
    console.log('\n  Requests:');
    for (const [fileName, model] of requests) {
      const filePath = path.join(requestsDir, `${fileName}.request.ts`);
      fs.writeFileSync(filePath, model.content);
      console.log(`    Created: src/types/requests/${fileName}.request.ts`);
    }

    // Write response files
    console.log('\n  Responses:');
    for (const [fileName, model] of responses) {
      const filePath = path.join(responsesDir, `${fileName}.response.ts`);
      fs.writeFileSync(filePath, model.content);
      console.log(`    Created: src/types/responses/${fileName}.response.ts`);
    }

    // Write model files
    console.log('\n  Models:');
    for (const [fileName, model] of models) {
      const filePath = path.join(modelsDir, `${fileName}.model.ts`);
      fs.writeFileSync(filePath, model.content);
      console.log(`    Created: src/types/models/${fileName}.model.ts`);
    }

    // Update index files
    const requestExports = Array.from(requests.keys())
      .sort()
      .map((name) => `export * from './${name}.request';`)
      .join('\n');
    fs.writeFileSync(path.join(requestsDir, 'index.ts'), requestExports + '\n');

    const responseExports = Array.from(responses.keys())
      .sort()
      .map((name) => `export * from './${name}.response';`)
      .join('\n');
    fs.writeFileSync(path.join(responsesDir, 'index.ts'), responseExports + '\n');

    const modelExports = Array.from(models.keys())
      .sort()
      .map((name) => `export * from './${name}.model';`)
      .join('\n');
    fs.writeFileSync(path.join(modelsDir, 'index.ts'), modelExports + '\n');

    // Parse endpoints and group by tag
    const endpoints = parseEndpoints(spec);
    const endpointsByTag = new Map<string, GeneratedEndpoint[]>();

    for (const endpoint of endpoints) {
      const tag = endpoint.tag;
      if (!endpointsByTag.has(tag)) {
        endpointsByTag.set(tag, []);
      }
      endpointsByTag.get(tag)!.push(endpoint);
    }

    // Generate service files
    console.log('\nGenerating services...');
    for (const [tag, tagEndpoints] of endpointsByTag) {
      const content = generateServiceFile(tag, tagEndpoints, typeToFileInfo);
      const fileName = `${kebabCase(tag)}.service.ts`;
      fs.writeFileSync(path.join(servicesDir, fileName), content);
      console.log(`  Created: src/services/${fileName}`);
    }

    // Generate query keys
    const queryKeysContent = generateQueryKeys(Array.from(endpointsByTag.keys()));
    fs.writeFileSync(path.join(servicesDir, 'query-keys.ts'), queryKeysContent);
    console.log('  Created: src/services/query-keys.ts');

    console.log('\n✓ Generation complete!');
    console.log(`  ${requests.size} requests`);
    console.log(`  ${responses.size} responses`);
    console.log(`  ${models.size} models`);
    console.log(`  ${endpoints.length} endpoints`);
    console.log(`  ${endpointsByTag.size} services`);

  } catch (error) {
    console.error('Error:', error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

main();
