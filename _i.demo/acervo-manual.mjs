import { lstat, readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

/** Descobre a árvore exclusiva da demo e aplica o perfil do mesmo release da 404. */
export async function lerAcervoManual(raiz, perfil, validarCadastroManual, validarTamanhoCadastroManual) {
  if (!(await lstat(raiz)).isDirectory()) throw Error('A raiz manual deve ser um diretório real.');
  const acervo = [];
  const destinos = new Map();
  async function visitar(relativo) {
    const pasta = join(raiz, relativo);
    for (const item of await readdir(pasta, { withFileTypes: true })) {
      const nome = relativo ? relativo + '/' + item.name : item.name;
      if (item.isSymbolicLink()) throw Error('Link simbólico no acervo manual: ' + nome);
      if (item.name === perfil.manual.arquivo) {
        if (!relativo || !item.isFile()) throw Error('Cadastro manual fora de uma pasta válida: ' + nome);
        const caminho = join(raiz, nome);
        validarTamanhoCadastroManual((await lstat(caminho)).size, perfil.dados.limiteBuildBytes, nome);
        const bytes = await readFile(caminho);
        const [, destino] = validarCadastroManual(nome, bytes, perfil);
        if (destinos.has(destino)) throw Error('Destino repetido entre ' + destinos.get(destino) + ' e ' + nome);
        destinos.set(destino, nome);
        acervo.push({ relativo: nome, destino, bytes });
      } else if (item.isDirectory()) {
        await visitar(nome);
      }
    }
  }
  await visitar('');
  return acervo;
}
