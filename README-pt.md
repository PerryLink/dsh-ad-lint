# dsh-ad-lint

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | **Português** | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

Plugin determinístico de pré-verificação de conformidade com a Lei de Publicidade da China e regras de plataformas para **DeepSeek Harness (DSH 0.4.x)** (Cordis ID: `perrylink-ad-lint`). Combina motor DFA/Aho-Corasick e listas de isenção contextual para classificar textos e OCR de imagens longas em três níveis de risco, com base legal e sugestões seguras de substituição.

## Instalação

```bash
dsh plugin --profile <name> add dsh-ad-lint
```

- **Compatibilidade**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adaptado ao modo PTC padrão de `0.4.1-alpha.1`), Node.js `^24.22.3 || >=26.13.1`, zero dependências nativas.
- **Integração com OCR**: `ad_scan_image_ocr` analisa texto OCR segmentado; para imagens brutas, utilize primeiro `dsh-ingest` para OCR local.

## Ferramentas

Plugin somente de ferramentas (sem Web UI própria) com 4 ferramentas R0 somente leitura:

| Ferramenta | Nível de risco | Descrição |
| --- | --- | --- |
| `ad_scan_text` | R0 Somente leitura | Analisa texto simples ou Markdown segundo pacotes de regras, retornando ocorrências `prohibited` / `proof_required` / `platform_throttle` e substituições seguras. |
| `ad_scan_image_ocr` | R0 Somente leitura | Verifica texto OCR fatiado de páginas de produto e localiza trechos irregulares. |
| `ad_explain_rule` | R0 Somente leitura | Detalha um ID de regra com referência legal, critério de fiscalização e exemplos de reescrita. |
| `ad_list_rulepacks` | R0 Somente leitura | Lista todos os pacotes integrados (Lei de Publicidade geral, cosméticos, alimentos/saúde, Xiaohongshu/Douyin) com versões e contagens. |

## Fluxo típico

1. **Listar pacotes**: Use `ad_list_rulepacks` para verificar os pacotes de setor e plataforma disponíveis.
2. **Pré-verificação**: Execute `ad_scan_text` ou `ad_scan_image_ocr` em textos e OCR com isenções contextuais automáticas.
3. **Ajustar redação**: Consulte `ad_explain_rule` para cada alerta e aplique as alternativas recomendadas.

## Configuração

Nenhuma chave de configuração do plugin é necessária. Todas as 4 ferramentas somente leitura funcionam imediatamente após a instalação.

## Segurança e privacidade

- **Política de rede**: `Plugin Local-Only` / `Egress: Unknown (Host-Managed)`. Toda a varredura ocorre offline localmente, mantendo campanhas inéditas em sigilo.
- **Limite jurídico**: Auxilia na triagem pré-publicação e não substitui parecer jurídico formal; categorias de alto risco (dispositivos médicos, medicamentos, finanças, suplementos) exigem revisão legal especializada.

## Documentação e licença

- Ficha de mercado em chinês: [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Ficha de mercado em inglês: [docs/MARKET-en.md](docs/MARKET-en.md)
- Roteiro de capturas de tela: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licença: Apache-2.0 (consulte [LICENSE](LICENSE))
