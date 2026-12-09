import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { lerAcervoManual } from './acervo-manual.mjs';

const [fonte, produto, estagio] = process.argv.slice(2);
if (!fonte || !produto || !estagio) throw Error('Uso: node montar.mjs <fonte do release> <produto extraído> <estágio novo>');
const importar = relativo => import(pathToFileURL(resolve(fonte, relativo)).href);
const { validarCadastroManual, validarTamanhoCadastroManual } = await importar('_i.caminus/build/validar-cadastro-manual.ts');
const { distribuirShards } = await importar('_i.caminus/produto/src/distribuir-shards.ts');
const { validarArvorePublica, validarNamespaces } = await importar('_i.caminus/build/blindagem.ts');
const perfil = JSON.parse(await readFile(join(fonte, '_i.caminus/config/caminus.json'), 'utf8'));
validarNamespaces(perfil);
if (perfil.basePublica !== '/') throw Error('A demonstração exige um resolvedor montado na raiz.');
const registros = JSON.parse(await readFile('_i.acervo/banco/registros.json', 'utf8'));
const manuais = await lerAcervoManual('_i.acervo/manual', perfil, validarCadastroManual, validarTamanhoCadastroManual);
const destinos = new Set(manuais.map(item => item.destino));
if (registros.some(([, url]) => destinos.has(url))) throw Error('Destino já cadastrado na modalidade manual.');

const shards = distribuirShards(registros, perfil.dados, perfil.banco);
const arquivos = new Map(manuais.map(item => [item.relativo, item.bytes]));
for (const [nome, bytes] of shards) {
  if (arquivos.has(nome)) throw Error('O shard ocuparia um cadastro manual.');
  arquivos.set(nome, bytes);
}
await mkdir(estagio);
for (const nome of ['index.html', '404.html']) {
  await copyFile(join(produto, nome), join(estagio, nome));
}
for (const [nome, bytes] of arquivos) {
  const saida = join(estagio, nome);
  await mkdir(dirname(saida), { recursive: true });
  await writeFile(saida, bytes, {flag: 'wx'});
}
await validarArvorePublica(estagio, ['404.html', 'index.html', ...arquivos.keys()]);
console.log(manuais.length + ' manual(is), ' + registros.length + ' distribuído(s), ' + shards.size + ' shard(s).');
