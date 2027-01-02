# dsh-ad-lint

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | **한국어** | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

**DeepSeek Harness(DSH 0.4.x)**용 중국 광고법 및 주요 플랫폼 콘텐츠 컴플라이언스 결정론적 사전 점검 플러그인(Cordis ID: `perrylink-ad-lint`)입니다. DFA/Aho-Corasick 엔진과 문맥 예외 화이트리스트로 광고 문구와 상세 페이지 OCR 텍스트를 3단계 위험 등급으로 검사하고 법적 근거 및 안전한 대체 표현을 제안합니다.

## 설치

```bash
dsh plugin --profile <name> add dsh-ad-lint
```

- **호환성**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`(`0.4.1-alpha.1` 기본 PTC 모드 지원), Node.js `^24.22.3 || >=26.13.1`, 네이티브 의존성 없음.
- **OCR 연동**: `ad_scan_image_ocr`는 OCR 분할 텍스트를 입력받으며, 이미지 OCR 추출은 `dsh-ingest`와 함께 사용할 수 있습니다.

## 도구 목록

독립 Web UI가 없는 도구 전용 플러그인이며 4개의 R0 읽기 전용 도구를 등록합니다.

| 도구 이름 | 위험 등급 | 기능 설명 |
| --- | --- | --- |
| `ad_scan_text` | R0 읽기 전용 | 지정된 규칙 팩으로 텍스트/Markdown 문구를 검사해 `prohibited` / `proof_required` / `platform_throttle` 등급과 대체어를 출력합니다. |
| `ad_scan_image_ocr` | R0 읽기 전용 | 상세 페이지 긴 이미지의 OCR 분할 텍스트를 사전 점검하고 위반 구간을 표시합니다. |
| `ad_explain_rule` | R0 읽기 전용 | 특정 규칙 ID의 법령 출처, 집행 기준, 안전한 수정 예시를 조회합니다. |
| `ad_list_rulepacks` | R0 읽기 전용 | 내장 규칙 팩(일반 광고법, 화장품, 식품·건강, 샤오홍슈/더우인 등) 목록과 버전을 표시합니다. |

## 주요 사용 흐름

1. **규칙 팩 확인**: `ad_list_rulepacks`로 업종 및 플랫폼 규칙 팩을 확인합니다.
2. **게시 전 문구 점검**: `ad_scan_text` 또는 `ad_scan_image_ocr`로 홍보 문구와 OCR 텍스트를 검사하고 객관적 문맥 예외를 자동 적용합니다.
3. **법령 확인 및 수정**: 검출된 규칙을 `ad_explain_rule`로 확인해 안전한 대체 표현으로 다듬습니다.

## 설정

별도의 플러그인 설정 키가 필요하지 않습니다. 설치 즉시 4개의 읽기 전용 도구를 사용할 수 있습니다.

## 보안 및 개인정보

- **네트워크 정책**: `Plugin Local-Only` / `Egress: Unknown (Host-Managed)`. 모든 검사가 로컬 오프라인으로 실행되어 미공개 마케팅 자료가 외부로 유출되지 않습니다.
- **법적 한계**: 게시 전 위험 점검 보조 도구이며 공식 법률 자문이 아닙니다. 의료기기, 전문의약품, 금융, 건강기능식품 등 고위험 분야는 별도 법무 검토가 필요합니다.

## 문서 및 라이선스

- 중국어 마켓 안내: [docs/MARKET-zh.md](docs/MARKET-zh.md)
- 영어 마켓 안내: [docs/MARKET-en.md](docs/MARKET-en.md)
- 스크린샷 계획: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 라이선스: Apache-2.0 ([LICENSE](LICENSE) 참조)
