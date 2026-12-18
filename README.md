# Demonstração do Caminus

A demonstração publica os dados persistentes deste repositório, com o resolvedor do [release estável do Caminus](https://github.com/CaminusURI/Caminus/releases/latest). Abra [git](https://d.caminus.jcem.pro/git/) para testar um cadastro manual e [~A](https://d.caminus.jcem.pro/~A) para testar o banco distribuído.

| Origem no checkout | Projeção no domínio |
| --- | --- |
| `_i.acervo/manual/git/data.json` | `/git/data.json`, com os mesmos bytes. |
| `_i.acervo/banco/registros.json` | Um shard com o par de código e destino, no caminho calculado pelo perfil do release. |

## Permissões da demonstração

A demonstração serve apenas para consultar links. Ela mantém o acervo versionado e não aceita alterações por Issues ou por CMS/SSG. Desde a v0.2.2, o fluxo verifica que o pacote do Caminus traz os dois canais desativados e mantém a política, a CLI e o diário fora do Pages.

Em uma instalação própria, comece pelo cadastro manual. Para autorizar a gestão automatizada, siga o [guia de permissões da v0.2.2](https://caminus.jcem.pro/docs/v0.2.2/uso/instalacao.html). Cada ação precisa de autorização explícita.

## Atualizar o produto

Cada push ao branch principal publica a revisão. O workflow também consulta o release estável diariamente. Para antecipar a atualização ou repetir uma montagem, abra **Actions → Publicar demonstração → Run workflow**. O processo baixa o pacote da versão selecionada, confere o SHA-256 informado pelo GitHub e usa os HTMLs extraídos. O checkout de fontes segue o commit da mesma tag do release para obter o perfil, o validador de manual e o gerador de shards. Somente a projeção de runtime é enviada ao Pages. Em uma atualização incompatível, o job de montagem falha e o deploy não acontece.

## Proveniência e emissão

Os dois cadastros vieram do [acervo na revisão 90824ee](https://github.com/CaminusURI/Caminus/tree/90824ee/_i.acervo). A migração conservou o conteúdo Git dos dois arquivos. Os destinos históricos por extenso continuam sujeitos aos redirecionamentos do GitHub após a transferência do projeto.

| Arquivo | Objeto Git |
| --- | --- |
| Manual | `f16a361ff889352500f8ed8d76eb1ae2db92ac7f` |
| Distribuído | `b632e9a785b47fabb4ed475cd02b7134cd6aff44` |

O [commit de inclusão](https://github.com/CaminusURI/Caminus/commit/73c9d1a) registra o par distribuído. O histórico disponível não contém a Issue que atribuiria a titularidade nem o diário de emissão que comprovaria códigos consumidos, lacunas e remoções anteriores. O valor numérico de `~A` sozinho não estabelece o próximo contador. A demonstração mantém o acervo para resolução e deixa a emissão por Issues suspensa até a recuperação dessas provas. Nas instalações com estado administrativo próprio, a gestão automatizada exige autorização explícita.
