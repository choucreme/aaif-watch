/* Editorial data. Add the newest entry first; each source must point to primary evidence. */
const ARTICLES = [
  {
    "date": "2027-01-02",
    "level": "MEDIUM",
    "tags": [
      "Operations",
      "Security",
      "MCP",
      "A2A"
    ],
    "title": "OpenSandbox、更新時の待機容量と期限切れ処理を修正",
    "summary": "PoolとDockerの障害時挙動をmainで改善。Agent Routerは切断時の計測を提案。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認した差分：</strong>1月1日版以降、主要監視先では新しい正式版を確認できなかった。一方で、OpenSandboxの開発ブランチには、更新中に待機Podが減り続ける問題や、Dockerサンドボックスが期限を過ぎても残る問題への修正が入った。Agent Routerでは途中切断したリクエストの使用量を計測する案、Open Responsesでは適合性テスト用サイトのビルドから資格情報を分離する案が公開審議中。統合済みの変更と提案を区別して扱う。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>OpenSandboxの待機Pool（#3777）：</strong>ローリング更新で交換先のPodが作れない、または準備に時間がかかるとき、従来は削除済みの分が利用不能枠に反映されず、正常な待機Podを追加で削除し得た。修正後は不足分も更新予算に数え、新規Podの作成に失敗した際は準備済みPodの削除を見送る。更新完了が遅れることと、即時払い出しに必要な待機容量を失うことを分けた変更だ。PRではコントローラー試験を報告しているが、本番の耐障害性を保証するものではない。</p><p><strong>Dockerの期限切れ（#3817）：</strong>期限到来時にコンテナ情報の照会がタイムアウトすると、削除処理の次回試行が登録されず、サンドボックスが残る場合があった。照会タイムアウトを「コンテナがない」と見なさず、元の期限を変えずに既存の再試行経路に乗せる。試験は模擬Dockerを用いたもの。両修正は<code>main</code>にあり、1.3.2以降の正式配布は未確認。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>OpenSandbox：</strong>新規作成の途中でボリュームのサブパス検証が失敗した場合、その要求で作った管理対象ボリュームを巻き戻す#3815も統合済み。既存ボリュームを一律に削除する変更ではない。</li><li><strong>MCP：</strong>新規正式版なし。SEP-2598は独自トランスポートでもコアのデータモデルと意味を保ち、Tier 1 SDKに公開拡張点を求める案。既存のstdioやStreamable HTTPを置き換えず、採択前。</li><li><strong>AGENTS.md／goose：</strong>AGENTS.mdは対応ツール一覧の提案があるが形式の差分なし。gooseは1.64.0が公式リリース欄の最新。#14671は明示的に添付したファイルの読み取りを当該セッションに限定する案で未マージ。</li><li><strong>agentgateway／A2A：</strong>agentgateway 1.9.0から正式版の差分なし。#5227はMCPの購読・購読解除・補完にも要求段階のガードレールを適用する案。A2Aは正式版の差分なし。<code>messageId</code>による重複排除の仕様案と試験案は引き続き未マージ。</li><li><strong>Agent Router：</strong>正式版の差分なし。#2834はストリーム途中切断で終端通知が来なくても、それまでに取得した使用量などを記録する案。未マージで、上流から報告されなかった使用量まで復元するものではない。</li><li><strong>OpenEnv／Agent Skills／Open Responses：</strong>OpenEnvは1.2.1のまま。Agent Skillsの#772は既存のガバナンスに貢献文書を揃える提案。Open Responsesの#110は、前回報告された資格情報の問題に対し公開HTMLにビルド時の値を渡さない修正と回帰試験を提案。修正の公開は未確認。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIFの公式一覧とGitHub organizationで引き続き10プロジェクトを確認した。Technical Committee、Working Groups、公開加入提案、AAIFとLinux Foundationの告知に、新規採択・卒業、正式な規程変更、イベント・認定の新規告知は確認できなかった。Agent Skills #772は既存ルールと文書の不一致を解消する案で、新しい審査制度の採択ではない。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>更新の成功やクライアントの切断だけでは、実際に確保できる待機容量や発生した費用は分からない。OpenSandboxの修正は不足容量を更新判断に反映し、Agent Router案は正常終了しなかった処理も計測対象にする。正常系の集計に加え、途中失敗で失う容量・残るリソース・把握できないコストを個別に見る必要がある。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>隔離した検証環境で、交換Podの準備を遅らせた状態と交換できない状態を分け、更新中の最小Ready数、払い出し待ち、回復時間を測る。Dockerは期限超過した稼働数と削除再試行の成功率を記録し、期限設定だけで回収済みと判断しない。推論は完了と中断を分け、ゲートウェイで観測したトークンを提供側の使用量と照合する。欠測をゼロとして集計しない。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenSandboxのPool・期限切れ・ボリューム修正を含む初回配布版と、実環境での回収結果。</li><li>Agent Routerの途中切断メトリクス、Open Responsesの資格情報修正、agentgatewayのMCPガードレール適用範囲。</li><li>MCPのトランスポート拡張、A2Aの重複排除、AAIFの採択と認定。</li></ul>"
      }
    ],
    "sources": [
      {
        "name": "OpenSandbox #3777：更新時のPool容量",
        "url": "https://github.com/opensandbox-group/OpenSandbox/pull/3777"
      },
      {
        "name": "OpenSandbox #3817：Docker期限切れの再試行",
        "url": "https://github.com/opensandbox-group/OpenSandbox/pull/3817"
      },
      {
        "name": "OpenSandbox #3815：ボリュームの巻き戻し",
        "url": "https://github.com/opensandbox-group/OpenSandbox/pull/3815"
      },
      {
        "name": "OpenSandbox公式リリース",
        "url": "https://github.com/opensandbox-group/OpenSandbox/releases"
      },
      {
        "name": "MCP SEP-2598：トランスポート拡張",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2598"
      },
      {
        "name": "MCP公式リリース",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      },
      {
        "name": "AGENTS.md #281：対応ツール一覧",
        "url": "https://github.com/agentsmd/agents.md/pull/281"
      },
      {
        "name": "goose #14671：添付ファイルの読み取り",
        "url": "https://github.com/aaif-goose/goose/pull/14671"
      },
      {
        "name": "goose公式リリース",
        "url": "https://github.com/aaif-goose/goose/releases"
      },
      {
        "name": "agentgateway #5227：MCPガードレール",
        "url": "https://github.com/agentgateway/agentgateway/pull/5227"
      },
      {
        "name": "agentgateway公式リリース",
        "url": "https://github.com/agentgateway/agentgateway/releases"
      },
      {
        "name": "A2A #2728：重複排除の仕様案",
        "url": "https://github.com/a2aproject/A2A/pull/2728"
      },
      {
        "name": "A2A #2727：適合試験案",
        "url": "https://github.com/a2aproject/A2A/pull/2727"
      },
      {
        "name": "A2A公式リリース",
        "url": "https://github.com/a2aproject/A2A/releases"
      },
      {
        "name": "Agent Router #2834：途中切断の計測",
        "url": "https://github.com/theagentrouter/agent-router/pull/2834"
      },
      {
        "name": "Agent Router公式リリース",
        "url": "https://github.com/theagentrouter/agent-router/releases"
      },
      {
        "name": "OpenEnv公式リリース",
        "url": "https://github.com/openenv/OpenEnv/releases"
      },
      {
        "name": "Agent Skills #772：既存ルールと文書の整合",
        "url": "https://github.com/agentskills/agentskills/pull/772"
      },
      {
        "name": "Open Responses #110：ビルド時の資格情報対策",
        "url": "https://github.com/openresponses/openresponses/pull/110"
      },
      {
        "name": "AAIF公式プロジェクト一覧",
        "url": "https://aaif.io/projects"
      },
      {
        "name": "AAIF GitHub organization",
        "url": "https://github.com/aaif"
      },
      {
        "name": "Technical Committee",
        "url": "https://github.com/aaif/technical-committee"
      },
      {
        "name": "Project proposals",
        "url": "https://github.com/aaif/project-proposals/issues"
      },
      {
        "name": "AAIF Working Groups",
        "url": "https://aaif.io/working-groups"
      },
      {
        "name": "AAIF公式ニュース",
        "url": "https://aaif.io/news"
      },
      {
        "name": "AAIF公式イベント",
        "url": "https://aaif.io/events"
      },
      {
        "name": "Linux Foundation公式発表",
        "url": "https://www.linuxfoundation.org/press"
      }
    ]
  },
  {
    "date": "2027-01-01",
    "level": "MEDIUM",
    "tags": [
      "Operations",
      "MCP",
      "Security",
      "A2A"
    ],
    "title": "OpenEnv 1.2.1公開、キャッシュ効率の測り方",
    "summary": "OpenEnvの配布と起動を改善。gooseはメモリの並び順を固定。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認した差分：</strong>12月31日版で準備中だったOpenEnv 1.2.1が正式公開された。ほかの主要プロジェクトでは新しい正式版は少なく、gooseのプロンプト安定化、OpenSandboxコンソールの保護、agentgatewayのポリシー適用の修正が開発ブランチに入った。AAIF公式ブログでは、2026年の振り返りとMCPアプリのキャッシュ実測を確認した。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>OpenEnv 1.2.1：</strong>12月31日公開。Harborを使う構成の依存上限と検証用固定版を0.32.0に更新した。イメージの既定参照先はHugging Faceの<code>cr.hf.co</code>となり、既存のGHCR公開は継続する。すべてのイメージ・コミット単位タグが移るわけではない。HFSandboxProviderは共有プールではなく専用サンドボックスで環境サーバーを起動するようになった。学習側とHarbor側で依存が競合する場合、上流の案内に沿って実行環境を分ける。</p><p><strong>AAIF公式ブログ：</strong>12月31日付の年次レビューは、MCP Eventsによるアプリ側からの通知や、gooseなどの目標指向の実行を振り返った。新仕様・新プロジェクトの発表ではない。別の12月29日付技術記事では、LangChainとSpring AIのMCP統合で同じツール定義を再取得していても、プロバイダーのプロンプトキャッシュを使うと、検証した構成内で推定API料金が59.2〜63.0%下がった。216タスクで処理の正しさも確認したが、任意の本番構成で同率の削減を保証するものではない。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>goose：</strong>#14271が<code>main</code>に入り、保存したメモリのカテゴリとタグの出力順を固定した。同じ記憶でも再起動による並び順の変化でプロンプト先頭部分のキャッシュを失う問題を抑える。最新の公式リリースは1.64.0のまま。</li><li><strong>OpenSandbox：</strong>正式版は1.3.2から更新なし。コンソールのシェル接続・状態変更要求にOrigin検証を追加する#3669と、テナント切替時に古い応答や表示を破棄する#3870が<code>main</code>に入った。後者は表示と操作対象の取り違えを減らす変更で、バックエンドの権限検査の代替ではない。</li><li><strong>agentgateway：</strong>1.9.0が最新。ListenerSetに紐付くバックエンドポリシーも適用対象にする#4931が<code>main</code>に統合された。公開済み1.9.0の挙動としては扱わない。</li><li><strong>MCP：</strong>コアの正式版は差分なし。既に12月26日に公開されたInspector 2.21.0のServer Cards対応を公式文書に追記する#3686が審査中。<strong>A2A：</strong>正式版に差分なし。複数の署名を持つAgent Cardの検証を明文化する#2749は文書案。</li><li><strong>Agent Router：</strong>AIGatewayRouteのバックエンド参照上限を下流のHTTPRouteと揃え、設定受付後の反映失敗を早く検知する#3452は未マージ。<strong>AGENTS.md／Agent Skills／Open Responses：</strong>新しい正式仕様・配布版は確認できない。Open Responsesでは適合性サイトのビルド時の資格情報の扱いに関する報告#108が公開されており、修正済みとは確認できない。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIF公式サイトとGitHubのプロジェクト一覧は10件のまま。Technical Committee、Working Groups、公開加入提案、AAIF・Linux Foundationの告知を確認した範囲では、前回以降の新規採択・卒業、規程変更、新たな認定・イベント告知を確認できなかった。Beevibeは採択ではなく申請として扱う。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>MCPの一覧キャッシュとモデル側のプロンプトキャッシュは別物。前者はツール発見の通信を減らし、後者は同じ入力の先頭部分を再処理するコストを抑える。gooseの並び順固定は後者を安定させる一要素だが、AAIF記事に掲載された削減率は別の構成での測定であり、gooseの性能値ではない。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>読み取り専用の障害調査を題材に、キャッシュ有無で同じタスクを反復する。MCP一覧取得回数、モデル側のキャッシュ作成・読込トークン、正答したタスク当たりの料金を分けて記録し、再起動後も削減が維持されるか確認する。OpenEnvの配布元が変わる場合はレジストリの許可リストとイメージの固定方法を確認する。コンソール更新の検証では、正規のUIからのシェル接続と、テナント切替直後に表示と操作対象が一致することを別々に確認する。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenEnv 1.2.1のレジストリ移行と専用サンドボックスでの起動時間・運用コスト。</li><li>gooseのメモリ順序固定、OpenSandboxコンソールの修正、agentgatewayのListenerSet修正を取り込む配布版。Open Responsesの報告への対応。</li><li>MCP Inspector文書、A2AのAgent Card検証案、Agent Routerの設定上限案、AAIFの採択・認定。</li></ul>"
      }
    ],
    "sources": [
      {
        "name": "OpenEnv 1.2.1：公式リリース",
        "url": "https://github.com/openenv/OpenEnv/releases/tag/v1.2.1"
      },
      {
        "name": "OpenEnv #2021：Harbor更新",
        "url": "https://github.com/openenv/OpenEnv/pull/2021"
      },
      {
        "name": "OpenEnv #2026：配布元",
        "url": "https://github.com/openenv/OpenEnv/pull/2026"
      },
      {
        "name": "OpenEnv #2027：実行プロバイダー",
        "url": "https://github.com/openenv/OpenEnv/pull/2027"
      },
      {
        "name": "AAIF公式ブログ：2026年レビュー",
        "url": "https://aaif.io/blog/agentic-ai-in-2026-a-year-in-review"
      },
      {
        "name": "AAIF公式ブログ：キャッシュの実測",
        "url": "https://aaif.io/blog/measuring-prompt-caching-savings-in-mcp-applications"
      },
      {
        "name": "goose #14271：メモリ出力順",
        "url": "https://github.com/aaif-goose/goose/pull/14271"
      },
      {
        "name": "goose Releases",
        "url": "https://github.com/aaif-goose/goose/releases"
      },
      {
        "name": "OpenSandbox #3669：コンソールのOrigin検証",
        "url": "https://github.com/opensandbox-group/OpenSandbox/pull/3669"
      },
      {
        "name": "OpenSandbox #3870：テナント切替時の表示",
        "url": "https://github.com/opensandbox-group/OpenSandbox/pull/3870"
      },
      {
        "name": "OpenSandbox Releases",
        "url": "https://github.com/opensandbox-group/OpenSandbox/releases"
      },
      {
        "name": "agentgateway #4931：ListenerSetポリシー",
        "url": "https://github.com/agentgateway/agentgateway/pull/4931"
      },
      {
        "name": "agentgateway Releases",
        "url": "https://github.com/agentgateway/agentgateway/releases"
      },
      {
        "name": "MCP #3686：Inspector文書案",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3686"
      },
      {
        "name": "MCP Inspector Releases",
        "url": "https://github.com/modelcontextprotocol/inspector/releases"
      },
      {
        "name": "A2A #2749：Agent Card複数署名の文書案",
        "url": "https://github.com/a2aproject/A2A/pull/2749"
      },
      {
        "name": "Agent Router #3452：ルート参照上限",
        "url": "https://github.com/theagentrouter/agent-router/pull/3452"
      },
      {
        "name": "Open Responses #108：公開報告",
        "url": "https://github.com/openresponses/openresponses/issues/108"
      },
      {
        "name": "AAIF公式プロジェクト一覧",
        "url": "https://aaif.io/projects"
      },
      {
        "name": "AAIF GitHub",
        "url": "https://github.com/aaif"
      },
      {
        "name": "Technical Committee",
        "url": "https://github.com/aaif/technical-committee"
      },
      {
        "name": "Project proposals",
        "url": "https://github.com/aaif/project-proposals/issues"
      },
      {
        "name": "AAIF Working Groups",
        "url": "https://aaif.io/working-groups"
      },
      {
        "name": "AAIF公式ニュース",
        "url": "https://aaif.io/news"
      },
      {
        "name": "AAIF公式イベント",
        "url": "https://aaif.io/events"
      },
      {
        "name": "Linux Foundation公式発表",
        "url": "https://www.linuxfoundation.org/press"
      }
    ]
  },
  {
    "date": "2026-12-31",
    "level": "HIGH",
    "tags": [
      "Security",
      "MCP",
      "Operations",
      "A2A"
    ],
    "title": "OpenSandbox 1.3.2とagentgateway 1.9.0が正式公開",
    "summary": "サンドボックスの隔離とMCPの認証を強化。DockerとKubernetesに更新前の確認事項。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認した差分：</strong>12月30日版以降、OpenSandbox 1.3.2とagentgateway 1.9.0が正式公開された。前回はOpenSandboxの候補版とagentgatewayの開発ブランチで確認していた保護機能が、今回は配布版に入った。どちらも更新前に既存構成を確認すべき変更を含む。MCP、A2A、Agent Routerでは主に提案段階の動きだった。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>OpenSandbox 1.3.2：</strong>前回のrc.4はイメージのみだったが、安定版ではイメージ、Helmチャート、サーバー、CLI、5言語のSDKが揃った。Credential Vaultの保存時暗号化（鍵設定が必要）、復元を検証できない場合の実行停止、Dockerの名前付きボリュームの隔離修正を収録する。Dockerで<code>Volume.pvc.subPath</code>を使う場合はEngine 26.0／API 1.45以上が必要。旧ネットワークポリシーの置換用PUTも削除された。全SDKでファイル変更の監視、cgroup v2のCPU・メモリ・I/O圧迫指標、前景実行の切断時キャンセルを利用できる。キャンセルはオプトイン。</p><p><strong>agentgateway 1.9.0：</strong>イメージ、Helmチャート、バイナリを公開。Kubernetes上で別の名前空間にあるServiceを選択するMCPターゲットは、デフォルト構成ではService側の<code>ReferenceGrant</code>が必要になった。同じ名前空間のServiceには影響しない。Standaloneでは管理ポートからUIを既定で提供しなくなり、UIは設定を持つGateway側で開く。管理APIまで無効になるわけではない。KubernetesのOIDC対応、モデルAPI変換経路の拡張に加え、前回報告のMCPセッションの利用者照合（#5173）と、未検証メールアドレスを利用者識別に使わない修正（#5174）も収録。リリースノートは6件のセキュリティ勧告を掲載している。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>新しい正式版は確認できない。SEP-3681はツールなどの定義に任意の版タグを付け、準備・承認時と実行時の定義差を扱う案。特定の版を指した要求を互換扱いにするか、実行前に拒否するかを整理しており、まだ提案段階。</li><li><strong>goose：</strong>公式リリース欄では1.64.0が最新。レシピが参照する補助ファイルを明示し、読み込む前に承認する#14658は未マージ。<strong>AGENTS.md：</strong>VS Code設定や対応エージェント一覧へのPRはあるが、形式の変更は確認できない。</li><li><strong>A2A：</strong>正式版に差分なし。#2744は完了したタスクに必要な成果物が揃っているかを検証する任意のクライアント試験案。コア適合性スコアや完了ステータスの定義は変更しない。</li><li><strong>Agent Router：</strong>#3448はバックエンド側でMCPセッションが消失した場合、クライアントに500ではなく404を返し、新規セッションの開始を促す修正案。未マージで、処理中だった操作の再送安全性も保証しない。</li><li><strong>OpenEnv：</strong><code>main</code>で既定のイメージ参照をHugging Faceの<code>cr.hf.co</code>に変更。GHCRへの公開は継続し、一部のイメージとコミット単位タグは対象外。HF実行プロバイダーを専用サンドボックスに切り替える修正も統合した。1.2.1は準備中。<strong>Agent Skills／Open Responses：</strong>対応クライアントの掲載案と、推論テキストのストリームイベント対応関係の質問を確認。重要な仕様・正式版の変更はない。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIF公式一覧とGitHub organizationは10プロジェクトのまま。Technical Committeeの既存提案#14は更新され、ワーキンググループ横断で権限委譲、監督、介入手順など組織側の準備を扱う案が公開審議中。採択済みの規程ではない。新規採択・卒業、WGの新たな正式成果物、イベント・認定の新規告知は確認できなかった。Beevibeは引き続き加入申請として扱う。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>ツールの引数が妥当でも、承認時と実行時にツール定義が変われば同じ操作とは限らない。MCPの版タグ案は定義の一致を、A2Aの試験案は完了応答に含まれる成果物の過不足を確認する。どちらも、通信やタスク状態の成功だけで業務上の成功を判断しないための提案だ。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>OpenSandboxはCRD・RBACを先に適用し、Fast Sandbox ControllerとFastletを同時に、続いてIngress Gateway、Server、Egressを更新する順序を公式ノートで確認する。Dockerのサブパス利用、旧PUTを呼ぶ自動化、Vaultの旧形式の復元を事前に検証する。agentgatewayは対象Service側へ必要な<code>ReferenceGrant</code>を先に用意し、更新前後で同じ権限の利用者に見えるツール一覧を比較する。管理UIの経路と、旧・新レプリカ混在時のセッション再開も個別に試す。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>両安定版の移行結果とセキュリティ勧告の適用範囲。agentgatewayで設定再読込中のMCP転送を修正する#5207は、公開ノートに収録記載がなく次の配布版を確認する。</li><li>MCPの版タグとA2Aの成果物試験、Agent Routerのセッション消失通知、OpenEnv 1.2.1の配布。</li><li>Technical Committeeの組織準備提案、Beevibeの採否、AAIFの認定・WG成果物。</li></ul>"
      }
    ],
    "sources": [
      {
        "name": "OpenSandbox 1.3.2：公式リリースと更新順",
        "url": "https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2"
      },
      {
        "name": "agentgateway 1.9.0：公式リリースと移行・勧告",
        "url": "https://github.com/agentgateway/agentgateway/releases/tag/v1.9.0"
      },
      {
        "name": "agentgateway #5173：MCPセッション",
        "url": "https://github.com/agentgateway/agentgateway/pull/5173"
      },
      {
        "name": "agentgateway #5207：設定再読込時のMCP転送",
        "url": "https://github.com/agentgateway/agentgateway/pull/5207"
      },
      {
        "name": "MCP SEP-3681：プリミティブの版タグ",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3681"
      },
      {
        "name": "goose公式リリース",
        "url": "https://github.com/aaif-goose/goose/releases"
      },
      {
        "name": "goose #14658：補助ファイルの承認",
        "url": "https://github.com/aaif-goose/goose/pull/14658"
      },
      {
        "name": "AGENTS.md：公開PR",
        "url": "https://github.com/agentsmd/agents.md/pulls"
      },
      {
        "name": "A2A公式リリース",
        "url": "https://github.com/a2aproject/A2A/releases"
      },
      {
        "name": "A2A #2744：成果物の適合試験案",
        "url": "https://github.com/a2aproject/A2A/pull/2744"
      },
      {
        "name": "Agent Router #3448：セッション消失時の応答",
        "url": "https://github.com/theagentrouter/agent-router/pull/3448"
      },
      {
        "name": "OpenEnv #2026：イメージ参照先変更",
        "url": "https://github.com/openenv/OpenEnv/pull/2026"
      },
      {
        "name": "OpenEnv #2027：専用サンドボックス",
        "url": "https://github.com/openenv/OpenEnv/pull/2027"
      },
      {
        "name": "OpenEnv #2015：1.2.1準備",
        "url": "https://github.com/openenv/OpenEnv/pull/2015"
      },
      {
        "name": "Agent Skills：公開PR",
        "url": "https://github.com/agentskills/agentskills/pulls"
      },
      {
        "name": "Open Responses #104：推論イベント対応",
        "url": "https://github.com/openresponses/openresponses/issues/104"
      },
      {
        "name": "Technical Committee #14：組織の準備",
        "url": "https://github.com/aaif/technical-committee/issues/14"
      },
      {
        "name": "Beevibe加入申請",
        "url": "https://github.com/aaif/project-proposals/issues/87"
      },
      {
        "name": "AAIF公式プロジェクト一覧",
        "url": "https://aaif.io/projects"
      },
      {
        "name": "AAIF GitHub organization",
        "url": "https://github.com/aaif"
      },
      {
        "name": "AAIF Working Groups",
        "url": "https://aaif.io/working-groups"
      },
      {
        "name": "AAIF公式ニュース",
        "url": "https://aaif.io/news"
      },
      {
        "name": "AAIF公式イベント",
        "url": "https://aaif.io/events"
      },
      {
        "name": "Linux Foundation公式発表",
        "url": "https://www.linuxfoundation.org/press"
      }
    ]
  },
  {
    "date": "2026-12-30",
    "level": "HIGH",
    "tags": [
      "Security",
      "MCP",
      "Operations",
      "A2A"
    ],
    "title": "OpenSandbox候補版で隔離強化、MCPセッションを利用者に紐付け",
    "summary": "rc.4は資格情報とDockerボリュームを保護。agentgatewayは更新時の互換性に注意。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>事実：</strong>12月29日版以降、OpenSandbox 1.3.2-rc.4のイメージが公開された。前回のrc.3で扱った接続用トークンとは別に、今回は保存される資格情報とDockerのボリューム境界が主な変更点。agentgatewayではMCPセッションの再開時に利用者を照合する変更が開発ブランチに入った。どちらも新しい安定版の配布とは区別する。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>OpenSandbox 1.3.2-rc.4：</strong>OSEP-0040に沿い、鍵を設定した環境ではCredential Vaultのスナップショット内データとPodローカルの保存データを暗号化できる。従来の平文形式は移行用に読み取れるため、導入だけで既存の保存物がすべて暗号化されるわけではない。Fast SandboxはVaultの復元を検証できない場合、ゲストを再開せずに処理を巻き戻す。またDockerの名前付きボリュームでは、サブパスの境界をDockerデーモン側に強制させる。対象となる<code>Volume.pvc.subPath</code>はDocker Engine 26.0／API 1.45未満では拒否される。rc.4はイメージのみ。CLI・SDKなどの1.3.2安定版は準備PR #4355が開いている段階。</p><p><strong>agentgateway：</strong>#5173は、利用者を識別できるAESエンコードのMCPセッションに、開始した利用者を記録して再開時に照合する。すべてのセッションに一律で適用されるわけではない。新形式のセッションを旧レプリカが処理すると404を返し得るとPRに明記されている。#5174ではJWTのメールアドレスが未検証と明示されている場合、デフォルトの利用者識別でメールを使わず<code>sub</code>に切り替える。両方とも<code>main</code>への統合を確認し、配布版への収録は未確認。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>Rubyサーバー入門を公式サンプルに揃える#3712をマージ。構造化結果、ツールエラー、読み取りタイムアウトを示す。Ruby 3.4・Ruby SDK 1.6.0以上はサンプルの要件で、新しいプロトコル版ではない。</li><li><strong>goose：</strong>公式配布は1.64.0が最新。#14639は共有用エクスポートで設定に直書きされた資格情報を除き、完全バックアップと分ける案。まだ未マージで、現在の共有物が自動で安全になるわけではない。</li><li><strong>A2A：</strong>新しい正式版は確認できない。添付ファイル参照を取得・転送する際の検証と資格情報の扱いを記述する#2738は未マージ。前日報告の重複排除案#2728も引き続き開いている。</li><li><strong>Agent Router：</strong>ストリーミング中のツール呼び出しをOpenInferenceのトレースに記録する#3426と、レイテンシーのヒストグラム境界を調整できる#3430が提出された。いずれも未マージ。レビュー担当者の追加は統合済み。</li><li><strong>OpenEnv：</strong>学習タスクの検証に用いるHarborを0.32.0へ更新する#2021が<code>main</code>に統合。現行vLLMと依存関係が競合する場合に、Harborを別環境へ分ける案内も追加した。<strong>Agent Skills：</strong>配布コピーだけで参照ファイルが使えるかを確認する文書案#759は未マージ。<strong>AGENTS.md／Open Responses：</strong>重要な仕様・正式版の差分は確認できない。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIF公式サイトとGitHub organizationでは引き続き10プロジェクトを確認した。前日報告のBeevibeは加入申請であり、採択は確認できない。既存のAgent Action Capsule申請#80には動きがあったが、公開ステータスは引き続きOpen。Technical Committeeの公開リポジトリ、Working Groups、AAIF・Linux Foundationの告知を確認した範囲では、新規採択・卒業、規程変更、新しいイベント・認定の告知は確認できなかった。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>再開可能にするだけでは、障害から安全に戻れるとは限らない。OpenSandboxは保存物を検証してから実行を再開し、agentgatewayは再開要求の利用者を照合する。加えて、Agent Routerの可観測性提案は、通常応答とストリーミングで同じ監査情報が残るかという課題を示している。ツール引数を記録する場合は、監査の利便性と機密情報の混入を分けて評価したい。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>OpenSandboxの先行検証では、Docker APIのバージョンと<code>subPath</code>利用有無を先に棚卸しする。Vaultは新形式・旧形式の復元、鍵切替後の復元、復元不可時に実行が止まることをそれぞれ確認する。agentgatewayは新旧レプリカの混在試験で、同一利用者の再開、別利用者の拒否、旧レプリカへの振り分けで起きる404を分けて観測する。書き込みを伴うツールでは、404だけで未実行と判断して自動再送しない。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenSandbox 1.3.2安定版の公開とDocker互換性、鍵切替・旧形式の移行手順。</li><li>agentgatewayのセッション変更が入る配布版と混在更新時の推奨手順。Agent Routerのトレース・メトリクス案と記録内容の制御。</li><li>A2Aの添付ファイル保護と重複排除案、Beevibe・Agent Action Capsuleの採否、AAIFのWG成果物と認定。</li></ul>"
      }
    ],
    "sources": [
      {
        "name": "OpenSandbox 1.3.2-rc.4：公式リリース",
        "url": "https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2-rc.4"
      },
      {
        "name": "OpenSandbox #4355：安定版の準備",
        "url": "https://github.com/opensandbox-group/OpenSandbox/pull/4355"
      },
      {
        "name": "agentgateway #5173：MCPセッションの利用者照合",
        "url": "https://github.com/agentgateway/agentgateway/pull/5173"
      },
      {
        "name": "agentgateway #5174：JWTの利用者識別",
        "url": "https://github.com/agentgateway/agentgateway/pull/5174"
      },
      {
        "name": "agentgateway公式リリース",
        "url": "https://github.com/agentgateway/agentgateway/releases"
      },
      {
        "name": "MCP #3712：Rubyサーバー入門",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3712"
      },
      {
        "name": "goose公式リリース",
        "url": "https://github.com/aaif-goose/goose/releases"
      },
      {
        "name": "goose #14639：共有と完全バックアップの分離",
        "url": "https://github.com/aaif-goose/goose/pull/14639"
      },
      {
        "name": "A2A公式リリース",
        "url": "https://github.com/a2aproject/A2A/releases"
      },
      {
        "name": "A2A #2738：添付ファイルの安全性",
        "url": "https://github.com/a2aproject/A2A/pull/2738"
      },
      {
        "name": "A2A #2728：重複排除案",
        "url": "https://github.com/a2aproject/A2A/pull/2728"
      },
      {
        "name": "Agent Router #3426：ストリームのトレース",
        "url": "https://github.com/theagentrouter/agent-router/pull/3426"
      },
      {
        "name": "Agent Router #3430：ヒストグラム設定",
        "url": "https://github.com/theagentrouter/agent-router/pull/3430"
      },
      {
        "name": "Agent Router #3419：レビュー担当者の追加",
        "url": "https://github.com/theagentrouter/agent-router/pull/3419"
      },
      {
        "name": "OpenEnv #2021：Harborの更新",
        "url": "https://github.com/openenv/OpenEnv/pull/2021"
      },
      {
        "name": "Agent Skills #759：配布コピーの検証",
        "url": "https://github.com/agentskills/agentskills/pull/759"
      },
      {
        "name": "AAIF公式プロジェクト一覧",
        "url": "https://aaif.io/projects"
      },
      {
        "name": "AAIF GitHub organization",
        "url": "https://github.com/aaif"
      },
      {
        "name": "AAIF Technical Committee",
        "url": "https://github.com/aaif/technical-committee"
      },
      {
        "name": "AAIF #87：Beevibe加入申請",
        "url": "https://github.com/aaif/project-proposals/issues/87"
      },
      {
        "name": "AAIF #80：Agent Action Capsule申請",
        "url": "https://github.com/aaif/project-proposals/issues/80"
      },
      {
        "name": "AAIF Working Groups",
        "url": "https://aaif.io/working-groups"
      },
      {
        "name": "AAIF公式ニュース",
        "url": "https://aaif.io/news"
      },
      {
        "name": "Linux Foundation：AGNTCon + MCPCon",
        "url": "https://events.linuxfoundation.org/agntcon-mcpcon-north-america/"
      }
    ]
  },
  {
    "date": "2026-12-29",
    "level": "MEDIUM",
    "tags": [
      "A2A",
      "MCP",
      "Operations",
      "Security"
    ],
    "title": "A2Aの再試行が仕様案に、Beevibeが加入申請",
    "summary": "A2Aは二重実行の防止を提案。agentgatewayは名前空間をまたぐルートを厳格化。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>事実：</strong>12月28日版以降、確認範囲では主要な正式版の更新は少なかった。一方、A2Aは再試行時の重複排除を仕様案と適合試験案に落とし込み、MCPは切断後のツール呼び出しを無条件で再送しないよう文書を明確にした。agentgatewayのルート検証は開発ブランチに統合済み。いずれも新しい安定版の配布とは区別する。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>A2A：</strong>前回は初回送信の応答が失われた場合の議論を確認した。今回の#2728は、新しいHTTPヘッダーではなく、全バインディングに既にある<code>messageId</code>を使用する。重複排除を実装する場合、認証主体・テナント・操作でIDを区切り、結果を再返却できる期間と、結果が消えても二重実行を防ぐ期間を分ける。保持期間後に履歴が見つからなくても、未実行とは判断しない。対象は通常のSend Messageで、ストリーミング等は対象外。別PR #2727は完了後・処理中の再送と、同じIDで内容を変えた場合の適合試験を提案している。どちらも未マージで、現行SDKに重複排除を期待できる根拠にはならない。</p><p><strong>agentgateway：</strong>#5150が<code>main</code>に入り、Serviceを親とするルートを、そのServiceまたは対応するGatewayの名前空間からの登録に限定した。同じServiceを複数Gatewayが処理する場合も、許可はGatewayごとに評価する。#5093では旧MCP認証設定と移行先をポリシーのステータスに表示する変更も統合され、設定の棚卸しに使える。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>#3697をマージ。SSE切断時のキャンセルと、再試行する場合の新しいリクエストIDを変更履歴に整理した。副作用のあるツールの無条件再送を求める文言を改めており、新しいプロトコル版ではない。</li><li><strong>goose：</strong>公式リリース欄は引き続き1.64.0が最新。#14621は出力するOpenTelemetryのトレース・メトリクス・ログと、内容の記録設定を説明する未マージの文書案。テレメトリーの属性名を安定APIとはしていない。</li><li><strong>Agent Router：</strong>新たな安定版は確認できない。#3418は新しいMCPから旧形式に戻る際の初期化と、認識できないセッションへの応答を修正する案。#3417は新旧SDKを2レプリカのEnvoy越しに接続し、購読や追加入力を含む変換を検証するテスト案で、全試験の完了や正式対応の宣言ではない。</li><li><strong>OpenSandbox：</strong>リリース欄の最新候補は1.3.2-rc.3のまま。#4053はコンソールにライフサイクル履歴・テナント利用量・リソース推奨を追加し、#4167はDockerのCPU上限設定の丸めを修正した。ともに<code>main</code>で確認した更新。</li><li><strong>OpenEnv：</strong>#1993はセッション全体に致命的な記録エラーがあれば、正常なターンが残っていても学習用変換を拒否する未マージ案。<strong>Agent Skills：</strong>#756は参照パーサーで入れ子のメタデータを保持する修正案。<strong>AGENTS.md／Open Responses：</strong>重要な仕様・正式版の差分は確認できない。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>新規申請：</strong>12月28日、BeevibeがSandbox段階への加入を申請した（#87）。申請によると、自己ホストできる人とエージェントの共同作業基盤で、永続的なエージェントID、共有メモリ、他エージェントへの委任、人へのエスカレーションを扱う。公開申請は審査前を示すNewラベルで、採択済みではない。AAIF公式とGitHubの掲載は10プロジェクトのまま。Technical Committeeの規程変更、新規採択・卒業、Working Groupsの新たな成果物、新規イベント・認定の告知は確認できなかった。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>A2A案が扱うのは、受理済みのメッセージが再送されたときに二度実行しないための契約。MCPの文書は、接続が切れた場合に新しい要求を送れることと、それを安全に再送できることを分けている。いずれでもタイムアウトは「未実行」の証明にならない。操作の結果を照会する手段がない場合、自動再送より確認待ちに回す方が、二重実行を避けやすい。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCでは、読み取り専用の操作と外部状態を書き換える操作を分ける。後者は対象のSDK・サーバーが重複排除を実際に備えているかを確認し、応答が失われた場合の照会手順を決める。監査にはメッセージID、テナント、実行結果への参照を残し、通信成功と処理完了を別々に集計する。agentgatewayの更新前にはService・Gateway・ルートの名前空間を棚卸しし、ステージングで許可されたルートが残り、非許可のルートが拒否されることを確認する。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>A2Aの再試行仕様と適合試験の採否、保持期間をクライアントに知らせる方法、SDK対応。</li><li>agentgatewayのルート検証を収録する配布版、Agent Routerの旧MCP接続修正と複数レプリカ試験、OpenSandbox 1.3.2安定版。</li><li>Beevibeの審査・採択状況とAAIFのWG成果物・認定。正式採択を確認した時点で継続監視に追加する。</li></ul>"
      }
    ],
    "sources": [
      {
        "name": "A2A #2728：Send Message重複排除",
        "url": "https://github.com/a2aproject/A2A/pull/2728"
      },
      {
        "name": "A2A #2727：適合試験案",
        "url": "https://github.com/a2aproject/A2A/pull/2727"
      },
      {
        "name": "A2A公式リリース",
        "url": "https://github.com/a2aproject/A2A/releases"
      },
      {
        "name": "MCP #3697：切断時のキャンセルと再試行の文書",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3697"
      },
      {
        "name": "agentgateway #5150：Serviceルート検証",
        "url": "https://github.com/agentgateway/agentgateway/pull/5150"
      },
      {
        "name": "agentgateway #5093：非推奨設定の可視化",
        "url": "https://github.com/agentgateway/agentgateway/pull/5093"
      },
      {
        "name": "agentgateway公式リリース",
        "url": "https://github.com/agentgateway/agentgateway/releases"
      },
      {
        "name": "goose #14621：OpenTelemetry文書",
        "url": "https://github.com/aaif-goose/goose/pull/14621"
      },
      {
        "name": "goose公式リリース",
        "url": "https://github.com/aaif-goose/goose/releases"
      },
      {
        "name": "Agent Router #3418：旧MCPへの切替",
        "url": "https://github.com/theagentrouter/agent-router/pull/3418"
      },
      {
        "name": "Agent Router #3417：2レプリカ試験",
        "url": "https://github.com/theagentrouter/agent-router/pull/3417"
      },
      {
        "name": "OpenSandbox公式リリース",
        "url": "https://github.com/opensandbox-group/OpenSandbox/releases"
      },
      {
        "name": "OpenSandbox #4053：コンソール履歴と利用量",
        "url": "https://github.com/opensandbox-group/OpenSandbox/pull/4053"
      },
      {
        "name": "OpenSandbox #4167：CPU上限の精度",
        "url": "https://github.com/opensandbox-group/OpenSandbox/pull/4167"
      },
      {
        "name": "OpenEnv #1993：学習用データ変換",
        "url": "https://github.com/openenv/OpenEnv/pull/1993"
      },
      {
        "name": "Agent Skills #756：メタデータの解析",
        "url": "https://github.com/agentskills/agentskills/pull/756"
      },
      {
        "name": "AAIF #87：Beevibe加入申請",
        "url": "https://github.com/aaif/project-proposals/issues/87"
      },
      {
        "name": "AAIF Technical Committee",
        "url": "https://github.com/aaif/technical-committee"
      },
      {
        "name": "AAIF GitHub organization",
        "url": "https://github.com/aaif"
      },
      {
        "name": "AAIF公式プロジェクト一覧",
        "url": "https://aaif.io/projects"
      },
      {
        "name": "AAIF Working Groups",
        "url": "https://aaif.io/working-groups"
      },
      {
        "name": "AAIF公式ニュース・認定",
        "url": "https://aaif.io/news"
      },
      {
        "name": "Linux Foundation：AGNTCon + MCPCon",
        "url": "https://events.linuxfoundation.org/agntcon-mcpcon-north-america/"
      }
    ]
  },
  {
    "date": "2026-12-28",
    "level": "MEDIUM",
    "tags": [
      "Security",
      "Operations",
      "MCP",
      "A2A"
    ],
    "title": "OpenSandbox候補版を公開、AAIFはリソース発見を解説",
    "summary": "認証移行がrc.3に収録。AAIFはMCP・A2A・Skillsの動的発見を紹介。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認した差分：</strong>12月27日版で開発ブランチへの統合を伝えたOpenSandboxのKubernetes認証移行が、1.3.2-rc.3の公開イメージに入った。AAIF公式ブログはAgentic Resource Discovery（ARD）を解説した。確認範囲では、主要な正式版・正式仕様の更新は少なく、候補版、文書、未マージ案件が中心だった。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>OpenSandbox 1.3.2-rc.3：</strong>rc.2との差分として、BatchSandbox／AgentSandboxの接続トークンをCR・Podの注釈に平文で保存しない方式と、Fast Sandboxの期限付き接続エンドポイントが収録された。旧注釈はローリング更新中も読み取れる一方、新規のKubernetes <code>secureAccess</code> は署名鍵を設定しないと作成が拒否される。移行はIngress Gatewayを先に、Lifecycle Serverを後に更新する。今回配布されたのはイメージのみ。Go SDKのライフサイクル状態取得など、リリースノートに掲載されたパッケージ側の変更は1.3.2安定版で配布予定で、rc.3だけでSDKも更新されたわけではない。</p><p><strong>AAIF公式ブログ：</strong>12月27日付の記事は、事前設定していないMCPサーバー、Skill、A2Aエージェントを共通の検索サービスで見つける例を示した。ARDが扱うのはリソースの記述と検索で、MCPやA2Aの呼び出しを置き換えない。見つかったSkillの発行元と内容を署名で確認する例や、依頼元の権限が委任先に引き継がれない例も紹介している。これは技術解説であり、AAIFへの採択やMCP・A2Aの仕様改訂ではない。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>#3701がマージ。TypeScriptサーバー入門を実サンプルに揃え、出力スキーマ・構造化結果・失敗時のツールエラー・タイムアウトを例示した。サンプル要件はNode.js 24とTypeScript SDK 2.0以上。プロトコルの要件変更ではない。#3703ではクライアントがツールを必要時に発見できるかを伝える能力通知が提案された。</li><li><strong>goose：</strong>1.65.0の正式配布は確認できない。#14567は必要になるまでツール定義をモデルに渡さない方式を選択可能にするPRで、未マージ。</li><li><strong>agentgateway：</strong>#5135は外部処理による即時応答を、上流の応答待ち中でも優先する修正案。混雑時などに外部制御が要求した中断を反映するための変更で、未マージ。</li><li><strong>Agent Router：</strong>#3398でMCPプロキシのJSON／SSE変換時に応答が途中で切れるケースが報告された。修正版の配布は未確認。</li><li><strong>A2A：</strong>新しい正式仕様は確認できない。#1987では、初回要求が受理されたか不明な状況でも二重実行せず再試行するための要件を引き続き整理している。</li><li><strong>AGENTS.md／Open Responses：</strong>重要な仕様・正式版の差分は確認できなかった。<strong>OpenEnv：</strong>#2011は評価用の正解判定（oracle）の宣言欠落をスキップではなく失敗にする修正案。<strong>Agent Skills：</strong>#755は同梱スクリプトを実行する際の作業ディレクトリを明確化する文書案。いずれも未マージ。</li><li><strong>OpenSandbox：</strong>候補版公開後、CLI側でサーバーの最小値である60秒を下回る有限の既定タイムアウトを設定時に拒否する#4232がマージされた。既存設定の自動修正や、rc.3で配布されたCLIの変更ではない。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIF公式一覧とGitHub organizationには引き続き10プロジェクトが掲載されている。Technical Committee、project proposals、公式ニュースで新規採択・卒業、規程改定、新規認定を確認できなかった。Security &amp; Privacy WGのチェックリスト定例は12月29日03:00 JST、APAC会合は同日11:00 JSTの予定で、会合予定は成果物の公開を意味しない。Observability &amp; Traceability WGにも新たな標準の公開は確認できなかった。MCPのSEP-3602は保護対象のサーバーエンドポイントにHTTPSを求める明文化案で、適合試験とマージを待つ段階。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>ARDは外部リソースの発見、MCP #3703とgooseの案は接続先や実行環境で使うツールの絞り込みに関わる。どちらも事前にすべて列挙する必要を減らせるが、検索結果・ツール名・署名の確認だけでは操作を許可できない。検索結果の採否、実行主体の認証、操作の認可を別々に扱えば、候補が変わっても運用ルールを保ちやすい。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>OpenSandboxの先行検証では、旧・新サンドボックスを混在させ、Ingress先行更新後の既存接続と新規作成を別々に観測する。鍵未設定による作成拒否を正常な防御動作として、設定済み環境の認証失敗とは分けて集計する。リソース発見のPoCは承認済みの読み取り専用サービスから始め、発見した候補、採否、その理由、委任後のタスク状態を同じトレースで追えるようにする。資格情報やツールの応答本文はそのまま記録しない。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenSandbox 1.3.2の安定版とパッケージ配布、旧トークン注釈の廃止時期。</li><li>ARDの実装間で署名検証や許可判断がどう扱われるか。MCPの能力通知・HTTPS明文化、A2Aの安全な再試行の採否。</li><li>agentgatewayの即時応答とAgent RouterのSSE互換性の修正、AAIF WGの公開成果物・適合試験・認定の更新。</li></ul>"
      }
    ],
    "sources": [
      {
        "name": "OpenSandbox 1.3.2-rc.3：公式リリース",
        "url": "https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2-rc.3"
      },
      {
        "name": "OpenSandbox #4224：認証移行と更新順",
        "url": "https://github.com/opensandbox-group/OpenSandbox/pull/4224"
      },
      {
        "name": "AAIF公式ブログ：ARD解説",
        "url": "https://aaif.io/blog/ard-explained-through-gotham"
      },
      {
        "name": "MCP #3701：TypeScriptサーバー入門",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3701"
      },
      {
        "name": "MCP SEP-3602：保護エンドポイントのHTTPS",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3602"
      },
      {
        "name": "MCP #3703：段階的なツール発見",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/issues/3703"
      },
      {
        "name": "goose：公式リリース",
        "url": "https://github.com/aaif-goose/goose/releases"
      },
      {
        "name": "goose #14567：ツール定義の遅延展開",
        "url": "https://github.com/aaif-goose/goose/pull/14567"
      },
      {
        "name": "agentgateway #5135：外部処理の即時応答",
        "url": "https://github.com/agentgateway/agentgateway/pull/5135"
      },
      {
        "name": "Agent Router #3398：MCPプロキシの応答",
        "url": "https://github.com/theagentrouter/agent-router/issues/3398"
      },
      {
        "name": "A2A #1987：安全な再試行",
        "url": "https://github.com/a2aproject/A2A/issues/1987"
      },
      {
        "name": "OpenSandbox #4232：CLIの既定タイムアウト",
        "url": "https://github.com/opensandbox-group/OpenSandbox/pull/4232"
      },
      {
        "name": "OpenEnv #2011：評価判定",
        "url": "https://github.com/openenv/OpenEnv/pull/2011"
      },
      {
        "name": "Agent Skills #755：作業ディレクトリ",
        "url": "https://github.com/agentskills/agentskills/pull/755"
      },
      {
        "name": "AAIF公式プロジェクト一覧",
        "url": "https://aaif.io/projects"
      },
      {
        "name": "AAIF GitHub organization",
        "url": "https://github.com/aaif"
      },
      {
        "name": "AAIF Technical Committee",
        "url": "https://github.com/aaif/technical-committee"
      },
      {
        "name": "AAIF Project Proposals",
        "url": "https://github.com/aaif/project-proposals/issues"
      },
      {
        "name": "AAIF公式ニュース・認定",
        "url": "https://aaif.io/news"
      },
      {
        "name": "AAIF Security & Privacy WG",
        "url": "https://aaif.io/working-groups/security-privacy"
      },
      {
        "name": "AAIF Observability & Traceability WG",
        "url": "https://aaif.io/working-groups/observability-traceability"
      },
      {
        "name": "Linux Foundation：AGNTCon + MCPCon",
        "url": "https://www.linuxfoundation.org/press/agentic-ai-foundation-announces-first-keynote-speakers-for-agntcon-mcpcon-north-america-2027"
      }
    ]
  },
  {
    "date": "2026-12-27",
    "level": "MEDIUM",
    "tags": [
      "Security",
      "Operations",
      "MCP",
      "A2A"
    ],
    "title": "OpenSandbox、接続トークンの平文保存を廃止へ",
    "summary": "Kubernetes向け認証移行がmainに。MCPはAppsのv2 SDK文書を更新。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認した差分：</strong>12月26日版以降、主要な正式リリースの更新は確認できなかった。大きな変更はOpenSandboxのKubernetes向け認証情報の保存方式で、<code>main</code>に統合された。MCPはAppsの入門文書をv2 SDKへ更新し、Agent RouterはCIの依存を更新した。いずれも正式版の配布とは区別する。</p><p><strong>分析：</strong>今回の優先事項は、機能追加よりも移行時に接続を維持できるかどうか。認証情報を保存しない方式に替えても、発行側と検証側が異なる世代で動く時間帯があるため、鍵の準備、更新順、旧環境の扱いを運用手順に含めたい。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>OpenSandbox #4224：</strong>KubernetesのBatchSandbox／AgentSandboxで、接続用のBearerトークンをCRやPodの注釈に平文で保存する方式をやめる。新方式ではCRに方式と鍵IDだけを記録し、Lifecycle ServerとIngress Gatewayが共有鍵とリソースの識別情報を使い、標準のHMACで必要時にトークンを導出する。新方式の設定が不正な場合は接続を許可しない。既存CRの旧注釈は移行互換のため読み続けるので、更新だけで過去の平文トークンが消えるわけではない。</p><p>新規に<code>secureAccess</code>を有効にするには両コンポーネントに鍵の設定が必要。上流PRでは<strong>Ingress Gatewayを先に、Lifecycle Serverを後に</strong>更新する手順を示している。PythonとGoでの照合テストは報告されているが、PRに実KubernetesクラスタでのE2E実施は記載されていない。公開済みの1.3.2-rc.2より後の変更で、安定版への収録は未確認。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>OpenSandbox：</strong>Go SDKに<code>GetLifecycleStatus</code>を追加（#4203）。準備確認が成功しても<code>preStart</code>が実行中の場合があるため、初期化の成否や定期フックの結果を別途取得できる。従来の準備確認の意味は変わらない。</li><li><strong>MCP：</strong>MCP Appsチュートリアルをv2 SDKに更新（#3699）。古いガイドや拡張ページも修正された（#3696）。プロトコル版の改訂ではない。AIによる呼び出しの監査文脈を<code>_meta</code>に載せるSEP-2817はマージされず終了した。</li><li><strong>agentgateway：</strong>受信JWTをAWS STSで資格情報に交換し、呼び出し元ごとのAWSセッションで署名する案（#5131）が提出された。別のPR #5127は利用可能なバックエンドがない場合の再試行を提案している。いずれも未マージで、正式版の挙動は変わっていない。</li><li><strong>Agent Router：</strong>Envoy Gateway v1.9.4からv1.9.5への変更（#3373）はビルド・試験ワークフローのみ。製品版の依存変更やデプロイ済み環境の更新ではない。</li><li><strong>goose：</strong>1.65.0の正式公開は確認できない。読み取り専用の設定ディレクトリでパニックを防ぐPR #14564と、定期ジョブの非ASCII名を扱うPR #14569を確認した。配布版の修正としては扱わない。</li><li><strong>A2A：</strong>正式仕様の新リリースは確認できない。TaskStatusに、実際に提供したスキルを示す案（#2670）は議論段階。</li><li><strong>AGENTS.md／Open Responses：</strong>重要な仕様・正式版の差分は確認できない。<strong>OpenEnv：</strong>中断されたセッション初期化でクライアントを閉じる案（#2008）が未マージ。<strong>Agent Skills：</strong>参照バリデーターがチェックする範囲を説明する文書案（#718）が更新された。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIFのTechnical Committee、Working Groups、公式ニュースとプロジェクト一覧に、新たな加入・卒業・認定・イベント発表は確認できない。既存のAgent Action Capsule申請（#80）では、技術的に判定を再現できる記録と、その操作を組織が実際に認可した証拠は別であるとの議論が進んだ。申請は開いたままで、採択や監視対象の追加を意味しない。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>接続できたこと、初期化が終わったこと、操作が認可されたことは別の状態である。OpenSandboxの鍵移行とフック状態APIは、この違いを管理しやすくする。ゲートウェイが呼び出し元ごとの資格情報を扱う案も、ゲートウェイ自体の権限と利用者の権限を運用上分ける方向にあるが、現時点では提案として評価する。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>OpenSandboxの先行検証は新旧サンドボックスを混在させ、Ingress先行更新後に既存・新規の接続が成立するかを確認する。鍵の世代切替は接続エラーを世代別に観測し、旧注釈を持つリソースは別途棚卸しする。業務処理を開始する条件に初期化フックの完了が必要なら、ポートの応答だけで代用しない。古いexecdで状態APIが使えない場合の扱いも決めておく。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenSandboxの認証移行とGo SDKの状態APIを収録する最初の公開版、実クラスタでのローリング更新結果。</li><li>goose 1.65.0の正式配布と、agentgatewayのAWS認証・再試行案の審査。</li><li>MCP Appsのv2文書に対応するサンプル、A2Aのスキル実績案、AAIFの採択・認定告知。</li></ul>"
      }
    ],
    "sources": [
      {
        "name": "OpenSandbox #4224：Kubernetesの接続認証移行",
        "url": "https://github.com/opensandbox-group/OpenSandbox/pull/4224"
      },
      {
        "name": "OpenSandbox #4203：Go SDKのフック状態",
        "url": "https://github.com/opensandbox-group/OpenSandbox/pull/4203"
      },
      {
        "name": "OpenSandbox Releases",
        "url": "https://github.com/opensandbox-group/OpenSandbox/releases"
      },
      {
        "name": "MCP #3699：Appsチュートリアル",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3699"
      },
      {
        "name": "MCP #3696：ガイド・拡張文書",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3696"
      },
      {
        "name": "MCP #2817：呼び出し監査コンテキスト",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2817"
      },
      {
        "name": "MCP Releases",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      },
      {
        "name": "agentgateway #5131：AWS Web Identity案",
        "url": "https://github.com/agentgateway/agentgateway/pull/5131"
      },
      {
        "name": "agentgateway #5127：バックエンド選択の再試行案",
        "url": "https://github.com/agentgateway/agentgateway/pull/5127"
      },
      {
        "name": "agentgateway Releases",
        "url": "https://github.com/agentgateway/agentgateway/releases"
      },
      {
        "name": "Agent Router #3373：CIの依存更新",
        "url": "https://github.com/theagentrouter/agent-router/pull/3373/files"
      },
      {
        "name": "Agent Router Release Notes",
        "url": "https://theagentrouter.ai/release-notes/"
      },
      {
        "name": "goose #14564：読み取り専用設定",
        "url": "https://github.com/aaif-goose/goose/pull/14564"
      },
      {
        "name": "goose #14569：定期ジョブの名前",
        "url": "https://github.com/aaif-goose/goose/pull/14569"
      },
      {
        "name": "goose Releases",
        "url": "https://github.com/aaif-goose/goose/releases"
      },
      {
        "name": "A2A #2670：スキルの実績",
        "url": "https://github.com/a2aproject/A2A/issues/2670"
      },
      {
        "name": "A2A Releases",
        "url": "https://github.com/a2aproject/A2A/releases"
      },
      {
        "name": "AGENTS.md公式GitHub",
        "url": "https://github.com/agentsmd/agents.md"
      },
      {
        "name": "OpenEnv #2008：初期化中断時の解放",
        "url": "https://github.com/openenv/OpenEnv/pull/2008"
      },
      {
        "name": "Agent Skills #718：参照バリデーター",
        "url": "https://github.com/agentskills/agentskills/pull/718"
      },
      {
        "name": "Open Responses公式GitHub",
        "url": "https://github.com/openresponses/openresponses"
      },
      {
        "name": "AAIF Technical Committee",
        "url": "https://aaif.io/tc"
      },
      {
        "name": "AAIF Working Groups Calendar",
        "url": "https://aaif.io/working-groups/calendar"
      },
      {
        "name": "AAIF公式ニュース",
        "url": "https://aaif.io/news"
      },
      {
        "name": "AAIF公式プロジェクト一覧",
        "url": "https://aaif.io/projects"
      },
      {
        "name": "AAIF #80：Agent Action Capsule申請",
        "url": "https://github.com/aaif/project-proposals/issues/80"
      },
      {
        "name": "Linux Foundation：AGNTCon + MCPCon",
        "url": "https://events.linuxfoundation.org/agntcon-mcpcon-north-america/"
      }
    ]
  },
  {
    "date": "2026-12-26",
    "level": "MEDIUM",
    "tags": [
      "MCP",
      "Operations",
      "Security",
      "A2A"
    ],
    "title": "MCPドラフトを整合、接続と認証の失敗を明確に",
    "summary": "MCPは定義の食い違いを修正。OpenSandboxは接続解放と認証エラー処理を改善。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認した差分：</strong>12月25日版以降、主要な正式リリースの更新は少なく、MCPのドラフトと運営文書、OpenSandboxの開発ブランチに実質的な変更があった。Agent Routerでは再現性を改善する設定修正が入り、複数レプリカでの相互運用試験は提案段階にある。</p><p><strong>分析：</strong>今日の共通点は、入力形式の差、接続終了、認証エラーを曖昧な失敗として残さないこと。利用中のリリースに含まれる変更かを確かめたうえで、検証項目に落とし込む。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>MCP：</strong>PR #3687はドラフトのJSON SchemaをTypeScript定義に揃えた。フォーム回答では小数、汎用JSON値では小数と<code>null</code>を受理する。従来は同じデータが、参照する定義によって受理・拒否に分かれ得た。これに加え、ツールがエラーを返した場合の出力スキーマ適用と、リソーステンプレート一覧の変更通知を明確にした。新しい正式プロトコル版の公開ではない。PR #3688の複数往復要求の再試行、空フォーム、相対<code>$ref</code>の説明も既存要件の明確化である。</p><p><strong>OpenSandbox：</strong>PR #4172は、クライアントが正常に切断した後に残るHTTP/2のクライアント側・上流側接続を解放する。回帰試験ではソケット状態とファイル記述子を確認しており、長時間稼働で接続が積み上がらないかを見られる。Go SDKのPR #4145は、組み込みの準備確認が401／403を受けた場合、タイムアウトまで待たず元のエラーを返す。429や一部の5xx、カスタムヘルスチェックとは区別する。いずれもmainの変更で、12月24日公開の1.3.2-rc.2に入った変更ではない。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>goose：</strong>1.65.0の正式公開は確認できなかった。夏時間の切替後に、再起動までスケジュール済みレシピが1時間ずれるとの報告（#14553）が出た。再現条件・修正は未確定。</li><li><strong>agentgateway：</strong>旧Istio向けに<code>GatewayClass.status.supportedFeatures</code>を省略する案（#5122）はマージされず終了。関連issueでは旧版への対応を行わず更新を勧めている。Helmのオプションが提供されたわけではない。</li><li><strong>Agent Router：</strong>InferencePoolの例は、移動するイメージタグからv1.1.0へ固定し、endpoint pickerの設定を<code>llm-d.ai/v1</code>に合わせた（#3377）。実装本体の新しい正式版ではない。旧・新MCPの変換、承認の取り消し、レプリカ間のセッション継続を確かめるE2E試験案（#3382）は未マージ。</li><li><strong>A2A：</strong>正式版の更新は確認できない。開いたストリームへのアクセス失効を配信直前に判定する案が#2617に追記されたが、採択済み要件ではない。</li><li><strong>AGENTS.md：</strong>仕様・正式版の重要な差分は確認できない。</li><li><strong>OpenEnv：</strong>正式版1.2.0から新しいリリースは確認できない。並行起動時のコンテナ名衝突への修正案（#1975）は未マージ。</li><li><strong>Agent Skills／Open Responses：</strong>Agent Skillsでは<code>allowed-tools</code>の構文とMCP間の可搬性を明確化する文書案（#721）が更新された。Open Responsesでは新しい正式版や重要な実装差分は確認できない。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>MCP Governance WG：</strong>憲章を既存ルールに合わせた（#3662）。Governance本文の改定はWGの勧告を受けてLead Maintainerが改定手続きに載せる。他の重要なポリシー変更はWGがProcess SEPを後援しCore Maintainersが投票する。今回の更新は手順の新設ではなく、変更の種類ごとに既存の承認経路を読み分けられるようにしたもの。AAIF本体のTechnical Committee、Working Groups、提案一覧・公式告知では、前回以降の加入・卒業・新規採択、イベントや認定の新発表は確認できなかった。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>相互運用試験には正常系の形式一致だけでなく、仕様どおりの境界値、セッション途中の権限変更、切断後の資源回収が必要になる。特にMCPの通知がリソース本体とテンプレートの双方を対象とするなら、キャッシュを別々に持つクライアントでは、どの一覧を更新するかも実装上の確認点になる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>MCPのドラフトを先行検証しているチームは、小数を含むフォーム回答、<code>null</code>の設定値、ツールエラーを同じフィクスチャからSDKとJSON Schema検証器に通し、結果を突き合わせる。OpenSandboxの検証環境では正常切断後の接続数・ファイル記述子数の基準値への復帰を監視し、準備確認の401／403と一時的な429／5xxを異なるクラスで集計する。gooseの定時処理を夏時間のある地域で使う場合は、予定時刻と実発火時刻を別々に記録すると報告の影響を切り分けやすい。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>MCPドラフト修正の次期仕様・SDKへの収録と、古い検証器との挙動差。</li><li>OpenSandboxの接続解放・認証エラー処理が入る最初の正式版。</li><li>Agent Routerの複数レプリカE2E試験と、A2Aの既存ストリームへの失効規則。</li><li>goose 1.65.0の配布とタイムゾーン報告、AAIFの正式な加入・認定告知。</li></ul>"
      }
    ],
    "sources": [
      {
        "name": "MCP #3687：ドラフトJSON Schemaの整合",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3687"
      },
      {
        "name": "MCP #3688：再試行・空フォーム・相対参照の説明",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3688"
      },
      {
        "name": "MCP #3662：Governance WG憲章",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3662"
      },
      {
        "name": "MCP Releases",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      },
      {
        "name": "OpenSandbox #4172：HTTP/2接続解放",
        "url": "https://github.com/opensandbox-group/OpenSandbox/pull/4172"
      },
      {
        "name": "OpenSandbox #4145：準備確認の認証エラー",
        "url": "https://github.com/opensandbox-group/OpenSandbox/pull/4145"
      },
      {
        "name": "OpenSandbox Releases",
        "url": "https://github.com/opensandbox-group/OpenSandbox/releases"
      },
      {
        "name": "goose Releases",
        "url": "https://github.com/aaif-goose/goose/releases"
      },
      {
        "name": "goose #14553：夏時間切替時のスケジュール報告",
        "url": "https://github.com/aaif-goose/goose/issues/14553"
      },
      {
        "name": "agentgateway #5122：旧Istio向けオプション案",
        "url": "https://github.com/agentgateway/agentgateway/pull/5122"
      },
      {
        "name": "agentgateway #5081：互換性の扱い",
        "url": "https://github.com/agentgateway/agentgateway/issues/5081"
      },
      {
        "name": "Agent Router #3377：InferencePool例の再現性",
        "url": "https://github.com/theagentrouter/agent-router/pull/3377"
      },
      {
        "name": "Agent Router #3382：複数レプリカのE2E試験案",
        "url": "https://github.com/theagentrouter/agent-router/pull/3382"
      },
      {
        "name": "Agent Router Release Notes",
        "url": "https://theagentrouter.ai/release-notes/"
      },
      {
        "name": "A2A #2617：ストリームへのアクセス失効",
        "url": "https://github.com/a2aproject/A2A/issues/2617"
      },
      {
        "name": "A2A Releases",
        "url": "https://github.com/a2aproject/A2A/releases"
      },
      {
        "name": "AGENTS.md公式GitHub",
        "url": "https://github.com/agentsmd/agents.md"
      },
      {
        "name": "OpenEnv Releases",
        "url": "https://github.com/openenv/OpenEnv/releases"
      },
      {
        "name": "OpenEnv #1975：並行起動のコンテナ名修正案",
        "url": "https://github.com/openenv/OpenEnv/pull/1975"
      },
      {
        "name": "Agent Skills #721：allowed-toolsの文書案",
        "url": "https://github.com/agentskills/agentskills/pull/721"
      },
      {
        "name": "Open Responses公式GitHub",
        "url": "https://github.com/openresponses/openresponses"
      },
      {
        "name": "AAIF Technical Committee",
        "url": "https://github.com/aaif/technical-committee"
      },
      {
        "name": "AAIF Working Groups Calendar",
        "url": "https://aaif.io/working-groups/calendar"
      },
      {
        "name": "AAIF Project Proposals",
        "url": "https://github.com/aaif/project-proposals/issues"
      },
      {
        "name": "AAIF Projects",
        "url": "https://aaif.io/projects"
      },
      {
        "name": "AAIF公式ニュース",
        "url": "https://aaif.io/news"
      },
      {
        "name": "Linux Foundation：AGNTCon + MCPCon",
        "url": "https://events.linuxfoundation.org/agntcon-mcpcon-north-america/"
      }
    ]
  },
  {
    "date": "2026-12-25",
    "level": "MEDIUM",
    "tags": [
      "Operations",
      "Security",
      "MCP",
      "A2A"
    ],
    "title": "OpenEnv 1.2.0、評価と実行の状態を明確に",
    "summary": "OpenEnvが評価前検査を正式収録。OpenSandbox RCとgooseも実行管理を更新。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認した差分：</strong>12月24日版以降、OpenEnv 1.2.0が正式公開され、前回は開発ブランチの変更だった実行前検査を収録した。OpenSandboxは1.3.2-rc.2を公開。gooseでは外部エージェントを扱うACPの実行経路を分離する変更がmainに入った。正式版、リリース候補、未配布の変更を区別して読む必要がある。</p><p><strong>分析：</strong>共通点は、実行前の前提と実行後の状態を、推測ではなく個別の信号で確認できるようにしたこと。評価基盤ではトークン内訳と実行可否が、運用基盤ではキャンセルと承認状態が主な改善点になる。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>OpenEnv 1.2.0（12月24日公開）：</strong>評価の実行前にCPU・メモリ・ディスクの宣言値を記録し、制限時間が選択したポリシーの上限を超える試行はHarborで起動しない。宣言値は実行中の使用量を保証しない。Capture ProxyはResponses APIの通常JSONと最終SSEイベントの両方で、キャッシュ済み入力トークンと推論トークンの内訳を保持する。合計トークン数は変えないため、コスト分析では内訳の欠落と実際のゼロを区別できる。KernRLでは標準出力だけで合否を判断しないよう改めたが、評価対象と採点の完全な分離は別課題。</p><p><strong>OpenSandbox 1.3.2-rc.2（12月24日公開）：</strong>Fast Sandboxの対応テンプレートでPVCを永続ボリュームとして扱う機能と、フォアグラウンド実行を接続断でキャンセルする任意設定が入った。作成時の既定送信ポリシーを維持するため、ポリシー全体を置き換える旧PUT経路は廃止され、実行時の変更は差分APIに移る。RCの配布はイメージのみで、CLI・SDKパッケージは安定版待ち。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>goose：</strong>ACPエージェントをモデルプロバイダーとして扱わず、独自のステップ列で実行するPR #14351をmainへ統合。ターン取消時に<code>session/cancel</code>を送り、未回答の承認カードを取り下げる。中断された送信済み入力を次回に自動再送しない。1.65.0の公開PRはまだ開いており、この変更が正式版に含まれるとは確認していない。</li><li><strong>MCP：</strong>Pythonサーバー入門（#3685）がサンプルと揃い、出力スキーマ、構造化結果、ツール注釈を説明するようになった。対象は2026-07-28版とドラフトの文書で、プロトコル改訂ではない。</li><li><strong>agentgateway：</strong>HBONEメトリクス試験のポート競合対策はmain入り。開いたMCPセッションにも認可取り消しが反映されることをHTTP・SSE両経路で検証するPR #5117は未マージの回帰試験で、本番機能追加ではない。</li><li><strong>A2A：</strong>正式仕様の新リリースは確認できない。既存ストリームに権限取り消しをいつ適用するかはissue #2617で引き続き議論中であり、仕様変更としては扱わない。</li><li><strong>Agent Router：</strong>新しい正式版やmain差分は確認できない。コスト計測の実装・レビュー担当を募るissue #3330が更新された。プロジェクト側の議論で、AAIFの新しいWG発足ではない。</li><li><strong>AGENTS.md：</strong>公式リポジトリに新しい重要差分は確認できない。<strong>Agent Skills／Open Responses：</strong>インストール済みスキルの版識別メタデータ案と、SSEイベント名の適合性検証案を確認したが、正式仕様の変更ではない。</li><li><strong>OpenSandboxのmain：</strong>RC公開後、<code>execd</code>のライフサイクルフックの状態を、ログを読まずに取得する読み取り専用API（#4049）を統合。起動状態や連続失敗を返すが、フックのコマンド・出力は返さない。アクセストークンの検証は維持される。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIFのTechnical Committee、Working Groupsカレンダー、公式ニュース、提案リポジトリを確認した。前回以降、新規加入・卒業、新たな採択、認定・イベントの正式発表は確認できなかった。Entente Protocol #86は引き続き申請段階。Linux Foundationが案内する次回の北米AGNTCon + MCPConは、既報どおり2027年4月28〜29日にサンフランシスコで予定されている。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>監視対象をHTTP成功率から、利用量の内訳、エージェントの取消状態、サンドボックスの起動状態へ広げると、障害時の判断がしやすい。例えば接続断はキャンセル要求の契機であって、外部操作が取り消された証拠ではない。ゲートウェイの認可変更についても、更新が受理された時点と、既存セッションで実際に拒否された時点を分けて記録したい。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>OpenEnvの更新時は同じ評価入力をJSON・SSEで流し、内訳の欠落や二重計上がないか確認する。OpenSandboxのRCは検証環境で試し、旧PUTの利用箇所を洗い出す。PVC利用では再開後のデータの永続性と、接続断時のプロセス終了を別々に確認する。gooseでは取消後に承認カードが残らないことを確かめ、外部書き込みを伴う処理は、確定状態を照会できるまで自動再送しない。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenSandbox 1.3.2安定版の配布と、実行取消・永続ボリューム・フック状態APIの収録範囲。</li><li>goose 1.65.0の正式公開と、ACP変更が最初に収録される版。</li><li>agentgatewayの既存セッション向け認可回帰試験、A2Aの既存ストリームに対する失効方針。</li><li>Ententeの審査結果と、AAIFの正式な追加プロジェクト・認定告知。</li></ul>"
      }
    ],
    "sources": [
      {
        "name": "OpenEnv v1.2.0 正式リリース",
        "url": "https://github.com/openenv/OpenEnv/releases/tag/v1.2.0"
      },
      {
        "name": "OpenEnv #1700：リソースと時間上限",
        "url": "https://github.com/openenv/OpenEnv/pull/1700"
      },
      {
        "name": "OpenEnv #1881：トークン内訳の保持",
        "url": "https://github.com/openenv/OpenEnv/pull/1881"
      },
      {
        "name": "OpenEnv #1863：KernRL評価の修正",
        "url": "https://github.com/openenv/OpenEnv/pull/1863"
      },
      {
        "name": "OpenSandbox 1.3.2-rc.2",
        "url": "https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.2-rc.2"
      },
      {
        "name": "OpenSandbox #4049：ライフサイクル状態",
        "url": "https://github.com/opensandbox-group/OpenSandbox/pull/4049"
      },
      {
        "name": "goose #14351：ACPの実行経路分離",
        "url": "https://github.com/aaif-goose/goose/pull/14351"
      },
      {
        "name": "goose #14506：1.65.0リリース準備",
        "url": "https://github.com/aaif-goose/goose/pull/14506"
      },
      {
        "name": "goose Releases",
        "url": "https://github.com/aaif-goose/goose/releases"
      },
      {
        "name": "MCP #3685：Pythonサーバーの入門文書",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3685"
      },
      {
        "name": "MCP Releases",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      },
      {
        "name": "agentgateway #5120：HBONEの試験修正",
        "url": "https://github.com/agentgateway/agentgateway/pull/5120"
      },
      {
        "name": "agentgateway #5117：セッションの認可回帰試験",
        "url": "https://github.com/agentgateway/agentgateway/pull/5117"
      },
      {
        "name": "A2A #2617：ストリームのアクセス失効",
        "url": "https://github.com/a2aproject/A2A/issues/2617"
      },
      {
        "name": "A2A Releases",
        "url": "https://github.com/a2aproject/A2A/releases"
      },
      {
        "name": "Agent Router #3330：コスト計測",
        "url": "https://github.com/theagentrouter/agent-router/issues/3330"
      },
      {
        "name": "Agent Router Release Notes",
        "url": "https://theagentrouter.ai/release-notes/"
      },
      {
        "name": "AGENTS.md 公式リポジトリ",
        "url": "https://github.com/agentsmd/agents.md"
      },
      {
        "name": "Agent Skills #727：版識別の提案",
        "url": "https://github.com/agentskills/agentskills/issues/727"
      },
      {
        "name": "Open Responses #103：SSEの適合性",
        "url": "https://github.com/openresponses/openresponses/pull/103"
      },
      {
        "name": "AAIF Technical Committee",
        "url": "https://aaif.io/tc"
      },
      {
        "name": "AAIF Working Groups Calendar",
        "url": "https://aaif.io/working-groups/calendar"
      },
      {
        "name": "AAIF公式ニュース",
        "url": "https://aaif.io/news"
      },
      {
        "name": "AAIF #86：Ententeのプロジェクト申請",
        "url": "https://github.com/aaif/project-proposals/issues/86"
      },
      {
        "name": "Linux Foundation：AGNTCon + MCPCon",
        "url": "https://events.linuxfoundation.org/agntcon-mcpcon-north-america/"
      }
    ]
  },
  {
    "date": "2026-12-24",
    "level": "MEDIUM",
    "tags": [
      "Operations",
      "Security",
      "MCP",
      "A2A"
    ],
    "title": "拒否応答を構造化、実行の成否を明確に",
    "summary": "agentgatewayが拒否応答を拡張。OpenEnvとOpenSandboxも失敗を判別しやすくした。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認範囲：</strong>12月23日版以降、24日朝（日本時間）まで。agentgatewayのガードレール拒否応答、OpenEnvの実行前検証、OpenSandboxのストリーム終了判定にmainの更新があった。goose 1.65.0は公開準備中で、MCPの仕様提案やgooseのA2A受信案も未採択・未リリースとして扱う。</p><p><strong>分析：</strong>拒否・起動前不合格・途中切断を同じ「失敗」にまとめず、呼び出し元が次の行動を選べる情報を返す変更が目立つ。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>agentgateway：</strong>PR #5112をmainへ統合。ガードレールの拒否本文にCEL式 <code>bodyExpression</code> を指定し、判定結果を基にクライアント向けのJSONなどを生成できる。従来は固定文言か、ストリーミングと相性の悪い汎用変換を組み合わせる必要があった。静的な <code>message</code> との併用は不可で、式の評価に失敗しても元の拒否応答を返す。拒否を成功へ変える機能ではない。別のPR #5110は、構造化出力の検証に失敗した非ストリーミング応答をログへ記録する際にも、応答側のガードを適用する修正案。まだ未マージで、ストリーミングのログ設計は別論点である。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>goose：</strong>mainで1.65.0へバージョン更新。公開用PR #14506はテスト段階で、リリース一覧で確認できた正式版は1.64.0。候補にはMCPのリソース・プロンプト一覧のページ送りと、起動単位のMCPランチャーログが含まれる。A2Aサーバーとして依頼を受ける #14492 は別の設計案で、外向きの呼び出しは対象外。</li><li><strong>MCP：</strong>新しい仕様リリースは確認できない。SEP-3681は、一覧取得時と呼び出し時で定義が変わった場合に備え、ツール等の定義を識別する <code>versionTag</code> を提案。SEP-3676の型付きツール結果の統一、SEP-3570のTasks本体昇格も審議中。</li><li><strong>Agent Router：</strong>新しい正式版は確認できず、公式ノートはv1.3.0。issue #3353ではMistralの出力長上限による停止が、変換先で通常完了と扱われるとの報告が出た。修正済みではない。</li><li><strong>A2A：</strong>正式仕様のリリース差分は確認できない。再開したRESTストリームでは初回のTaskイベントが省略され得ることを明記するPR #2591が未マージ。同一接続での再開と再取得を区別する論点になる。</li><li><strong>AGENTS.md：</strong>形式の変更は確認できない。公開サイトのクリップボード操作に失敗した場合、選択可能なMarkdownを提示するPR #276は未マージ。</li><li><strong>OpenEnv：</strong>PR #1700をmainへ統合。静的検証でCPU・メモリ・ディスクとエピソードの制限時間を別個に記録し、ポリシーの時間上限を越えるとHarborの試行を起動しない。宣言値を記録する検査であり、実測の負荷試験ではない。</li><li><strong>OpenSandbox：</strong>C# SDKは隔離実行のストリームが終端イベントなしで切れた場合に例外を返すようmainで修正。Go SDKは送信ポリシー更新時に既存接続の切断を要求するオプションを追加（テンプレート型では無視される）。12月20日公開の1.3.2-rc.1は今回の差分より前で、SDK配布は安定版で行う方針。</li><li><strong>Agent Skills／Open Responses：</strong>新しい正式仕様の公開は確認できない。自動検出を避けた評価ベースラインの文書案（#734）と、日付付きOpenAPIの互換性チェックを強める案（#99）を確認。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>AAIF：</strong>新規申請のEntente Protocol（#86）は、組織をまたぐエージェント間の合意に目的・データ範囲・人による承認条件を記録し、A2A拡張とMCPツールの両方に載せる構想。提出者による提案で、AAIFへの加入やA2Aでの採択を示すものではない。Technical Committee、Working Groupsの公開情報、AAIF・Linux Foundationの告知では新規加入・卒業、認定の新たな正式発表は確認できなかった。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>APIの互換性は、同じJSONを返すことだけでは測れない。拒否理由が途中の変換で消えないこと、MCPツールが利用者の確認時から変わっていないこと、ストリーム切断が終了と混同されないことまで含め、呼び出し前後の挙動をテストする必要がある。SEP-3681はそのうち「確認した定義と実行時の定義が一致するか」を扱う提案である。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>ゲートウェイでは拒否コードと利用者向けの説明を分け、公開本文には入力内容や内部判定の詳細を含めない。固定本文、構造化本文、CEL評価失敗を通常応答とストリーミングで確認し、ログにも機微なデータが残らないか確認する。評価・実行基盤では、時間上限超過による未起動、終端なし切断、正常終了を別指標にする。異常終了は成功率や学習用データに混ぜず、外部への書き込みを伴うタスクは結果が不明なまま自動再試行しない。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>goose 1.65.0の正式タグと成果物、A2A受信案の認可・承認設計。</li><li>agentgateway #5110の統合とログ対策の対象、OpenEnvとOpenSandboxの正式版への収録。</li><li>MCP SEP-3681の互換性判定と更新時の挙動、A2A #2591の決着。</li><li>Entente #86のTC審査と、AAIFの正式な採択・オンボーディング発表。</li></ul>"
      }
    ],
    "sources": [
      {
        "name": "agentgateway PR #5112：拒否応答のbodyExpression",
        "url": "https://github.com/agentgateway/agentgateway/pull/5112"
      },
      {
        "name": "agentgateway PR #5110：スキーマ失敗時のログ保護案",
        "url": "https://github.com/agentgateway/agentgateway/pull/5110"
      },
      {
        "name": "agentgateway Releases",
        "url": "https://github.com/agentgateway/agentgateway/releases"
      },
      {
        "name": "goose PR #14506：v1.65.0リリース準備",
        "url": "https://github.com/aaif-goose/goose/pull/14506"
      },
      {
        "name": "goose Releases",
        "url": "https://github.com/aaif-goose/goose/releases"
      },
      {
        "name": "goose #14492：A2A受信設計案",
        "url": "https://github.com/aaif-goose/goose/issues/14492"
      },
      {
        "name": "MCP SEP-3681：プリミティブのバージョンタグ",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3681"
      },
      {
        "name": "MCP SEP-3676：型付きツール結果",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3676"
      },
      {
        "name": "MCP SEP-3570：Tasksの本体昇格案",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3570"
      },
      {
        "name": "MCP Releases",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      },
      {
        "name": "Agent Router #3353：出力長上限の停止理由",
        "url": "https://github.com/theagentrouter/agent-router/issues/3353"
      },
      {
        "name": "Agent Router Release Notes",
        "url": "https://theagentrouter.ai/release-notes/"
      },
      {
        "name": "A2A PR #2591：RESTストリーム再開",
        "url": "https://github.com/a2aproject/A2A/pull/2591"
      },
      {
        "name": "A2A Releases",
        "url": "https://github.com/a2aproject/A2A/releases"
      },
      {
        "name": "AGENTS.md PR #276：コピー操作の代替表示",
        "url": "https://github.com/agentsmd/agents.md/pull/276"
      },
      {
        "name": "OpenEnv PR #1700：リソースと時間上限の静的検証",
        "url": "https://github.com/openenv/OpenEnv/pull/1700"
      },
      {
        "name": "OpenSandbox PR #3893：C#の途中切断検知",
        "url": "https://github.com/opensandbox-group/OpenSandbox/pull/3893"
      },
      {
        "name": "OpenSandbox PR #3548：Go SDKのdropEstablished",
        "url": "https://github.com/opensandbox-group/OpenSandbox/pull/3548"
      },
      {
        "name": "OpenSandbox Releases",
        "url": "https://github.com/opensandbox-group/OpenSandbox/releases"
      },
      {
        "name": "Agent Skills PR #734：評価ベースライン",
        "url": "https://github.com/agentskills/agentskills/pull/734"
      },
      {
        "name": "Open Responses PR #99：OpenAPI互換性検査",
        "url": "https://github.com/openresponses/openresponses/pull/99"
      },
      {
        "name": "AAIF Project Proposal #86：Entente Protocol",
        "url": "https://github.com/aaif/project-proposals/issues/86"
      },
      {
        "name": "AAIF Technical Committee",
        "url": "https://github.com/aaif/technical-committee"
      },
      {
        "name": "AAIF公式プロジェクト一覧",
        "url": "https://aaif.io/projects"
      },
      {
        "name": "AAIF Working Groups Calendar",
        "url": "https://aaif.io/working-groups/calendar"
      },
      {
        "name": "Linux Foundation：AGNTCon + MCPCon",
        "url": "https://events.linuxfoundation.org/agntcon-mcpcon-north-america/"
      }
    ]
  },
  {
    "date": "2026-12-23",
    "level": "MEDIUM",
    "tags": [
      "Security",
      "Operations",
      "MCP",
      "A2A"
    ],
    "title": "Extension serverをmTLS化、schema失敗を明示",
    "summary": "Agent Routerが制御面通信を暗号化。agentgatewayは構造化出力の失敗をclientへ保持する。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>Agent Router mainは、controllerとEnvoy Gateway間のextension serverを任意でTLS／mTLS化し、証明書を再起動なしでreloadできるようにした。agentgateway mainは、providerが返す<code>schema_enforcement_failed</code>を成功終了へ変換せず、OpenAI Chat Completions／Responsesの失敗としてclientへ伝える実装を統合した。MCPではcontribution文書を現行policyへ揃える更新、A2Aでは冪等key案の分散実装条件に関する議論が進んだ。</p><p><strong>分析：</strong>本日の共通項は、Agent基盤の「制御面を暗号化する」「構造化出力の失敗を成功に見せない」「retryの所有権をfencingする」という失敗境界の明確化である。ただし主要変更はmain段階、A2Aはissue上の提案であり、正式release・採択済み仕様としては扱わない。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p>Agent Router commit <code>13cf7d5</code>はextension serverへserver TLSとclient証明書検証を追加した。HelmではSecretをmountし、client CAを指定するとmTLSとなる。最小TLS 1.2、gRPC用ALPN、cert-manager等が更新したserver証明書・key・client CAのhandshake単位reloadを実装し、更新失敗時は直前の有効設定を継続する。KubernetesのgRPC probeがTLSを使えないためhealth checkは別のplaintext portへ分離される。併せてOpenSSF Scorecard公開commitはworkflow tokenを既定read-onlyへ絞り、不要なpackages／id-token write権限を除いた。</p><p>agentgateway commit <code>d9bd5de</code>はAnthropicの<code>schema_enforcement_failed</code>を内部StopReasonへ保持し、Responsesでは<code>failed</code>＋error、Chat Completionsではerror eventまたはHTTP 400として返す。未完成JSONを通常のfinish reasonへ畳み込まず、response prompt guardもerror responseには再適用しない。課金・利用量のlogは元responseから保持するため、clientの失敗判定と運用会計を両立する。Claude Opus 5.6のcatalog登録も同commitに含まれる。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>commit <code>5f5e486</code>でREADME／CONTRIBUTINGを現行policyへ整合。通常PRでbug、editorial、example、schemaの非挙動変更、testを扱え、normativeなprotocol変更はWG LeadまたはCore MaintainerがSEP queueへ入れること、sponsorship前のdraft PRを許すことを明文化した。新policyではなく手順の明確化である。token pass-through issue #3413では、同一projectでもdomain名でなくaudience／protected resourceを基準に判断すべきとの議論が更新された。</li><li><strong>goose：</strong>commit <code>2c15ebd</code>でGitHub updaterがinstall後のrestart要求と失敗通知を表示する。model buttonにはprovider表示も追加。release最新はv1.64.0のままで、これらは未収録。権限設定自己書換えissue #14479はmaintainerが脆弱性としては採らず、必要ならgoose／ACP／tool executionを外部sandboxへ置くべきとしてcloseした。</li><li><strong>Agent Router：</strong>TLS／mTLSとScorecard hardeningはv1.3.0後のmain差分。既定はplaintextのままのopt-inである。</li><li><strong>agentgateway：</strong>schema failure処理とOpus 5.6はv1.8.1後、v1.9.0-alpha.1後のmain差分である。</li><li><strong>A2A：</strong>protocol release差分はない。idempotency key案 #2693では、lease更新だけではprocess pause後の二重実行を防げず、再取得ごとに変わるfencing tokenとatomic bindを使い、bind成功前にAgentを起動しない案まで具体化した。</li><li><strong>AGENTS.md：</strong>前回以降のcommit／release差分は確認できない。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF project proposal #85のInformational Value Protocol（IVP）はopenのまま、記録したevidenceと、それを組織判断に使うauthorityを分離する責任仕様の協働案が議論された。ContextForge proposal #39は「Under Review」で、registry・discovery・governanceを担い、agentgatewayをruntime connectivity、Agent RouterをEnvoy系routingと位置付ける差別化説明が追加された。いずれもTC採択、加入、卒業を意味しない。</p><p>AAIF公式calendarでは12月22日にAttestation &amp; Evidence、Accuracy &amp; Reliability、Security &amp; Privacy、23日にAgentic Commerceの会合が掲載されている。TC、Working Group成果物、認定、security advisory、新規project加入・卒業について、前回レポート以降の正式発表は確認できない。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>第一は<strong>Agent control planeのzero-trust化</strong>で、data planeの外側にあるextension gRPCも証明書検証とrotation対象になる。第二は<strong>semantic failureのtransport保存</strong>で、HTTP 200や通常finishへ丸めず、schema不一致をmachine-readable errorとして端から端まで運ぶ。第三は<strong>retry ownership</strong>で、keyの重複検査だけでなく、lease喪失後の古いworkerをfencingし、task IDとのbindをatomicにする方向へ進んでいる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>Agent RouterのPoCでは、server-only TLSとmTLSを分け、正しいclient証明書、未提示、別CA、期限切れ、CA rotation、壊れたSecret更新を試す。新規接続が新証明書へ切り替わる一方、reload失敗時はlast-known-goodが使われることをlogとmetricで確認する。plaintext health portはService／NetworkPolicyでprobe元だけへ閉じ、業務trafficを受けないことを検証する。</p><p>agentgatewayでは、schema違反をresponse failure率へ計上しつつ、usage／costを欠落させないdashboardを作る。stream途中のerrorで<code>[DONE]</code>が来ない場合もclientが完了扱いしないこと、prompt guardがerror本文を書き換えないことを試験する。A2A retryは、同一caller・同一payload、異なるpayload、lease切れ、worker pause、atomic bind失敗をfault injectionし、二重の外部副作用が0件であることをrelease gateに置く。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Agent Router TLS／mTLSとScorecard hardeningを収録する次期release、upgrade note、既定値変更。</li><li>health用plaintext portのNetworkPolicy例と、証明書reload失敗metric。</li><li>agentgateway schema failure処理のstable release収録とprovider間互換性。</li><li>A2A idempotency proposalの正式extension／spec化、fencing token、TCK追加。</li><li>MCPのtoken audience解釈、SEP queue、2027年3月30日releaseへ入るnormative変更。</li><li>goose updater通知のrelease収録と、外部sandboxを前提としたpermission設計文書。</li><li>IVP #85、ContextForge #39のTC sponsor／review結果。新規加入が確定した場合は監視対象へ追加する。</li></ul>"
      }
    ],
    "sources": [
      {
        "name": "Agent Router: support TLS and mutual TLS for extension server",
        "url": "https://github.com/theagentrouter/agent-router/commit/13cf7d5a38830e4399017a6a1360310ca833b12f"
      },
      {
        "name": "Agent Router: publish OpenSSF Scorecard results",
        "url": "https://github.com/theagentrouter/agent-router/commit/82b909cf4f416a9afac0795a52ca75b7d5cb44a7"
      },
      {
        "name": "agentgateway: add Claude Opus 5.6 and handle schema enforcement failures",
        "url": "https://github.com/agentgateway/agentgateway/commit/d9bd5decb9fb2fe79ec5f36293b08e072a828b39"
      },
      {
        "name": "MCP: reconcile contribution docs with current policy",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/5f5e4866c9c211552904c14ea60fe2b33dd83a31"
      },
      {
        "name": "MCP issue #3413: access token audience and pass-through",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/issues/3413"
      },
      {
        "name": "goose: GitHub updater restart and failure notices",
        "url": "https://github.com/aaif-goose/goose/commit/2c15ebd09365436b0e81a1d482f0e9bfef1708f8"
      },
      {
        "name": "goose: show provider display name on model button",
        "url": "https://github.com/aaif-goose/goose/commit/5e5728c80f64f8e89188adf3be82a3765d0f0f6f"
      },
      {
        "name": "goose issue #14479: permission.yaml self-modification discussion",
        "url": "https://github.com/aaif-goose/goose/issues/14479"
      },
      {
        "name": "A2A issue #2693: idempotency keys for safe retries",
        "url": "https://github.com/a2aproject/A2A/issues/2693"
      },
      {
        "name": "AAIF proposal #85: Informational Value Protocol",
        "url": "https://github.com/aaif/project-proposals/issues/85"
      },
      {
        "name": "AAIF proposal #39: ContextForge Hosted Project Application",
        "url": "https://github.com/aaif/project-proposals/issues/39"
      },
      {
        "name": "AAIF Working Groups calendar",
        "url": "https://aaif.io/working-groups/calendar"
      },
      {
        "name": "agentgateway releases",
        "url": "https://github.com/agentgateway/agentgateway/releases"
      },
      {
        "name": "goose releases",
        "url": "https://github.com/aaif-goose/goose/releases"
      }
    ]
  },
  {
    "date": "2026-12-22",
    "level": "MEDIUM",
    "tags": [
      "Operations",
      "Security",
      "MCP",
      "A2A"
    ],
    "title": "Bedrock Converseを直結、traceメモリを削減",
    "summary": "Agent Router mainがAWS SDK経路とmodel追跡を拡張。A2Aでは安全な再試行が仕様候補へ。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>Agent Router mainに、AWS SDKのBedrock Converse／ConverseStreamをnative ingressとして受ける実装、Bedrock adaptive thinkingの互換修正、実際に選択されたmodel名のrequest段階での記録、trace入力の二重copyを避ける修正が同日に統合された。MCP公式のExtension Support MatrixにはClaude CodeのEvents対応が追記され、A2Aでは副作用を伴う処理を安全に再試行するidempotency key案が新規提案された。</p><p><strong>分析：</strong>本日の共通点は、Agent通信を「変換して届かせる」だけでなく、元protocolを保った経路、実際に選択したmodel、再試行時の同一性を運用証拠として残すことにある。ただしAgent Routerの変更はmain段階、A2A案と新規AAIF project proposalは審議前であり、正式release・仕様・採択済みprojectとして扱ってはならない。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p>Agent Router commit <code>f26be96</code>は、AWS SDK clientが<code>/aws-bedrock/model/{modelId}/converse</code>または<code>converse-stream</code>をGatewayへ直接送れるnative ingressを追加した。Bedrock runtime向けではrequest bodyを変換せず、upstream pathだけを書き換える。model IDを<code>x-ai-eg-model</code>へ設定するため、既存のroute match、model override、fallback、load balancingを使える。AWSBedrock、AWSAnthropic、AWSOpenAI backend以外は422で拒否し、usageは通常responseまたはevent streamのmetadataからmetrics／traceへ記録する。</p><p>同日のtracing修正は、sampled spanの<code>input.value</code>用にprompt body全体を文字列copyしていた処理を、既存bufferを参照するStringViewへ変更した。commit記載の1000並行benchmarkでは、extproc最大memoryがstreamingで20 GiBから16.3 GiB、non-streamingで13.8 GiBから12.4 GiBへ低下した。入力をtraceへ記録するprivacy設定自体を変えるものではなく、同じpayloadの二重保持を減らす性能修正である。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>Agent Router：</strong>Bedrock Converse native ingressに加え、Claude Code等が送る<code>adaptive</code> thinkingをBedrock OpenAI互換endpoint向けの<code>enabled</code>へ変換する修正を統合。13 modelでadaptive拒否／enabled受理を確認したとしている。<code>model_name_override</code>をrequest phaseでdynamic metadataへ出すため、失敗responseやcost未設定時も、fallback先へ実際に送ったmodelをaccess logへ残せる。model IDと表示名を分離する<code>modelDisplayName</code>も追加された。いずれもv1.3.0後のmain差分である。</li><li><strong>MCP：</strong>公式Extension Support MatrixでClaude CodeのEventsをPoll／push対応と記録。public betaはv2.1.345以降、確認されたpackageは<code>events/poll</code>と<code>events/stream</code>を実装し、webhook subscriptionは未対応。protocol revisionや正式releaseの変更ではない。</li><li><strong>A2A：</strong>issue #2693で、<code>message/send</code>等へcaller単位のoptional idempotency keyを付け、timeout後のretryでAgentや課金・メール送信を二重実行しない案が提示された。最低24時間保持、同じkeyで異なるpayloadは拒否する案だが、未採択である。</li><li><strong>goose：</strong>新release・main mergeは確認できない。ACPのfile editを標準<code>ToolCallContent::Diff</code>として通知し、Zed等でnative diffを表示可能にするissue #14447がopenとなった。</li><li><strong>agentgateway、AGENTS.md：</strong>前回レポート以降の新規release・実装差分は確認できない。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF project-proposalsにInformational Value Protocol（IVP）のSandbox提案 #85が新規提出された。人／Agentの情報提供、artifact lineage、経済的assertionを閉じたJSON schemaで交換し、stdio MCP bindingとPython SDKを持つ実験projectである。提案者自身が、TC sponsor、外部adoption、独立security audit、A2A mappingは未確認または未実装と明記している。これは加入決定ではなく、以後の審査対象である。</p><p>AAIF Technical Committee、既存10 projectの加入・卒業、認定、security advisoryには新しい確定変更を確認できない。AAIF公式blogは、Agentが大量の実装を進めても、設計判断の理由を他Agentへ渡せなければ人間がcoordination bottleneckとして残ると指摘し、business constraintを定めるpolicyは人間の管理領域に残す実践を紹介した。これは正式policyではないが、Working Groupのobservability、attestation、human controlを運用へ落とす具体例になる。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>第一の流れは<strong>native protocol ingress</strong>である。AWS ConverseをOpenAI形式へ一度変換せず、bodyを保ったままGatewayのrouting、認証、fallback、metricsへ接続することで、SDK互換性と統制点を両立する。第二は<strong>実効状態の観測</strong>で、requested modelだけでなくoverride／fallback後のmodelをrequest時点で記録する。第三は<strong>副作用を伴うAgent処理のsafe retry</strong>であり、A2Aのidempotency案はnetwork timeoutを二重実行へ変えないための標準化候補である。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>Bedrock経路のPoCでは、通常／streaming、inference profile ARNやaliasに含まれるencoded slash、fallback、retry、422拒否、SigV4再署名を確認する。特にEnvoy Gateway既定ではencoded slashがredirectされるため、<code>UnescapeAndForward</code>または<code>KeepUnchanged</code>の選択とsecurity影響を明示する。event stream内のexception frameがHTTP 200のまま通過し、metrics／traceで成功扱いになり得る既知制限も、application-level error検知で補う必要がある。</p><p>observabilityでは<code>requested_model</code>、<code>backend_name</code>、<code>model_name_override</code>、retry回数、idempotency key、最終task IDを一つのtraceへ束縛する。prompt記録を有効にする場合、今回のmemory削減を機密情報のredactionと混同せず、<code>HideInputs</code>等のprivacy設定を別途検証する。A2A retryは同一caller・同一payloadで同じtask IDへ収束し、payload差分と期限切れkeyを拒否する試験を追加する。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Bedrock Converse、tracing memory、model metadataを収録するAgent Router次期releaseとupgrade note。</li><li>encoded slash、event-stream exception、oversized tool schemaに対するBedrock経路の失敗判定。</li><li>A2A idempotency keyの格納場所、retention、caller binding、TCK追加。</li><li>MCP Streamable HTTPでnon-SSE responseや即時EOFがreconnect stormを起こすissue #3673。</li><li>Claude Code Eventsのwebhook対応と、MCP extension matrixの実装証拠更新。</li><li>goose ACP structured diff issue #14447の実装・client interoperability。</li><li>IVP proposal #85のTC sponsor、Sandbox採択、独立実装、security review。</li><li>AAIF TC、Working Groups、認定、加入・卒業project、security advisoryの正式発表。</li></ul>"
      }
    ],
    "sources": [
      {
        "name": "Agent Router: add native AWS Bedrock Converse ingress",
        "url": "https://github.com/theagentrouter/agent-router/commit/f26be96b1032dc1a870edc587054be66eac3a693"
      },
      {
        "name": "Agent Router: avoid copying request body into span input.value",
        "url": "https://github.com/theagentrouter/agent-router/commit/3db4707523635605ce51d85a7c5cc36099f50061"
      },
      {
        "name": "Agent Router: enable thinking for Bedrock adaptive requests",
        "url": "https://github.com/theagentrouter/agent-router/commit/24633983f720b487e98d92077ca0ef9ad5acb8a8"
      },
      {
        "name": "Agent Router: emit model_name_override from request phase",
        "url": "https://github.com/theagentrouter/agent-router/commit/ea09f1001dcb044c2c5623f847ae89467052f85a"
      },
      {
        "name": "Agent Router: add per-model display names",
        "url": "https://github.com/theagentrouter/agent-router/commit/95686ffac9bdcdd19253e2c8ba6842d838322ce4"
      },
      {
        "name": "MCP: mark Claude Code Events support in extension matrix",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/43e2083f8df5ee10b3d07ead4b63a358d4b84200"
      },
      {
        "name": "A2A issue #2693: idempotency keys for safe retries",
        "url": "https://github.com/a2aproject/A2A/issues/2693"
      },
      {
        "name": "goose issue #14447: standard ACP Diff blocks for file edits",
        "url": "https://github.com/aaif-goose/goose/issues/14447"
      },
      {
        "name": "AAIF proposal #85: Informational Value Protocol",
        "url": "https://github.com/aaif/project-proposals/issues/85"
      },
      {
        "name": "AAIF blog: James Ward stopped writing code. He is still the bottleneck",
        "url": "https://aaif.io/blog/james-ward-stopped-writing-code-he-s-still-the-bottleneck"
      },
      {
        "name": "MCP issue #3673: Content-Type check and EOF backoff on GET SSE",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/issues/3673"
      },
      {
        "name": "Agent Router v1.3.0 release notes",
        "url": "https://theagentrouter.ai/release-notes/"
      }
    ]
  },
  {
    "date": "2026-12-21",
    "level": "LOW",
    "tags": [
      "Operations",
      "MCP",
      "Security",
      "A2A"
    ],
    "title": "静穏日、消えるrequest fieldを可視化へ",
    "summary": "正式差分はbuild再現性修正のみ。Gateway変換のstrict化とACP能力差を次の監視点とする。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>前回レポート以降、AAIF本体、MCP、A2A、AGENTS.md、goose、Agent Routerに新たな正式release、仕様revision、governance変更は確認できなかった。mainへ統合された差分はagentgatewayのLLM test fixtureをGit checkout時にLF改行へ固定するbuild修正が中心である。</p><p><strong>分析：</strong>今日は「重要ニュースが少ない日」であり、推測で重大化しない。一方、Agent Routerではprovider変換が捨てるrequest fieldをreportまたは拒否するPR、gooseではACP経由のreasoning effort能力差を示すissueが更新されている。いずれも未統合・未解決なので、採用済み機能ではなく次の監視候補として扱う。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p>agentgateway commit <code>a097970</code>は、repository移動後の<code>crates/llm/src/tests</code>を<code>.gitattributes</code>の対象へ正しく戻し、JSON fixtureをLFでcheckoutする。Vertex Geminiのbinary扱いfixtureも明示した。runtime機能は変えないが、OSやGit設定による改行差でLLM translation golden testが不安定になることを防ぐ。provider間変換を大量のfixtureで検証するGatewayでは、入力byte列を再現できること自体が互換性試験の前提になる。</p><p><strong>未統合の重要PR：</strong>Agent Router PR #3293は、translation時に対応先がないfieldを<code>Hint</code>、<code>Content</code>、<code>OutputContract</code>へ分類する案である。<code>report</code> modeはdynamic metadataとresponse headerへ欠落fieldを出し、<code>strict</code> modeはContent／OutputContractの黙示的な欠落を400で拒否する。defaultはoffで、現時点では正式機能ではない。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>agentgateway：</strong>LLM test fixtureのLF checkoutを修正。正式版はv1.8.1のままで、runtime変更はない。</li><li><strong>Agent Router：</strong>新規mergeは確認できない。PR #3293では、<code>top_k</code>、document block、<code>response_format</code>などが変換で失われる場合の可視化・strict拒否を提案中。PR #3273ではAnthropic <code>thinking</code>をOpenAIの<code>reasoning_effort</code>へ変換する案が更新された。いずれもopen PR。</li><li><strong>goose：</strong>v1.64.0以降の新release・mergeはない。issue #14424は、ACP経由のlocal Ollamaでmodelが対応するthinking effortとUI／readbackが一致しない事例を報告。issue #14406はMCP extension install時に公開source情報を任意表示する案だが、第三者scoreでありsecurity auditではない。</li><li><strong>MCP、A2A、AGENTS.md：</strong>前回以降の仕様・release差分は確認できない。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Technical Committee、project proposals、加入・卒業projectに変更はなく、host projectは10件のままである。新しい認定制度やsecurity advisoryも確認できない。</p><p>公式calendarでは12月21日GMTにSecurity & PrivacyのBest Practices Guide／Checklist、Observability & TraceabilityのLLM Primitives & Protocols、Taxonomy & Landscapeの各会合が予定されている。会合予定は仕様決定ではなく、議事録や成果物が公開された時点で改めて差分を判断する。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>監視中のPRが示す論点は「API変換を成功扱いする条件」である。HTTP 200でも、clientが要求したdocument、JSON schema、reasoning設定がbackendへ届かなければ意味上の失敗になり得る。変換coverageをfield単位で機械検査し、欠落をmetadataへ残すかstrictに拒否する設計は、Gatewayを単なる互換proxyから契約検証点へ変える。一方、LF固定のような地味なbuild修正は、そのcoverage tableとfixtureをOS横断で信頼するための土台になる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>現時点で未統合PRをproduction前提にしてはいけない。ただし自社PoCでは先行して、provider変換前後のrequestを比較し、fieldを次の三分類で台帳化できる。</p><ul><li><strong>Hint：</strong>temperatureやcache hintなど、品質・費用へ影響する値。</li><li><strong>Content：</strong>document、image、system reminderなどmodel入力そのもの。</li><li><strong>OutputContract：</strong>JSON schemaやtool制約などclientが期待する応答形。</li></ul><p>ContentとOutputContractの欠落は警告だけで継続せず、canary環境ではfail closedにする。ACP／local modelでは設定値、実際のHTTP payload、stream内reasoning、readbackの4点を比較し、「UIでhighを選んだ」ことと「providerがhighで実行した」ことを分けて記録する。golden fixtureはLFへ正規化し、Windows runnerも含めて同一結果になるか確認する。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Agent Router PR #3293のmerge可否、default mode、性能負荷、欠落field taxonomy。</li><li>Anthropic thinkingとOpenAI reasoning effortの変換規則、model別対応差。</li><li>goose issue #14424のmodel capability discoveryとACP readback修正。</li><li>MCP extensionのsource transparencyをsecurity判定と誤認させないUI設計。</li><li>agentgateway v1.8.1以降の正式releaseとfixture coverage。</li><li>AAIF Security、Observability、Taxonomy会合の議事録・成果物。</li><li>MCP、A2A、AGENTS.md、gooseの次期releaseとsecurity advisory。</li></ul>"
      }
    ],
    "sources": [
      {
        "name": "agentgateway: check out LLM test fixtures with LF line endings",
        "url": "https://github.com/agentgateway/agentgateway/commit/a0979709c08b4ff96189133945c02fb0b03e8c35"
      },
      {
        "name": "Agent Router PR #3293: report or reject dropped translation fields",
        "url": "https://github.com/theagentrouter/agent-router/pull/3293"
      },
      {
        "name": "Agent Router PR #3273: map Anthropic thinking to reasoning_effort",
        "url": "https://github.com/theagentrouter/agent-router/pull/3273"
      },
      {
        "name": "goose issue #14424: ACP and local Ollama thinking effort mismatch",
        "url": "https://github.com/aaif-goose/goose/issues/14424"
      },
      {
        "name": "goose issue #14406: optional source transparency information",
        "url": "https://github.com/aaif-goose/goose/issues/14406"
      },
      {
        "name": "AAIF Working Groups calendar",
        "url": "https://aaif.io/working-groups/calendar"
      },
      {
        "name": "AAIF Observability & Traceability Working Group",
        "url": "https://aaif.io/working-groups/observability-traceability"
      },
      {
        "name": "AAIF Security & Privacy Working Group",
        "url": "https://aaif.io/working-groups/security-privacy"
      },
      {
        "name": "AAIF Technical Committee",
        "url": "https://github.com/aaif/technical-committee"
      },
      {
        "name": "AAIF Project Proposals",
        "url": "https://github.com/aaif/project-proposals"
      },
      {
        "name": "MCP repository",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol"
      },
      {
        "name": "A2A repository",
        "url": "https://github.com/a2aproject/A2A"
      },
      {
        "name": "AGENTS.md repository",
        "url": "https://github.com/agentsmd/agents.md"
      }
    ]
  },
  {
    "date": "2026-12-20",
    "level": "MEDIUM",
    "tags": [
      "MCP",
      "Operations",
      "Security",
      "A2A"
    ],
    "title": "MCP拡張差を可視化、cache境界を保持",
    "summary": "10公式SDKの拡張対応を台帳化。Gateway変換はAPI差とcache指定を失わない方向へ進んだ。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>MCP公式repositoryのExtension Support Matrixに、TypeScript、Python、C#、Go、Rust、Ruby、Swift、Java、PHP、Kotlinの10公式SDKが追加された。MCP Apps、OAuth Client Credentials、Enterprise-Managed Authorization、Skills、Tasks、Eventsについて、各SDKのclient側実装をrelease tagとsource codeに基づいて記録する。併せてmcp-useのEvents（poll／webhook）、fast-agentのSkills、Strands AgentsのTasksとClient Credentials部分対応も反映された。</p><p><strong>分析：</strong>本日の最大の変化は新しいprotocol機能ではなく、仕様名だけでは見えなかった実装差を公式台帳で比較できるようになったことだ。Agent基盤の採用判断を「MCP対応」から「必要なextensionをclient・server・gatewayの全経路が実装しているか」へ具体化できる。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p>公式SDK間の対応は一様ではない。TypeScriptは6拡張すべてを扱い、PythonはClient Credentials、Enterprise Auth、Skills、C#はEnterprise Auth、Skills、Tasksを実装する。GoはClient Credentialsが部分対応でEnterprise Authを実装、RustとRubyはClient Credentials、Enterprise Auth、Skills、Tasksを実装する。SwiftはAppsが部分対応で、Client Credentials、Enterprise Auth、Skills、Tasksを実装する一方、JavaとKotlinにはmatrix上の対応印がない。これはconformanceやTierとは別の軸であり、core protocol適合とextension実装を混同してはならない。</p><p>agentgateway mainではOpenAI Chat Completions clientからResponses APIだけを提供するbackendへ、buffered／streaming双方を共通IR経由で接続できるようになった。providerが両APIを持つ場合はnative Chat Completionsを優先し、prompt caching、safety identifier、service tierを保持する。<code>store</code>はChat Completionsの意味に合わせて既定falseとし、変換不能なcustom toolはupstream送信前に拒否する。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>公式extension matrixを10 SDKへ拡張。mcp-useのEvents、fast-agentのSkills、Strands AgentsのTasksも追記された。protocol仕様の新revisionではなく、実装証拠を整理する文書更新である。</li><li><strong>agentgateway：</strong>Chat Completions→Responses変換を共通IRへ追加。stream中のtool callを0から連番化し、IDとnameを一度だけ出力、refusalはclient固有形式で維持する。理由なしのincomplete responseはoutput token上限到達として扱う。正式版は引き続きv1.8.1で、変更はmain段階。</li><li><strong>Agent Router：</strong>OpenAI形式のdeveloper／system messageをAnthropicへ変換する際、複数content partを単一文字列へ連結して最後の<code>cache_control</code>だけを残していた問題を修正。各partを別TextBlockとして保持し、static promptだけをephemeral cache対象にできる。正式版はv1.3.0。</li><li><strong>goose：</strong>v1.64.0以降、新たな重要releaseまたはmain差分は確認できない。</li><li><strong>A2A、AGENTS.md：</strong>前回レポート以降、protocol、release、governance上の重要差分は確認できない。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Technical Committee、Working Groups、project proposals、新規加入・卒業プロジェクトに前回以降の確定変更はなく、host projectは引き続き10件である。MCP matrix更新もextension仕様の標準化決定ではなく、公開実装をsourceで確認したinteroperability台帳である。</p><p><strong>分析：</strong>中立的な標準化では「仕様が存在する」だけでなく、どの公式SDKが実装し、どこがpartialかを継続的に可視化する仕組みが重要になる。matrixは将来の適合試験やSDK tier評価を拡張機能へ広げる基礎になり得る。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>本日の共通テーマは<strong>変換時に意味境界を失わないこと</strong>である。MCP matrixはcapabilityの有無をSDK名の背後に隠さない。agentgatewayはChat CompletionsとResponsesのAPI差をIRで吸収しながら、refusal、tool call、cache、安全識別子を維持する。Agent Routerはsystem promptをflattenせず、block単位のcache境界を保持する。相互運用性はJSONを変換できることではなく、認可、失敗理由、課金・cache意図まで保存できることへ進んでいる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCでは「MCP対応」の一項目で評価せず、Apps、machine-to-machine auth、enterprise auth、Skills、Tasks、Eventsを行、client・gateway・serverを列にしたcapability matrixを作る。未対応またはpartialなcellは機能停止、代替経路、fallbackのいずれかを明示する。特に無人AgentではClient CredentialsとTasks、長時間処理ではEventsのdelivery modeを実機で確認する。</p><p>Gateway回帰試験には、Chat Completions clientからResponses-only backendへのbuffered／streaming、複数tool call、refusal、途中終了、custom tool拒否を含める。Anthropic変換ではstatic promptとdynamic contextを別partにし、前者だけがcache hitすること、後者が誤ってcacheされないことをusageとlatencyで確認する。block flatteningは正答率だけでなくtoken費用と情報更新の鮮度にも影響する。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>MCP extension matrixの更新頻度、partial判定基準、server側matrixの整備。</li><li>公式SDKで未対応のTasks、Events、Apps、Skillsの実装進展とconformance。</li><li>agentgateway共通IRのChat Completions→Responses変換を収録する次期release。</li><li>Agent Routerのblock単位<code>cache_control</code>修正を含む正式版。</li><li>cache hit率、token費用、refusal、tool callを跨ぐcross-provider golden trace。</li><li>goose、A2A、AGENTS.mdの次期release・仕様変更。</li><li>AAIF TC、WG、proposal、新規加入・卒業、security advisory、認定・eventの確定発表。</li></ul>"
      }
    ],
    "sources": [
      {
        "name": "MCP: add official SDKs to extension support matrix",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/e56928a15c03c18dfde8ab80ebbe024c0d39d3d8"
      },
      {
        "name": "MCP: add Strands Agents, mcp-use Events and fast-agent Skills",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/4f01812225e7f3862d9ebf19de6b8e173e253102"
      },
      {
        "name": "MCP Extension Support Matrix",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/extensions/client-matrix.mdx"
      },
      {
        "name": "agentgateway: Chat Completions to Responses through IR",
        "url": "https://github.com/agentgateway/agentgateway/commit/e561e52068c83384fc34d84a3bb91e897d550599"
      },
      {
        "name": "agentgateway v1.8.1 release",
        "url": "https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1"
      },
      {
        "name": "Agent Router: preserve per-block cache_control for Anthropic",
        "url": "https://github.com/theagentrouter/agent-router/commit/2901924239d2fb63620467c3bed399485787c4b5"
      },
      {
        "name": "Agent Router v1.3.0 release",
        "url": "https://github.com/theagentrouter/agent-router/releases/tag/v1.3.0"
      },
      {
        "name": "goose releases",
        "url": "https://github.com/aaif-goose/goose/releases"
      },
      {
        "name": "A2A repository",
        "url": "https://github.com/a2aproject/A2A"
      },
      {
        "name": "AGENTS.md repository",
        "url": "https://github.com/agentsmd/agents.md"
      },
      {
        "name": "AAIF Technical Committee",
        "url": "https://github.com/aaif/technical-committee"
      },
      {
        "name": "AAIF Project Proposals",
        "url": "https://github.com/aaif/project-proposals"
      },
      {
        "name": "AAIF official blog",
        "url": "https://aaif.io/blog/"
      }
    ]
  },
  {
    "date": "2026-12-19",
    "level": "HIGH",
    "tags": [
      "Operations",
      "MCP",
      "Security",
      "A2A"
    ],
    "title": "OpenEnv 1.0、検証をtraining dataの入口へ",
    "summary": "環境・reward・replayをCIで検証し、goose 1.64とGateway共通IRも運用境界を広げた。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>AAIF傘下のOpenEnvが1.0.0を公開し、<code>openenv validate</code>による環境・reward・再現性の検証を正式化した。static checkに加え、対応環境ではDocker imageをbuildしてepisode planを実行し、observation／reward schema、reset isolation、repeatabilityをJSON reportへ記録できる。Harbor taskではno-op、known solution、fresh replay、known-wrong canaryを使い、正解が最大rewardへ達すること、無操作や誤答がrewardを得ないことを検査する。</p><p><strong>分析：</strong>Agent評価基盤の焦点が「taskを実行できるか」から「graderとrewardを信頼してcorpusへ入れられるか」へ移った。training dataやbenchmarkの入口に機械判定可能なadmission gateを置けることが本日の最大の変化である。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p>OpenEnv 1.0はHugging Face Hub、GitHub、Harbor Hubからtaskを発見し、revisionまたはpackage digestを固定して検証するpipelineを提供する。通過task、除外理由、判定証拠を保存し、検証済み集合だけでmodel rolloutを実行できる。verifier failureや結果欠落は「失敗」ではなく未完了として扱い、完了した不正解はゼロrewardにできる。digest-pinned task imageはHugging Face Container RegistryやGHCRへ公開可能である。</p><p>1.0以降はsemantic versioningを採用し、deprecated APIの削除前に警告する。運用側は環境package、container digest、validation profile、判定reportを一つのprovenance chainとして保持できる。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>OpenEnv：</strong>1.0.0を正式公開。検証profile、task discovery、model rollout、OCIへのdigest-pinned image公開を統合した。</li><li><strong>goose：</strong>v1.64.0を正式公開。models.devを基準にprovider listを統合し、PostToolUse hookへtool resultとerrorを渡す。ACP promptごとの新規OTel trace、legacy MCP stdio handshakeの切断後retry、MCP App結果の<code>_meta</code>保持、MCP tool定義のUnicode tag sanitizeなどを収録した。公式ブログではgoose内部を再利用可能なagent runtime、provider、context compaction、local inference、language bindingへ分離した<strong>Open Intelligence Kit（oi-kit）</strong>を発表。oi-kitはalphaでAPI変更の可能性がある。</li><li><strong>agentgateway：</strong>mainでAnthropic MessagesのstreamをOpenAI Responses clientへ、native GeminiのstreamをChat Completions clientへ共通IR経由で変換可能にした。namespace付きtool call、signed／redacted thinking、token上限、truncated stream、upstream errorを保持し、異常時は<code>response.failed</code>へ落とす。active downstream connection gaugeも追加。正式版はv1.8.1。</li><li><strong>Agent Router：</strong>body変換後の<code>content_length</code>を数値metadataで渡すと100000などが<code>1e+05</code>になり、不正なContent-LengthとしてGCP Vertexで502、proxy経路で503となる問題を修正した。文字列metadataへ変更。main段階で安定版はv1.3.0。</li><li><strong>MCP：</strong>前日のSwift SDK 1.0／Tier 1以降、新たな仕様・release差分は確認できない。</li><li><strong>A2A、AGENTS.md：</strong>protocol、release、governance上の重要差分は確認できない。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF公式サイトはOpenEnv 1.0とoi-kitを公式blogとして公開した。Technical Committee、Working Groups、project proposals、新規加入・卒業には新たな確定発表を確認できない。AAIFのhost projectは引き続き10件である。</p><p><strong>分析：</strong>OpenEnvはSemVerと検証report、gooseは再利用libraryとreference implementationを分けた。中立foundationの価値がrepository移管だけでなく、適合性、再現性、部品境界を公開契約にする段階へ進んでいる。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>本日の共通テーマは「内部状態を失わず、異種system間を変換する」ことだ。OpenEnvは正解・無操作・誤答の対照実験をreportへ残す。agentgatewayはprovider固有のthinking、tool namespace、stream errorを共通IRへ保持する。goose／oi-kitはagent loopをstate machineとoperationへ分解し、approvalやspending limitをmodel instructionではなくapplication codeで強制できる。Agent Routerの修正は、JSON numberの正しさとHTTP header表現の正しさが別であることを示した。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>OpenEnvのPoCでは、known solutionだけでなくno-opとknown-wrong canaryを必須にし、reset後のstate混入、同一digestのreplay差、verifier timeoutをCIで検査する。admission後もtask image digest、dataset revision、validation profile、report SHAをtraining runへ紐付ける。</p><p>Gateway試験では、Anthropic→Responses、Gemini→Chat Completionsのstreamについて、tool namespace、reasoning signature、redacted block、token上限、途中切断をgolden traceで比較する。100000、200000、1000000 byteの変換bodyも回帰試験へ追加する。goose 1.64ではOTel trace分離、PostToolUse error、legacy MCP retry、<code>_meta</code>保持が監査証跡に残るか確認する。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenEnv 1.0 validation reportのschema安定性とCI integration事例。</li><li>reward verifier自身の署名、supply-chain、canary管理。</li><li>oi-kit alpha APIのversioningとgoose外での採用例。</li><li>agentgateway共通IR streamingを収録する次期releaseとmemory／latency差。</li><li>Agent RouterのContent-Length修正を含む正式版。</li><li>MCP、A2A、AGENTS.mdの次期仕様・release。</li><li>AAIF TC次期term、WG、project proposal、加入・卒業の確定発表。</li></ul>"
      }
    ],
    "sources": [
      {
        "name": "AAIF: OpenEnv v1.0 — Your agentic data factory toolkit",
        "url": "https://aaif.io/blog/validated-rl-environments-with-openenv-1-0-0"
      },
      {
        "name": "AAIF: Introducing the Open Intelligence Kit",
        "url": "https://aaif.io/blog/introducing-the-open-intelligence-kit"
      },
      {
        "name": "goose v1.64.0 release",
        "url": "https://github.com/aaif-goose/goose/releases/tag/v1.64.0"
      },
      {
        "name": "agentgateway: stream Anthropic Messages to Responses clients",
        "url": "https://github.com/agentgateway/agentgateway/commit/d66f54e57190f5f7235f8c2e438a774ca5e172b0"
      },
      {
        "name": "agentgateway: stream native Gemini to Chat Completions",
        "url": "https://github.com/agentgateway/agentgateway/commit/4f27a54461ceaa8097f7cd20ddd10989fa2fd4b3"
      },
      {
        "name": "agentgateway: active downstream connections metric",
        "url": "https://github.com/agentgateway/agentgateway/commit/979cfab503c7a2838337d6c4d21f07bf24129d53"
      },
      {
        "name": "agentgateway v1.8.1 release",
        "url": "https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1"
      },
      {
        "name": "Agent Router: preserve Content-Length as string",
        "url": "https://github.com/theagentrouter/agent-router/commit/fca268bf657484d039b793afbeb51f2ccb8ff3ca"
      },
      {
        "name": "Agent Router v1.3.0 release",
        "url": "https://github.com/theagentrouter/agent-router/releases/tag/v1.3.0"
      },
      {
        "name": "MCP repository",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol"
      },
      {
        "name": "A2A repository",
        "url": "https://github.com/a2aproject/A2A"
      },
      {
        "name": "AGENTS.md repository",
        "url": "https://github.com/agentsmd/agents.md"
      },
      {
        "name": "AAIF Technical Committee",
        "url": "https://github.com/aaif/technical-committee"
      },
      {
        "name": "AAIF Project Proposals",
        "url": "https://github.com/aaif/project-proposals"
      }
    ]
  },
  {
    "date": "2026-12-18",
    "level": "HIGH",
    "tags": [
      "MCP",
      "Operations",
      "Security",
      "A2A"
    ],
    "title": "MCP Swift SDK 1.0、Tier 1へ",
    "summary": "全適合試験を通過し、stateless MCPと主要拡張をApple・Linux基盤へ正式展開した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>MCP公式Swift SDK 1.0.0が公開され、SDK tieringでTier 1へ昇格した。2025-11-25と2026-07-28のclient・server conformanceをいずれも100%通過し、非experimental機能をすべて実装する。Tier 1は新しい仕様版を公開日までに支援し、issueを2営業日以内に確認、critical bugを1週間以内に修正する保守契約を伴う。</p><p><strong>分析：</strong>これは単なる言語追加ではない。MCPがApple端末、macOS上の運用tool、Linux serverを同じ型付きSDKと適合性基準で結べる段階に入った。導入判断では「Swiftで動くか」から「どのprotocol eraと拡張を、どの保守SLOで運用できるか」へ確認軸を移せる。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p>Swift SDK 1.0.0はstatelessな2026-07-28仕様と従来のhandshake型仕様を一つのServer・Clientで扱う。<code>server/discover</code>、requestごとの<code>_meta</code>、<code>subscriptions/listen</code>、multi round-trip、cache hints、標準MCP headerを実装し、Tasks、Skills、Server Cards、MCP Apps、OAuth 2.1、DPoP、Enterprise Managed Authorizationにも対応した。Linuxではglibcとstatic musl、Apple側ではmacOS、iOS、iPadOS、tvOS、watchOS、visionOSを対象とする。</p><p>正式版ではHTTP初期化とSSE接続の順序競合、closed peerへのstdio書込みでhost processがSIGPIPE終了する問題、OAuth DCRの認証方式・credential分離、未宣言elicitation modeの事前拒否も修正された。相互運用性だけでなく、接続開始・切断・認可という障害境界まで1.0の契約に含まれた点が重要である。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>Swift SDK 1.0.0とTier 1昇格が本日の正式更新。ToolAnnotations、Prompt、ResourceTemplateのschema例もdraft文書へ追加された。</li><li><strong>agentgateway：</strong>mainで管理対象の<code>SESSION_KEY</code>と<code>OIDC_COOKIE_SECRET</code>を環境変数ではなくread-only file mountで渡す方式を既定化した。Gatekeeperの<code>K8sNoEnvVarSecrets</code>やCheckov <code>CKV_K8S_35</code>に適合しやすくなる。明示的な環境変数overrideは維持される。正式版は引き続きv1.8.1。</li><li><strong>goose：</strong>mainでhard-codedなmodel一覧とdefaultをprovider discoveryおよびmodels.devのsuggestionへ分離した。設定済みmodelと推奨modelを別フィールドにし、refresh失敗時は利用可能な一覧または手入力へfallbackする。またGoogle形式でparse不能なtool callにplaceholderを生成し、対応するfunction responseが孤立しないよう修正した。custom providerの認証header名も設定可能になった。</li><li><strong>Agent Router：</strong>Go 1.27.5への更新が中心で、新たなruntime仕様・security修正・正式releaseは確認できない。安定版はv1.3.0。</li><li><strong>A2A、AGENTS.md：</strong>前回以降のprotocol、release、governance上の重要差分は確認できない。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>SwiftはTypeScript、Python、C#、Go、Rust、Rubyと並ぶTier 1 SDKとなった。昇格条件が機能数ではなく、conformance、仕様追随期限、issue応答、critical fix期限で定義されている。AAIF Technical Committee、Working Groups、project proposals、新規加入・卒業プロジェクトには前回レポート以降の確定変更を確認できなかった。</p><p><strong>分析：</strong>SDK tierは互換性を宣伝文句から継続的なサービス水準へ変える仕組みである。利用側は採用言語ごとにconformance結果、対応仕様日、extension、保守期限を台帳化しやすい。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>今日の変更には三つの共通点がある。第一に、MCPのstatelessと従来handshakeを同居させ、移行をbig bangにしない。第二に、Secretをenvironmentからfile mountへ移し、Pod spec、diagnostic、process環境への露出面を狭める。第三に、model catalogや壊れたtool callを「暗黙のdefault」「欠落」ではなく、configured・suggested・parse errorという観測可能な状態として保持する。Agentic runtimeの信頼性は、成功時の応答品質だけでなく、互換性世代と失敗理由を失わないdata modelへ移っている。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>Swift採用PoCでは、2025-11-25と2026-07-28の双方を相手にclient・server conformanceをCI実行し、stateless requestと旧sessionの混在、SSE開始順序、切断時SIGPIPE、DPoPとcredential再登録を確認する。Gatewayでは<code>Mcp-Method</code>、<code>Mcp-Name</code>、<code>Mcp-Param-*</code>をrouting・監査へ利用できるが、bodyとの不一致を必ず拒否する必要がある。</p><p>agentgateway更新を先取りする場合は、Secret volumeの権限、checksum annotationによるrollout、明示env overrideの監査を確認する。gooseではmodel discovery障害時に古い一覧を使うのか手入力へ落とすのかをrunbook化し、placeholder tool callをtrace上でerrorとして検索できるようにする。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Swift SDK 1.0移行時のbreaking changeと、30日以内の次期MCP仕様追随。</li><li>Tier 1 conformanceが各releaseで継続しているか。</li><li>agentgatewayのfile-mounted Secret変更を収録する次期正式版とchart migration。</li><li>gooseのmodel discovery変更を収録する正式release、catalog障害時のfallback挙動。</li><li>A2A、Agent Router、AGENTS.mdの次期release・仕様・governance更新。</li><li>AAIF TC、Working Groups、proposal、新規加入・卒業の確定発表。</li></ul>"
      }
    ],
    "sources": [
      {
        "name": "MCP公式ブログ: The Official Swift SDK for MCP Reaches Tier 1",
        "url": "https://blog.modelcontextprotocol.io/posts/2026-12-17-swift-sdk-tier-1/"
      },
      {
        "name": "MCP Swift SDK 1.0.0 release",
        "url": "https://github.com/modelcontextprotocol/swift-sdk/releases/tag/1.0.0"
      },
      {
        "name": "MCP Swift SDK Tier 1 commit",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/3fac618e402f5cf56abd9f33a2a0efa0ca1c5896"
      },
      {
        "name": "MCP schema examples commit",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/8c5d07c80753556fa05e3f0445da224241a0c094"
      },
      {
        "name": "agentgateway: mount managed session and OIDC keys as files",
        "url": "https://github.com/agentgateway/agentgateway/commit/325e8efdbea3201f9aca73a2547a52da262876e8"
      },
      {
        "name": "agentgateway v1.8.1 release",
        "url": "https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1"
      },
      {
        "name": "goose: provider discovery and model suggestions",
        "url": "https://github.com/aaif-goose/goose/commit/226be8123a8a63535189bd543d1c6b056ec495b5"
      },
      {
        "name": "goose: preserve unparseable Google tool calls",
        "url": "https://github.com/aaif-goose/goose/commit/0f3b222856d6545cdd719181dfa7f0e67e91bc38"
      },
      {
        "name": "goose: configurable custom provider auth header",
        "url": "https://github.com/aaif-goose/goose/commit/f942d1521303ffae1478c68aafb46ec65877481f"
      },
      {
        "name": "Agent Router commits",
        "url": "https://github.com/theagentrouter/agent-router/commits/main/"
      },
      {
        "name": "A2A repository",
        "url": "https://github.com/a2aproject/A2A"
      },
      {
        "name": "AGENTS.md repository",
        "url": "https://github.com/agentsmd/agents.md"
      },
      {
        "name": "AAIF GitHub organization",
        "url": "https://github.com/aaif"
      },
      {
        "name": "AAIF official blog",
        "url": "https://aaif.io/blog/"
      }
    ]
  },
  {
    "date": "2026-12-17",
    "level": "HIGH",
    "tags": [
      "Security",
      "Operations",
      "MCP",
      "A2A"
    ],
    "title": "OpenSandbox Ingress、署名検証をfail closedへ",
    "summary": "未設定verifierの通過を止め、接続header・graceful shutdown・Redis workerを同時に強化した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>OpenSandbox mainでIngress Gatewayの署名検証、hop-by-hop header処理、request replay上限、Redis worker、graceful shutdownをまとめて強化する一連のcommitが入った。特にroute signature verifierが未設定の場合、従来は検証成功として返していた経路を<code>ErrVerifierNotConfigured</code>へ変更した。clientの<code>Connection</code> headerがprovider注入credentialや<code>traceparent</code>をhop-by-hop fieldとして指名し、upstream転送から除去させることも防ぐ。</p><p><strong>分析：</strong>今回の重要点は、Ingressを単なるreverse proxyではなく、identity・credential・lifecycle・observabilityを同時に守るsecurity boundaryとして扱ったことだ。未設定を許可と解釈するfail openと、header解釈差によるcredential strippingは認証境界を直接弱める。main段階で正式release未収録だが、運用影響が大きいためHIGHとした。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>OpenSandbox Ingress hardening：</strong>署名verifier未設定時の通過を停止し、FastPath caller用ServiceAccountの解決、panic recovery、provider種別に応じた最小RBAC、runtime image構成を整理した。HTTP reverse proxyは内部routing headerとsecure-access canonical headerを明示的に除去し、provider側が注入するcredential・trace headerをclient指定の<code>Connection</code> tokenから保護する。wake時のbody replayは上限超過をEOFと同時に受信した場合もbuffer対象にせず、巨大requestを保持しない。</p><p><strong>停止とworker収束：</strong>起動中にSIGTERMを受けた場合もbackground contextへ橋渡しし、HTTP serverのdrain完了を待ってからRedis／OTelを停止する。renew-intent publisherとRedis workerには終了待ちを追加した。これによりrollout時にaccept済みrequestやactivity／renew記録が中途半端に失われる範囲を狭める。</p><p><strong>AAIF公式の成長指標：</strong>AAIFはOpenSandboxについて、2026年に432 code contributors、78 participating organizationsを記録し、AAIF加入後最初の1か月に10,044 contributions、年間活動の約4分の1が集中したと報告した。これはSandbox Stageを「成熟済みprojectの称号」ではなく、neutral governanceによりdiversityとadoptionを育てる入口として評価する材料である。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>公式docsがInspector 2.19.0へ追随し、Apps、Enterprise-Managed Authorization、Skills、Tasks、Eventsの対応を明示した。Eventsのpoll／push／webhook、DPoP、issuer pinning、OAuth debug、server import時のlaunch preview、untrusted server対策も文書化。Client Credentialsは未対応のまま。2.19.0自体は12月11日公開済みで、本日の差分はdocs整備である。</li><li><strong>AGENTS.md：</strong>Technical Charter追加以降、format仕様・重要releaseの新規差分なし。</li><li><strong>goose：</strong>native-tls buildではself-signed certificateとGCP service-account JWT署名にOpenSSLを利用する変更を追加。Databricks v2ではGPT-6.3 Astra routing、対応modelだけへのprompt cache option、reasoning replay回復を追加した。正式版は1.63.0で、1.64.0は未公開。</li><li><strong>agentgateway：</strong>top-levelの共有API keyを複数route／modalityの<code>apiKey</code> policyから参照可能にした。key定義だけでは認証を有効化せず、各policyが必要で、個別policyとの重複は拒否する。LLM IRのdecode／renderをwire formatと方向別に再編した。正式版は1.8.1。</li><li><strong>A2A：</strong>新規protocol commit・releaseなし。正式版は1.0.1。</li><li><strong>Agent Router：</strong>前回の<code>MergeBackends</code> quota／failover修正以降の重要差分なし。安定版は1.3.0。</li><li><strong>OpenSandbox：</strong>Ingress security・shutdown・worker hardeningをmainへ追加。正式版は1.3.1で、今回の差分は未収録。</li><li><strong>Agent Skills／Open Responses／OpenEnv：</strong>重要な新規release・仕様変更なし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Technical Committee、project proposals、working group proposalsでは、前回以降の新規加入、卒業、lifecycle変更、proposal採択は確認できなかった。OpenSandboxは引き続きSandbox Stageである。AAIFの公式ブログは、neutral homeへの移管後にcontributorと参加組織が増えたことをSandbox lifecycleの成果として位置付けた。</p><p>MCPではInspectorのextension support matrixが更新され、InspectorをApps／EMA／Skills／Tasks／Events対応clientとして列挙した。これは認定やconformance合格を意味するものではなく、maintainerが2.19.0 sourceと実機確認を基に公開したcapability情報である。本日はFinancial Services Interest GroupとAAIF Observability &amp; Tracingの会合が予定されているが、新しい標準決定・認定発表は確認できない。</p><p><strong>分析：</strong>project stage、実装capability、release、適合認定は別の証拠である。採用台帳では「AAIF hosted」「公式matrix掲載」「自組織のcontract test合格」を分離して記録すべきだ。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>未設定を拒否するconfiguration safety：</strong>security componentが存在しない状態をdisabledとして通すのではなく、明示的な無効化と設定漏れを区別する。signature verifier、guardrail、policy engineに共通するfail-closed patternである。</p><p><strong>HTTP hop-by-hop semanticsの防御：</strong><code>Connection</code> headerに列挙された名前は中継で除去され得る。proxyが後からcredentialやtraceを注入しても、client指定tokenが残れば解釈差が生じるため、保護対象名を先に排除する必要がある。</p><p><strong>graceful shutdownを証拠保持まで拡張：</strong>listener停止だけでなく、in-flight HTTP、renew intent、activity write、OTel flushまで順序付ける。Agent sandboxのpause／wakeを扱うIngressでは、欠落したrenewがresource lifecycleを変えるため、worker drainもavailability contractになる。</p><p><strong>共有credentialのscope設計：</strong>agentgatewayのglobal API keyは運用重複を減らす一方、複数modalityへのblast radiusを広げる。key metadata、allowedModels、budget、UI accessをpolicyごとに絞り、global secretの利用経路をinventory化する必要がある。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCでは次を確認したい。</p><ul><li>署名verificationを要求するrouteでverifier設定を欠落させ、requestが明示errorになり通過しないこと。明示的disabledとの挙動差も確認する。</li><li><code>Connection: Authorization</code>、provider credential名、<code>Traceparent</code>等を送信し、clientがprovider注入headerを除去・上書きできないこと。</li><li>上限直前・直後のchunked bodyをwake中に送り、巨大bodyがreplay bufferへ保持されず、元request bodyも欠落しないこと。</li><li>起動途中、通常処理中、長時間HTTP／WebSocket中にSIGTERMを送り、15秒drain、Redis renew／activity、OTel span、exit codeを測る。</li><li>renew queueを飽和させ、同一sandboxのcoalescingが他sandboxをstarveさせず、shutdown後にworkerが残らないこと。</li><li>providerTypeとwake設定の組合せごとに生成RBACを比較し、不要なpods／services／CRD権限がないこと。</li><li>MCP Inspector 2.19.0でApps非公開tool、EMA cross-origin redirect、plaintext token endpoint、巨大XML／JSON、OAuth revokeをnegative testする。</li><li>agentgatewayのglobal API keyをLLM、MCP、UIへ適用し、policyなしでは有効化されず、個別key重複が拒否され、allowedModels・budgetが共有keyにも適用されること。</li><li>goose native-tls／rustls buildでcertificate fingerprintとGCP JWT signatureを比較し、platform別の鍵読込・署名失敗を確認する。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenSandbox Ingress hardeningのsecurity advisory有無と次期release収録。</li><li>verifier未設定時errorが既存deploymentへ与えるupgrade影響とmigration guide。</li><li>graceful shutdown時のWebSocket／gRPC drain、Redis停止順序、OTel欠落率。</li><li>AAIF Sandbox Stageの成長評価がgraduation criteriaや定量reportingへ反映されるか。</li><li>MCP Inspector 2.19.0の4件のsecurity fix採用状況と、2027-01-01の1.x EOL。</li><li>agentgateway shared API keyのrotation、audit、per-modality scope、次期release収録。</li><li>goose 1.64.0正式公開とOpenSSL native-tls変更のartifact収録。</li><li>A2A、AGENTS.md、Agent Router、Agent Skills、Open Responses、OpenEnvの静穏状態。</li><li>AAIF TC次期term、WG成果物、project proposal、新規加入・卒業、認定制度。</li></ul>"
      }
    ],
    "sources": [
      [
        "OpenSandbox: harden verifier, panic recovery, runtime image, and chart RBAC",
        "https://github.com/opensandbox-group/OpenSandbox/commit/590c18e54807a95e121166dbddf63355cc2f2038"
      ],
      [
        "OpenSandbox: harden connection headers, shutdown, replay cap, and Redis workers",
        "https://github.com/opensandbox-group/OpenSandbox/commit/353e107c3d323e30c5cb39c1fcfce6b7a385ed46"
      ],
      [
        "OpenSandbox: await HTTP shutdown drain and bridge startup signals",
        "https://github.com/opensandbox-group/OpenSandbox/commit/b755c4e3632ab34713ab40ee4e1ed6ed14483d9c"
      ],
      [
        "AAIF: OpenSandbox's Breakout Year",
        "https://aaif.io/blog/opensandbox-s-breakout-year"
      ],
      [
        "MCP docs: bring Inspector documentation up to 2.19.0",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/f6120005eec1d8ed89f09d343434b6073564286b"
      ],
      [
        "MCP Inspector 2.19.0 release",
        "https://github.com/modelcontextprotocol/inspector/releases/tag/2.19.0"
      ],
      [
        "agentgateway: shared API keys across modalities",
        "https://github.com/agentgateway/agentgateway/commit/af41356bbc08853fe3bb76b97947c89f3f80d6e4"
      ],
      [
        "agentgateway: reorganise buffered LLM IR conversions",
        "https://github.com/agentgateway/agentgateway/commit/74277a7a68e0d69ba2674bc35235e0d21069b351"
      ],
      [
        "goose: use OpenSSL for native TLS signing",
        "https://github.com/aaif-goose/goose/commit/6579377046fe644bc0c36807156d20582ecec32f"
      ],
      [
        "goose: Databricks v2 GPT-6.3 Astra routing and reasoning recovery",
        "https://github.com/aaif-goose/goose/commit/1d70427b01325493cdbd074a3c1bb4a9e8ac3a24"
      ],
      [
        "goose Releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "agentgateway Releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "A2A Releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Working Groups",
        "https://aaif.io/working-groups"
      ],
      [
        "MCP Events",
        "https://meet.modelcontextprotocol.io/2026"
      ]
    ]
  },
  {
    "date": "2026-12-16",
    "level": "HIGH",
    "tags": [
      "Security",
      "Operations",
      "MCP",
      "A2A"
    ],
    "title": "保存状態の誤ルーティングをfail closedへ",
    "summary": "agentgatewayがOpenAI保存状態の他provider転送を拒否。Agent RouterとOpenSandboxも複合運用の境界を強化した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>agentgateway mainは、OpenAI Responses APIの<code>previous_response_id</code>、<code>conversation</code>、<code>item_reference</code>など、OpenAI側に保存された状態へ依存するrequestを他providerへ変換・転送する場合に拒否するよう変更した。従来は変換時に読めないfieldとして落とされ、履歴を欠いたまま別modelが回答する余地があった。Agent Routerは複数backendを一つに見せる<code>MergeBackends</code>でQuotaPolicyとfailoverを維持する修正を追加し、OpenSandboxはFull snapshotのartifact metadata永続化とRootfsOnly取得時のsandbox UID fencingを追加した。</p><p><strong>分析：</strong>本日の共通テーマは、抽象化層が「一見成功」に見せてしまう意味欠落をfail closedへ変えることだ。会話状態、quota、snapshot identityはproviderやbackendを跨ぐと暗黙条件になりやすい。利用者に誤った成功を返すより、再構成可能な完全履歴・明示policy・不変identityを要求する方が運用上安全であるためHIGHとした。なお各変更はmain commitであり、正式releaseへの収録は未確認である。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>agentgateway — OpenAI保存状態をprovider境界で拒否：</strong>OpenAIだけが解決できる保存済みresponse／conversation／item referenceをAnthropic、Bedrock、Gemini、Vertex、Completions等へ変換すると、modelは過去文脈なしで回答する。今回の変更はこれらをunsupported conversionとして明示し、callerへfull historyを<code>input</code>に含めるよう求める。これは可用性低下ではなく、silent context lossを防ぐ正確性・安全性の境界である。同時にbuffered Messages／Responsesをnative Geminiへ送る経路、model sourceがprovider policyとbackend referenceを追加するcontroller拡張、client-go REST metricsもmainへ入った。</p><p><strong>Agent Router — MergeBackendsでもquotaとfailoverを保持：</strong>複数backendを統合したroutingでQuotaPolicy enforcementを失わず、quota超過やbackend障害時のfailoverを継続する変更を追加した。文書ページも追加され、backend集約時のpolicy behaviorが参照しやすくなった。前日のserver instructions転送修正と合わせ、統合によってcontrol-plane意味論が消えない方向が明確になった。</p><p><strong>OpenSandbox — snapshotの同一性と復元情報を固定：</strong>Full snapshotの<code>manifest_ref</code>、artifact digest、FSB snapshot ID、pool referenceをrestore configへ保存し、RootfsOnly snapshotではsource sandboxのUIDを照合する。sandbox名が再利用されても別instanceを誤ってsnapshotしないためのfenceである。さらにexecdはOTLP fallback discoveryをstartup pathから外し、telemetry endpoint探索の遅延が実行面の起動を阻害しにくくした。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>本日review予定にproposalはなく、仕様・releaseの新規差分なし。安定仕様は2026-07-28、次期releaseは2027-03-30、soft freezeは2027-01-15予定。直近のCVE Numbering Authority化とdata model／transport表現分離の採択は前回期間の決定で、本日の新規決定ではない。</li><li><strong>AGENTS.md：</strong>Technical Charter追加以降、format仕様・releaseの新規重要差分なし。</li><li><strong>goose：</strong>workspace versionを1.64.0へbumpしたが、release pageのlatestは1.63.0であり公開完了は未確認。mainでは空response／thinking-only recoveryがretry上限後にturnを正しくyieldし、stop hookを誤発火させない修正、OpenAI request parameter処理後もencrypted reasoningを<code>include</code>へ保持する修正、MCP launcher実行ごとのlog分離を確認した。</li><li><strong>agentgateway：</strong>OpenAI保存状態へ依存するResponses requestの他provider変換を拒否。native Gemini経路、model source policy、controller REST metricsも追加。正式版は1.8.1で、今回の差分はmain段階。</li><li><strong>A2A：</strong>partner PR guide追加のみ。protocol releaseは1.0.1のまま。</li><li><strong>Agent Router：</strong><code>MergeBackends</code>でQuotaPolicyとfailoverを維持し、利用文書を追加。安定版は1.3.0で、main差分の収録は未確認。</li><li><strong>OpenSandbox：</strong>Full snapshot metadata永続化、RootfsOnly UID fence、非同期OTLP fallback、stable benchmark pageをmainへ追加。公開版は1.3.1。</li><li><strong>Agent Skills／Open Responses／OpenEnv：</strong>前回報告後の新規release・重要仕様変更なし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Technical Committee、project proposals、working group proposalsでは、前回レポート以降の新規加入、卒業、lifecycle変更、proposal採択を確認できなかった。TCのproject tableは10 projectを維持し、8 working group／workstreamの公開構成にも変更はない。MCP voting pageでは2026-12-16のreview agendaは空である。AAIF公式イベントとして本日「AAIF Daegu: AI Agent Show &amp; Tell」が案内されているが、新しい仕様・認定の発表は確認できない。</p><p><strong>分析：</strong>変更が少ない日は、main commit、release、標準決定、foundation admissionを混同しないことが重要だ。今回のgateway／router／sandbox修正は相互運用の品質を上げるが、AAIF横断のconformance要件になったわけではない。採用側はcommit SHA、収録release、適用したpolicy contractを別々に台帳化すべきである。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>状態局所性の明示：</strong>provider保存状態はportableな会話履歴ではない。routing層がproviderを変更できる構成では、requestをself-containedにするか、state affinityを固定し、移送不能な参照を入口で拒否する必要がある。</p><p><strong>集約とpolicy preservation：</strong><code>MergeBackends</code>のような集約はdiscoverabilityを簡単にする一方、quota、failover、server instructions、ownershipなどの意味を落としやすい。集約後も「どのbackendのどのpolicyが適用されたか」をtraceへ残す設計が重要になる。</p><p><strong>resource identity fencing：</strong>名前ではなくUID、manifest digest、immutable referenceでsnapshot対象と復元artifactを結びつける。delete／recreateやeventual consistencyがあるcontrol planeで、TOCTOUによる別resource操作を防ぐ基本パターンである。</p><p><strong>観測系の起動面分離：</strong>OTLP collector discoveryを非同期化し、telemetry障害をdata plane起動のcritical pathから外す。ただし初期requestのmetric欠落、遅延初期化後のinstrument切替、shutdown時flushは別途検証が必要である。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCでは次を確認したい。</p><ul><li>OpenAIの<code>previous_response_id</code>／<code>conversation</code>／<code>item_reference</code>を含むrequestを非OpenAI routeへ送り、明示errorとなり、履歴欠落回答を返さないこと。</li><li>同じ会話をfull historyへ展開した場合はrouting可能で、tool call ID、reasoning block、usage、順序がprovider変換後も維持されること。</li><li>stateful requestにはprovider affinityを設定し、failover時は「再構成可能」「再構成不能」を分ける。後者は自動転送せずoperator-visibleな失敗とすること。</li><li>MergeBackendsでbackendごとのquotaを使い切り、429、timeout、partial outageを注入して、failover先、retry budget、quota counter、audit logが期待どおりか確認すること。</li><li>backend追加・削除とpolicy更新を同時に行い、集約後のrouteへ古いquota／backend referenceが残らないこと。</li><li>同名sandboxをdelete／recreateし、旧UIDを使うRootfsOnly snapshotが拒否されること。Full snapshotのmanifest、digest、FSB ID、poolがrepository round-trip後も一致すること。</li><li>OTLP DNS／collectorを遅延・失敗させてもexecdが起動し、fallback確立前後のmetric欠落量、cardinality、shutdown flushを測ること。</li><li>goose 1.64.0はrelease artifact公開を待ち、version bump commitだけで本番採用しないこと。empty response、thinking-only、encrypted reasoningの回帰testを追加すること。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>goose 1.64.0の正式release、changelog、署名artifact、今回の修正の収録確認。</li><li>agentgatewayのstored state拒否が1.9系へ入る時期と、error schema／client migration guide。</li><li>native Gemini経路でtool、reasoning、streaming、safety settingが共通IRから欠落しないか。</li><li>Agent Router MergeBackendsのquota accounting、weighted failover、per-backend observability。</li><li>OpenSandbox snapshot metadataとUID fenceの次期release収録、upgrade時のrepository migration。</li><li>MCP 2027-03-30 releaseへ向けた2027-01-15 soft freeze、CNA運用、security advisory公開経路。</li><li>A2A、AGENTS.md、Agent Skills、Open Responses、OpenEnvの静穏状態と次回release。</li><li>AAIF TC termの2026-12-31終了に伴う次期構成、WG成果物、project proposal、新規加入・卒業、認定制度。</li></ul>"
      }
    ],
    "sources": [
      [
        "agentgateway: refuse Responses requests that point at OpenAI stored state",
        "https://github.com/agentgateway/agentgateway/commit/20507d7e39911353bd8b8e526b5b82345489d84d"
      ],
      [
        "agentgateway: send buffered Messages and Responses to native Gemini",
        "https://github.com/agentgateway/agentgateway/commit/f1aa0e8a8325152673959c82394649e21a2a3286"
      ],
      [
        "agentgateway: model sources add provider policies and backend references",
        "https://github.com/agentgateway/agentgateway/commit/97c95a498badb91870fdd8925f13d4f329738f97"
      ],
      [
        "Agent Router: keep QuotaPolicy and failover with MergeBackends",
        "https://github.com/theagentrouter/agent-router/commit/86136056af8d8f1421755fb5d66f41bc42fb77f0"
      ],
      [
        "Agent Router: MergeBackends documentation",
        "https://github.com/theagentrouter/agent-router/commit/eeefabe0e256edbf7f06187bbdd3283b922fdd4a"
      ],
      [
        "OpenSandbox: persist snapshot artifact metadata and fence RootfsOnly UID",
        "https://github.com/opensandbox-group/OpenSandbox/commit/c0a3326bd1a1701a58253937c7b1690a346c6b80"
      ],
      [
        "OpenSandbox: keep OTLP fallback discovery off startup path",
        "https://github.com/opensandbox-group/OpenSandbox/commit/b59082c4036418e9d234df90d4b7fd9d12156507"
      ],
      [
        "goose: bump version to 1.64.0",
        "https://github.com/aaif-goose/goose/commit/829188786f50ea85eaee649454575f85739bf258"
      ],
      [
        "goose: yield on exhausted empty and thinking recovery",
        "https://github.com/aaif-goose/goose/commit/0edbcaf949fb50e480ad13c2231d2d7c98434a4f"
      ],
      [
        "goose: preserve encrypted reasoning include",
        "https://github.com/aaif-goose/goose/commit/502761d7e6d7f3ce33e61ef5ae55acb73a9e4690"
      ],
      [
        "goose Releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "MCP Voting public overview",
        "https://voting.modelcontextprotocol.io/"
      ],
      [
        "A2A Releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Working Groups",
        "https://aaif.io/working-groups"
      ],
      [
        "AAIF Events",
        "https://aaif.io/events"
      ]
    ]
  },
  {
    "date": "2026-12-15",
    "level": "HIGH",
    "tags": [
      "Security",
      "Operations",
      "MCP",
      "A2A"
    ],
    "title": "OpenSandbox 1.3.1、隔離運用をstableへ",
    "summary": "高速snapshot、ES512認証、egress防御、W3C traceをserver・CLI・全5 SDKへ正式収録した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>OpenSandbox 1.3.1 stableが公開され、platform image、Helm chart、server、CLI、Python／JavaScript／Kotlin／C#／Goの全5 SDKが同じ1.3.1として配布された。前日までrelease candidateだったzero-stall snapshot、OSEP-0025 ES512/JWKS caller認証、egress scan quarantine、W3C OpenTelemetry trace、cgroup v2 QoS、pool-only createが正式なupgrade対象になった。</p><p><strong>分析：</strong>今回の重要点は個別機能の新規性より、security・observability・runtime APIが一つのBOMへ固定されたことである。main commitを個別にpinしていたPoCは、stable artifactへ移し、互換性・rollback・監査証跡を再評価できる段階に入った。認証境界とbreaking changeを含むためHIGHとした。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>OpenSandbox 1.3.1：</strong>4 GiBのRootfsOnly pause前flushを19.8秒から1.0msへ短縮したonline pre-flush、OCI upload完了前でもlocal checkpointを利用するPublishing state、layered Diff memory snapshotを収録した。serverはES512署名鍵とRFC 7517 JWKSを提供し、全SDKにverified-HTTPS JWKS clientとresolver caller verifierを搭載する。</p><p><strong>安全運用：</strong>Kubernetesの<code>secureAccess: true</code> sandboxでは<code>execd</code>自身にaccess tokenを強制し、未認証のpod-IP callerを401で拒否する。egress scan detectionはoff／detect／quarantineを管理者が選択できる。ASGIのactive request concurrencyを制限し、超過時は503を返す。validation errorは422から400へ変更され、未実装のisolated-session <code>diff_supported</code>／<code>commit_supported</code>は全SDKから削除されたため、client側の互換性確認が必要である。</p><p><strong>mainの次期差分：</strong>stable後のmainではE2B互換shimにnative lifecycle clientが追加された。readは限定的にretryする一方、mutationは一度だけ送信し、response loss、createの429、metadata patchの404を「適用済みか不明なambiguous outcome」として扱う。caller deadlineを優先し、既定はcreate 45秒、その他15秒へ分離された。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>安定仕様は2026-07-28のまま。Swift SDK maintainer 1名がemeritusへ移動したが、protocol変更ではない。</li><li><strong>AGENTS.md：</strong>LF ProjectsのTechnical Charterをrepositoryへ追加・改名。format仕様そのものの変更は確認できない。</li><li><strong>goose：</strong>tool response数が奇数の際、context compactionが対象を取り切れない不具合を修正。正式版は1.63.0のまま。</li><li><strong>agentgateway：</strong><code>Mcp-Method</code>、<code>Mcp-Name</code>、<code>Mcp-Session-Id</code>、<code>MCP-Protocol-Version</code>の重複headerを拒否。OTel属性は<code>legacy</code>／<code>duplicate</code>／<code>latest</code>で段階移行でき、独自属性を<code>agw.*</code>、標準項目をsemantic conventionsへ寄せた。正式版は1.8.1で、これらはmain差分。</li><li><strong>A2A：</strong>移動済みdocument linkの修正のみ。protocol releaseは1.0.1のまま。</li><li><strong>Agent Router：</strong>複数MCP backendを集約する際にbackend server instructionsをforwardする修正と、MCP main HTTPRouteを名前prefixではなくownershipで識別する修正を確認。安定版は1.3.0。</li><li><strong>OpenSandbox：</strong>1.3.1 stableを公開。stable後のmainではE2B shimのnative lifecycle clientとambiguous write分類を追加。</li><li><strong>Agent Skills：</strong>AAIF donationに伴うGOVERNANCE.mdとMAINTAINERS.mdを追加。</li><li><strong>Open Responses：</strong>Technical Charterとmaintainer rosterをrepository rootへ分離し、TSC責務を参照しやすくした。</li><li><strong>OpenEnv：</strong>重要な新規releaseなし。sync client teardownとmulti-server routingなどのmain修正を継続監視する。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Technical Committeeのproject tableは10 projectを維持しており、新規加入・卒業は確認できない。現在の表ではAgent Skills、AGENTS.md、goose、MCP、Open ResponsesがImpact Stage、Agent Router、A2A、agentgateway、OpenEnvがGrowth Stage、OpenSandboxがSandbox Stageと記載されている。今回、新しいstage昇格が発表されたとは確認できないため、表の整理と正式なlifecycle決定を混同しない。</p><p>Agent SkillsはLead Maintainer、Core Maintainer、Maintainer、TSC Representativeの役割と選任・退任ルールを文書化し、membershipは雇用主ではなく個人に属すると明記した。Open ResponsesもLF Projects Technical Charterと初期TSCを担うmaintainer rosterをroot文書へ固定した。AGENTS.mdもTechnical Charterをrepositoryへ追加した。</p><p><strong>分析：</strong>AAIFの新規project群は、寄贈発表から「誰が仕様を変更できるか」「意思決定に異議を申し立てる経路は何か」をrepository内で検証できる段階へ進んでいる。採用側は仕様versionだけでなく、maintainer quorum、TSC責務、退任・後継手続もsupply-chain risk台帳へ含めるべきである。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>stable BOM化：</strong>runtime、gateway、SDK、security verifier、trace schemaを同一releaseへ束ねる動きが強い。Agent基盤ではcontrol planeだけを更新してもSDKやsidecarとの契約がずれるため、BOM単位のcanaryが必要になる。</p><p><strong>曖昧な成功の型付け：</strong>E2B shimはmutation timeoutや429を単純な失敗としてretryせず、「serverが既に適用した可能性」を明示する。Agentic Opsではcreate／delete／metadata patchの再送が重複resourceや意図しない削除を生むため、outcomeをsuccess／definite failure／ambiguousへ分け、ambiguous時はread-after-writeで収束させる設計が重要になる。</p><p><strong>観測schemaのmigration：</strong>agentgatewayはOTel属性を一括renameせず、legacy→duplicate→latestの三段階で移す。protocol gatewayのdashboard、alert、redaction ruleを停止せずsemantic conventionsへ寄せる実践例である。</p><p><strong>header cardinalityの検証：</strong>MCP routing・session・version headerをsingle-valuedとすることで、proxyとbackendが異なる値を選ぶ曖昧性を閉じる。これはHTTP request smugglingと同様、複数hopの解釈差を防ぐ基本境界である。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>OpenSandbox 1.3.1のupgrade PoCでは次を確認したい。</p><ul><li>1.3.0／RCからstableへ上げ、server、CLI、全SDK、Helm chart、image digestが同一BOMへ揃うこと。</li><li><code>secureAccess</code> sandboxのpod IPへ直接接続し、<code>/ping</code>／<code>/ready</code>以外がtokenなしで401になること。<code>poolRef</code>との禁止組合せも400になること。</li><li>ES512 tokenでissuer、audience、pool、<code>kid</code>、期限、TLS CAを変え、5 SDKの許可・拒否が一致すること。</li><li>pause中にexec trafficを流し、P99停止窓、Publishing中のresume、連続Diff snapshot、OverlayBD recoveryを測ること。</li><li>scan detectionをdetect→quarantineへ段階導入し、誤検知時のpause、監査event、復旧権限を確認すること。</li><li>422を前提とするclient、削除済みcapability field、SSE terminal event必須化についてcontract testを更新すること。</li><li>agentgatewayでは<code>otelAttributeNames: duplicate</code>で旧・新dashboardを並行比較し、redaction ruleが<code>agw.*</code>にも効くことを確認してからlatestへ移すこと。</li><li>重複MCP header、集約backendのserver instructions、compaction後のtool response対応をE2E regressionへ追加すること。</li><li>E2B shimのambiguous mutationでは自動retryせず、request IDとresource lookupによるreconciliationを行うこと。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenSandbox 1.3.1のsecurity advisory、upgrade issue、rollback実績。</li><li>1.3.1で前日確認したegress-scale／refresh chunkingがすべて収録されたかのBOM照合。</li><li>E2B shim native lifecycle clientの外部公開、conformance、idempotency key対応。</li><li>agentgatewayのOTel latest既定化時期とattribute compatibility期限。</li><li>重複MCP header拒否が次期agentgateway releaseへ収録される時期。</li><li>Agent Routerのbackend instructions集約時の優先順位・conflict処理。</li><li>Agent Skills、Open Responses、AGENTS.mdのTSC代表、meeting minutes、release承認手順。</li><li>AAIF TC term更新、project lifecycle stageの正式な昇格・降格決議、新規proposal。</li><li>MCP、A2A、goose、Agent Routerの次期stable releaseとsecurity修正。</li></ul>"
      }
    ],
    "sources": [
      [
        "OpenSandbox 1.3.1 release",
        "https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.1"
      ],
      [
        "OpenSandbox: native sandbox lifecycle client",
        "https://github.com/opensandbox-group/OpenSandbox/commit/31a289da04589a21b391f5e022109efa61c16926"
      ],
      [
        "OpenSandbox: preserve ambiguous writes and response errors",
        "https://github.com/opensandbox-group/OpenSandbox/commit/c5a05348d56d7b9c5f45775bbc21f30621cce5a1"
      ],
      [
        "OpenSandbox: honor native request deadlines",
        "https://github.com/opensandbox-group/OpenSandbox/commit/1b5aa1efe6f797a723561604588d20e9a2462134"
      ],
      [
        "agentgateway: reject repeated MCP routing and session headers",
        "https://github.com/agentgateway/agentgateway/commit/c90e2d793b0c29d3d578be13a07265b6cae10bfc"
      ],
      [
        "agentgateway: migrate OTel attribute names",
        "https://github.com/agentgateway/agentgateway/commit/bd22be7681de624d36a95f805f8487472d56b14b"
      ],
      [
        "Agent Router: forward MCP backend server instructions",
        "https://github.com/theagentrouter/agent-router/commit/7b2f365fdd6c35260dc95f4d570552be959f03c4"
      ],
      [
        "Agent Router: identify MCP routes by ownership",
        "https://github.com/theagentrouter/agent-router/commit/32876845feea67e048241e756d42e383b7519b15"
      ],
      [
        "goose: fix odd-count tool response compaction",
        "https://github.com/aaif-goose/goose/commit/6c4ab23bb97632e3a166c87c98bfd5fdb9c194a8"
      ],
      [
        "MCP: Swift SDK maintainer emeritus update",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/583690ba12fa3fd1c30a316495151226ac37f090"
      ],
      [
        "AGENTS.md Technical Charter",
        "https://github.com/agentsmd/agents.md/commit/d001185d792eb6402a58e4cbef1c228b309ec25d"
      ],
      [
        "Agent Skills governance and maintainers",
        "https://github.com/agentskills/agentskills/commit/83021e2be457a9b6679148719c1f6074f0ad975e"
      ],
      [
        "Open Responses charter and maintainer roster",
        "https://github.com/openresponses/openresponses/commit/dce9ddb91921427c2ba06901c7dfaf0cc7056799"
      ],
      [
        "AAIF Technical Committee project table",
        "https://github.com/aaif/technical-committee/commit/ac08e71a9073be6cf7f8c77bb0ad913893fe6d87"
      ],
      [
        "A2A releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "agentgateway releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "goose releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "AAIF News",
        "https://aaif.io/news"
      ]
    ]
  },
  {
    "date": "2026-12-14",
    "level": "MEDIUM",
    "tags": [
      "Operations",
      "Security",
      "MCP",
      "A2A"
    ],
    "title": "999 sandboxのegress更新を測定可能に",
    "summary": "OpenSandboxがegress scale試験とrefresh chunkingを追加。大規模policy更新の遅延・失敗・資源消費を可視化した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>OpenSandbox mainに、単一Fastlet／Egress上で32、128、512、999 sandboxを段階的に起動する<code>egress-scale</code> benchmarkが追加された。各tierで追加1 sandboxのcreate latencyを測り、NetworkPolicyのallow／revoke、CredentialVault rotation、それらを同時に行う<code>2N</code> update waveについて、guest内での反映時間とEgress／FastletのCPU、memory、FD、thread、nftables行数を記録する。同時にconnection refresh処理はsubjectを最大32件ずつchunk化し、conntrack読取とnft更新へtimeoutを設け、chunk間でlockを解放する設計へ変更された。</p><p><strong>分析：</strong>本日の進展は新機能の追加というより、Agent sandboxを数百～千規模へ増やした時の「更新が終わったか」「denyがいつ効いたか」「control planeが詰まっていないか」を証拠化することにある。実装はmain段階で正式releaseではないためMEDIUMとしたが、multi-tenant Agent基盤のcapacity planningとchange safetyには重要である。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>OpenSandbox egress-scale suite：</strong>通常の<code>all</code>からは除外されたopt-in試験として追加された。単一node／Fastletへ対象を限定し、32→128→512→999のlive tierを作る。各tierでmarginal create latencyを測った後、policy allow、policy revoke、credential rotation、両方の同時waveを実行し、guest内echoによるdataplane到達性まで検証する。Batch failure rate、enforcement timeout、CPU throttling、RSS、open FD、goroutine、nftables行数をreportへ残せる。</p><p><strong>Egress refresh chunking：</strong>従来のconnection refreshは大規模subject集合を一度に処理すると、netlink wire budget超過や長いlock保持につながり得た。今回、最大32 subjectとwire byte上限で分割し、conntrack読取をlock外へ移動、各kernel操作を5秒でbounded化した。512 active subjectが複数transactionへ分割され、policy／DNS updateがchunk間へ割り込めるtestも追加された。</p><p><strong>失敗境界の修正：</strong>一時失敗後のpending redeliveryが成功時に消えず、idle leaseを更新し続ける経路を修正。重複IPは最大clamped TTLをkernelとmemory mirrorで一致させた。High-density soakの削除は同時64件、最大5回retryに制限し、1,500～2,000 sandboxの一斉削除がserverのconcurrency limitを越えて503や残留sandboxを生むのを抑える。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>前回以降、仕様本体・release・重要commitなし。安定仕様は2026-07-28。</li><li><strong>AGENTS.md：</strong>新規commit、仕様・ガバナンス変更なし。</li><li><strong>goose：</strong>前回確認したprovider capability／prompt cache key以降の重要差分なし。正式版は1.63.0。</li><li><strong>agentgateway：</strong>前回のBedrock／Messages共通IR化以降の新規重要commitなし。正式版は1.8.1。</li><li><strong>A2A：</strong>protocol release・重要commitなし。正式版は1.0.1。</li><li><strong>Agent Router：</strong>新規重要commitなし。安定版は1.3.0。</li><li><strong>OpenSandbox：</strong><code>egress-scale</code>、refresh chunking、TTL mirror整合、full snapshot cloneのdisk除外、soak deleteのbounded concurrencyをmainへ追加。最新公開版は1.3.1-rc.4で、今回の差分は未収録。</li><li><strong>OpenEnv／Agent Skills／Open Responses：</strong>重要な新規release・仕様変更なし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Technical Committee、project proposals、working group proposalsには前回以降のcommitがなく、新規加入、卒業、lifecycle変更も確認できなかった。AAIFの公式発表上は10 hosted projectsの状態が続いている。新しいconformance、certification、security advisoryの発表も確認できない。</p><p><strong>分析：</strong><code>egress-scale</code>のtierやfailure gateはOpenSandbox固有のbenchmark contractであり、AAIF標準や認定基準ではない。ただし、policy反映時間、credential rotation、resource saturationを同じreport schemaで残す設計は、将来sandbox runtimeを比較する際の実用的な相互運用指標になり得る。main commit、RC、stable release、標準適合を同じ成熟度として扱わないことが重要だ。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>第一は<em>marginal capacity</em>の測定である。平均create時間だけでなく、既に999 sandboxが存在する状態で「もう1個」を追加する遅延を見ることで、index、nftables、scheduler、memory pressureの非線形な劣化を検出できる。</p><p>第二はchange propagationをend-to-endで測る流れである。APIが成功した時刻ではなく、guestからallow／denyが観測できた時刻までをenforcement windowとする。CredentialVault rotationとNetworkPolicyを同時に動かす<code>2N</code> waveは、独立に成功する更新同士が競合した時の実挙動を確認する。</p><p>第三はlarge state reconciliationのchunkingである。1回の巨大transactionを小さく分け、byte budget、件数、timeoutを明示し、chunk間で他の更新を通す。第四はbenchmark cleanup自体をproduction workloadとして扱う考え方で、削除stormにもconcurrency limit、timeout、retry budgetが必要になる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCでは次を確認したい。</p><ul><li>32／128／512／999 tierでP50・P95・P99 create latency、追加1 sandboxのmarginal latency、Egress／FastletのCPU throttling、RSS、FD、thread、nftables行数を比較する。</li><li>Policy allow／revoke、credential rotation、<code>2N</code> waveについてAPI完了時刻とguestでの実効時刻を分け、最大enforcement windowと失敗率を記録する。</li><li>512以上のactive connectionでrefreshが複数chunkへ分割され、policy／DNS更新がlock待ちで停止しないことを確認する。</li><li>Conntrack read、netlink commitの遅延・timeoutを注入し、loop全体が停止せず、次tickで回復し、失敗metricとslow warningが残ることを確認する。</li><li>同一IPへ異なるDNS TTLを返し、kernel nft elementとmemory mirrorが最大clamped TTLで一致し、期限後にidle leaseが消えることを確認する。</li><li>1,500～2,000 sandboxを削除し、同時64・最大5回retryで503、drain timeout、Expired CR、残留resourceが抑えられるか測る。</li><li>Benchmarkがnode labelや一時Serviceを終了時に復元・削除するか、異常終了後のcleanup手順も検証する。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li><code>egress-scale</code>とrefresh chunkingの1.3.1 stableまたは次期release収録。</li><li>999超、複数Fastlet／node、multi-tenant条件でのbenchmark拡張。</li><li>Refresh chunk件数32、5秒timeout、wire byte上限の実環境チューニング指針。</li><li>Credential rotationとpolicy revokeの競合時に一時的なfail openが発生しないか。</li><li>Pending redelivery、TTL mirror、conntrack streamingの長時間soak結果。</li><li>MCP、A2A、AGENTS.md、goose、agentgateway、Agent Routerの静穏状態と次回release。</li><li>AAIF TC、WG、project proposal、新規加入・卒業、conformance、security advisory。</li><li>Agentic Ops向けbenchmark指標がAAIF横断のevent／certificationへ発展するか。</li></ul>"
      }
    ],
    "sources": [
      [
        "OpenSandbox: add egress-scale benchmark suite",
        "https://github.com/opensandbox-group/OpenSandbox/commit/6e6af7f01fb5f06350ee9c15bd7a3eba511f8c9c"
      ],
      [
        "OpenSandbox: harden egress-scale failure gates",
        "https://github.com/opensandbox-group/OpenSandbox/commit/910dcb9540f48f8c43f1e3b41465ca2c8dff0093"
      ],
      [
        "OpenSandbox: egress refresh chunking",
        "https://github.com/opensandbox-group/OpenSandbox/commit/8ed74a9119d3ad87f40e177f4a7e0d27fc01ca4a"
      ],
      [
        "OpenSandbox: pending cleanup and TTL mirror sync",
        "https://github.com/opensandbox-group/OpenSandbox/commit/f886715e2fde7b31e89ff5278e04b24a3a154131"
      ],
      [
        "OpenSandbox: bound high-density soak deletes",
        "https://github.com/opensandbox-group/OpenSandbox/commit/a5c388bb6f89f6be3fc544a4a03ee557d3ba1a27"
      ],
      [
        "OpenSandbox Releases",
        "https://github.com/opensandbox-group/OpenSandbox/releases"
      ],
      [
        "MCP Releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ],
      [
        "AGENTS.md",
        "https://github.com/agentsmd/agents.md"
      ],
      [
        "goose Releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "agentgateway Releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "A2A Releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "Agent Router Releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "AAIF News",
        "https://aaif.io/news"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "AAIF Working Group Proposals",
        "https://github.com/aaif/working-group-proposals"
      ],
      [
        "AAIF: four new projects and 10-project portfolio",
        "https://www.linuxfoundation.org/press/agentic-ai-foundation-announces-four-new-projects-agent-skills-open-responses-openenv-and-opensandbox"
      ],
      [
        "Agent Skills",
        "https://github.com/agentskills/agentskills"
      ],
      [
        "Open Responses",
        "https://github.com/openresponses/openresponses"
      ],
      [
        "OpenEnv",
        "https://github.com/openenv/OpenEnv"
      ]
    ]
  },
  {
    "date": "2026-12-13",
    "level": "HIGH",
    "tags": [
      "Security",
      "Operations",
      "MCP",
      "A2A"
    ],
    "title": "Resolver caller認証を4 SDKへ統一",
    "summary": "OpenSandboxがES512/JWKS検証をGo・JS・Kotlin・C#へ展開。agentgatewayはBedrock変換を共通IRへ寄せた。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>OpenSandbox mainで、OSEP-0025のresolver caller-auth verifierとJWKS clientがGo、JavaScript、Kotlin、C#の4 SDKへ同時に実装された。ES512署名、issuer・audience・pool、<code>kid</code>、鍵用途を検証し、JWKS取得はHTTPSとCA検証を必須にする。共有cross-language test vectorも拡張され、各言語の拒否条件を揃えた。agentgatewayではbuffered Bedrock trafficとResponses↔Messages変換が共通LLM IRを通るようになった。goose mainはChatGPT Codex providerへ新モデル属性、context limit、<code>prompt_cache_key</code>を追加した。</p><p><strong>分析：</strong>本日の主題は「認証とprovider変換を、言語やAPIごとの個別実装から共有contractへ移す」ことだ。sandbox resolverの呼び出し元を全SDKで同じ条件により検証できれば、ある言語だけfail openになる差を減らせる。一方、共通IRは変換の一貫性を上げるが、欠落が全providerへ波及するためgolden testとnegative testが運用上の防波堤になる。資格情報解決経路へ直接関わるためHIGHとした。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>OpenSandbox — OSEP-0025を4 SDKへ展開：</strong>各SDKにES512 JWT verifierとJWKS clientを追加した。実装は期待issuer／audience、許可pool、許可algorithm、<code>kid</code>とJWKの対応を検査する。JWKS clientにはresponse size上限、fetch timeout、同時取得上限、bounded cache、negative cache、singleflight相当の重複抑制が入り、鍵配布endpointの障害や未知<code>kid</code>によるfetch stormを抑える。後続修正ではC#のcertificate chain／EKU、JavaScriptのstreaming size limitとIPv6正規化、Kotlinのsingleflightと<code>kid</code>長制限を強化した。</p><p><strong>agentgateway — Bedrock／Messages変換を共通IRへ：</strong>buffered Bedrock trafficとOpenAI Responses形式からAnthropic Messages providerへのrequest／reply変換をLLM IRへ統合した。個別translatorの分岐を減らし、tool call、reasoning、usage、stop reasonを同じ中間表現で扱う方向が進んだ。Responses-to-Anthropic input listのgolden testも追加されている。</p><p><strong>goose — provider capabilityを明示：</strong>ChatGPT Codex providerのモデルごとにreasoning levelとcontext limitを定義し、session ID由来のhashを<code>prompt_cache_key</code>とheaderへ設定する変更がmainへ入った。正式版は引き続き1.63.0で、この差分のrelease収録は未確認である。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>前回のKiro extension matrix追加以降、仕様本体・正式releaseの新規差分なし。安定仕様は2026-07-28。</li><li><strong>AGENTS.md：</strong>前回以降のcommit、仕様・ガバナンス変更なし。</li><li><strong>goose：</strong>ChatGPT Codex providerで新モデル属性、context limit、<code>max</code> reasoning、session由来のprompt cache keyを追加。正式版は1.63.0のまま。</li><li><strong>agentgateway：</strong>buffered BedrockとResponses↔Messages変換を共通LLM IRへ統合し、golden testを追加。正式版は1.8.1で、main差分の収録は未確認。</li><li><strong>A2A：</strong>前回のLocus integration文書追加以降、protocol release・重要commitなし。正式版は1.0.1。</li><li><strong>Agent Router：</strong>前回確認したClaude thinking保持とGemini XHIGH対応以降、重要な新規commitなし。安定版は1.3.0。</li><li><strong>OpenSandbox：</strong>OSEP-0025 verifier／JWKS clientをGo・JS・Kotlin・C#へ実装し、共通test vectorと各言語のhardeningを追加。release page上の正式版は1.3.0で、今回のmain差分は未収録。</li><li><strong>OpenEnv／Agent Skills／Open Responses：</strong>前回以降の重要なrelease・仕様変更なし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Technical Committee、project proposals、working group proposalsには前回以降の新規commitがなく、新規加入・卒業・lifecycle変更も確認できなかった。AAIF公式が列挙する中核対象はMCP、goose、AGENTS.md、A2A、agentgatewayなどで、今回の変化は新規project追加ではなく既存実装の安全性・相互運用性の前進である。AGNTCon + MCPCon North America 2027は2027年4月28–29日にサンフランシスコで開催予定だが、本日新たな登壇・認定発表は確認できなかった。</p><p><strong>分析：</strong>OpenSandboxのcross-language vectorは正式なAAIF conformance制度ではない。しかし、同じJWT／JWKを複数SDKへ与え、許可・拒否結果を一致させる仕組みは、将来の適合性試験に近い実務的な基盤になる。ガバナンス上はproposal、main commit、release、conformance認定を別々に記録すべきだ。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>第一は<em>cross-language security contract</em>である。暗号algorithm、issuer、audience、鍵用途、certificate chain、未知<code>kid</code>の扱いを言語別の慣習へ委ねず、同一vectorで固定する。</p><p>第二はJWKS取得経路そのものの防御である。署名検証が正しくても、無制限response、同時fetch、negative miss、CA設定が弱ければDoSや鍵差し替えの入口になる。size、timeout、concurrency、cache、TLSを一つのthreat modelとして扱う必要がある。</p><p>第三はLLM protocol変換のhub-and-spoke化である。provider間をpairwise translatorで結ぶ代わりに共通IRへ集約すると実装量は減るが、reasoning block、tool結果、usage、stop reasonのlossを共通golden corpusで検出する必要がある。第四はsession単位のprompt cache identityで、単純な会話ID送信ではなくinstanceとsessionをhashした安定keyへ寄せる動きが見える。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCでは次を確認したい。</p><ul><li>同一のES512 token／JWKSをGo、JavaScript、Kotlin、C#へ与え、正常系とissuer、audience、pool、algorithm、<code>kid</code>、期限、署名改ざんの拒否結果が一致すること。</li><li>JWKS endpointへ巨大body、遅延、5xx、未知<code>kid</code>のburst、同一<code>kid</code>同時requestを与え、response limit、timeout、negative cache、singleflight、同時取得上限が働くこと。</li><li>CA chain、EKU、hostname、redirect、IPv4／IPv6表記を変え、custom CA利用時もTLS検証が無効化されないこと。</li><li>鍵rotationで旧鍵cacheと新鍵取得が競合しても、正当なrequestを長時間拒否せず、未知鍵をfail openしないこと。</li><li>agentgatewayでResponses→Anthropic→Responses、Bedrock native→IR→clientのround-tripを行い、tool call ID、reasoning、usage、stop reason、multi-content順序を比較すること。</li><li>gooseでsession再開・process再起動・複数instanceを試し、prompt cache keyが同一session内で安定し、別session／instance間で衝突しないこと。</li><li>main-only機能はcommit pin、SBOM、rollback、release昇格条件を運用台帳へ記録すること。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenSandbox OSEP-0025 verifierのPython SDK追加と、5 SDKすべてでの共通vector完了。</li><li>ES512/JWKS実装のrelease収録、security review、鍵rotation・revocation仕様。</li><li>JWKS negative cacheがrotation直後の正当な新鍵を過度に拒否しないか。</li><li>agentgateway共通IRのstreaming経路、Claude thinking／signature、Bedrock tool useのgolden coverage。</li><li>gooseの新モデル・prompt cache key変更の次期release収録とcache hit率。</li><li>MCP、A2A、AGENTS.md、Agent Routerの静穏状態と次回release。</li><li>AAIF TC、WG、project proposal、新規加入・卒業、security advisory、conformance／certification。</li><li>AGNTCon + MCPCon 2027のsession、workshop、適合性・security testing関連発表。</li></ul>"
      }
    ],
    "sources": [
      [
        "OpenSandbox: Go OSEP-0025 ES512 verifier and JWKS client",
        "https://github.com/opensandbox-group/OpenSandbox/commit/e211e95d921b99819868ef390a067f1f960d6335"
      ],
      [
        "OpenSandbox: JavaScript OSEP-0025 verifier and JWKS client",
        "https://github.com/opensandbox-group/OpenSandbox/commit/8a2ed561e9adc8d0979cb064e20f19f60f903e4a"
      ],
      [
        "OpenSandbox: Kotlin OSEP-0025 verifier and JWKS client",
        "https://github.com/opensandbox-group/OpenSandbox/commit/8f4d5b3c851fd19e486d72b6f8a1ec578530410d"
      ],
      [
        "OpenSandbox: C# OSEP-0025 verifier and guide",
        "https://github.com/opensandbox-group/OpenSandbox/commit/4c2d786a15d83899bd6db0477c62993d2bcac897"
      ],
      [
        "OpenSandbox: shared OSEP-0025 cross-language vectors",
        "https://github.com/opensandbox-group/OpenSandbox/commit/21587237ea173fd25d9c6e43d47acd1cff7e9037"
      ],
      [
        "OpenSandbox: SDK verifier hardening",
        "https://github.com/opensandbox-group/OpenSandbox/commit/fc807ddf7841789df3ff1d18db65ac3802b686fc"
      ],
      [
        "OpenSandbox: EKU, IPv6 and kid bound follow-up",
        "https://github.com/opensandbox-group/OpenSandbox/commit/e03dd92b58039c82322221811105461dfc46d280"
      ],
      [
        "agentgateway: buffered Bedrock traffic through IR",
        "https://github.com/agentgateway/agentgateway/commit/c5978a35fce9d7f2867549e123bf459b9cd8b4cf"
      ],
      [
        "agentgateway: Responses and Messages providers through IR",
        "https://github.com/agentgateway/agentgateway/commit/1ae55cff3baf596b5296d27b658a054217bef8de"
      ],
      [
        "agentgateway: Responses-to-Anthropic golden test",
        "https://github.com/agentgateway/agentgateway/commit/4689b2f994e5e3ae3ff8e9ed5e64a6eec0a18ba5"
      ],
      [
        "goose: ChatGPT Codex model and cache support",
        "https://github.com/aaif-goose/goose/commit/b87aff279222ebf269f228651120043023c749bf"
      ],
      [
        "goose v1.63.0",
        "https://github.com/aaif-goose/goose/releases/tag/v1.63.0"
      ],
      [
        "MCP Releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ],
      [
        "AGENTS.md",
        "https://github.com/agentsmd/agents.md"
      ],
      [
        "agentgateway Releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "A2A Releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "Agent Router Releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "OpenSandbox Releases",
        "https://github.com/opensandbox-group/OpenSandbox/releases"
      ],
      [
        "AAIF About",
        "https://aaif.io/about"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "AAIF Working Group Proposals",
        "https://github.com/aaif/working-group-proposals"
      ],
      [
        "AGNTCon + MCPCon North America 2027 keynote announcement",
        "https://www.linuxfoundation.org/press/agentic-ai-foundation-announces-first-keynote-speakers-for-agntcon-mcpcon-north-america-2027"
      ],
      [
        "Agent Skills",
        "https://github.com/agentskills/agentskills"
      ],
      [
        "Open Responses",
        "https://github.com/openresponses/openresponses"
      ],
      [
        "OpenEnv",
        "https://github.com/openenv/OpenEnv"
      ]
    ]
  },
  {
    "date": "2026-12-12",
    "level": "HIGH",
    "tags": [
      "Security",
      "Operations",
      "MCP",
      "A2A"
    ],
    "title": "Redirect秘密漏えいを防ぎ、Gateway配備境界を封鎖",
    "summary": "OpenSandboxはredirect時の資格情報漏えいを防止。agentgatewayはchart注入を封じ、machine identityを強化した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>goose 1.63.0が正式公開され、subdirectory hintをtool resultへ載せてprompt cacheを保つ変更、reasoning item IDの保持、post-quantum key exchangeを優先するrustls更新がreleaseへ入った。OpenSandbox mainではKotlin SDKがcross-origin redirect時にAPI key、Secure Access token、execd tokenを除去し、CLIもconfig設定成功メッセージからAPI keyをmaskする。agentgatewayはuser-controlledなHelm値をescapeし、render後のKubernetes objectをkind・namespace・nameで制限した。さらにOAuth 2.0 Client Credentialsをbackend authへ追加した。</p><p><strong>分析：</strong>本日の共通テーマは、Agent基盤の「便利な自動伝播」を信頼境界で止めることだ。HTTP header、Helm values、reasoning state、MCP handshakeは自動的に次のhopへ渡るほど運用しやすい一方、誤ったorigin・resource・providerへ渡ると秘密漏えい、権限拡大、状態破損になる。資格情報とdeployment境界へ直接影響するためHIGHとした。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>goose 1.63.0：</strong>12月10日に正式公開。局所的な<code>AGENTS.md</code>／<code>.goosehints</code>を常駐promptへ積まずtool resultで配送し、prefix cacheを安定させる。reasoning item IDを保持して再生できるようにし、workspace全体でpost-quantum key exchangeを優先する。mainではさらに、現行protocolでdisconnectしたlegacy stdio MCP serverを別processとして再起動し、旧protocol versionで一度だけhandshakeを再試行する修正が入った。</p><p><strong>OpenSandbox：</strong>Kotlin SDKはredirect先のscheme・host・effective portが元requestと異なる場合、<code>OPEN-SANDBOX-*</code>、<code>OPENSANDBOX-*</code>、<code>X-EXECD-ACCESS-TOKEN</code>をcase-insensitiveに除去する。metrics clientにも同じfilterを適用するため、telemetry経路だけが例外にならない。CLIの<code>config set connection.api_key</code>も保存値は維持しつつ表示をmaskする。</p><p><strong>agentgateway：</strong>Gatewayから生成するchartでannotation、label、env、resource mapをJSONとして安全にrenderし、scalarをquoteする。render後は許可されたkind、ownerと同じnamespace、Gateway由来のnameだけを適用対象にする。悪意ある改行やYAML構造が別resourceを生成する経路を狭めた。OAuth Client Credentialsはtoken endpoint、scope、audience、resource、client認証、追加parameterをpolicyで定義でき、無効な設定はrequestを拒否するmain段階の機能である。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>前回確認したKiro client matrix追加以降、仕様・releaseの新規変更なし。安定仕様は2026-07-28。</li><li><strong>AGENTS.md：</strong>公式repositoryに前回以降の変更なし。</li><li><strong>goose：</strong>1.63.0を正式公開。prompt cacheを保つsubdirectory hint配送、reasoning ID保持、PQ優先TLSを収録。mainではlegacy stdio MCP handshake再試行、hidden directoryをskill discoveryから除外する修正が続く。</li><li><strong>agentgateway：</strong>OAuth Client Credentials、proxy chart rendering hardening、nested policy callのstack使用量削減、rawPredict routeのpath model優先をmainへ統合。正式版は引き続き1.8.1で、これらの収録は未確認。</li><li><strong>A2A：</strong>Locusをintegration一覧へ追加し、移動済みlinkを修正。protocol releaseはなく、正式版は1.0.1。</li><li><strong>Agent Router：</strong>GCP／AWS Anthropic変換でthinking、signature-only block、redacted thinkingをnon-streaming responseとrequest再生の双方で保持。Gemini 4 Neon／Hydrogen向けに<code>reasoning_effort: xhigh</code>を<code>XHIGH</code>へ変換。安定版は1.3.0。</li><li><strong>OpenSandbox：</strong>protected headerのcross-origin除去、CLI secret mask、execd proxyのfull-duplex化、複数回QEMU resume時のemptyDir size更新、stream metricsをsampleごとのYAML documentへ分離。最新releaseは1.3.1-rc.4で、main差分の収録は未確認。</li><li><strong>OpenEnv／Agent Skills／Open Responses：</strong>重要な新規release・仕様変更なし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIFの公式project数は10件のまま。Technical Committee、project proposals、working group proposalsに前回以降の新規加入、卒業、lifecycle変更は確認できなかった。MCP安定仕様は2026-07-28、次回仕様release目標は2027年3月30日。A2Aの正式版は1.0.1で、integration一覧への追加は標準適合認定ではない。</p><p><strong>分析：</strong>goose 1.63.0のようなrelease収録、Agent Router／agentgateway／OpenSandboxのmain commit、MCP／A2Aのprotocol releaseを同じ成熟度として扱わないことが重要だ。運用台帳にはprotocol revision、実装release、main-only fix、interop test結果を別項目で記録したい。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>第一はcredential propagationのnegative policy化である。どのheaderを付けるかだけでなく、originが変わった時に何を必ず落とすかをSDK共通のcontractにする。metricsやbackground clientを例外にしない点が重要だ。</p><p>第二はdeclarative configurationをuntrusted inputとして扱う流れである。Helm／YAMLは設定でも、改行や型解釈によりresource生成能力を持つ。escape後にkind・namespace・nameを検証する二段構えはAgent Gatewayのcontrol planeに適する。</p><p>第三はmachine identityの標準化で、static API keyだけでなくClient Credentialsによる短寿命token取得へ移る。第四はreasoning stateのportabilityである。thinking textだけでなくsignature、redacted block、reasoning IDを保持しなければ、provider変換やsession resume後のtool継続が壊れる。第五はlegacy interoperabilityを無限retryにせず、processを再生成して一度だけdowngradeするbounded recoveryである。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCでは次を確認したい。</p><ul><li>OpenSandbox SDKへ同一origin、host変更、port変更、redirect chainを与え、API key、Secure Access、execd tokenが最初のcross-origin hop以降へ出ないこと。custom headerとtrace headerの扱いも記録する。</li><li>CLIのAPI key設定をtable／JSON／YAML出力で実行し、terminal、CI log、shell history、audit logに平文が残らないこと。</li><li>agentgatewayのGateway label、annotation、env、image、secret名へ改行・quote・YAML objectを含む値を投入し、許可外kind、別namespace、別nameがapplyされないこと。</li><li>OAuth Client Credentialsでtoken endpoint障害、期限切れ、scope不足、audience不一致、secret rotationを再現し、fail closedとcache更新を確認する。</li><li>Agent RouterでClaudeのthinking／redacted thinkingをOpenAI形式へ変換して再送し、signature、block順、tool callがround-tripすること。</li><li>gooseの新旧stdio MCP serverを混在させ、legacy retryが一回に限定され、失敗processとstderrが観測できること。</li><li>OpenSandbox execd proxyでrequest body送信中にresponseをstreamし、切断、backpressure、keep-alive再利用を確認する。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>agentgatewayのOAuth Client Credentialsとchart hardeningを収録するrelease、およびupgrade時のproxy一回rollout。</li><li>Helm hardening後も<code>rawConfig</code>、CEL、Secret参照に残る注入・権限境界。</li><li>OpenSandboxのredirect protectionがGo、Python、JavaScript、C# SDKへ横展開されるか。</li><li>OpenSandbox 1.3.1 stableとmain-only security／streaming修正の収録範囲。</li><li>goose 1.63.0のPQ TLS互換性、prompt cache効果、legacy MCP retryの次期release収録。</li><li>Agent Routerのthinking round-tripとGemini XHIGH対応のrelease化。</li><li>MCP次期release、A2A spec／SDK、AAIF conformance・security scan。</li><li>AAIF TC、WG、proposal、新規加入・卒業、security advisory、event／certification。</li></ul>"
      }
    ],
    "sources": [
      [
        "goose v1.63.0",
        "https://github.com/aaif-goose/goose/releases/tag/v1.63.0"
      ],
      [
        "goose: retry legacy stdio MCP handshake after disconnect",
        "https://github.com/aaif-goose/goose/commit/456f6797f75b7324491518ebaa097bea63d9fa78"
      ],
      [
        "goose: skip hidden directories during skill discovery",
        "https://github.com/aaif-goose/goose/commit/b2e4a92adf929ba98af3a4092ef0c175ee0b7bb8"
      ],
      [
        "agentgateway: add OAuth Client Credentials backend auth",
        "https://github.com/agentgateway/agentgateway/commit/343ebd4f67e4ac905adce6327a8a96efba472487"
      ],
      [
        "agentgateway: harden proxy chart rendering",
        "https://github.com/agentgateway/agentgateway/commit/7a0a52c65f3b037961f36f19e5780ce57a6b036d"
      ],
      [
        "agentgateway: reduce stack use for nested policy calls",
        "https://github.com/agentgateway/agentgateway/commit/85eefe372cb2cd78cbd6c74ac4821cba35aed8e0"
      ],
      [
        "Agent Router: preserve Claude thinking blocks",
        "https://github.com/theagentrouter/agent-router/commit/91fc99d351db5bdbc5a26c5eb5fba09348b478e7"
      ],
      [
        "Agent Router: map xhigh reasoning to Gemini XHIGH",
        "https://github.com/theagentrouter/agent-router/commit/ee62aa464a21768af667c3d8923d8be8f3646955"
      ],
      [
        "OpenSandbox: strip protected headers on cross-origin redirects",
        "https://github.com/opensandbox-group/OpenSandbox/commit/ef51a34f9ae8ec97c30ceea674179d0edb26f492"
      ],
      [
        "OpenSandbox: redact API key in config set output",
        "https://github.com/opensandbox-group/OpenSandbox/commit/b1e07c0f52c28d3760c4ec42db86c566fdf1fa2e"
      ],
      [
        "OpenSandbox: enable full duplex in execd proxy route",
        "https://github.com/opensandbox-group/OpenSandbox/commit/8a43f1bb151ed3de79686f310acac76d8a5dcbc4"
      ],
      [
        "OpenSandbox: refresh QEMU resume emptyDir size limit",
        "https://github.com/opensandbox-group/OpenSandbox/commit/ddce18fa8b6c540966daa69085cf76641e915c51"
      ],
      [
        "OpenSandbox: emit one YAML document per metric sample",
        "https://github.com/opensandbox-group/OpenSandbox/commit/4f64be77b34eaf67c5b1b872081ee185f3ac902b"
      ],
      [
        "A2A: add Locus integration",
        "https://github.com/a2aproject/A2A/commit/57542523239ee7b97786b910403f72c5e001d962"
      ],
      [
        "MCP Releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ],
      [
        "AGENTS.md",
        "https://github.com/agentsmd/agents.md"
      ],
      [
        "agentgateway Releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "A2A Releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "Agent Router Releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "OpenSandbox Releases",
        "https://github.com/opensandbox-group/OpenSandbox/releases"
      ],
      [
        "AAIF Projects",
        "https://aaif.io/projects"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "AAIF Working Group Proposals",
        "https://github.com/aaif/working-group-proposals"
      ],
      [
        "Agent Skills",
        "https://github.com/agentskills/agentskills"
      ],
      [
        "Open Responses",
        "https://github.com/openresponses/openresponses"
      ]
    ]
  },
  {
    "date": "2026-12-11",
    "level": "HIGH",
    "tags": [
      "Security",
      "Operations",
      "MCP",
      "A2A"
    ],
    "title": "存在漏えいを閉じ、egress境界をsnapshotへ固定",
    "summary": "agentgatewayは未認可者への存在差分を解消。Agent Routerはforward proxyを正しいxDS snapshotへ束縛した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>agentgateway mainで、config書き込み時の認可を<code>If-None-Match</code>の存在確認より先に実行する修正が入った。従来は権限のないcallerでも、既存resourceなら409、未作成なら403となり、存在を推測できた。Agent Routerはper-rule clusterのforward proxyを、そのxDS snapshotを所有するGatewayだけから解決するよう変更。OpenSandboxではingress request IDを<code>SANDBOX_REQUEST_ID</code>としてsubprocessとauditへ伝播し、同名envの偽装を排除した。</p><p><strong>分析：</strong>共通項は、認可・egress・監査をrequestの正しいscopeへ束縛することだ。resource名、別Gatewayの設定、user-supplied envが判断へ混入すると境界全体が崩れる。正式release前のmain差分だが、multi-tenant基盤へ直接影響するためHIGHとした。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>agentgateway：</strong>create-only更新でwrite authorizationを先に評価し、未認可callerにはresourceの有無を問わず403を返す。model、backend、policy名の列挙を足掛かりにする存在oracleを閉じる修正である。</p><p><strong>Agent Router：</strong>一つのrouteが複数Gatewayをparentに持つ場合、従来はsnapshot外のGatewayConfigがproxy選択へ影響し得た。snapshot-owning Gateway一覧を各consumerへ渡し、Envoyごとに意図したCONNECT proxyを適用する。</p><p><strong>OpenSandbox：</strong>trusted ingressのrequest IDをshell argv、環境変数、descendant processへ継承する。callerが同名envを指定しても除去し、headerが無い場合は偽値を残さない。API requestとprocess auditを同じIDで追える。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>extension matrixへKiroを統合。AppsはPartial、Client Credentials、Enterprise Auth、Skills、Tasksは対応と記載。仕様変更ではない。</li><li><strong>AGENTS.md：</strong>前回以降の変更なし。</li><li><strong>goose：</strong>同一tag setを持つ複数memoryを上書きせず全件retrieveする修正とlocal docs search復旧をmainへ統合。正式版は1.62.0。</li><li><strong>agentgateway：</strong>存在oracle修正に加え、Chat Completions／Responsesとbuffered Vertex Gemini replyを共通IR経由へ移行。Vertex ClaudeではJSON key順を整えprompt cache missを抑制。正式版は1.8.1で、main差分の収録は未確認。</li><li><strong>A2A：</strong>重要なcommit／releaseなし。</li><li><strong>Agent Router：</strong>snapshot外Gatewayのforward proxyを選ばない修正をmainへ統合。安定版は1.3.0。</li><li><strong>OpenSandbox：</strong>request ID伝播、direct netlink batch、persistent gateway DNS table、非regular upload先の400化をmainへ統合。OSEP-0028と0032はimplemented、0029はimplementingへ進んだ。最新は1.3.1-rc.4。</li><li><strong>OpenEnv／Agent Skills／Open Responses：</strong>重要なrelease・仕様変更なし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF公式project一覧は10件のままで、Technical Committee、project proposals、working group proposalsに新規加入・卒業・lifecycle変更はない。MCPのKiro追加は対応状況の可視化でありconformance認定ではない。OpenSandboxではFastPath caller認証とrootfs-only resource overrideがimplementedへ移った。</p><p><strong>分析：</strong>採用台帳では「proposal status」「main commit」「release tag」「実環境conformance」を分けるべきだ。matrixのcheck markだけでなく、version、transport、negative testを確認する必要がある。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>第一はcontext-bound authorizationだ。存在確認より認可を先にし、proxyはsnapshot所有Gatewayだけから選び、request IDはtrusted ingressからだけ採用する。</p><p>第二はprovider変換の共通IR化で、pairwise translatorを減らす一方、thought signature、custom tool名、reasoning、cache hintのdrop監視が重要になる。第三はprovider固有cache keyの観測である。Vertex ClaudeではJSON key順の修正により、PRの約39k-token試験でcache read比率が74%から92%へ改善しfull missが消えた。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCでは次を確認したい。</p><ul><li>read-only identityで既存／未作成resourceへwriteし、status、body size、latencyが同じ403になること。</li><li>異なるproxyを持つ複数Gatewayへ同じrouteをattachし、各Envoyがsnapshot所有Gatewayのproxyだけを使うこと。</li><li>OpenSandboxでheader ID、偽装env、headerなしを比較し、API log、argv、process audit、child processのID整合を確認する。</li><li>agentgatewayのIR変換でmulti-candidate Gemini、custom tool、thought signature、reasoning replay、token accountingをgolden test化する。</li><li>Vertex Claudeのkey順修正前後でcache read token、cost、P95、full miss率を測る。</li><li>gooseで同じtag setの複数memoryを保存し、再起動後も全件retrieveできること。</li><li>OpenSandboxの大規模IPv6 deny setをdirect netlink／fallback双方で適用し、silent truncationがないこと。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>agentgatewayの存在oracle、IR統合、Vertex cache修正のrelease収録。</li><li>認可失敗のbody・latency・audit logに別の存在oracleが残らないか。</li><li>Agent Router修正のrelease化とmergeGateways／MergeBackends回帰。</li><li>OpenSandbox request IDのOTel trace連携とlog injection耐性。</li><li>OSEP-0028／0032の1.3.1 stable収録。</li><li>MCP Kiro対応のversion・transport・interop。</li><li>A2A、AGENTS.md、OpenEnv、Agent Skills、Open Responsesの静穏状態。</li><li>AAIF TC、WG、proposal、新規加入・卒業、security advisory。</li></ul>"
      }
    ],
    "sources": [
      [
        "agentgateway: authorize writes before If-None-Match existence check",
        "https://github.com/agentgateway/agentgateway/commit/bbde037083adcc01867cfdfba7594c010f9e1da1"
      ],
      [
        "Agent Router: resolve forward proxy from snapshot-owning Gateways",
        "https://github.com/theagentrouter/agent-router/commit/604c4168bccc616ee465c94f1e03f9ccc5449579"
      ],
      [
        "OpenSandbox: propagate ingress request ID into command execution",
        "https://github.com/opensandbox-group/OpenSandbox/commit/244d03e6c194563416689973949e0582511487e1"
      ],
      [
        "agentgateway: Chat Completions and Responses through shared IR",
        "https://github.com/agentgateway/agentgateway/commit/6bfca0ef68eb25b61b94b14e55fb79f8a9f402b9"
      ],
      [
        "agentgateway: buffered Vertex Gemini replies through shared IR",
        "https://github.com/agentgateway/agentgateway/commit/abc48e35e2a1ed2786d9e41c96748f71d1a79cc1"
      ],
      [
        "agentgateway: stabilize Vertex Claude prompt cache key order",
        "https://github.com/agentgateway/agentgateway/commit/4b6297c7d73b223d8efd498b94916690e84991ac"
      ],
      [
        "goose: retain every memory sharing a tag set",
        "https://github.com/aaif-goose/goose/commit/e04fe72f40c6f69a412e5007e09a7a2457a0ad53"
      ],
      [
        "MCP: add Kiro to extension client matrix",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/f440e1ea5997b8d47a736435652f99ccb7b5eeed"
      ],
      [
        "OpenSandbox: direct netlink batches and persistent gateway DNS table",
        "https://github.com/opensandbox-group/OpenSandbox/commit/1795663cf542d55b210f20296c88bd20d1bc0e2d"
      ],
      [
        "OpenSandbox: update OSEP-0028, OSEP-0029 and OSEP-0032 status",
        "https://github.com/opensandbox-group/OpenSandbox/commit/f4ea5e07040d26d8b7d69f873295411e7f744ad0"
      ],
      [
        "OpenSandbox: classify non-regular upload target as client error",
        "https://github.com/opensandbox-group/OpenSandbox/commit/ba42497ceec46d53be487e7c1a179352f8b3ccf5"
      ],
      [
        "agentgateway Releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "goose Releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "Agent Router Releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "OpenSandbox Releases",
        "https://github.com/opensandbox-group/OpenSandbox/releases"
      ],
      [
        "A2A Releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "AAIF Projects",
        "https://aaif.io/projects"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "AAIF Working Group Proposals",
        "https://github.com/aaif/working-group-proposals"
      ],
      [
        "AGENTS.md",
        "https://github.com/agentsmd/agents.md"
      ],
      [
        "OpenEnv",
        "https://github.com/openenvproject/openenv"
      ],
      [
        "Agent Skills",
        "https://github.com/agentskills/agentskills"
      ],
      [
        "Open Responses",
        "https://github.com/openresponses/openresponses"
      ]
    ]
  },
  {
    "date": "2026-12-10",
    "level": "HIGH",
    "tags": [
      "Security",
      "Operations",
      "A2A",
      "MCP"
    ],
    "title": "AAIF 1周年、適合性と安全運用を次の軸へ",
    "summary": "310組織・10プロジェクトへ拡大。OpenSandbox RC4とA2A拡張一覧が運用・標準化を前進。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>AAIFは設立1周年の12月9日、参加組織310、OSS 10件、code contributor 7,027人、初参加contributor 6,334人、MCP SDK download 50億超、Working Group 8件という規模を公表した。同時に2027年の重点として、Working Group／committeeの成果公開、training・certification、security scan、conformance program、project supportの整備を挙げた。OpenSandboxは1.3.1-rc.4を公開し、execd認証、live snapshot、idle-pause、CPU throttling観測をまとめて前進させた。A2Aは拡張一覧を新設し、Official／Experimental／Example／Independentの成熟度とガバナンス境界を明示した。</p><p><strong>分析：</strong>本日の転換点は、採用拡大を「互換性と安全性を検証できる仕組み」へ接続し始めたことにある。AAIFのconformance／security scan方針、A2A拡張の成熟度表示、sandbox実行面の認証・観測は同じ方向を向く。OpenSandbox RCには実行APIの未認証アクセスを閉じる変更が含まれ、運用設計への影響が大きいためHIGHとした。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>AAIFの次段階：</strong>公式集計では、設立時の49 founding member／3 projectから、310 member organization／10 OSS projectへ拡大した。Member Pulse回答者の51%がagentic AIを本番規模で運用し、89%がMCPを利用または評価中という。2027年は、公開成果、教育・認定、security scan、conformanceを追加する方針である。数字は自己申告調査を含むため母集団の偏りには注意が必要だが、foundationの役割が普及促進から適合性・供給網・運用保証へ広がる明確なシグナルである。</p><p><strong>OpenSandbox 1.3.1-rc.4：</strong>Kubernetesの<code>secureAccess</code>でexecd tokenを注入し、ping／ready以外のport 44772 requestを未認証なら401にするguardが入った。Fast Sandboxでは差分memory snapshot、OCI blob cache、bounded upload、paused runtime teardownなどを実装し、ghost executionと2 MiB THP tmpfs corruptionも修正した。idle-pause sweepはtenant公平な並行処理とchunked Redis MGETへ移り、simulationで14.87倍高速化した。CPU throttling counterはexecd、CLI、5 SDKへ揃った。いずれもRCであり、stable採用前に互換性とrollbackを確認する必要がある。</p><p><strong>agentgatewayの失敗意味論：</strong>mainではmoderation／webhook guardrailの非2xxを判定結果として扱わず「guardrail自体のerror」として返す修正、MCP multiplexでlist methodを持たないtargetをskipする修正、statelessな<code>notifications/initialized</code>をupstreamへfanoutしない修正が統合された。加えてrevision不一致の設定更新を<code>If-Match</code>で412にする。拒否、機能非対応、制御面競合を区別できるため、誤遮断とstale writeの双方を減らせるmain-only差分である。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>前回以降、仕様・SDKの重要な新規commit／releaseは確認できなかった。</li><li><strong>AGENTS.md：</strong>公式repositoryに前回以降の重要な変更なし。</li><li><strong>goose：</strong>Rust TLS stackをrustls 0.23.48へ上げ、workspaceで<code>prefer-post-quantum</code>を有効化した。subdirectoryの<code>AGENTS.md</code>／<code>.goosehints</code>は常駐promptへ足すのではなくtool resultに同梱し、prompt cacheを保つ方式へ変更。versionはmainで1.63.0へ進んだが、公式releaseの最新は1.62.0であり、1.63.0公開とは扱わない。</li><li><strong>agentgateway：</strong>MCP初期化通知の不要fanout抑制、multiplex listのcapability判定、guardrail非2xxのerror化、<code>If-Match</code>によるstale write防止、TLS cipher不一致時のpanic回避、htpasswd CRLF／duplicate処理、UDPRoute対応をmainへ統合。release収録は未確認。</li><li><strong>A2A：</strong>Extensions Listを新設。Officialは現在0件で、ExperimentalにCRATB Auth、Live Audio、Media Type Schemas、OID4VP in-task authorization、Structured Input等を掲載した。Official／Experimentalはa2aprojectのgovernance下、Independentは発見性のための掲載でendorsementではない。</li><li><strong>Agent Router：</strong>前回以降の重要なcommit／releaseは確認できなかった。</li><li><strong>OpenSandbox：</strong>1.3.1-rc.4を公開。execd access token、snapshot／pause性能、tenant-fair sweep、CPU throttling counter、pool-only create、deadlock修正を含むpre-releaseである。</li><li><strong>OpenEnv／Agent Skills／Open Responses：</strong>前回以降の重要なrelease・仕様変更は確認できなかった。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>A2A Extensions Listは、core specificationを膨らませず実験を進めるため、Official、Experimental、Example、Independentを分離した。現時点でOfficial extensionはなく、Experimentalはa2aproject管理下だが互換性保証前、Independentは外部開発者の提案を探しやすくするだけである。AAIFは2027年にconformance programとsecurity scanを提供する意向を示した。一方、Technical Committee、project proposals、working group proposalsでは前回以降の新規加入・卒業・lifecycle変更を確認できなかった。</p><p><strong>分析：</strong>「repositoryにある」ことと「標準として保証される」ことの間を段階表示する設計は重要である。調達仕様ではOfficial／Experimental／Independentを同列に扱わず、拡張ID、version、fallback、security review、conformance resultを記録すべきだ。AAIFの2027年計画が実装されれば、projectごとにばらつく自己適合試験を共通の採用ゲートへ寄せられる可能性があるが、test suite、badge条件、失効手順は今後の公開待ちである。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>第一は「protocol adoption」から「conformance evidence」への移行である。A2Aの拡張成熟度とAAIFのconformance方針により、機能有無だけでなく、どのversion・test vector・security profileに適合したかが運用資産になる。</p><p>第二はagent runtimeのcontrol plane／data plane競合を明示的に処理する流れだ。agentgatewayの<code>If-Match</code>は設定revisionを、OpenSandboxのsecureAccessはexecd到達権を、tenant-fair sweepはbackground maintenanceの公平性を制御する。第三はfailure semanticsの厳密化で、guardrail serviceの障害をpolicy violationと混同せず、MCP targetのcapability不足を全体障害にしない。</p><p>第四は暗号とcontext deliveryの先回りである。gooseのpost-quantum優先TLSは依存先の対応状況を含むmain段階の変更であり、handshake互換性とCPU／latencyの実測が必要になる。subdirectory hintをtool resultへ載せる方式は、必要な局所contextを渡しつつprefix cacheを安定させる設計で、長時間agentのcost／latency最適化に直結する。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCでは次を確認したい。</p><ul><li>OpenSandboxの<code>secureAccess</code>有効／無効でport 44772へ直接到達し、ping／ready以外が401になること、token rotation、log masking、poolRefとの排他を確認する。</li><li>live snapshotを連続取得し、差分memory、pause時間、復旧RTO、object storage量、2 MiB THP workload、失敗時のghost processを測る。RCからstableへのrollback pathも保持する。</li><li>agentgatewayでguardrailを401、429、500、timeoutにし、policy rejectionとdependency errorが別metric／alertになることを確認する。MCP multiplexではtools／resources／promptsの一部を持たないserverを混在させる。</li><li>同じrevisionを並行更新し、古い<code>If-Match</code>が412となること、controllerが再取得・mergeして再試行することを検証する。</li><li>gooseのPQ優先TLSをproxy、TLS inspection、古いserverと組み合わせ、negotiated group、fallback、handshake P95、CPUを記録する。main commitを本番releaseと誤認しない。</li><li>A2A extensionごとに成熟度、owner、threat model、fallback、schema validation、interop testを台帳化し、Independent extensionは明示承認なしにproductionへ入れない。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>AAIFのconformance program、security scan、training／certificationの対象project、公開時期、失効・再認定条件。</li><li>A2Aで最初のOfficial extensionが承認される条件と、Experimental draftのversioning／互換性policy。</li><li>OpenSandbox 1.3.1 stableの公開、rc.4からの差分、secureAccess移行note、snapshot corruption修正の回帰試験。</li><li>goose 1.63.0の正式releaseと、PQ優先TLS・subdirectory hint deliveryの収録範囲。</li><li>agentgatewayのMCP／guardrail／<code>If-Match</code>修正のrelease化、412 retry stormとerror telemetry。</li><li>MCP、AGENTS.md、Agent Routerの静穏状態が次回仕様・releaseで動くか。</li><li>AAIF Technical Committee、Working Groups、project proposals、新規加入・卒業project、security advisory、interop event。</li></ul>"
      }
    ],
    "sources": [
      [
        "AAIF: AAIF Turns One — The People Building the Internet of Agents",
        "https://aaif.io/blog/aaif-turns-one-the-people-building-the-internet-of-agents"
      ],
      [
        "AAIF Projects",
        "https://aaif.io/projects"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "AAIF Working Group Proposals",
        "https://github.com/aaif/working-group-proposals"
      ],
      [
        "OpenSandbox 1.3.1-rc.4",
        "https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.1-rc.4"
      ],
      [
        "A2A: add A2A Extensions List page",
        "https://github.com/a2aproject/A2A/commit/bf2568816656c17ae37eea51fc58699f6c02072b"
      ],
      [
        "A2A Extensions",
        "https://a2a-protocol.org/latest/extensions/"
      ],
      [
        "goose: prefer post-quantum TLS key exchange",
        "https://github.com/aaif-goose/goose/commit/6240e3d8874e749020f9c9163a025ce7e1242b9a"
      ],
      [
        "goose: deliver subdirectory hints in tool results",
        "https://github.com/aaif-goose/goose/commit/f50f81c3b3cc81b22c2243f969044a784702d6fe"
      ],
      [
        "goose Releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "agentgateway: avoid upstream fanout for initialized notification",
        "https://github.com/agentgateway/agentgateway/commit/96c66a403441de90457c6f5e313ef5500bdf0077"
      ],
      [
        "agentgateway: skip targets lacking a list method",
        "https://github.com/agentgateway/agentgateway/commit/024f4b9a6284af1ffba4440a33b0c9649d5654f7"
      ],
      [
        "agentgateway: reject stale writes with If-Match",
        "https://github.com/agentgateway/agentgateway/commit/9749b65e188281ee2c8d5507a2081e190569cce3"
      ],
      [
        "agentgateway: treat guardrail non-2xx as an error",
        "https://github.com/agentgateway/agentgateway/commit/b6313bba4be01ede9c6fe9a892938f7bdb044182"
      ],
      [
        "agentgateway Releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "MCP Specification",
        "https://github.com/modelcontextprotocol/modelcontextprotocol"
      ],
      [
        "AGENTS.md",
        "https://github.com/agentsmd/agents.md"
      ],
      [
        "Agent Router",
        "https://github.com/theagentrouter/agent-router"
      ],
      [
        "OpenEnv",
        "https://github.com/openenvproject/openenv"
      ],
      [
        "Agent Skills",
        "https://github.com/agentskills/agentskills"
      ],
      [
        "Open Responses",
        "https://github.com/openresponses/openresponses"
      ]
    ]
  },
  {
    "date": "2026-12-09",
    "level": "MEDIUM",
    "tags": [
      "Operations",
      "MCP",
      "Security",
      "A2A"
    ],
    "title": "agentgateway、中立化後の外部貢献が2.7倍",
    "summary": "AAIF移管後の共同開発が定量化。OTLP制御、CPU throttling、rollout修復もmainへ進んだ。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>AAIFは12月8日、agentgatewayが6月4日に中立ガバナンスへ移ってからの活動を公開した。移行前5か月と移行後6か月の月平均で、active contributorは40から79、外部contributorが開いたPRは41から104、mergeされた外部PRは23から63へ増えた。同日以降のmainでは、agentgatewayのOTLP export制御、LLM API間の共通IR、生成証明書の既定曲線P-384化、Agent Routerのstale extproc pod置換、OpenSandboxのCPU throttling counterが統合された。</p><p><strong>分析：</strong>本日の共通項は、標準の採用数ではなく「共同開発と本番運用を測れる状態」への移行である。中立化の成果を外部PR比率で検証し、data planeでは観測exportのbackpressure、rollout中の旧sidecar、CPU quotaによる遅延を直接扱う。仕様破壊や新stable releaseではないためMEDIUMとしたが、運用PoCには即時反映する価値がある。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>agentgatewayの中立化後6か月：</strong>AAIF公式集計では2026年初から12月初までにcontainer image pullが1億超、code contributorが374人、うち86%がSolo.io外、参加組織が129超、merge PRが2,083件となった。移行後は月平均active contributorが2.0倍、外部PR openが2.5倍、外部PR mergeが2.7倍である。これは単なるstar増ではなく、保守権限・review能力を複数企業へ広げる中立ガバナンスの実効性を示す指標である。</p><p><strong>OTLP export control：</strong>agentgateway mainにbatch、queue、同時送信数、retryを設定できるexport制御が入った。既定はbatch 512 records／4MiB、queue 65,536 records／64MiB、concurrency 1で、queue超過分はdropされる。接続失敗、timeout、retry可能なOTLP応答を既定3回再送し、HTTP 408、429、502、503、504を既定対象とする。観測基盤障害時にgateway本体のmemoryと接続数が無制限に膨らむのを防ぐ設計点である。</p><p><strong>信頼境界の既定変更：</strong>agentgatewayがCA CSRと動的CA leaf certificateに使う楕円曲線の既定をP-256からP-384へ変更した。明示設定ならP-256も残る。新旧podで生成鍵の既定が変わるため、HSM／CA policy、証明書発行時間、CPU負荷、相互接続をupgrade試験に含める必要がある。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>extension client matrixへPaperclip、Cherry Studio、Docker Agent、Mastra、FastMCP、Microsoft Agent Framework、ToolHiveを追加し、Apps、Client Credentials、Skills、Tasks、Eventsの対応状況を整理した。仕様本文の変更ではなく実装interopの可視化である。</li><li><strong>AGENTS.md：</strong>公式repositoryに前回以降の変更なし。</li><li><strong>goose：</strong>OpenAI Responses系でreasoning item IDを保存・再送し、Azure FoundryでID欠落の旧sessionを再生してHTTP 400になる経路を回避した。Anthropic向けMCP tool変換ではdescriptionが無い場合にfield自体を省略する。既定Anthropic modelの更新もmainへ入ったが、最新正式版は1.62.0のままである。</li><li><strong>agentgateway：</strong>Chat CompletionsとAnthropic Messagesを共通IR経由で変換する大規模整理、Gemini／Vertex Interactionsのdetect、OTLP export control、P-384既定化をmainへ統合。最新正式版は1.8.1で、これらmain差分のrelease収録は未確認。</li><li><strong>A2A：</strong>仕様repositoryに重要な新規commit／releaseなし。</li><li><strong>Agent Router：</strong>rollout中に古いextproc imageや一度失敗したextprocを持つEnvoy podを検出し、readyな新podが確保された後にstale podを置換する修正を統合した。main差分でありrelease収録は未確認。</li><li><strong>OpenSandbox：</strong>cgroup v1／v2からsandbox base quotaとworkload quotaのthrottled period／時間を取得し、CLIと各言語SDKへ公開した。counterはallocation開始後のbaseline相対値で、workload counterはcgroup v2かつquota有効時のみ利用できる。</li><li><strong>OpenEnv／Agent Skills／Open Responses：</strong>前回以降の重要なrelease・仕様変更は確認できなかった。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF公式project一覧は引き続き10件で、Technical Committee、project proposals、working group proposalsに前回以降の新規加入・卒業・lifecycle変更はない。12月8日の公式記事は、agentgateway移管後に非Solo.io参加者の比率が63%から78%、識別できる外部組織が38から105へ増えたと報告した。12月9日にはTorontoでAgentic AI Nightが予定されている。</p><p><strong>分析：</strong>中立性はcharterの存在だけでは測れない。外部PRのopen数だけでなくmerge数、active maintainerの所属分散、release cadence、security responseを継続して見るべきである。今回の外部merge 2.7倍は強い正のシグナルだが、review権限やrelease署名者の分散までは同記事だけでは判断できない。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>第一は、AI gatewayがprotocol変換器から「負荷を持つ観測pipeline」へ変わったことだ。OTLPは障害時こそ滞留しやすく、batch size、queue上限、concurrency、retry budgetがdata planeのSLOを左右する。telemetryを失わないこととgatewayを守ることの優先順位を明示する必要がある。</p><p>第二は、CPU使用率だけではagent実行の遅延原因を説明できないという認識である。OpenSandboxのthrottled period／usecにより、CPU使用率が低くてもquotaで待たされた状態を識別できる。第三は安全なKubernetes rolloutで、Agent Routerは旧extprocを単に消すのではなく、新podのreadyを待って置換する。可用性とconfig freshnessを同時に満たす制御が標準的になりつつある。</p><p>第四はLLM APIの共通IR化である。provider間変換を個別pairで増やすのではなく、Chat Completions、Messages、Responsesを内部表現へ落とすことでtool call、reasoning、service tierなどの意味保持を試験しやすくする。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCでは次を確認したい。</p><ul><li>OTLP collectorを停止・429・503・高遅延にし、queue depth、drop数、retry回数、gateway memory、request P99を同時に測る。観測障害が推論trafficへ波及しない上限を決める。</li><li>P-256既定の旧podとP-384既定の新podを混在させ、CA発行、SPIFFE identity、mTLS handshake、HSM対応、CPU costを比較する。暗黙の既定値に依存する構成は明示化する。</li><li>Agent Router rolloutで旧extproc image、CrashLoopしたextproc、ready replica不足を作り、新pod確保前に旧podが削除されないことと、最終的にstale podが残らないことを確認する。</li><li>OpenSandboxでは<code>cpu_used_pct</code>とbase／workloadの<code>nr_throttled</code>、<code>throttled_usec</code>を並べ、token throughputやtool latencyとの相関を取る。counter resetをsandbox再作成と誤認しない。</li><li>gooseでAzure Foundryの新sessionと旧sessionを再生し、reasoning IDあり／なしの挙動を確認する。descriptionなしMCP toolがAnthropicで受理されることもinterop testへ加える。</li><li>MCP extension matrixはcheck markだけを採用根拠にせず、利用するApps／Tasks／Eventsのdelivery modeを実機で確認する。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>agentgatewayのOTLP export control、共通IR、P-384既定が次回releaseへ収録される時期とupgrade note。</li><li>OTLP queue overflow時のdrop metric、retry storm抑制、collectorとのbackpressure実測。</li><li>Agent Routerのstale extproc修正のrelease化と、大規模rolloutでのpod churn。</li><li>OpenSandbox throttling counterのrelease収録、Prometheus／OTel連携、cgroup v1／v2の意味差。</li><li>agentgatewayの中立化指標について、maintainer／reviewer／release署名権限の組織分散。</li><li>MCP extension matrix追加clientのTasks／Events相互運用、A2A・AGENTS.mdの静穏状態。</li><li>AAIF Technical Committee、Working Groups、project proposals、新規project／卒業、security・certification更新。</li></ul>"
      }
    ],
    "sources": [
      [
        "AAIF: Six months in the AAIF — agentgateway's community takes off",
        "https://aaif.io/blog/six-months-in-the-aaif-agentgateway-s-community-takes-off"
      ],
      [
        "MCP: add seven clients to the extension matrix",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/8ac6f19d8ba53dde4860021ab9e7f3e1187f120f"
      ],
      [
        "goose: preserve reasoning item ID in Responses replay",
        "https://github.com/aaif-goose/goose/commit/f49f860f4be727bec73925dd2609510da8bdeae0"
      ],
      [
        "goose: omit absent MCP tool description for Anthropic",
        "https://github.com/aaif-goose/goose/commit/45322b404a2f017c3d78139f672975684fe19b4f"
      ],
      [
        "agentgateway: Chat Completions and Messages IR",
        "https://github.com/agentgateway/agentgateway/commit/bfcb7f63ab8a4d6e6fb55c64633df8e536ee0df2"
      ],
      [
        "agentgateway: OTLP export controls",
        "https://github.com/agentgateway/agentgateway/commit/9dcde506a0cee4e442669001ff6ca34a7ec1971e"
      ],
      [
        "agentgateway: default generated certificates to P-384",
        "https://github.com/agentgateway/agentgateway/commit/15c85f548efee180aff4bb783fe3249a72f385c1"
      ],
      [
        "Agent Router: replace pods with stale extproc during rollout",
        "https://github.com/theagentrouter/agent-router/commit/fe8c06f568ddefbd67885bb3f24b0054331f3ee0"
      ],
      [
        "OpenSandbox: expose CPU throttling counters per cgroup level",
        "https://github.com/opensandbox-group/OpenSandbox/commit/edaf48d595a4b6f3f07aff639f5630cbbe7e3d8e"
      ],
      [
        "AAIF Projects",
        "https://aaif.io/projects"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "AAIF Working Group Proposals",
        "https://github.com/aaif/working-group-proposals"
      ],
      [
        "AAIF Events",
        "https://aaif.io/events?tab=community"
      ],
      [
        "agentgateway Releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "goose Releases",
        "https://github.com/aaif-goose/goose/releases"
      ]
    ]
  },
  {
    "date": "2026-12-08",
    "level": "HIGH",
    "tags": [
      "MCP",
      "Security",
      "Operations",
      "A2A"
    ],
    "title": "Token交換とMCP cache、Gatewayの信頼境界を拡張",
    "summary": "agentgatewayがRFC 8693委譲とidentity-aware list cacheを実装。共有・失効・迂回の境界が焦点となった。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>agentgatewayのmainに、Substrate policyが指定するRFC 8693 token exchange、MCPのlist応答cache、xDS serverのkeepalive／最大接続時間が統合された。Agent RouterではMergeBackends利用時にGatewayConfigのforward proxyが適用されず、providerへ直接到達していた経路が修正された。</p><p><strong>分析：</strong>本日の共通点は、Gatewayが「通信を中継する」だけでなく、credential委譲、能力一覧の共有範囲、制御面接続の寿命、外向きproxyの強制までを信頼境界として持ち始めたことにある。設定ミスが資格情報の過剰共有やegress迂回へ直結する変更であり、正式release前でもPoC対象にすべきためHIGHとした。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>RFC 8693 token exchange：</strong>agentgatewayはactor JWTをsubject tokenとして、audience、scope、resource、requested token type、同名の追加parameterを含む交換要求を扱う。cache keyにはtoken endpointと交換条件を含め、同じactorでも宛先や権限条件が異なるtokenを取り違えない。policy指定endpointはdynamic outbound pathを通し、SSRF保護とcallout proxyを維持する。一方、token endpointのTLS trustはactorの接続先backendと分離し、system rootsを使う。</p><p><strong>MCP list cache：</strong><code>tools/list</code>、<code>prompts/list</code>、<code>resources/list</code>、template、skillsのpageをmethod・cursor・target単位でcacheする。serverがpublicかつ正の<code>ttlMs</code>を示す場合は共有し、それ以外はoperatorが<code>listCache</code>を設定した場合だけ保存する。共有keyには検証済み<code>jwt.sub</code>などを使う設計で、client-controlled headerを使うと他利用者の一覧を読める危険が明記された。<code>list_changed</code>通知で失効し、<code>input_required</code>結果はcacheしない。</p><p><strong>egress迂回の修正：</strong>Agent Routerはmerged clusterでもsnapshotのGatewayからforward proxyを解決し、TLS socketとupstream filterを保ったままproxyで包む。Gateway／GatewayConfigを解決できない場合はtranslationを失敗させ、設定済みproxyを黙って外す経路を閉じた。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>仕様repositoryに前回以降の重要commit／releaseなし。今回の実質差分は実装側のlist cacheである。</li><li><strong>AGENTS.md：</strong>公式repositoryに変更なし。</li><li><strong>goose：</strong>親directoryの<code>.goosehints</code>／<code>AGENTS.md</code>をsibling subdirectoryごとに再読込していた問題を修正し、canonical path単位で一度だけ注入する。global hintが作業directory内にある場合の重複も防ぐ。正式版は1.62.0のまま。</li><li><strong>agentgateway：</strong>token exchange、MCP list cache、xDS keepaliveをmainへ統合。xDSは読まなくなったclientがpush slotを占有し続ける問題へ、30秒keepalive、10秒timeout、30分最大接続時間と10秒graceを既定値として導入した。</li><li><strong>A2A：</strong>仕様repositoryに重要差分なし。</li><li><strong>Agent Router：</strong>MergeBackendsでforward proxyを必ず適用する修正を統合。main差分でありrelease収録は未確認。</li><li><strong>OpenSandbox：</strong>execdのUpperManager lock中に同期directory walk／RemoveAllを行わないよう変更し、deep treeでのFD上限とcleanup quotaを補強。CLIでは不正なnetwork policy／volume JSONのfile、field、indexを明示するよう改善した。新releaseはなし。</li><li><strong>OpenEnv／Agent Skills／Open Responses：</strong>重要な新規機能・releaseは確認できなかった。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Technical Committee、project proposals、working group proposals、公式newsでは、前回以降の新規project、卒業、lifecycle、認定変更を確認できなかった。公開情報は引き続き10 hosted projectsを示す。12月8日にはオンラインのAAIF Member Showcaseが予定されている。</p><p><strong>分析：</strong>仕様governanceの変更は静穏だが、実装はRFC 8693のdelegationとMCPのcache hintを運用契約へ落とし始めた。標準準拠だけでなく、cache keyに誰のidentityを使うか、token endpointとresource backendのtrust storeを分けるかが相互運用性とsecurityを左右する。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>第一の傾向は、短期credentialをrequest時に交換するdelegationである。長寿命secretをagentへ渡さずに済む一方、actor、audience、resource、scope、endpointの全組合せがcache identityになる。どれかを省くと権限の強いtokenを別経路へ再利用する危険がある。</p><p>第二は、MCP discoveryをdata planeの性能問題として扱う流れである。list cacheは多数のagentから同じserverへ届く列挙負荷を下げるが、tool一覧そのものが認可結果なら、共有keyと失効通知がauthorization boundaryになる。第三はfail-closed egressで、merged clusterや制御面接続の例外経路にもproxyと寿命を一貫適用する方向である。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCでは次を確認したい。</p><ul><li>同一actor JWTでaudience、resource、scope、token endpointを一項目ずつ変え、交換tokenが誤ってcache共有されないことを確認する。</li><li>token endpointをloopback、link-local、private CIDR、外部FQDNへ向け、SSRF policyとcallout proxyの結果を記録する。企業CAを使う場合はbackend CAと交換endpointのtrustが別である点を明示する。</li><li>MCP list cacheを<code>jwt.sub</code>、tenant ID、全体共有で比較し、別利用者のtool／resourceが混入しないことを検証する。header値だけをkeyにする構成は採用しない。</li><li><code>list_changed</code>、TTL満了、cursor違い、private response、<code>input_required</code>で期待どおりmiss／失効するか測る。</li><li>MergeBackendsでproxy障害、GatewayConfig欠落、非AI routeとのcluster共有を試し、direct egressへfallbackしないことを確認する。</li><li>xDS clientをread停止・network partitionさせ、push slot解放とproxy再接続時間を観測する。</li><li>gooseでsibling directoryを横断し、親AGENTS.mdが二重注入されず、子directory固有指示だけが追加されることをsession logで確認する。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>agentgatewayのtoken exchange、MCP list cache、xDS寿命管理が次回releaseへ収録される時期とupgrade note。</li><li>MCP list cache hintのserver／client実装拡大、identity keyの推奨profile、<code>list_changed</code>欠落時の整合性。</li><li>token exchange endpointへprivate CAを使う場合のtrust設定と、backend trustとの分離方針。</li><li>Agent Routerのmerged cluster修正のrelease化と、非AI route共有時のstatus condition追加。</li><li>gooseのhint重複修正が次版へ入る時期と、AGENTS.md階層規則のinterop。</li><li>AAIF Member Showcase後の資料、録画、project／working groupへの具体的な提案。</li><li>MCP、A2A、AGENTS.md、OpenEnv、Agent Skills、Open Responsesの静穏状態を継続監視する。</li></ul>"
      }
    ],
    "sources": [
      [
        "agentgateway: support Substrate token exchange credentials",
        "https://github.com/agentgateway/agentgateway/commit/722c4f1bcab2b4d577b3f0ffd15a9b677ed063cc"
      ],
      [
        "agentgateway: cache upstream MCP list responses",
        "https://github.com/agentgateway/agentgateway/commit/72fd3d2809d2243d5c351eec5c34a8e8eb3808d3"
      ],
      [
        "agentgateway: xDS keepalives and max connection age",
        "https://github.com/agentgateway/agentgateway/commit/5264bcfc4d2a442489cca9eda685fe7907f70306"
      ],
      [
        "Agent Router: apply forward proxy to merged clusters",
        "https://github.com/theagentrouter/agent-router/commit/6bfd8e7fb6f8cb0aed088c6efd2020e70372d98f"
      ],
      [
        "goose: avoid reloading ancestor hints",
        "https://github.com/aaif-goose/goose/commit/a4a4edd92e170979f97617ec5fcad3357d74b2a4"
      ],
      [
        "OpenSandbox: avoid locked synchronous directory walks",
        "https://github.com/opensandbox-group/OpenSandbox/commit/59665aacb73cf95969f21d891232b78baa43fd15"
      ],
      [
        "OpenSandbox: report invalid policy and volume input clearly",
        "https://github.com/opensandbox-group/OpenSandbox/commit/39feae1a58b0b3d197a3e0ea942748d5219e032c"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "AAIF Working Group Proposals",
        "https://github.com/aaif/working-group-proposals"
      ],
      [
        "AAIF Events",
        "https://aaif.io/events?tab=community"
      ],
      [
        "AAIF News",
        "https://aaif.io/news"
      ]
    ]
  },
  {
    "date": "2026-12-07",
    "level": "HIGH",
    "tags": [
      "Security",
      "Operations",
      "MCP",
      "A2A"
    ],
    "title": "OpenSandbox RC2、隔離・snapshot・認証境界を統合",
    "summary": "1.3.1-rc.2がscan quarantineと差分snapshotを収録。空token一致の認証迂回もmainで修正された。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>OpenSandbox 1.3.1-rc.2が12月6日に公開された。rc.1を基準に、Fast Sandboxの差分memory snapshot、scan detection／quarantine、Classic EgressのCA・deny処理、execdのresource samplingとstreaming memory、pool cleanup境界をまとめて検証可能なimageへ収録した。公開後のmainでは、secure-access tokenの期待値とrequest値がともに空の場合に一致扱いとなるingress不具合も修正された。</p><p><strong>分析：</strong>本日の焦点は、新機能の追加よりも「隔離・snapshot・認証・cleanupの各境界を同じrelease候補で試験できる」ことにある。空tokenの一致、pause時のtrace欠落、interrupt後のidle回収など、低頻度でもAgent実行を誤公開・誤削除する問題が連続して閉じられたためHIGHとした。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>OpenSandbox 1.3.1-rc.2：</strong>OverlayBDの非RootfsOnly復元でFirecracker dirty-page trackingを既定化し、最初のsnapshot／pauseをDiff dumpとlayered upperで扱う。live bare-metalのpause ACKは2,165msから1,168msへ約46%短縮したとrelease notesに記載された。Full dumpでもzero pageをskipする。pause／resume reconcilerへW3C traceを伝播し、非同期処理を一つのwaterfallとして追跡できる。</p><p><strong>egressとscanの境界：</strong>管理者所有の<code>[egress.scan_detection]</code>を収録し、detect／quarantine、canary、fanout閾値、webhookをtenant envから分離した。Classic Egressはverified private CA snapshotからtrustを構成し、workload-visibleなexport pathを再度開かない。さらに現行deny ruleを持ち越しDNS grantより先に評価する。</p><p><strong>release後mainのingress修正：</strong><code>secureAccessToken</code>が空白だけの場合を保護有効とみなさず、constant-time比較でも空文字同士を成功させない。secure endpointで期待tokenが空のとき、空headerを送って通過する経路を閉じた。この修正はrc.2公開後のcommitであり、rc.2収録済みとは扱わない。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>公式extension client matrixでfast-agentのTasks対応が確認済みになった。v0.10.79以降でtask-backed <code>tools/call</code>、<code>tasks/get</code> polling、<code>input_required</code>への<code>tasks/update</code>、cancel、notificationを実装する。検証はsourceとintegration testの確認で、報告者自身のserver実行ではない点も明記されている。</li><li><strong>AGENTS.md／goose：</strong>前回以降の重要commit／releaseなし。gooseの最新正式差分は12月4日の1.62.0のまま。</li><li><strong>agentgateway／A2A／Agent Router：</strong>重要な新規commit／releaseは確認できなかった。</li><li><strong>OpenSandbox：</strong>1.3.1-rc.2を公開。公開後mainでは空secure-access token拒否、短いRFC3339 fractional secondsを含むrenew intent解析、interrupt／timeoutしたisolated runをsession activityとして数える修正を追加した。後者は実行直後にidle GCされる競合を防ぐ。</li><li><strong>OpenEnv：</strong>Harbor <code>build-images</code>がHugging Face Container Registry <code>cr.hf.co</code>へ対応。repository自動作成、public／private選択、HF token利用、digest pin、public pull検証を一つのflowへ接続した。token isolation、expiry、retry、resumeのtestも追加されたが、現時点ではmain差分でありrelease収録は未確認。</li><li><strong>Agent Skills／Open Responses：</strong>重要差分なし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Technical Committee、project proposals、公式newsでは、前回以降の新規project加入・卒業、lifecycle、認定変更を確認できなかった。公開project tableは10件のままである。12月7日にはSecurity &amp; Privacy WGでBest Practices GuideとChecklistのmeeting、Observability &amp; Traceability WGでLLM Primitives &amp; Protocols Focus Groupのsyncが予定されている。</p><p><strong>分析：</strong>標準化上の実質差分はMCP Tasksの実装matrix更新である。仕様が存在するだけでなく、polling、input_required、cancel、notificationまでをclientごとに追跡するmatrixは、長時間Agent処理のinterop test対象を具体化する。ただしsource reviewと実動確認を区別する注記は、採用判断でも保持すべきである。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>snapshotは単なる保存機能から、停止時間・memory増分・trace連続性を同時に管理する制御面へ進んでいる。Diff memory dump、sparse zero-page skip、短backoff、W3C traceを組み合わせることで、pause latencyとstorage増分と障害箇所を同じ試験で評価できる。</p><p>もう一つは、空値や短縮表現を「無効」ではなく意図しない成功へ変換しない設計である。空token同士の一致、Go RFC3339Nanoの1〜5桁fractionをPythonが読めない問題、interruptされたrunをactivityとして記録しない問題はいずれも、境界値が状態機械を誤遷移させる例である。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCでは次を確認したい。</p><ul><li>rc.1とrc.2で同一Fast Sandbox workloadをpause／resumeし、ACK P50／P99、memory snapshot logical／allocated bytes、traceの親子関係を比較する。</li><li>scan detectionはdetectから開始し、sampler停止、metadata canary、port／IP fanout、quarantine後のIPv4／IPv6遮断を別々に試験する。</li><li>Classic Egressのcustom CA mount利用者は、private snapshot要件と64KiB／PEM validationをupgrade前に確認する。</li><li>secure endpointへheaderなし、空header、空白header、前後空白付き正常tokenを送り、期待する401／成功境界を固定する。</li><li>isolated runをidle timeout直後にcancelし、sessionが次のGCで消えず、次runのoutputへ割込み状態を持ち越さないことを確認する。</li><li>OpenEnvではHF tokenが対象host以外へ送信されないこと、repository visibility、anonymous pull、digest pin、失敗後resumeをCIで検証する。</li><li>MCP Tasksは<code>input_required</code>、cancel、poll cursor、notification重複をclient間interop testへ含める。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenSandbox 1.3.1 stableの公開時期とSDK／CLI package、rc.2のupgrade互換性。</li><li>空secure-access token修正、renew intent、interrupt後idle修正が次のRC／stableへ収録される時期。</li><li>Fast Sandbox Diff snapshotの長時間運用でのlayer回収、fallback、warmImages prewarming。</li><li>scan quarantineのfalse positive、NFLOG sampler障害、pause／resume 409を扱うorchestrator挙動。</li><li>OpenEnv <code>cr.hf.co</code>対応の正式releaseとprivate repository認証のinterop。</li><li>fast-agent Tasksの実server相互運用結果と、他clientのTasks対応拡大。</li><li>AAIF WG meetingからguide、checklist、trace標準案などの公開成果物が出るか。</li></ul>"
      }
    ],
    "sources": [
      [
        "OpenSandbox 1.3.1-rc.2 release",
        "https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.1-rc.2"
      ],
      [
        "OpenSandbox: reject empty secure-access token matches",
        "https://github.com/opensandbox-group/OpenSandbox/commit/b89905a80cb9f63d6494ad7f097e5454ffaf8562"
      ],
      [
        "OpenSandbox: parse renew intents with short fractional seconds",
        "https://github.com/opensandbox-group/OpenSandbox/commit/23bb9cdda68be1f4810855ff4d265795665b0e3c"
      ],
      [
        "OpenSandbox: count interrupted isolated run as activity",
        "https://github.com/opensandbox-group/OpenSandbox/commit/7eda3de9324a6242129c6e15a3f2d168816c06dc"
      ],
      [
        "OpenEnv: add cr.hf.co support to Harbor build-images",
        "https://github.com/openenv/OpenEnv/commit/8b0cae78f24d3a5932b898f821aa34c4391a36c6"
      ],
      [
        "MCP: mark Tasks support for fast-agent",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/1df64b25288f208a4a5f82558f968197053e2cf2"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "AAIF Security & Privacy Working Group",
        "https://aaif.io/working-groups/security-privacy"
      ],
      [
        "AAIF Observability & Traceability Working Group",
        "https://aaif.io/working-groups/observability-traceability"
      ],
      [
        "AAIF News",
        "https://aaif.io/news"
      ]
    ]
  },
  {
    "date": "2026-12-06",
    "level": "HIGH",
    "tags": [
      "Security",
      "Operations",
      "MCP",
      "A2A"
    ],
    "title": "動的mTLSとscan quarantine、Agent運用境界を強化",
    "summary": "agentgatewayがegress client証明書を実装。OpenSandboxはscan隔離とpool再利用をfail closed化した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>agentgatewayは、認可済みegress requestへ動的client証明書を選択・付与する実装をmainへ統合した。証明書の期限、CA leaf、clientAuth用途、鍵の整合を検証し、証明書fingerprintを接続poolの同一性へ含める。OpenSandboxは、blocked TCP／UDP sampleからscanを検知し、必要時にsidecar quarantineへ移す管理者制御を統合した。</p><p><strong>分析：</strong>agent runtimeの境界が「送信先を許可する」だけでなく、「どのagent identityで接続したか」「異常な探索をどう封じるか」「cleanup完了前に実行資源を再利用しないか」まで一つの運用契約へ広がっている。誤ったcredential共有やforensic破壊を防ぐ変更が重なったため、本日はHIGHとした。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>agentgatewayのegress client certificate：</strong>Substrate egress policyからclient certificate sourceを選び、取得またはmintした証明書をupstream TLSへ適用する。期限切れ・未発効、CA証明書、clientAuthを許可しないEKU、不正な鍵pairを拒否する。証明書chainのfingerprintをTLS設定のhash／等価比較へ含め、異なるidentityのrequestが同じpool connectionへ合流しないようにした。無効証明書は短いTTLでcacheし、失効・更新の再試行余地も残す。</p><p><strong>OpenSandbox scan admission：</strong>scan検知は既定offで、detect／quarantineを管理者が設定する。tenant requestはsamplingや閾値を上書きできない。Kubernetes／Dockerは最終workload構成を検証し、scan有効時は専用network namespaceを要求する。quarantineではprivileged、NET_ADMIN、NET_RAW、SYS_ADMIN、共有PID namespaceを拒否し、Fast Sandboxもscan有効creationを拒否する。古いegress imageが設定を黙って無視しないよう、mode別readiness endpointを使う。</p><p><strong>pool recycleをcleanup完了まで保留：</strong>OpenSandbox controllerはlive APIをuncached readerで再確認し、task-cleanup finalizer中のBatchSandbox podを再利用しない。削除中は全podを保留し、通常時も明示release済みだけを対象にする。API read errorや壊れたallocation metadataではfail closedし、stale informer cacheや同名sandbox再作成による取り違えを抑える。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>前回記事以降、仕様repositoryの重要な新規commit／releaseは確認できなかった。</li><li><strong>AGENTS.md／goose：</strong>重要な新規commit／releaseなし。</li><li><strong>agentgateway：</strong>egress client certificateを実装。証明書identityごとにconnection poolを分離し、証明書の有効性・用途・鍵pairを検証する。UIのmodel名重複に関する案内改善など小規模修正も入ったが、運用上の主差分はmTLSである。</li><li><strong>A2A／Agent Router：</strong>仕様・実装の重要差分は確認できなかった。</li><li><strong>OpenSandbox：</strong>scan detection／quarantineのserver admissionを統合。加えて、isolated overlay検索結果がworkspaceへ誤routeされ、別mountだけにあるfileが欠落したり同名fileのmetadataを誤る問題を修正した。task-cleanup中のpool recycle保留も統合した。</li><li><strong>OpenEnv／Agent Skills／Open Responses：</strong>前回以降の重要差分は確認できなかった。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF公式news、Technical Committee、project proposals、Security &amp; Privacy WGでは、前回以降の新規project加入・卒業、仕様governance、認定変更を確認できなかった。AAIFの公開情報は引き続き10 hosted projectsを示す。12月8日にはMember Showcaseが予定され、Agent Name Serviceによるoffline identity検証と、Kubernetes上のA2A運用が扱われる。</p><p><strong>分析：</strong>本日の変更は標準文書ではなく実装側のidentity境界を前進させた。mTLS証明書をroute認可のeffectとして選び、connection reuseまでidentity-awareにする設計は、A2AやMCPのtransportを企業間で運用する際の「認可判断と暗号学的主体を一致させる」具体例になる。なおAgent Name ServiceはLinux Foundation projectだが、現時点でAAIF hosted projectとしては数えない。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>第一の傾向は、credentialをheader注入からconnection identityへ拡張することだ。mTLSではrequest単位のpolicyだけでなく、connection pool key、証明書rotation、cache TTL、audit fingerprintが必要になる。poolがidentityを跨げば正しい証明書選択でも境界は破れるため、hash／等価比較まで含む今回の実装が重要である。</p><p>第二は、異常検知を観測だけで終わらせずadmissionとcontainmentへ接続する流れである。OpenSandboxはblocked packet sampleを用い、operator設定をtenantから分離し、quarantineに必要なcapability制約をcreation時に検証する。同時にcleanup finalizerをpool再利用のgateへ使い、検知後の証跡やtask終了処理が競合で破壊される可能性を減らした。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCでは次を確認したい。</p><ul><li>2つのagent identityから同一upstreamへ連続接続し、TLS session／HTTP connectionが証明書fingerprintを跨いで再利用されないことをpacket captureとserver logで確認する。</li><li>期限切れ、未発効、CA leaf、serverAuthのみ、鍵不一致の証明書を投入し、接続前に拒否され、短TTL後に正常証明書へ回復できるか試す。</li><li>OpenSandboxはまずdetectでcanary CIDR／port、fanout閾値のfalse positiveを測る。sampler downを別alertにし、counter telemetryだけで検知継続したと誤認しない。</li><li>quarantine後もforensic APIと通知経路だけが残り、workloadの既存／新規IPv4・IPv6 sessionが遮断されるか確認する。</li><li>task-cleanup中にcontroller cache遅延、pod release、sandbox force delete／同名再作成を競合させ、podが早期recycleされないことを検証する。</li><li>isolated overlay内だけにあるfileとworkspace同名fileを検索し、pathとmetadataが正しいmountへrouteされるか回帰試験する。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>agentgatewayの動的client certificateが次回releaseへ収録される時期、証明書rotation時のpool drainとtelemetry。</li><li>Substrate固有実装から、一般的なGateway API／A2A／MCP egress policyへclient identity選択が展開されるか。</li><li>OpenSandbox scan detectionのlive Kubernetes／Docker統合試験、quarantineのfalse positive、NFLOG sampler障害時の運用手順。</li><li>scan-enabled imageとserver設定のversion skew、Fast Sandbox／BatchSandboxとの互換制約。</li><li>pool recycle fixのe2e検証と、cleanup finalizerが長時間残る場合のcapacity圧迫。</li><li>MCP、A2A、AGENTS.md、goose、Agent Router、OpenEnv、Agent Skills、Open Responses、AAIF governanceは本日実質変更が少なく、継続監視する。</li></ul>"
      }
    ],
    "sources": [
      [
        "agentgateway: Egress Client Certificate Implementation",
        "https://github.com/agentgateway/agentgateway/commit/1511b6f9e7a675799294dd402b994615fcd2c53b"
      ],
      [
        "OpenSandbox: govern sidecar scan configuration and privileges",
        "https://github.com/opensandbox-group/OpenSandbox/pull/3312"
      ],
      [
        "OpenSandbox: defer pool recycle while task-cleanup is pending",
        "https://github.com/opensandbox-group/OpenSandbox/pull/3332"
      ],
      [
        "OpenSandbox: rebase isolated search results from every non-base mount",
        "https://github.com/opensandbox-group/OpenSandbox/commit/82bb8988b3e6a785e8ae7262f97d565cccaf31ba"
      ],
      [
        "AAIF News",
        "https://aaif.io/news"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "AAIF Security & Privacy Working Group",
        "https://aaif.io/working-groups/security-privacy"
      ],
      [
        "AAIF Events",
        "https://aaif.io/events?tab=community"
      ],
      [
        "Linux Foundation November 2026 Newsletter",
        "https://www.linuxfoundation.org/blog/linux-foundation-newsletter-november-2026"
      ]
    ]
  },
  {
    "date": "2026-12-05",
    "level": "HIGH",
    "tags": [
      "MCP",
      "Operations",
      "Security",
      "A2A"
    ],
    "title": "OpenSandbox 1.3.1 RC、MCP失敗境界を運用契約へ",
    "summary": "OpenSandboxが停止窓を1.7ms級へ短縮。agentgatewayはMCPの再試行・4xx・session消失を明示化した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>OpenSandbox 1.3.1-rc.1が公開され、RootfsOnly snapshot取得時の4GiB dirty upperで、外部応答停止を従来約19.9秒から総vCPU pause約1.7msへ縮小した実測をrelease notesに掲載した。agentgatewayはMCP upstreamのtransport failureをretry可能なまま保持し、OpenAPI由来toolのHTTP 4xxを<code>isError: true</code>へ変換する修正を統合した。</p><p><strong>分析：</strong>Agent基盤の可用性評価が、機能の有無から「停止時間」「再試行可能性」「失敗分類」を測れる契約へ移っている。snapshot、session、tool callの途中障害が暗黙の成功や無限待機にならず、automationが次の行動を選べる更新が重なったためHIGHとした。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>OpenSandbox 1.3.1-rc.1：</strong>1.3.0を基準とする最初のpatch RCで、imageは公開する一方、SDK／CLI packageは1.3.1 stableまで保留される。主な差分はzero-stall RootfsOnly capture、W3C traceのserverからFirecracker・egressまでの伝播、壊れたegress policyのdefault-deny、scan検知とpersistent quarantine、body-digest credential exchange、ConfigMap tenant provider、native gRPC ingressである。4GiB writebackのpause-window flushは19.8秒から1.0ms、総pause約1.7msと報告された。</p><p><strong>agentgatewayがMCPの失敗意味を保存：</strong>transport failureを<code>SendError</code>へ平坦化した結果、route retry policyが発火しなかった問題を修正した。stateful sessionがpinしたendpointがserviceから消えた場合は404相当のunknown sessionとしてclientへ再確立を促す。OpenAPI toolではnull query値を送らず、400／401／404／429を成功結果に見せず<code>isError</code>へ反映する。</p><p><strong>Agent Routerが変換境界を補修：</strong>Geminiではtool resultと直後のuser messageを別turnへ分離し、新しいmodelでの400と旧modelでのprompt無視を防いだ。MergeBackends時の共有MCP proxy clusterも認識し、main route以外から同clusterへ到達する経路は500で拒否する。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>仕様repositoryに前回以降の新規commit／releaseは確認できなかった。</li><li><strong>AGENTS.md／goose：</strong>重要な新規commit／releaseなし。</li><li><strong>agentgateway：</strong>MCP retry、unknown session、OpenAPI 4xxのerror化に加え、API key budgetをkey hashではなく安定IDへ紐付け、key再生成後も使用量を引き継ぐ移行を追加。Gemini streamingのthought signature保持、Bedrock Claudeのmodel別thinking変換、CEL key単位のin-flight制限、opt-in ML-KEM-1024も入った。</li><li><strong>A2A：</strong>Click依存更新のみで、protocol／SDK機能の実質差分はない。</li><li><strong>Agent Router：</strong>Gemini turn分離とMergeBackends対応を追加。</li><li><strong>OpenSandbox：</strong>1.3.1-rc.1を公開。停止／pause中Docker sandboxへのproxyは即時409、egress policy body超過は拒否、snapshot restore時のresource継承をCLIで選択可能にした。execdはresource sampleを複数consumerで共有し、health成功前に初回metricを準備する。</li><li><strong>OpenEnv：</strong>Harbor build-image処理でDockerfile解析、OCI layer追加、task.toml更新を強化。releaseは前日の0.16.0から変化なし。</li><li><strong>Agent Skills／Open Responses：</strong>重要差分なし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Technical Committee、project proposals、Security &amp; Privacy WG、公式newsでは、前回以降の新規project加入・卒業、仕様governance、認定変更を確認できなかった。公開project一覧は引き続き10件である。12月4日のCoding Agents Lunch &amp; Learnはcalendar上で確認したが、新しい標準文書やrepository成果物には結び付いていない。</p><p><strong>分析：</strong>本日の標準化上の焦点は新規policyではなく、既存protocolのerror semanticsをgateway実装で揃えることにある。HTTP 4xx、transport error、unknown sessionを分ける実装は、MCP clientが再試行・session再作成・入力修正を機械的に選ぶ前提になる。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>「同じrequestを再送すべきか」を型として保持する動きが強い。agentgatewayはtransport failureのretryable属性を失わず、endpoint消失はsession再作成へ誘導し、OpenAPI 4xxはtool failureとして返す。OpenSandboxもpaused／stopped状態をtimeoutではなく409で即答する。これらはLLMへ曖昧なtext errorを渡すのではなく、orchestratorが状態遷移を決められる失敗分類である。</p><p>もう一つは、長時間処理の停止窓を平均値ではなくworst-caseに近い実測で扱う流れである。snapshot pre-flush、共有resource sampler、初回metricのreadiness連動により、可用性と観測値の整合をrelease判定へ取り込める。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCでは次を確認したい。</p><ul><li>MCP upstreamの初回connectionを切断し、retry header付きで次attemptが成功するか。非冪等toolはretry対象から分離する。</li><li>stateful MCP endpointをserviceから除外し、404／unknown session後にclientが新sessionを開始するか。</li><li>OpenAPI toolへ400、401、404、429、空body、binary bodyを返し、すべて期待する<code>isError</code>とcontentを保持するか。</li><li>4GiB dirty upperのRootfsOnly snapshot中に<code>/ping</code>とcommandを連続実行し、pause P99、503件数、trace欠落を測る。</li><li>Gemini tool result直後にuser messageを続け、messageが別turnで保持されるか。streaming Responsesではthought signatureのround-tripも確認する。</li><li>API keyをrotationし、budget使用量が安定IDへ移行されるか。rolling upgrade中は旧replicaが一時的に追加枠を許可し得る既知制約も試験する。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenSandbox 1.3.1 stableでのSDK／CLI package公開、RCの停止窓実測の再現性、upgrade互換性。</li><li>agentgatewayのMCP retry／OpenAPI error修正が次回releaseへ入る時期と非冪等requestの扱い。</li><li>Gemini thought signature修正のMessages streaming経路への拡張。</li><li>ML-KEM-1024のinterop、CPU負荷、fallback telemetry。</li><li>Agent Router MergeBackends修正のrelease収録と、共有clusterへのmain route以外からの到達監査。</li><li>MCP、A2A、AGENTS.md、goose、Agent Skills、Open Responses、AAIF governanceは本日実質変更が少なく、継続監視する。</li></ul>"
      }
    ],
    "sources": [
      [
        "OpenSandbox 1.3.1-rc.1 release",
        "https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.1-rc.1"
      ],
      [
        "agentgateway: keep MCP transport failures retryable",
        "https://github.com/agentgateway/agentgateway/commit/938af815b403a7300e704f1c1fe0503aa03274c9"
      ],
      [
        "agentgateway: preserve OpenAPI query and client error semantics",
        "https://github.com/agentgateway/agentgateway/commit/90e043c2782478ff4dedd6a042fa9670536bbe3c"
      ],
      [
        "agentgateway: return 404 when pinned MCP endpoint leaves service",
        "https://github.com/agentgateway/agentgateway/commit/c1178ce194a0f066cd617a7075089d0a9ee5d250"
      ],
      [
        "agentgateway: avoid panic building SSE client",
        "https://github.com/agentgateway/agentgateway/commit/46c15e238fb651e3659a7aed5ea31bd691f9e6a1"
      ],
      [
        "agentgateway: preserve API key budget across rotation",
        "https://github.com/agentgateway/agentgateway/commit/88d0e6e6576e40efac390ca091fc89db27688cbc"
      ],
      [
        "agentgateway: preserve Gemini thought signatures in streams",
        "https://github.com/agentgateway/agentgateway/commit/1204b31401a9fa7f5cd0ef219362ebced35cdf91"
      ],
      [
        "agentgateway: translate Bedrock Claude thinking modes",
        "https://github.com/agentgateway/agentgateway/commit/6dba98a096044073348fe380441ec903577f2c89"
      ],
      [
        "agentgateway: opt-in ML-KEM-1024",
        "https://github.com/agentgateway/agentgateway/commit/391cd3a13f9321f93a0bf5ef11445684ccff796f"
      ],
      [
        "Agent Router: split Gemini tool results and following user message",
        "https://github.com/theagentrouter/agent-router/commit/2631be5128ff02d58ebcd10c1beb0b4a273308ef"
      ],
      [
        "Agent Router: recognize merged MCP proxy clusters",
        "https://github.com/theagentrouter/agent-router/commit/2412c30ee029e3a8d72072b0cf6cb9b1745de11c"
      ],
      [
        "OpenSandbox: share execd resource samples",
        "https://github.com/opensandbox-group/OpenSandbox/commit/37a218e4d29e3a63f9965f7c4cb2eabd8d44831a"
      ],
      [
        "OpenSandbox: reject oversized egress policy bodies",
        "https://github.com/opensandbox-group/OpenSandbox/commit/f19fbceb463f3baa4a81e81113fdedeba1c4dea9"
      ],
      [
        "OpenSandbox: inherit snapshot resources on restore",
        "https://github.com/opensandbox-group/OpenSandbox/commit/0c4a174c31e11a510b4d13b53b22cbbf733cff1b"
      ],
      [
        "OpenEnv: harden Harbor image building",
        "https://github.com/openenv/OpenEnv/commit/c19f19e30fc12fda1bc00d098d893e3e806252c1"
      ],
      [
        "A2A dependency update",
        "https://github.com/a2aproject/A2A/commit/33e0c1a62d5d660673b98b73e6ec81ddd73e287d"
      ],
      [
        "AAIF project list",
        "https://github.com/aaif"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Security & Privacy Working Group",
        "https://aaif.io/working-groups/security-privacy"
      ],
      [
        "AAIF News",
        "https://aaif.io/news"
      ]
    ]
  },
  {
    "date": "2026-12-04",
    "level": "HIGH",
    "tags": [
      "Security",
      "MCP",
      "Operations",
      "A2A"
    ],
    "title": "MCPRouteの認証空白を閉鎖、OpenEnv 0.16.0公開",
    "summary": "Agent Routerがpolicy作成前のMCPRoute公開をfail closed化。MCPはopaque token障害時の応答契約を明確化した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>Agent Routerは、MCPRouteのHTTPRouteがEnvoy Gatewayの<code>SecurityPolicy</code>より先に公開され、reconcile中または失敗時に認証なしで到達できる時間窓を修正した。対象はOAuth、API key、ext_authzである。MCPはopaque access tokenの検証ガイドを更新し、<code>active</code>、<code>aud</code>、<code>scope</code>、<code>exp</code>の確認と、introspection基盤障害時は<code>401</code>ではなく<code>5xx</code>を返すことを明記した。</p><p><strong>分析：</strong>共通点は、設定上「認証あり」であることと、data planeが常時それを強制していることを分けて検証する姿勢である。認証filterが存在しない短時間や認可基盤の障害をinvalid credentialとして処理すると、迂回や誤った再認証ループにつながるため、本日はHIGHとした。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>Agent RouterがMCPRouteをfail closed化：</strong>従来はmain HTTPRouteが先に作られ、SecurityPolicyの作成失敗・遅延中でもrouteが到達可能になり、MCP proxyがspec由来の<code>VerifiedJWT</code>を信頼する恐れがあった。修正後はSecurityPolicyとOAuth metadataを先に作成し、policyが消された場合もcontrollerが再作成する。認証を宣言したrouteでpolicy適用前に処理が失敗した場合はmain HTTPRoute自体を削除する。</p><p><strong>MCPがopaque tokenの障害境界を明確化：</strong>authorization serverのSDK／validation APIを第一候補とし、introspectionは選択肢の一つと整理した。introspection endpointの<code>401</code>を含む検証基盤の失敗は、client tokenが無効という意味の<code>401</code>へ変換せず<code>5xx</code>にする。TypeScript／Python SDKのverifierが<code>resource</code>は比較してもtokenの<code>aud</code>を自動確認しない点、C#でもaudience検証が実装者責任となる構成がある点も明記された。</p><p><strong>OpenSandboxがtenantとegress制御を実装へ接続：</strong>前日報告したbounded scan detectorをegress sidecarへ配線し、検知・containment・recoveryの試験を追加した。さらにtenant namespace内のラベル付きConfigMapへAPI key digestを置くproviderを追加し、watchが<code>max_stale_seconds</code>内に確認できない場合は503でfail closedする。API keyは<code>&lt;namespace&gt;.&lt;secret&gt;</code>形式で、別namespaceへdigestをコピーしても有効にならない。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>opaque token検証ガイドを更新。extension client matrixにはagentgateway v1.8.1を追加し、MCP Apps、Enterprise Auth、Skills、Tasksを実機確認済みとして掲載した。一方、Client CredentialsとEventsは未対応欄のままで、stdio targetではTasksに制約が確認されている。</li><li><strong>AGENTS.md：</strong>前回以降の新規commit／releaseは確認できなかった。</li><li><strong>goose：</strong>前回以降は依存関係修正が中心で、利用者向けの重要な機能差分は確認できなかった。</li><li><strong>agentgateway：</strong>virtual model targetを参照先routeへpinし、より具体的な別routeによるshadowingを防止。Bedrockへ渡す<code>anthropic-beta</code>をallowlist化し、JWKSに未対応key種別が混在しても利用可能なkeyまで全拒否しないようにした。SPIFFE federationとMessages／Chat Completions間のIR変換も追加した。</li><li><strong>A2A：</strong>仕様、SDK、releaseの新規差分は確認できなかった。</li><li><strong>Agent Router：</strong>MCPRouteの認証fail closed化に加え、Bedrock streamで<code>assistant</code> roleを各deltaへ繰り返す不具合を修正。OpenAI SDKが複数のrole文字列を連結し、次turnを壊す問題を防いだ。</li><li><strong>OpenEnv：</strong>0.16.0を公開。その後mainではDeepSeek Harnessのcompaction headroomを修正し、contextが閾値へ戻ってほぼ毎step再圧縮される挙動を抑えた。後者は0.16.0収録済みとは断定せず、次版候補として扱う。</li><li><strong>Agent Skills／Open Responses：</strong>前回以降の新規commit／releaseは確認できなかった。</li><li><strong>OpenSandbox：</strong>scan detectionのsidecar統合、ConfigMap tenant provider、request bodyのSHA-256 digestを使うopt-in credential exchange、IPv6 upstream authority修正、profile ConfigMap削除時のdefault復帰を追加した。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIFのproject proposal templateで<code>Project Type</code>が必須になった。さらに希望lifecycle stageは単なるoptional preferenceではなく、提出stageをTCが投票対象とし、別stageが適切と判断した場合はいったんdeclineして推奨stageで再提出を求める説明へ変わった。申請者はSandbox／Growth／Impactの選択を、成熟度とpolicy要件に照らして事前に説明する必要がある。</p><p>AAIF Technical Committee、Security &amp; Privacy Working Group、新規加入・卒業project、認定には前回以降の変更を確認できなかった。公式calendarではObservability &amp; Traceability WGの「Agent State, Context, and Reasoning」が12月3日に設定されていたが、公開repository上の新規成果物は確認していない。</p><p><strong>分析：</strong>stage不一致を審査中に書き換えるのではなく再提出で扱うため、proposalの履歴とTC vote対象が明瞭になる一方、申請前のself-assessment精度が重要になる。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>control planeのdesired stateとdata planeのeffective stateの間を、明示的な安全条件で埋める動きが強い。Agent Routerはpolicyが存在するまでrouteを出さず、OpenSandboxはtenant watchの鮮度を確認できなければ503にし、ConfigMap削除時はmemory上の旧profileをdefaultへ戻す。再起動すれば正しくなる状態ではなく、稼働時間に依存せず同じpolicyへ収束することが要件になっている。</p><p>また、API互換層では「変換できる」だけでなく、role、route identity、audience、stream stateを保存する必要がある。agentgatewayのvirtual route pin、Agent Routerのsingle role emission、MCPのaudience検証は、識別情報が変換境界で暗黙に失われる問題への対処である。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoC／本番導入では次を確認したい。</p><ul><li>MCPRoute作成時にSecurityPolicy writeを意図的に失敗させ、HTTPRouteが公開されず、既存policy削除後も未認証trafficが通らないことを確認する。</li><li>opaque token introspection endpointへtimeout、500、401を注入し、resource serverがclientへ5xxを返し、invalid tokenの401とmonitoring上も分離できるか確認する。</li><li>ConfigMap tenant providerでwatch停止とstale超過を発生させ、503化、namespace prefix分離、key rotation、ConfigMap削除が期待どおり収束するか試験する。</li><li>OpenSandbox egress scan検知後のcontainmentとrecoveryで、既存connection、DNS、IPv6、OTel metricが復旧するかを測る。</li><li>Bedrock tool-call streamをOpenAI SDKで2 turn実行し、role、tool call、signed reasoningが重複・欠落なくround-tripするか確認する。</li><li>OpenEnv 0.16.0を採用する場合、長contextのHarbor taskでcompaction頻度とtoken消費を測り、mainの修正を含む次版との差を記録する。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Agent RouterのMCPRoute fail-closed修正が次回releaseへ入る時期と、既存clusterへのbackport。</li><li>MCP SDKが<code>aud</code>、<code>scope</code>、<code>exp</code>をどこまで標準検証するか。</li><li>agentgatewayのMCP Events／Client Credentials対応と、extension matrix上の制約更新。</li><li>OpenSandbox scan containment、ConfigMap tenant provider、body digest exchangeの正式release収録と既定値。</li><li>OpenEnvのcompaction修正を含む0.16.x follow-up。</li><li>AAIF proposalのstage再提出運用、TC vote、Working Group成果物。A2A、AGENTS.md、Agent Skills、Open Responsesは本日実質変更が少なく、継続監視する。</li></ul>"
      }
    ],
    "sources": [
      [
        "Agent Router: keep authenticated MCPRoute fail closed",
        "https://github.com/theagentrouter/agent-router/commit/afb6d03a26bd61b6dc2582cf7f612d69119a40d1"
      ],
      [
        "Agent Router: emit assistant role once in Bedrock streams",
        "https://github.com/theagentrouter/agent-router/commit/f4729b4ff683383d0a0030b9bc87f5994c850a12"
      ],
      [
        "MCP: clarify opaque token validation",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/e1effa02221f6406a7ae04940df16801c9e16351"
      ],
      [
        "MCP: add agentgateway to extension client matrix",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/123a3b3615887ae3d7694fda8adf49eba006b722"
      ],
      [
        "agentgateway: pin virtual targets to referenced model route",
        "https://github.com/agentgateway/agentgateway/commit/c3edf12b436064e9ad91af14c09d60d651e21c83"
      ],
      [
        "agentgateway: filter Bedrock anthropic-beta values",
        "https://github.com/agentgateway/agentgateway/commit/cbd248bfb4aaf978a21ad9ee481089bf2eb11ba4"
      ],
      [
        "agentgateway: skip unusable JWKS keys",
        "https://github.com/agentgateway/agentgateway/commit/c3ead0ec2d3b57aba347629905377055733d9973"
      ],
      [
        "agentgateway: support federated SPIFFE trust domains",
        "https://github.com/agentgateway/agentgateway/commit/cd0a42b5e816c42b0a4fd012f021e40c7367b69d"
      ],
      [
        "agentgateway: translate Messages and Chat Completions through IR",
        "https://github.com/agentgateway/agentgateway/commit/37dae5560eea424444400df7545f9052057aff1e"
      ],
      [
        "OpenSandbox: wire sidecar scan detection and recovery",
        "https://github.com/opensandbox-group/OpenSandbox/commit/6790a3deaf6a10117f3da5a9a2b29109734b0eef"
      ],
      [
        "OpenSandbox: add ConfigMap tenant provider",
        "https://github.com/opensandbox-group/OpenSandbox/commit/53fa11daafedc18878cb88007c40b73069655e15"
      ],
      [
        "OpenSandbox: opt in to credential exchange body digest",
        "https://github.com/opensandbox-group/OpenSandbox/commit/edcc21ca590c437fc8d8d8e62158d67573aed7c2"
      ],
      [
        "OpenSandbox: revert profiles when ConfigMap is deleted",
        "https://github.com/opensandbox-group/OpenSandbox/commit/4e341dbdd86918a08d61bbfae45641044fad17fa"
      ],
      [
        "OpenSandbox: bracket IPv6 upstream endpoints",
        "https://github.com/opensandbox-group/OpenSandbox/commit/dbf2455000b351953a580df8926d8da723569bf5"
      ],
      [
        "OpenEnv: release 0.16.0",
        "https://github.com/openenv/OpenEnv/commit/4b877789ce9bcc48c377831f972a4a31f5a0af8f"
      ],
      [
        "OpenEnv: fix repeated DeepSeek Harness compaction",
        "https://github.com/openenv/OpenEnv/commit/f7a643069b745f9f40824f2408f8f23ce18e4180"
      ],
      [
        "AAIF proposals: require Project Type",
        "https://github.com/aaif/project-proposals/commit/3cbbd3564672e469bcf065aa8ac1d07e9210fb11"
      ],
      [
        "AAIF proposals: revise lifecycle stage submission",
        "https://github.com/aaif/project-proposals/commit/d37165b38cc839031d7022a9f7d1684b4392bfa8"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Security & Privacy Working Group",
        "https://github.com/aaif/wg-security-and-privacy"
      ],
      [
        "AAIF Observability & Traceability Working Group",
        "https://aaif.io/working-groups/observability-traceability"
      ],
      [
        "A2A repository",
        "https://github.com/a2aproject/A2A"
      ],
      [
        "AGENTS.md repository",
        "https://github.com/agentsmd/agents.md"
      ],
      [
        "Agent Skills repository",
        "https://github.com/agentskills/agentskills"
      ],
      [
        "Open Responses repository",
        "https://github.com/openresponses/openresponses"
      ]
    ]
  },
  {
    "date": "2026-12-03",
    "level": "HIGH",
    "tags": [
      "MCP",
      "Operations",
      "Security",
      "A2A"
    ],
    "title": "MCP Eventsの実装差を可視化、Sandbox traceを必須証拠へ",
    "summary": "MCP Eventsは複数clientへ広がる一方、Final仕様との差が残る。OpenSandboxはtrace欠落を検証失敗に変更。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>MCPのEvents client matrixにEve、Hermes Agent、OpenClaw、Postmanが加わった。ただしEveとOpenClawはFinal仕様の<code>capabilities.extensions[&quot;io.modelcontextprotocol/events&quot;]</code>ではなくdraft時代のtop-level <code>capabilities.events</code>を参照し、Hermesもlegacy handshakeを使う。OpenSandboxはJaegerとOpenTelemetry Collectorを使うin-cluster trace基盤を追加し、trace取得失敗や期待したtrace IDの欠落を検証失敗へ変更した。</p><p><strong>分析：</strong>本日の焦点は、機能の有無ではなく「同じ契約で動き、失敗を証拠として残せるか」である。MCP Eventsは対応clientが増えた一方、Final仕様との相互運用を個別に確かめる段階にある。実行基盤では観測データの欠落を警告で済ませない設計へ進んだためHIGHとした。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>MCP Eventsの「対応」は同義ではない：</strong>追加された3 clientはいずれもwebhook系を部分対応するが、poll／pushには未対応である。さらにcapability宣言やsubscribe handshakeがFinal仕様と異なる。matrixのPartial表示だけで採用判断すると、server側がFinal仕様だけを実装した際に接続できない可能性がある。現時点ではdraft互換層を置くか、Final capability、<code>Mcp-Name</code>、delivery modeを組み合わせた相互運用試験が必要である。</p><p><strong>OpenSandboxがtraceをrelease gateへ：</strong>server、ingress、controller、firecracker-runtime、fastlet/proxy、egressを横断するtraceをJaegerへ集約し、<code>trace pull</code>と<code>trace probe</code>で取得・検証できる。以前はJaeger取得失敗や期待traceの欠落がwarningでも試験成功になり得たが、現在はexit code 2で失敗する。観測基盤の障害と実処理の欠落を区別しつつ、証拠がないreleaseを通さない方向である。</p><p><strong>Sandbox egress検知をbounded化：</strong>OpenSandboxはsandbox lifecycleごとに1 detector、10秒window、最大16件のevidence、最大1回の検知という上限付きscan detection coreを追加した。metadata endpoint、管理系port、port fanout、IP fanoutを対象にする。これは検知coreであり、遮断・隔離などのenforcementは呼出側の責任である。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>Events client matrixを実装別に整理。Eve、Hermes Agent、OpenClaw、Postmanの対応状況を追加したが、wire仕様自体の変更ではない。Final仕様との差が明示された点が重要である。</li><li><strong>AGENTS.md：</strong>前回以降の新規commit／releaseは確認できなかった。</li><li><strong>goose：</strong>shell出力を並行drainし、capture memoryを既定10MiBへ制限。超過分は<code>capture_dropped_bytes</code>で示す。GCP ADC refresh時にfile／metadataの選択元を保持し、session reload後もstructured tool errorを維持する。</li><li><strong>agentgateway：</strong>Responses APIのcustom tool履歴をChat Completionsへ変換する際、共通<code>call_id</code>でtool outputを対応付ける。HTTPSのTLS SNIを<code>destination.hostname</code>としてCELへ公開し、multipart requestで重複した<code>model</code> fieldは拒否する。</li><li><strong>A2A：</strong>前回以降、仕様、SDK、releaseの新規差分は確認できなかった。</li><li><strong>Agent Router：</strong>OpenAI Responses APIをChat Completions経由でAWS Anthropic、Vertex AI、GCP Anthropic等へ橋渡し。OpenAI系backendは明示設定時のみ変換し、native Responsesを既定のまま保つ。Anthropic <code>tool_use</code>直後にtextが来るstreamでもcontent blockを正しく閉じる。</li><li><strong>OpenSandbox：</strong>in-cluster OTel trace、欠落traceのhard failure、bounded egress scan detectionを追加。Chromium MITM CA trustでは既存XDG NSS DBを再利用し、legacy DBによるshadowingを避ける。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF公式news／Linux Foundation pressには前回以降の新規project加入、卒業、Technical Committee、Working Group、認定変更は確認できなかった。AAIFは現在10 project体制で、OpenSandboxを含む4 project追加は10月22日の既報である。Technical Committee、project-proposals、Security &amp; Privacy Working Group、A2A、AGENTS.mdにも本日の新規governance差分はない。</p><p><strong>分析：</strong>MCP Eventsの課題はgovernance上の仕様欠落というより、draft実装からFinal contractへ移るmigration管理である。matrixは「対応」の一語をdelivery mode、capability path、handshakeへ分解した。今後はconformance testや互換期限の明示が標準化の次の焦点になる。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>Agent基盤の境界では、暗黙の推測を排除する実装が増えている。agentgatewayは重複<code>model</code>をどちらか一方として転送せず拒否し、tool outputは<code>call_id</code>で明示的に相関する。Agent RouterもResponsesをbackendごとのChat Completionsへ変換する際、native経路を既定としてopt-in変換にした。互換APIの価値は広がる一方、曖昧な履歴、stream block、model選択が障害点になるためである。</p><p>実行層では、メモリ、証拠、検知状態をboundedにする流れが共通する。gooseは巨大stdoutを無制限に保持せず、OpenSandboxはscan evidenceと検知回数を制限し、traceが取れない試験を成功扱いしない。Agentic Opsは「結果」だけでなく、欠落量、相関ID、trace ID、検知根拠を運用契約へ含める段階に入った。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoC／本番導入では次を確認したい。</p><ul><li>MCP serverをFinal capabilityのみ、draft互換ありの2構成で動かし、Eve、Hermes、OpenClaw、Postmanのsubscribe、webhook配送、再接続、重複配送を比較する。</li><li>OpenSandboxのOTel OFFをcontrol baselineとして保持し、ON時のtrace completeness、collector障害、Jaeger遅延、probe exit codeをrelease gateへ組み込む。</li><li>egress scan検知後の遮断、隔離、alert、sandbox終了を誰が実行するかを明示し、10秒windowとfanout thresholdの誤検知を負荷試験する。</li><li>gooseで10MiB超のstdout／stderrを発生させ、agentが<code>capture_dropped_bytes</code>を見て再取得や要約へ切り替えられるかを確かめる。</li><li>Responses→Chat変換で並列tool call、streaming、tool error、retryを通し、<code>call_id</code>とcontent block indexがend-to-endで保存されるか検証する。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>MCP Events clientがFinal extension capabilityと<code>Mcp-Name</code>へ移行する時期、poll／push対応、conformance test。</li><li>OpenSandboxのtrace probeとegress scan detectorが次回releaseへ収録される範囲、enforcement統合、既定threshold。</li><li>gooseの出力切捨てをUI、session export、observabilityが一貫して表示するか。</li><li>agentgatewayとAgent RouterのResponses／Chat変換で、reasoning、parallel tool call、custom tool errorがround-tripできるか。</li><li>AAIF Technical Committee、Working Groups、project proposals、新規加入・卒業project、A2A、AGENTS.mdは本日実質変更なし。継続監視する。</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP: add Eve, Hermes Agent and OpenClaw to Events client matrix",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/d1671b88867e0a533e684deadcda3d3db8a41bfa"
      ],
      [
        "MCP: mark Postman Events support",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/18d06a49a4d89b0f9f129e137a4ff5a6ce066625"
      ],
      [
        "goose: bound shell capture memory",
        "https://github.com/aaif-goose/goose/commit/c56d53e53e3ad917f10c23493b83168c5c13113e"
      ],
      [
        "goose: preserve GCP ADC source during refresh",
        "https://github.com/aaif-goose/goose/commit/e5bcbf154861e490290f24dbc9e36ae5e39151d8"
      ],
      [
        "goose: preserve structured tool errors across reloads",
        "https://github.com/aaif-goose/goose/commit/951b97a5dc67ac24f8d03accf25e03042bb19f90"
      ],
      [
        "agentgateway: correlate Responses custom tool history",
        "https://github.com/agentgateway/agentgateway/commit/65e056618eb4457902d6f06556135a56e992609c"
      ],
      [
        "agentgateway: expose TLS SNI to CEL",
        "https://github.com/agentgateway/agentgateway/commit/a497c34106ef92ac221e12d1b2e1ebf825ad38df"
      ],
      [
        "agentgateway: reject duplicate multipart model fields",
        "https://github.com/agentgateway/agentgateway/commit/50bab6d64639dc31a2e6ed86758323f588d496d0"
      ],
      [
        "Agent Router: bridge Responses API to Chat Completions backends",
        "https://github.com/theagentrouter/agent-router/commit/13728100877ead4de1e5aadfa1d8bc3f68b48ca7"
      ],
      [
        "Agent Router: close Anthropic tool_use block before text",
        "https://github.com/theagentrouter/agent-router/commit/2e2630b803830e14ef16463054f92a8226691103"
      ],
      [
        "OpenSandbox: wire default in-cluster OpenTelemetry tracing",
        "https://github.com/opensandbox-group/OpenSandbox/commit/12b298ce174ea6efdb5e8e98640e5a4ed28cab81"
      ],
      [
        "OpenSandbox: fail trace probe on pull or trace-ID failure",
        "https://github.com/opensandbox-group/OpenSandbox/commit/a4d05f592f408577d7f364d4cd08066c453573d9"
      ],
      [
        "OpenSandbox: bounded egress scan detection core",
        "https://github.com/opensandbox-group/OpenSandbox/commit/00d1758e8e983825c43096ad84eeabb4ad5d47cb"
      ],
      [
        "OpenSandbox: reuse existing Chromium NSS database",
        "https://github.com/opensandbox-group/OpenSandbox/commit/7e716a0678a481e23f25472a41f1ea370173c1b9"
      ],
      [
        "AAIF: Four New Projects announcement",
        "https://aaif.io/news/agentic-ai-foundation-announces-four-new-projects"
      ],
      [
        "Linux Foundation November 2026 newsletter",
        "https://www.linuxfoundation.org/blog/linux-foundation-newsletter-november-2026"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "AAIF Security & Privacy Working Group",
        "https://github.com/aaif/wg-security-and-privacy"
      ],
      [
        "A2A repository",
        "https://github.com/a2aproject/A2A"
      ],
      [
        "AGENTS.md repository",
        "https://github.com/agentsmd/agents.md"
      ]
    ]
  },
  {
    "date": "2026-12-02",
    "level": "HIGH",
    "tags": [
      "Security",
      "Operations",
      "MCP",
      "A2A"
    ],
    "title": "GatewayをRestricted化、更新停止時間を定量化",
    "summary": "agentgatewayがRestricted Pod Securityとcallout再試行に対応。OpenSandboxは更新時の停止窓を測る試験を追加。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>agentgatewayはHelm chartの既定security contextをKubernetes Pod Security Standardsの<code>restricted</code> profileへ適合させ、policy calloutへ限定的なretryを追加した。OpenSandboxはSandboxPool、複数Fastlet、<code>firecracker-runtime</code> DaemonSetの更新中に、新規sandbox作成の停止窓と既存sandboxの継続性を測る<code>rollout-disruption</code> suiteを追加した。MCPはSEP sponsor判定を実際の組織構造へ合わせた。</p><p><strong>分析：</strong>本日の共通点は、Agent基盤を「動く」状態から、強制的なセキュリティ基線、外部検査の一時障害、ローリング更新まで含めて運用可能にする変化である。Gatewayと実行基盤の本番導入判断に直結するためHIGHとした。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>agentgatewayがRestricted Pod Securityへ：</strong>全chartでPodに<code>runAsNonRoot</code>と<code>seccompProfile: RuntimeDefault</code>、containerに<code>allowPrivilegeEscalation: false</code>、<code>privileged: false</code>、read-only root filesystem、全capability dropを既定設定した。従来は一部chartでseccompが欠け、restricted namespaceへそのまま配置できなかった。今後は例外的なinit／sidecarを追加する側がsecurity contextを明示する必要がある。</p><p><strong>guardrail等のcalloutにretry：</strong>prompt guard、ext_authz、webhookなどのHTTP calloutで、attempt数、backoff、HTTP code、CEL conditionを指定できる。全attemptとbackoffは既定10秒のrequest timeoutを共有し、streaming／gRPC calloutは対象外である。route retryと掛け合わされるため、設定次第では外部guardrailへの呼出回数が乗算される。</p><p><strong>OpenSandboxが更新時の障害を計測：</strong><code>rollout-disruption</code>はcreate成功率、最大停止窓、既存sandboxの生存を、pool rollout、multi-Fastlet co-location、runtime DaemonSet更新で検証する。破壊的操作を含むため<code>--suite all</code>から除外されたopt-in試験で、pending surge storm、stall、timeoutをexit code 2の検証失敗として扱い、rollbackと診断情報を残す。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>SEP sponsor botの対象を<code>steering-committee</code>、<code>maintainers</code>、<code>working-groups</code>へ明示化。Interest Groupはスポンサー資格から外れ、maintainerとWorking Group memberを正しく含める。Events client matrixではpoll／push／webhookのdelivery modeを明記した。protocol wire仕様の変更ではない。</li><li><strong>AGENTS.md：</strong>前回以降の新規commit／releaseは確認できなかった。</li><li><strong>goose：</strong>ACPのMCP App Proxy secret比較をconstant-time関数へ統一。Google providerではoutput token上限到達時、途中のtool requestを通常実行せず明示的なtool errorとして扱う。</li><li><strong>agentgateway：</strong>Restricted PSS、HTTP policy callout retry、MCP guardrail metadataのresponse-phase CEL公開、Vertex embedding batch、legacy Completions APIを追加。MCP response policyがrequest時のguardrail判定を参照できるようになった。</li><li><strong>A2A：</strong>前回記事以降の仕様、SDK、release変更は確認できなかった。</li><li><strong>Agent Router：</strong>Anthropicのthinking streamを通常contentへ混ぜず、OpenAI互換の<code>reasoning_content</code>へ出力。signatureとredacted thinkingも<code>thinking_blocks</code>へ保持する。ただしOpenAI形式で返送されたthinkingをAnthropic requestへ復元する経路はfollow-up対象である。</li><li><strong>OpenSandbox：</strong>rollout-disruptionに加え、Jupyter kernel WebSocketをcontextごとに再利用し、到達不能backendへのproxy connect timeoutを約127秒のOS retry任せから10秒へ制限した。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>MCPのSEP sponsor資格そのものを新設した変更ではなく、既存ルールをbotが正しく実行するための対象team修正である。組織再編後にInterest Groupを誤ってスポンサー扱いせず、maintainerとWorking Group memberを漏らさない構成になった。former maintainerをemeritusへ移す文書更新も行われた。</p><p>AAIF Technical Committee、project proposals、Security &amp; Privacy Working Group、新規加入・卒業project、認定については、前回以降の新規変更を確認できなかった。AAIF公式news／Linux Foundation pressにも12月1日付の新規発表は確認していない。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>セキュリティ制御は「失敗したら拒否する／通す」という単純な二択から、retry budget、全体timeout、対象protocol、重複実行の安全性を含む耐障害設計へ移っている。特にguardrailをroute retryと併用すると呼出回数と待ち時間が増えるため、retryは可用性機能であると同時に、コストと障害増幅の制御対象になる。</p><p>実行基盤では、平均create latencyだけでなく、更新中の<code>max_outage_window_ms</code>と既存session継続性がSLO候補になった。Agent workloadは長時間のcode executionやJupyter sessionを持つため、Podが最終的にReadyへ戻るだけでは不十分である。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoC／本番導入では次を確認したい。</p><ul><li>restricted namespaceへHelm chartを配置し、標準containerだけでなく追加init／sidecarもPSS admissionを通ることを確認する。</li><li>guardrail backendへ429／503を注入し、全体timeout内のattempt数、backoff、route retryとの乗算、同一requestの重複課金を測る。</li><li>MCP tool callにguardrail判定を付与し、response-phase CELとaccess logの両方で同じmetadataを参照できることを確認する。</li><li>rollout-disruptionは隔離した検証clusterで明示実行し、create停止窓、survivor continuity、rollback成功、pending Pod数をrelease gateへする。</li><li>Jupyterの連続実行中にWebSocket切断と再接続を起こし、別requestのoutput混入、handler残留、session ID不整合がないことを確認する。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>agentgatewayのcallout retryが次回releaseへ収録される時期と、per-attempt timeout／gRPC対応。</li><li>Restricted PSS既定化による既存custom sidecar、volume、sysctlとの互換性。</li><li>OpenSandbox rollout-disruptionの基準値、再現可能なrelease gate例、1.3.xへの収録。</li><li>Agent RouterのAnthropic thinkingをrequest側へround-tripするfollow-up。</li><li>MCP team再編後のSEP sponsor実運用と、Events delivery modeの相互運用試験。</li><li>AAIF governance、A2A、AGENTS.mdは本日実質変更が少ない。継続監視する。</li></ul>"
      }
    ],
    "sources": [
      [
        "agentgateway: pass restricted Pod Security Standard",
        "https://github.com/agentgateway/agentgateway/commit/4a26ef2b906843b25c86a7b61ccb0f48f9427fa3"
      ],
      [
        "agentgateway: retry policy for callouts",
        "https://github.com/agentgateway/agentgateway/commit/07e08e0033d7c0d55c9c23c25dad64b13cc7f256"
      ],
      [
        "agentgateway: expose MCP guardrails metadata to response CEL",
        "https://github.com/agentgateway/agentgateway/commit/bf9a204f27730600fac15cfd2ab1f19d0b1703a9"
      ],
      [
        "OpenSandbox: rollout-disruption benchmark suite",
        "https://github.com/opensandbox-group/OpenSandbox/commit/a163b8070276fd2174a12ed06e87f8d820d5c473"
      ],
      [
        "OpenSandbox: make rollout-disruption opt-in and harden CLI",
        "https://github.com/opensandbox-group/OpenSandbox/commit/7bb2b42406eb97ed8048c9fa22b122eb66d73a35"
      ],
      [
        "OpenSandbox: reuse persistent Jupyter kernel WebSocket",
        "https://github.com/opensandbox-group/OpenSandbox/commit/3672e65aa9007f8416c20e5b0cfa3bc46a2b2a0f"
      ],
      [
        "OpenSandbox: bound proxy connect timeout",
        "https://github.com/opensandbox-group/OpenSandbox/commit/e222129251e906e809d9dc161e998f5506abad61"
      ],
      [
        "MCP: align SEP sponsor automation with team structure",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/0a263dea207861ac2366860090f035dfc834b2ca"
      ],
      [
        "MCP: document Events delivery modes",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/fc5ae9668276a3acec47edcc16ef80f2e522c0f9"
      ],
      [
        "goose: constant-time MCP App Proxy secret comparison",
        "https://github.com/aaif-goose/goose/commit/f9c5a498baa398c610926d92864e14f714b041a1"
      ],
      [
        "goose: handle Google output token limit stops",
        "https://github.com/aaif-goose/goose/commit/8c075f52d5142f95a274ff8e737705682dd3a7dc"
      ],
      [
        "Agent Router: stream Anthropic thinking with signatures",
        "https://github.com/theagentrouter/agent-router/commit/bcf7d3883e1e48725de4b48cfc57904698d74941"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "AAIF Security & Privacy Working Group",
        "https://github.com/aaif/wg-security-and-privacy"
      ],
      [
        "A2A repository",
        "https://github.com/a2aproject/A2A"
      ],
      [
        "AGENTS.md repository",
        "https://github.com/agentsmd/agents.md"
      ]
    ]
  },
  {
    "date": "2026-12-01",
    "level": "HIGH",
    "tags": [
      "Security",
      "Operations",
      "MCP",
      "A2A"
    ],
    "title": "OpenSandbox 1.3.0安定版、非同期Agent処理の境界を固める",
    "summary": "OpenSandbox 1.3.0が正式公開。Gateway群はBatch API、guardrail、tool call、metricsの失敗境界を修正。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>OpenSandbox 1.3.0 stableがmainへ統合され、platform image、server、CLI、5言語SDKを同じ1.3.0として公開するrelease lineが確定した。Agent RouterはOpenAI互換Batch APIをsingle-backend構成で追加。goose、agentgateway、Agent Routerでは、stream終端、guardrail応答、model名、metrics labelといった非同期・境界処理の修正が入った。</p><p><strong>分析：</strong>本日の共通点は「処理開始後、結果が返るまでの間に状態や識別子を失わない」ことである。長時間Batch、streaming tool call、大きなguardrail mask応答、gateway-issued IDはいずれも同期requestだけでは見えにくい運用境界であり、stable releaseと複数のsecurity／reliability修正を含むためHIGHとした。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>OpenSandbox 1.3.0 stable：</strong>1.2.1以降と4回のRC、RC後修正を収録した。RootfsOnly snapshotを5 SDKの公開APIへ展開し、Fast Sandboxのcreate hot path、page-cacheを除外するmemory admission、O(1) egress nftables、HMAC由来execd token、Credential Vault、kernel drop telemetryを統合した。互換性上はKubernetes 1.22以上、<code>execd</code>-as-initの既定化、Fast Sandbox egressの<code>credential-bound</code>既定化、旧DevOps route削除、OTLP metric移行を確認する必要がある。</p><p><strong>Agent RouterにOpenAI Batch API：</strong><code>POST/GET /v1/batches</code>、cancel、listを追加し、input fileを保持する単一backendへ処理を固定する。gatewayはbackendとrouting modelをbatch IDへ暗号化して埋め込み、provider IDを外へ出さない。listは<code>model</code>またはgateway-issued cursorでroutingする。一方、multi-backend、非OpenAI translator、JSONL内部model書換え、token usage計測は対象外である。</p><p><strong>失敗を空応答や未mask転送にしない：</strong>gooseはOpenAI streamが<code>[DONE]</code>で終わりfinish reasonを返さない場合でもbuffer中のtool callをemitする。Agent Routerはrequestのmodel名にheader不正文字が含まれる場合、Envoy stream resetによる空500ではなく400を返す。agentgatewayは3MiB超のmask済みconversationが2MiB制限で失敗し、fail-open時に未mask転送され得た経路を、LLM buffer上限32MiBで読むよう修正した。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>Mint／typescript-eslint更新とbot jobのenvironment移行。protocol、SDK、security仕様の差分は確認できなかった。</li><li><strong>AGENTS.md：</strong>前回以降の新規commit／releaseは確認できなかった。</li><li><strong>goose：</strong>buffered tool call欠落修正に加え、ACP session infoへactive runを追加、reasoningがoutput-token budgetを消費し切る際のwarning、verified elicitation requester表示、保存theme不正によるstartup crash防止を確認した。</li><li><strong>agentgateway：</strong>guardrail buffer修正、client supplied metric label数の上限、DNS失敗時のhostname／cause表示、MessagesからResponsesへのtyped変換を追加。</li><li><strong>A2A：</strong>partners／integrations listへDSR、crosswalk、ipvolt、Heymを追加。仕様変更ではない。</li><li><strong>Agent Router：</strong>Batch APIとmodel header validationを追加。main差分であり、現行v1.3.0 releaseへの収録は未確認。</li><li><strong>OpenSandbox：</strong>1.3.0 stableに加え、opt-inのcgroup v2 group QoS isolationをmainへ追加。system側とworkload側を分け、CPU weight、memory、PID上限を設定できるが、cgroup v2が利用できない場合はfail openである。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Technical Committee、project proposals、Security &amp; Privacy Working Groupでは、前回以降の新規commit、新規加入・卒業project、認定変更を確認できなかった。AAIF公式news／blogにも11月30日付の新規発表は確認していない。</p><p>OpenSandbox 1.3.0は、OSEPで段階実装されてきたRootfsOnly、credential-bound interception、execd isolationなどをstable lineへまとめた。proposalの状態だけでなく、release noteのcompatibility sectionと配布artifactの揃い方を採用判定に使う段階へ進んだ。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>Agent基盤は同期RPC中心から、Batch、stream、background run、snapshotへ広がっている。そこで必要になるのは、gatewayがstateを持たずともprovider affinityを維持できるopaque ID、途中終了時にもbuffer済みactionを失わないstream parser、長いconversationを安全に処理するguardrail bufferである。</p><p>observabilityも「labelを増やせる」だけでは不十分で、client supplied値による時系列爆発を制限する必要がある。Agent ID、tool名、session名を無制限labelにするとPrometheusのmemoryとquery性能を破壊するため、cardinality上限はAgentic Opsの基本的な防御になる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoC／upgradeでは次を確認したい。</p><ul><li>OpenSandbox 1.3.0はKubernetes version、execd init、egress mode、削除route、metric名をupgrade checklistで照合する。</li><li>Batchは作成から完了、cancel、pagination、result file取得までを跨いでbackend affinityとID改ざん拒否を試験する。</li><li>streamが<code>[DONE]</code>だけで終了するmock providerを用意し、最後のtool callが実行履歴へ残ることを確認する。</li><li>guardrailへ2MiB超のconversationを送り、fail-open／fail-closed双方でmask状態とresponse codeを確認する。</li><li>metric labelへ大量のsession／tool値を投入し、series数、drop／overflow表現、alertへの影響を測る。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenSandbox 1.3.0のpackage registry反映、upgrade issue、RC4からのpost-RC修正。</li><li>Agent Router Batch APIの次release収録、暗号化seedのrotation、multi-backend対応。</li><li>agentgateway guardrail buffer拡大によるmemory上限とconcurrent request時の圧力。</li><li>cgroup v2 QoSのfail-open挙動、非root／Landlockとの組合せ、正式release収録。</li><li>AAIF governance、MCP、A2A、AGENTS.mdは本日実質変更が少ない。継続監視する。</li></ul>"
      }
    ],
    "sources": [
      [
        "OpenSandbox: 1.3.0 release notes",
        "https://github.com/opensandbox-group/OpenSandbox/commit/78496c8d8bd60c91cc461c2177ef2f92853b55f1"
      ],
      [
        "OpenSandbox: pin 1.3.0 BOM",
        "https://github.com/opensandbox-group/OpenSandbox/commit/e56ff0b559f9ab1e2ff71d1075706e611d0a01a3"
      ],
      [
        "OpenSandbox: cgroup v2 group QoS isolation",
        "https://github.com/opensandbox-group/OpenSandbox/commit/8408f65fbee36f6ffc04f04569ecb8cb3164983f"
      ],
      [
        "Agent Router: OpenAI Batch API",
        "https://github.com/theagentrouter/agent-router/commit/458af896a44ea1a0012fde636e2d71875759e1f8"
      ],
      [
        "Agent Router: reject invalid model header characters",
        "https://github.com/theagentrouter/agent-router/commit/102b6e11c2077a23395a136f9e4580004414af97"
      ],
      [
        "goose: emit buffered tool call on DONE",
        "https://github.com/aaif-goose/goose/commit/61d77abc2ff9e19328e7376b29c541328663cdc1"
      ],
      [
        "agentgateway: bound client supplied metric labels",
        "https://github.com/agentgateway/agentgateway/commit/131238ca603537775c76456586825f280f00a32f"
      ],
      [
        "agentgateway: use LLM buffer limit for guardrail replies",
        "https://github.com/agentgateway/agentgateway/commit/10b51cb949144d051fc394821d38b8c1c239371b"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "AAIF Security & Privacy WG",
        "https://github.com/aaif/wg-security-and-privacy"
      ],
      [
        "A2A repository",
        "https://github.com/a2aproject/A2A"
      ],
      [
        "AGENTS.md repository",
        "https://github.com/agentsmd/agents.md"
      ]
    ]
  },
  {
    "date": "2026-11-30",
    "level": "HIGH",
    "tags": [
      "Security",
      "Operations",
      "MCP",
      "A2A"
    ],
    "title": "TLS復号を必要な通信だけに限定、egress更新をO(1)化",
    "summary": "OpenSandboxがFast Sandboxのcredential-bound interceptionを既定化。benchmark CLIもAgent運用向け契約を得た。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>OpenSandboxはFast Sandboxのegress TLS interception既定値を、全対象通信を復号する<code>all</code>から、Credential Vault bindingに一致する通信だけを対象にする<code>credential-bound</code>へ変更した。従来動作は明示的に<code>all</code>を設定すれば利用できる。同時にsubjectごとのnftables dispatchをverdict mapへ移し、追加・削除を全rule再構築からincremental更新へ変えた。</p><p><strong>分析：</strong>これは「資格情報を注入しない通信まで復号しない」という最小介入の既定値への転換である。TLSの機密性境界とegress sidecarの障害半径を狭め、高密度sandboxでsubject数に比例してrule更新時間が伸びる問題も抑えるためHIGHとした。ただし変更はmain branch上であり、stable 1.3.0への収録は未確認である。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>Credential-bound interceptionをdefault-on：</strong>Fast Sandboxでは、Credential Vault bindingと宛先scopeが一致した通信だけをTLS interceptionへadmitする。binding外のHTTPSを一律に復号してから「注入しない」と判断する従来方式と異なり、TLS ClientHello境界で復号対象を絞る。既存環境で<code>all</code>相当を前提に監査・debugしている場合は明示設定が必要になる。</p><p><strong>nftables更新をO(1) dispatchへ：</strong>subject IPから専用chainへの分岐をlinearなrule列ではなくIPv4 verdict mapで管理し、subject削除時も当該entryとchainだけを除去する。大量sandboxの作成・破棄時に全subject ruleを再生成する必要を減らし、IP再利用時に旧ownerのentryが残らないkernel-level testも追加された。</p><p><strong>Benchmark CLIをAgentから合成可能に：</strong><code>opensandbox-bench</code>は全commandで<code>--json</code>を受け、logをstderr、機械可読結果をstdoutへ分離した。exit codeは成功0、usage／infrastructure 1、check failure 2、regression 3、interrupt 130に固定。<code>env up</code>を17個のidempotent stepへ分解し、plan、status、audit、preflight、template、cache、node isolationなどを単独実行できる。Agentが失敗箇所を判断し、該当stepだけ再実行するための運用契約になった。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>local server例のpackage version固定、extension matrixからPostHog Codeを削除、FSIG charterのhandle更新を確認。protocol、SDK、security仕様の変更ではない。</li><li><strong>AGENTS.md：</strong>前回以降の新規commit／releaseは確認できなかった。</li><li><strong>goose：</strong>前回以降の新規commit／releaseは確認できなかった。</li><li><strong>agentgateway：</strong>前回以降の重要なcommit／releaseは確認できなかった。</li><li><strong>A2A：</strong>partners listへEmbossを追加。仕様、SDK、interoperability contractの変更ではない。</li><li><strong>Agent Router：</strong>前回以降の新規commit／releaseは確認できなかった。</li><li><strong>OpenSandbox：</strong>credential-bound既定化、nft verdict map、benchmark CLIのJSON／exit code契約に加え、<code>env plan</code>でpassword、token、API key、secret、DSN等のkeyを自動redactした。<code>--show-secrets</code>で明示解除できるが、free-form文字列は対象外である。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Technical Committee、project proposals、Security &amp; Privacy Working Groupでは、前回基準時刻以降の新規commit、新規加入・卒業project、認定変更を確認できなかった。AAIF公式blog／newsにも11月29日付の新規発表は確認できない。</p><p>OpenSandboxのOSEP-0023はstatusを<code>implementing</code>のまま維持しつつ、実装済み証拠と残scopeを追記した。default-onになっても提案全体がFinalになったわけではない。機能flagの既定値、OSEPの成熟度、release収録の3つを別々に追う必要がある。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>Agent実行環境のnetwork securityは「すべてを観測可能にする」から「資格情報処理に必要な通信だけを復号する」へ移りつつある。可観測性を理由に全面MITMを既定化すると、sidecar compromise時の閲覧範囲、CA配布、HTTP/2互換性、privacy説明が広がる。credential-bound方式は、policyとcredential scopeを同じadmission判断へ束縛する設計である。</p><p>もう一つの傾向は、運用CLIを人向けtextではなくAgent向けprotocolとして設計することだ。JSON、安定したexit code、idempotent step、dry-run、secret redactionが揃うと、Agentic Opsはlogの自然言語推測ではなく、型のある状態遷移として復旧を自動化できる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCと本番移行では次を確認したい。</p><ul><li>bindingなしのHTTPSが復号されず、binding追加後だけinterceptionされることをCA／packet capture／audit logで確認する。</li><li>旧<code>all</code>依存のdebug、監査、DLP用途を棚卸しし、既定値変更後の観測欠落をrunbookへ明記する。</li><li>subjectを大量作成・削除してnft update latency、CPU、rule／map数、IP再利用時の旧entry残留を測る。</li><li>automationはexit code 2を検証失敗、3を性能回帰として分岐し、1と同じretry policyを適用しない。</li><li><code>env plan</code>のredactionを過信せず、free-form configや埋込みURLをartifact公開前に追加scanする。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>credential-bound defaultのstable 1.3.0収録とupgrade note。</li><li>HTTP/2、長寿命connection、binding削除時drain、IP再利用に対する残課題。</li><li>nft verdict mapの大規模subject数での更新時間とkernel compatibility。</li><li>benchmark JSON schemaとexit codeの後方互換性、CI／Agent実装例。</li><li>MCP、A2A、AGENTS.md、goose、agentgateway、Agent Router、AAIF governanceは本日実質変更が少ない。継続監視する。</li></ul>"
      }
    ],
    "sources": [
      [
        "OpenSandbox: default Fast Sandbox interception to credential-bound",
        "https://github.com/opensandbox-group/OpenSandbox/commit/a4f445319d4c60894c031fe15e5f4ff829abc750"
      ],
      [
        "OpenSandbox: O(1) nft verdict maps and incremental removal",
        "https://github.com/opensandbox-group/OpenSandbox/commit/d8c401d358d7a050887a8cbb647ea5fa0fa009a7"
      ],
      [
        "OpenSandbox: atomic benchmark primitives, JSON and exit codes",
        "https://github.com/opensandbox-group/OpenSandbox/commit/e21032016e52904c3e47b37ac435feeb730f1ce7"
      ],
      [
        "OpenSandbox: redact credential-like Helm values",
        "https://github.com/opensandbox-group/OpenSandbox/commit/ba5c104476b57be4484b7b98edb91bd6c8a49827"
      ],
      [
        "OpenSandbox: OSEP-0023 implementation status",
        "https://github.com/opensandbox-group/OpenSandbox/commit/8d8d2859efac5141e1b696b7aa2c8ffc13dabded"
      ],
      [
        "A2A: add Emboss to partners list",
        "https://github.com/a2aproject/A2A/commit/0e3aa566e1ffe9f04d67dd3eec3048d2e02cc344"
      ],
      [
        "MCP: pin versions in local server examples",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/1f91d4918d3ac1bcba1ecfa06832c2ef1429994c"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "AAIF Security & Privacy WG",
        "https://github.com/aaif/wg-security-and-privacy"
      ],
      [
        "AGENTS.md repository",
        "https://github.com/agentsmd/agents.md"
      ],
      [
        "goose repository",
        "https://github.com/aaif-goose/goose"
      ],
      [
        "agentgateway repository",
        "https://github.com/agentgateway/agentgateway"
      ],
      [
        "Agent Router repository",
        "https://github.com/theagentrouter/agent-router"
      ]
    ]
  },
  {
    "date": "2026-11-29",
    "level": "MEDIUM",
    "tags": [
      "Operations",
      "MCP",
      "A2A",
      "Security"
    ],
    "title": "性能比較を測り直し、FastPath障害回復を強化",
    "summary": "OpenSandboxがRC4 benchmarkの測定誤差とWebSocket障害回復を修正。Agent RouterはGemini batch embeddingを追加。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>OpenSandboxは、1.3.0-rc.4向けbenchmarkでCPU core数の単位、対象nodeに限定したdensity memory、storageの<code>O_DIRECT</code>、network failure gate、requestごとのstage attribution差分を修正した。同時にFastPathのWebSocket接続失敗時、古いrouteをinvalidateして次回接続を再解決できるようにした。Agent Routerでは<code>gemini-embedding-2</code>向け<code>batchEmbedContents</code>対応がmainへ入った。</p><p><strong>分析：</strong>本日の主題は新機能の量ではなく、agent workloadの性能・障害回復を「誤差を含んだ数字」から「運用判断に使える証拠」へ近づけたことにある。いずれもmain branch上の差分であり、OpenSandbox stable 1.3.0やAgent Routerの次releaseへの収録は未確認のためMEDIUMとした。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>OpenSandbox benchmarkの測定条件を補正：</strong>従来はhost CPU core数の単位やdensity試験で参照するmemory範囲がずれ、storage／networkの失敗を正常値のように集計し得た。修正ではnode scopedなtelemetry snapshot、<code>O_DIRECT</code>を使うstorage測定、network failureを結果へ反映するgate、各request前後の差分としてstage attributionを計算する方式を導入した。rootfs-only restore suiteもKubernetes clientのQPS／Burst、cold restoreの診断、report renderingを補強し、RC4のACK OverlayBD baselineをrepositoryへarchiveした。</p><p><strong>FastPath WebSocketのstale routeを排除：</strong>backend dial failureに加え、client cancellation後にdetached dialが失敗した場合もroute invalidationを完了するtestを追加した。FastPath専用WebSocket clientへdial timeoutとerror observerを適用し、失敗したupstreamをcacheしたまま再試行し続ける経路を閉じる変更である。</p><p><strong>build環境もcluster内へ：</strong>benchmark toolにin-cluster BuildKitによるx86 full-stack image builder subcommandが追加された。測定対象imageをcluster内で同じcatalog／dependency順序から組み立てるため、手元build差分を減らす基盤になる。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>本日確認できたmain差分はblog share cardの著者表示数調整で、protocol、SDK、securityの変更ではない。公開SEP一覧ではSEP-3371の状態表示に揺れが見られたため、canonical repositoryへ反映されるまでは確定事項として扱わない。</li><li><strong>AGENTS.md：</strong>前回基準時刻以降の新規commitは確認できなかった。</li><li><strong>goose：</strong>前回以降の新規commit／releaseは確認できなかった。</li><li><strong>agentgateway：</strong>前回以降の重要なcommit／releaseは確認できなかった。</li><li><strong>A2A：</strong>前回以降の新規commit、仕様変更、releaseは確認できなかった。</li><li><strong>Agent Router：</strong>OpenAI互換<code>/v1/embeddings</code>からVertex AIの<code>gemini-embedding-2</code>へ複数inputを送る際、1つのContentへpartsを詰めて1 embeddingへ潰すのではなく、<code>batchEmbedContents</code>で入力ごとに独立したembeddingを返す変換を追加した。全entryで<code>outputDimensionality</code>と<code>autoTruncate</code>を揃え、usageはbatch全体で扱う。</li><li><strong>OpenSandbox：</strong>benchmark correctness、rootfs-only restore診断、RC4 baseline archive、in-cluster BuildKit、FastPath WebSocket route invalidationが中心。新しいstable releaseは確認していない。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Technical Committee、project proposals、Security &amp; Privacy Working Groupでは、前回基準時刻以降の新規commit、新規加入・卒業project、認定変更を確認できなかった。AAIF公式blog／newsにも新規発表を確認していない。</p><p>MCPのSEP tracking pageではSEP-3371がacceptedと表示される一方、canonicalなmainのSEP indexはSEP-3398のみをAcceptedとしている。状態遷移の自動表示とauthoritative fileが一致していない可能性があるため、本記事では「採択済み」と断定しない。標準化を運用へ取り込む際はdashboardのbadgeだけでなく、canonical SEP file、vote記録、reference implementationの3点を確認する必要がある。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>agent sandboxの性能競争は、単純なcreate latencyやdensityの数字から、測定scope、failure gate、cold／warm条件、per-request attributionまで含む再現可能性へ移っている。特に<code>O_DIRECT</code>の有無やmemoryの集計node範囲は、storage cacheや他nodeの余力を性能として数えるかどうかを変える。baseline artifactをcommitへ固定する動きは、回帰判定をrelease engineeringへ組み込む前提になる。</p><p>Agent Routerのbatch embeddingは、provider abstractionがchat completionだけでなくvector pipelineにも広がっている例である。複数inputを1 contentへ結合すると意味もcardinalityも変わるため、gatewayはAPI形状の翻訳だけでなく「1入力＝1embedding」というsemantic contractを守る必要がある。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCと本番前検証では次を追加したい。</p><ul><li>sandbox性能比較は同一node selector、image digest、cold／warm条件、storage cache条件で再実行し、失敗sampleを平均へ混ぜずgateで落とす。</li><li>CPU core数、memory MiB、per-node／cluster-wideの単位をreport schemaへ明記し、upgrade前後でcollectorの意味が変わっていないか確認する。</li><li>WebSocket backendを意図的に停止し、client cancellation後を含めてroute invalidation、再解決時間、連続失敗回数をtraceで確認する。</li><li>embedding batchでは入力数と出力数の一致、順序、dimension、token usage、部分失敗時のretry単位をcontract testへ固定する。</li><li>benchmark用imageはbuilder、source revision、dependency catalog、digestをartifactへ残し、release判定を再現できるようにする。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenSandbox 1.3.0-rc.4 baselineの再測定値と、benchmark修正後にRC3比較の結論が変わるか。</li><li>FastPath WebSocket route invalidation修正のstable 1.3.0収録と、HTTP／SSEを含む共通error observerの回帰。</li><li>Agent RouterのGemini batch embedding対応が次releaseへ入る時期、batch size上限、部分失敗の表現。</li><li>MCP SEP-3371のcanonical status、vote記録、Tier 1 SDK reference implementation。</li><li>AAIF Technical Committee、Working Groups、project proposals、新規加入・卒業projectは本日変更なし。継続監視する。</li></ul>"
      }
    ],
    "sources": [
      [
        "OpenSandbox: fix benchmark measurement correctness",
        "https://github.com/opensandbox-group/OpenSandbox/commit/d5c945720b24ae6255d9dbb6fb03fca54f8ccf5e"
      ],
      [
        "OpenSandbox: harden rootfs-only-restore suite",
        "https://github.com/opensandbox-group/OpenSandbox/commit/9223a53eacc20590507a2d00955663baa175e5e6"
      ],
      [
        "OpenSandbox: archive 1.3.0-rc.4 ACK OverlayBD baseline",
        "https://github.com/opensandbox-group/OpenSandbox/commit/89163de7b1551a1eb82b5df09f721c01cee5a0be"
      ],
      [
        "OpenSandbox: add in-cluster BuildKit builder",
        "https://github.com/opensandbox-group/OpenSandbox/commit/41e6e708a0193d6a8d99844f8cd015605dcb52bb"
      ],
      [
        "OpenSandbox: evict FastPath routes on WebSocket dial failures",
        "https://github.com/opensandbox-group/OpenSandbox/commit/7c6399eea4517ab4199fd51d8fd88820e5f9e428"
      ],
      [
        "Agent Router: add Gemini 2 batch embeddings",
        "https://github.com/theagentrouter/agent-router/commit/e9d8099a569fcd703d319d2ae9f3ffdadf919075"
      ],
      [
        "MCP SEP tracking page",
        "https://plan.modelcontextprotocol.io/seps"
      ],
      [
        "MCP canonical SEP index",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/seps/index.mdx"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "AAIF Security & Privacy WG",
        "https://github.com/aaif/wg-security-and-privacy"
      ],
      [
        "AGENTS.md repository",
        "https://github.com/agentsmd/agents.md"
      ],
      [
        "goose repository",
        "https://github.com/aaif-goose/goose"
      ],
      [
        "agentgateway repository",
        "https://github.com/agentgateway/agentgateway"
      ],
      [
        "A2A repository",
        "https://github.com/a2aproject/A2A"
      ]
    ]
  },
  {
    "date": "2026-11-28",
    "level": "HIGH",
    "tags": [
      "Security",
      "MCP",
      "Operations",
      "A2A"
    ],
    "title": "検証済みJWTだけを信頼し、MCP認可を全methodへ",
    "summary": "Agent RouterがJWTの検証・認可不一致とtools以外の認可迂回を修正。OpenSandboxは1.3.0-rc.4をcutした。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>Agent RouterはMCPRouteのJWT認可が、EnvoyのJWT filterで検証されたpayloadではなく、MCP proxyが<code>Authorization</code> headerから再解析したtokenを使っていた問題を修正した。さらにroute authorizationが<code>tools/call</code>と<code>tools/list</code>にしか適用されず、<code>resources/*</code>、<code>prompts/*</code>、<code>completion/complete</code>、<code>logging/setLevel</code>などが未検査でbackendへforwardされていた範囲を閉じた。OpenSandboxでは1.3.0-rc.4のrelease notesとBOM pinがmainへ統合された。</p><p><strong>分析：</strong>本日の焦点は「認証済み」と「認可判断に使ったidentity」が同一であること、そしてprotocol methodが増えてもauthorization coverageを欠かさないことである。既定denyを設定してもresourcesやpromptsが通過し得たため、MCPをtool APIとしてだけ捉えるpolicy testでは不足する。identity／method双方の境界に関わるためHIGHとした。Agent Routerの修正はmain branch上であり、現行release v1.2.1への収録は確認できていない。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>検証済みJWTを唯一の認可sourceへ：</strong>従来はEnvoyが検証したtokenとMCP proxyがheaderから再解析したtokenが必ずしも同一ではなかった。修正後はEnvoyの<code>jwt_authn</code> dynamic metadataにある検証済みpayloadをgateway内部headerへrenderし、clientが同名headerを送っても常に上書きする。payload欠損・malformed時はclaims／scopesなしとしてfail closedとなる。tokenの抽出元もBearer形式のAuthorization headerだけへ限定され、URI queryの<code>access_token</code>は受理しない。</p><p><strong>MCP method全体へroute authorization：</strong>single-backend methodはdeny時に403を返し、scope不足なら<code>WWW-Authenticate</code>へ<code>insufficient_scope</code> challengeを付ける。複数backendへfan-outするmethodは、callerに許可されていないbackendを呼び出し対象から除外する。tool名をtargetにしたruleはresourcesやpromptsには一致しないため、<code>defaultAction: Deny</code>の構成ではmethod／backendを明示的に許可するruleが必要になる。</p><p><strong>sessionとupstream pathも補強：</strong><code>aigw run</code>は未設定時に公開既知seedへfallbackせず、randomなMCP session encryption seedを0600のconfig fileへ保存し再利用するようになった。Files APIのnative IDとAzure OpenAI／Vertex AI／Bedrockのmodel名は単一path segmentとして検証・escapeされ、空文字・<code>.</code>・<code>..</code>を422で拒否する。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>roadmapからrelease cycleへの導線を追加。extension client matrixにはOpenCodeを追加し、Skillsはexperimental flag配下、Eventsはpush deliveryのみのPartialと整理した。仕様schemaや新releaseの差分ではない。</li><li><strong>AGENTS.md：</strong>前回以降の新規commitは確認できなかった。</li><li><strong>goose：</strong>前回基準時刻以降の新規commitは確認できなかった。正式releaseの追加も確認できない。</li><li><strong>agentgateway：</strong>前回以降の重要なcommit／releaseは確認できなかった。</li><li><strong>A2A：</strong>前回以降の新規commitは確認できず、protocol変更もなかった。</li><li><strong>Agent Router：</strong>JWT sourceの一本化、全forwarded methodへの認可、random session seed、Files API IDとmodel pathの検証に加え、Bedrock historyで署名付きthinking blockを保持する修正、backend priority設定、Claude／Codexを起動するCLI commandも入った。</li><li><strong>OpenSandbox：</strong>1.3.0-rc.4はcreate hot path、ResourceAware admission、HMAC由来execd認証、Credential Vaultの加算的binding、egress drop telemetryを主な更新としている。RC imageは公開対象だが、SDK／CLI packageはstable 1.3.0まで保留される。mainではcontrol characterによるaudit log injection防止、subject-admission logからsubject IDを除く修正、複数credential bindingを1回のgrouped captureで解決して再検証する変更も確認した。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Technical Committee、project proposals、Security &amp; Privacy Working Groupでは、前回基準時刻以降の新規commit、新規加入・卒業project、認定変更を確認できなかった。AAIF公式blogにも11月27日付の新規記事は検索で確認できなかった。</p><p>MCPの本日分はrelease cycleをroadmapから発見しやすくするdocumentation更新と、client implementation matrixの更新である。OpenCodeのEvents対応をPartialとしたことで、同じ「Events対応」でもpush／poll／webhookのtransport差を明記する方向が強まった。これはinteroperabilityをbooleanで管理せず、sub-capability単位でconformanceを追う必要性を示す。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>MCP gatewayのsecurity modelは、単一のtool call authorizationから、protocol全体のmethod・backend・verified identityを組み合わせる段階へ移っている。認証filter、dynamic metadata、proxy authorizationの間でidentityを再解釈すると、個々のcomponentが正しくてもend-to-endでは別tokenを認可する可能性がある。検証済みclaimsを改変不能な内部channelで引き渡す設計は、MCP以外のagent protocol gatewayにも適用できる。</p><p>OpenSandbox RC4では高速化と高密度化に加え、HMAC由来token、audit log、kernel drop telemetryが同時に進んだ。sandboxの密度を上げるほど、credential、network drop、resource admissionをsandbox単位で説明できるtelemetryが必要になる。benchmark環境も2 node ACK、CPU／memory、OverlayBD cache、CIDR、overcommit ratioまで文書化され、性能値を構成とセットで比較する方向へ進んでいる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCと本番前testでは次を追加したい。</p><ul><li>Envoyが検証するtokenとAuthorization header／query parameterに異なるtokenを置き、policyが検証済みpayloadだけを使うことを確認する。</li><li><code>defaultAction: Deny</code>でtoolsだけでなく、resources、prompts、completion、logging、notificationをmethod別に試験し、denyされたbackendへrequestが到達しないことをtraceで確認する。</li><li>session seed fileのpermission、backup対象外化、rotation時のsession失効、保存失敗時のwarningをrunbookへ入れる。</li><li>model名やfile IDへslash、query、fragment、<code>..</code>を含め、upstream path構造が変化しないことをnegative testへ固定する。</li><li>OpenSandbox RC4ではcreate latencyだけでなく、HMAC key rotation、image pull failureの可視化、egress drop counter、Credential Vault audit logの個人識別子・改行混入を確認する。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Agent RouterのJWT／method authorization修正が次のtagへ収録される時期と、既存MCPRouteのbreaking behavior。</li><li><code>defaultAction: Deny</code>利用者向けに、resources／promptsを許可するmigration exampleがrelease noteへ載るか。</li><li>OpenSandbox 1.3.0-rc.4からstable 1.3.0までの追加security fixとSDK／CLI package公開。</li><li>Credential Vault grouped resolveのcontract、同時binding数、timeout／response size上限に対するinterop test。</li><li>MCP Eventsのpush／poll／webhook別matrixと、Skills experimental実装のconformance拡大。</li><li>AAIF Technical Committee、Working Groups、project proposals、新規加入・卒業projectは本日変更なし。継続監視する。</li></ul>"
      }
    ],
    "sources": [
      [
        "Agent Router: authorize on JWT claims verified by Envoy",
        "https://github.com/theagentrouter/agent-router/commit/accdb9214f1fc6f82aebba48ac3cb1fd481e3531"
      ],
      [
        "Agent Router: apply route authorization to all forwarded MCP methods",
        "https://github.com/theagentrouter/agent-router/commit/0c6e54fc659b94a95970cc7a9244ac40c42f6535"
      ],
      [
        "Agent Router: validate backend-native file IDs",
        "https://github.com/theagentrouter/agent-router/commit/689427614c9373565abdda521e51bd6cc4d0843a"
      ],
      [
        "Agent Router: random MCP session encryption seed by default",
        "https://github.com/theagentrouter/agent-router/commit/ea53122898c074b0628d1c892a5a3ab494ae1b9f"
      ],
      [
        "Agent Router: escape model names in upstream paths",
        "https://github.com/theagentrouter/agent-router/commit/b5063c45da0777367900a8c79fb4eaa78a15cdd3"
      ],
      [
        "OpenSandbox: 1.3.0-rc.4 release notes",
        "https://github.com/opensandbox-group/OpenSandbox/commit/1438dcd0a4ad8001f92e41134caebccf92f28acc"
      ],
      [
        "OpenSandbox: pin BOM for 1.3.0-rc.4",
        "https://github.com/opensandbox-group/OpenSandbox/commit/accf2630a242baf48582dd5766e9c54913509730"
      ],
      [
        "OpenSandbox: prevent control-character log injection",
        "https://github.com/opensandbox-group/OpenSandbox/commit/71b813703c"
      ],
      [
        "OpenSandbox: grouped multi-binding credential resolution",
        "https://github.com/opensandbox-group/OpenSandbox/commit/bb60df1f96b55e4c99b38232804caefa09c976e8"
      ],
      [
        "OpenSandbox: fixed-vocabulary subject-admission logs",
        "https://github.com/opensandbox-group/OpenSandbox/commit/21cdbdf8c038066e3d4150497ffa8a9fe03904dc"
      ],
      [
        "OpenSandbox: reference ACK OverlayBD benchmark environment",
        "https://github.com/opensandbox-group/OpenSandbox/commit/00819dba8aff142b83ec0beaa674b4206d1b6c19"
      ],
      [
        "MCP: add OpenCode to extension client matrix",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/bd5bc16fb0b4eee9e0a1994ffaa1d67f213865ac"
      ],
      [
        "MCP: link roadmap to release cycle",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/c0bdba6e1e168f8e3b3198be03282c4c0065837f"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "AAIF Security & Privacy WG",
        "https://github.com/aaif/wg-security-and-privacy"
      ],
      [
        "AGENTS.md repository",
        "https://github.com/agentsmd/agents.md"
      ],
      [
        "goose repository",
        "https://github.com/aaif-goose/goose"
      ],
      [
        "agentgateway repository",
        "https://github.com/agentgateway/agentgateway"
      ],
      [
        "A2A repository",
        "https://github.com/a2aproject/A2A"
      ]
    ]
  },
  {
    "date": "2026-11-27",
    "level": "HIGH",
    "tags": [
      "Security",
      "MCP",
      "Operations",
      "A2A"
    ],
    "title": "設定読込前の処理を止め、MCP運用境界を固める",
    "summary": "Agent Routerが初期設定不整合時のfail-openとSecret誤削除を防止。MCPは半年release cycleを正式文書化した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>Agent Routerは、起動直後にconfig bundleのchecksum不一致やpart欠損がある場合でもexternal processorが<code>SERVING</code>を返し、最初のAI requestでnil configを参照してcrash-loopする問題を修正した。初回configの読込み完了まではhealth checkを<code>NOT_SERVING</code>、既知のdata-plane pathとMCP proxyを503にする。同時にMCPRoute controllerは、自身が所有しないcredential Secretを削除しないようowner確認とUID preconditionを追加した。MCP specification側ではSEP-3398に沿ったrelease cycle文書とgovernance変更がmainへ入った。</p><p><strong>分析：</strong>本日の中心は新機能ではなく、設定・所有権・変更凍結というcontrol-plane境界の明確化である。初期設定なしでtrafficを受ける挙動と、user-editableなfilter specから任意Secret名を参照できる削除経路は、障害と権限逸脱の両面で影響が大きい。いずれもmain branch上の変更であり、採用versionへの収録確認は別途必要だが、運用設計へ直結するためHIGHとした。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>Agent Routerの起動をfail-closedへ：</strong>従来はconfig bundleの再書込み中にPodが起動すると、checksum mismatchなどで初回loadに失敗してもextprocがready扱いになり、最初のrequestでcrashしてempty 500を返し得た。修正後は初回loadまでPodをrotationへ入れず、known pathはJSON 503、unknown pathは404、unsupported MCP methodは405を維持する。設定を読めないinstanceを明示的に不健康とするため、retry可能な503とreadinessでtrafficを制御できる。</p><p><strong>MCP credential Secretの所有権保護：</strong>MCPRoute controllerはbackendの既存HTTPRouteFilterに書かれたSecret名やorphan判定名をそのまま削除していた。filter specは編集可能なので、controller管理外のSecretが対象になり得た。修正は<code>IsControlledBy</code>でownerを確認し、取得後にSecretが差し替わった場合も消さないようUID preconditionを使う。これは名前一致だけでresource lifecycleを管理しない、Kubernetes controllerの基本原則をMCP credential処理へ徹底したものだ。</p><p><strong>MCP release cycleの正式化：</strong>半年ごとのspec release、8か月のplanning cycleと2か月overlap、soft freeze・hard freeze、Tier 1 SDK beta/stable deadline、critical fix手順が文書化された。次のtargetは2027年3月30日。SEPはWorking GroupだけでなくCore Maintainer groupもsponsorでき、review queueへの登録、agendaの2週間前公開、7日間投票、過半数に達しない場合のdraft差し戻しまで明記された。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>release cycle page、release manager制度、SEP review／投票規則を追加。schema自体の変更はなく、次回spec targetは2027-03-30。</li><li><strong>AGENTS.md：</strong>前回以降の新規commitは確認できなかった。</li><li><strong>goose：</strong>新modelのdaily check workflow、MCP UI client更新、Desktop UI修正とdependency更新が中心。確認範囲では新たなsecurity advisoryやstable releaseは見当たらない。</li><li><strong>agentgateway：</strong>前回以降の重要なrelease・仕様変更は確認できなかった。</li><li><strong>A2A：</strong>前回以降の新規commitは確認できず、protocol差分もなかった。</li><li><strong>Agent Router：</strong>同名resourceをnamespace単位で保持するCLI修正も入り、複数tenantで同名MCPRouteを翻訳した際に一方が欠落する問題を解消。reserved header <code>x-envoy-original-path</code>を明示設定しない修正、cost計測時にstreaming usageを必ず要求する変更も入った。</li><li><strong>OpenSandbox：</strong>FastPathのdialがclient cancellation後に失敗した場合もstale routeを無効化し、次回requestで再解決できるようにした。同一volumeを複数mountPathへ割り当てるtemplate mountを保持する修正と、fast-sandbox controllerから不要なnode RBACを外す最小権限化も確認した。roadmapは2026 Q4〜2027 H1へ更新されたが、計画でありrelease commitmentではない。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>MCPの変更は日程表の追加にとどまらず、sponsor資格、review queue、agenda公開、投票期間と成立条件、release managerの選出・交代・引継ぎ、hard freeze後の例外承認を既存governance文書へ反映した。次回release managerはDavid Soria Parra氏とDen Delimarsky氏がprimary、Luca Chang氏がsecondaryとして記載された。</p><p>AAIF Technical Committee、project proposals、Security &amp; Privacy Working Groupでは、前回以降の新規commit、新規加入・卒業project、認定変更を確認できなかった。したがって本日のgovernance signalはAAIF全体のmembership変更ではなく、MCPの仕様releaseを予測可能にする実務processの確立である。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>Agentic infrastructureは「正常時にrouteできるか」から、「設定がまだない、古い、競合した、所有者が違う時に何もしないか」へ成熟軸が移っている。Agent Routerのreadiness／503、ownerReference＋UID precondition、namespace-awareなresource identityは、その三つの失敗境界をそれぞれ扱う。OpenSandboxのstale route evictionも、cancelされたrequestの背後で完了したdial failureを次のrequestへ持ち越さない設計で同じ方向を示す。</p><p>MCPの半年cycleはimplementation側にも影響する。soft freezeまでにproposalをFinalへし、hard freeze前にTier 1 SDK betaでinterop検証するため、gatewayやagent runtimeは「latestを追う」だけでなく、spec date・SDK version・conformance resultをrelease trainとして管理する必要がある。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCと本番前確認では次を優先したい。</p><ul><li>config bundleを意図的にchecksum不一致・part欠損へし、PodがNotReadyのまま既知pathへ503、未知pathへ404を返し、復旧後だけreadyになることを確認する。</li><li>MCPRouteと同namespaceに同名またはfilterから参照可能な非owner Secretを置き、route変更・削除時にも残ることを確認する。監査logではowner UIDとdelete preconditionも追跡する。</li><li>複数namespaceへ同名MCPRouteを配置し、CLI translation後に双方のHTTPRouteが生成されることをtestへ固定する。</li><li>OpenSandboxではclient cancellation直後のdial failure、同一ConfigMapの複数subPath mount、controller ServiceAccountのnode read権限不要を回帰testへ入れる。</li><li>MCP 2027-03-30対応はsoft freeze、SDK beta、hard freezeを内部milestoneへ写し、spec／SDK／gatewayの組合せごとにinteropとrollback条件を残す。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Agent Routerの起動制御・Secret ownership修正が次のtag／patch releaseへ収録される時期とupgrade note。</li><li>MCP 2027-03-30 roadmapに掲載される正確なproposal deadline、soft freeze、Tier 1 SDK beta、hard freeze日時。</li><li>hard freeze後のcritical security／correctness／interoperability fixがCore Maintainer voteでどう運用されるか。</li><li>OpenSandboxの2026 Q4〜2027 H1 roadmapにあるauto-pause拡張、snapshot distribution、resource oversubscriptionがOSEPとreleaseへ落ちる過程。</li><li>AAIF Technical Committee、Working Groups、project proposals、新規加入・卒業projectは本日変更なし。次回も一次repositoryと公式blogを継続監視する。</li></ul>"
      }
    ],
    "sources": [
      [
        "Agent Router: do not serve before first filter config",
        "https://github.com/theagentrouter/agent-router/commit/6d867d379140b3e01515e0c69fed070d31badd84"
      ],
      [
        "Agent Router: delete only MCPRoute-owned credential Secrets",
        "https://github.com/theagentrouter/agent-router/commit/ab526350b7e738ff51df397c647056250d4a6c19"
      ],
      [
        "Agent Router: preserve same-named objects across namespaces",
        "https://github.com/theagentrouter/agent-router/commit/eee7b18d14b22728b93f971a268ae505f5658a0b"
      ],
      [
        "Agent Router: stop setting reserved original-path header",
        "https://github.com/theagentrouter/agent-router/commit/245501946f1b212d5555bf1f9956d8e2115ce38d"
      ],
      [
        "Agent Router: include streaming usage for cost calculation",
        "https://github.com/theagentrouter/agent-router/commit/1689692b9dbe44cc233b2197c53d450374068094"
      ],
      [
        "MCP: add release cycle and governance updates",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/024d5255eb4466ba4fab21e044b5ba84d6a79327"
      ],
      [
        "MCP: release cycle",
        "https://modelcontextprotocol.io/community/release-cycle"
      ],
      [
        "MCP: SEP-3398 Release Cycle Updates",
        "https://modelcontextprotocol.io/seps/3398-release-cycle-updates"
      ],
      [
        "OpenSandbox: evict failed FastPath routes after cancellation",
        "https://github.com/opensandbox-group/OpenSandbox/commit/13d64b7c61404d64c6b1a371bb8e4e8b74b5d07e"
      ],
      [
        "OpenSandbox: keep template mounts sharing a volume",
        "https://github.com/opensandbox-group/OpenSandbox/commit/6e3ec2a9a2ca592a42a299fbadc93d1741016289"
      ],
      [
        "OpenSandbox: drop node RBAC from fast-sandbox controller",
        "https://github.com/opensandbox-group/OpenSandbox/commit/0e7d255d49f9a126719a73bd8b8e02752fb825c2"
      ],
      [
        "OpenSandbox: roadmap 2026 Q4–2027 H1",
        "https://github.com/opensandbox-group/OpenSandbox/commit/48aec1eea827607113c06e9c65eefbfb2e78765f"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "AAIF Security & Privacy WG",
        "https://github.com/aaif/wg-security-and-privacy"
      ],
      [
        "AGENTS.md repository",
        "https://github.com/agentsmd/agents.md"
      ],
      [
        "goose repository",
        "https://github.com/aaif-goose/goose"
      ],
      [
        "agentgateway repository",
        "https://github.com/agentgateway/agentgateway"
      ],
      [
        "A2A repository",
        "https://github.com/a2aproject/A2A"
      ]
    ]
  },
  {
    "date": "2026-11-26",
    "level": "HIGH",
    "tags": [
      "Security",
      "MCP",
      "Operations",
      "A2A"
    ],
    "title": "Modern MCPを全経路へ、redirect時のtoken漏えいを封じる",
    "summary": "Agent RouterがMCP 2026-07-28の主要APIを接続。OpenSandboxとgooseは資格情報・承認状態の再利用を防いだ。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>Agent RouterはMCP 2026-07-28のclient era判定を共通POST入口へ接続し、modern／legacy経路を分離した。OpenSandboxはJavaScript・Kotlin・Python SDKで、cross-origin redirect時に<code>X-EXECD-ACCESS-TOKEN</code>がredirect先へ再送される問題を修正した。gooseはimportしたsessionからtool approval状態を除去し、sessionを開くだけで過去のtool callが実行可能にならないよう変更した。</p><p><strong>分析：</strong>3件はいずれも、protocol更新・redirect・session importという「境界を越える瞬間」に古い権限や資格情報を持ち越さないための修正である。資格情報漏えいとtool再実行に直結するためHIGHとした。ただし、いずれもmain branch上の変更を含み、利用中versionへの収録確認が必要である。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>Agent Router：</strong><code>Mcp-Protocol-Version</code>、<code>Mcp-Method</code>、<code>_meta</code>からclient eraを判定し、modern-only要件を検証する。modern経路では<code>tools/call</code>、<code>resources/read</code>、<code>prompts/get</code>、<code>completion/complete</code>、<code>subscriptions/listen</code>をsingle-target routingへ接続した。名前／URIのnamespace化、selector・認可確認、response URI書換え、metrics・tracingまでE2E testを追加している。legacyの<code>initialize</code>や<code>ping</code>をmodern経路で拒否し、<code>server/discover</code>をlegacy経路で拒否するため、曖昧なfallbackより明示的な世代分離へ進んだ。</p><p><strong>OpenSandbox：</strong>endpoint resolutionで得たexecd access tokenを3 SDKがdata-plane requestへ付けたまま、別originへのredirectにも再送していた。修正後はscheme・host・portのいずれかが変わるredirectでtokenを除去し、same-originでは維持する。C#とGoは既に除去済みだった。攻撃者がredirect先を制御できる構成では資格情報流出につながるため、SDK versionとredirect許可先の棚卸しが必要である。</p><p><strong>goose：</strong>import sessionのtool approval／executable stateを破棄し、local extensionと現在のgoose modeを再適用する。recipe retry・recipe values・container ID・provider session IDも持ち越さない。import fileを実行権限付きsnapshotではなく、会話履歴として扱う方向が明確になった。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>前回以降、仕様requirement・releaseの新たな重要差分は確認できなかった。</li><li><strong>AGENTS.md：</strong>新規commitは確認できなかった。</li><li><strong>goose：</strong>workspace versionを1.61.0へbumpしたが、確認時点でstable release pageの最新は1.60.2であり、1.61.0はcanary provenanceを確認した段階。cookie crateを0.18.3へ上げ、RUSTSEC-2026-0594へ対応した。Desktopからdotenv読込みも除去し、repository由来の<code>.env</code>がapplication設定へ混入する経路を閉じた。</li><li><strong>agentgateway：</strong>前回以降の新たな重要commitは確認できなかった。</li><li><strong>A2A：</strong>documentationのGitHub Actions公開と外部repository mount対応、Homebrew trust説明の追加が中心で、protocol変更はなかった。</li><li><strong>Agent Router：</strong>modern MCPに加え、Anthropic SSEのCRLF区切りを処理できず全streamをbufferして失敗する問題を修正。remote parentを新root spanのlinkへ変換するopt-inも追加し、LLM costの二重計上を避けられるようにした。</li><li><strong>OpenSandbox：</strong>image pull失敗中のPending sandboxへ<code>IMAGE_PULL_FAILING</code>とkubelet messageを表示し、起動停滞を観測可能にした。fast-sandbox無効時に関連RBACをrenderしないchart修正も入った。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIF Technical Committee、project proposals、Security &amp; Privacy WG、MCP Working／Interest Groupsについて、前回レポート以降の新しいcharter、project加入・卒業、正式なgovernance決定は確認できなかった。MCP 2026-07-28実装がgatewayのdata planeへ入り始めたことは重要だが、これはAgent Routerの実装進展であり、AAIF全体の標準変更ではない。</p><p><strong>分析：</strong>今後はmodern／legacyを単にversion stringで分類するだけでなく、method、header、capability、fallbackの許容範囲を適合testとして共有できるかがinteroperabilityの焦点になる。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>事実：</strong>protocol era、HTTP origin、session provenanceという3種類の境界で、持ち越してよい状態と破棄すべき状態が実装へ明記された。</p><p><strong>分析：</strong>Agent基盤では「同じsession」「同じendpoint」「同じtrace」に見えても、背後のauthorityが同じとは限らない。modern MCPへの移行時はmethod setと認可を再判定し、redirect時はorigin変更でtokenを落とし、import時はapprovalやprovider sessionを再利用しない、という再束縛が共通原則になりつつある。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ol><li><strong>MCP世代test：</strong>modern headerとlegacy methodの混在、unsupported version、missing <code>_meta</code>、namespace違反をnegative testへ入れる。</li><li><strong>redirect test：</strong>hostだけでなくscheme・port変更、複数hop、same-origin復帰を含め、各SDKでexecd tokenが外部originへ出ないことをpacket／mock serverで検証する。</li><li><strong>session import：</strong>approval、executable flag、container／provider session ID、secret-bearing recipe valueが消えることをfixtureで確認する。import後の最初のtool callは再承認を必須にする。</li><li><strong>release判定：</strong>mainのversion bumpやcanary attestationをstable releaseと扱わず、tag、release notes、artifact digest、SBOMをdeployment基準線へ記録する。</li><li><strong>observability：</strong>SSE parserはLF／CRLF／mixed separatorと1-byte分割をtestし、Pending sandboxではreasonとkubelet messageをalertへ含める。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Agent RouterのMCP 2026-07-28実装を含む正式releaseと、multi-target／subscriptionの残差。</li><li>OpenSandboxのtoken redirect修正を収録するrelease、他のcustom headerや全SDKでの回帰test。</li><li>goose 1.61.0 stable releaseの有無、import session安全化とRUSTSEC修正のartifact収録。</li><li>modern／legacy MCPのconformance suiteやgateway間共通testへの展開。</li><li>AAIF TC・project proposals・WGでの新規決定。AGENTS.md、agentgateway、A2Aのprotocol更新。</li></ul>"
      }
    ],
    "sources": [
      [
        "Agent Router: modern MCP 2026-07-28 APIs and era routing",
        "https://github.com/theagentrouter/agent-router/commit/e90a4cd8e5a9d9d18133bea0f7982d2b272a04c2"
      ],
      [
        "OpenSandbox: strip X-EXECD-ACCESS-TOKEN on cross-origin redirects",
        "https://github.com/opensandbox-group/OpenSandbox/commit/ab0c94e3a17e88004f5aa3752cbb0c3f40b686ab"
      ],
      [
        "goose: remove approval and runtime state from imported sessions",
        "https://github.com/aaif-goose/goose/commit/fe5dd1583f795bf5a72e03009bdc87be3d12cd94"
      ],
      [
        "goose: remove desktop dotenv loading",
        "https://github.com/aaif-goose/goose/commit/8256b9ac9ffae7d19ef1db1f57e37f84c44915bd"
      ],
      [
        "goose: fix RUSTSEC-2026-0594",
        "https://github.com/aaif-goose/goose/commit/820b4e53d1abe568bff02693ee68a0f6f8a471be"
      ],
      [
        "goose: version bump to 1.61.0",
        "https://github.com/aaif-goose/goose/commit/1551ae802eac62b75dd6cb2431f7fb03b03ae945"
      ],
      [
        "goose releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "Agent Router: Anthropic SSE CRLF handling",
        "https://github.com/theagentrouter/agent-router/commit/e33907d46ead3d099caed2b68658351e58325987"
      ],
      [
        "Agent Router: remote parent as span link",
        "https://github.com/theagentrouter/agent-router/commit/7a7fc0a729703977ca5198627aa756804c2c0d76"
      ],
      [
        "OpenSandbox: report image pull failures while Pending",
        "https://github.com/opensandbox-group/OpenSandbox/commit/5c42221498ffe1d5331a9dfa66f17208326421a9"
      ],
      [
        "OpenSandbox: fast-sandbox RBAC chart ownership",
        "https://github.com/opensandbox-group/OpenSandbox/commit/94b3dc0b84134ba39a951004c0aa8bbbbad2fb48"
      ],
      [
        "A2A: publish documentation with GitHub Actions",
        "https://github.com/a2aproject/A2A/commit/6ed0dcc2790bfd46983e723bfda61d53b5312b22"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "AAIF Security & Privacy WG",
        "https://github.com/aaif/wg-security-and-privacy"
      ],
      [
        "MCP specification repository",
        "https://github.com/modelcontextprotocol/modelcontextprotocol"
      ],
      [
        "AGENTS.md repository",
        "https://github.com/agentsmd/agents.md"
      ],
      [
        "agentgateway repository",
        "https://github.com/agentgateway/agentgateway"
      ]
    ]
  },
  {
    "date": "2026-11-25",
    "level": "MEDIUM",
    "tags": [
      "MCP",
      "Security",
      "Operations",
      "A2A"
    ],
    "title": "長寿命MCP sessionへ最新policyを再適用",
    "summary": "agentgatewayは既存sessionを現行policyで再構築。Agent Routerはstatus世代を明示し、OpenSandboxはOAuth 2.1案を公開。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>agentgatewayは、既存MCP sessionの各requestでtarget・client・policyを現在のrequestから再構築し、stdio process、SSE stream、upstream session ID、pinned endpointだけを接続状態として保持するよう変更した。Agent Routerは6種類のresourceのAccepted／NotAccepted conditionへ<code>observedGeneration</code>を設定した。OpenSandboxはMCP serverをOAuth 2.1 Resource Serverとして動かすOSEP-0035を草案化した。</p><p><strong>分析：</strong>今日の更新は新機能の数よりも、長寿命Agent基盤で「いま適用されているpolicy」と「statusが説明するspec」を監査可能にする方向が明確である。release済み仕様ではなくmain branch上の実装・draftを含むため、評価はMEDIUMとした。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>agentgateway：</strong>従来はsession作成時のtargetやpolicyが長く残り得たが、今回の変更で既存sessionにも最新の認証・routing・policyをrequest単位で適用できる。接続そのものは維持するため、設定追随とstream継続を両立する設計である。さらにrealtime LLM guardrailのbuffer limit遵守、route／policy参照に対するReferenceGrant確認の拡張、過去messageのないxDS NACKへの防御も入った。</p><p><strong>Agent Router：</strong><code>observedGeneration</code>欠落により、利用者はstatusがどのspec世代を評価した結果か判別できなかった。AIGatewayRoute、AIServiceBackend、BackendSecurityPolicy、MCPRoute、GatewayConfig、QuotaPolicyで修正され、GitOps controllerや監視が「最新specはまだ未reconcile」を正しく検知しやすくなった。</p><p><strong>OpenSandbox：</strong>OAuth案は外部Authorization Server、RFC 9728 metadata、JWT／JWKS検証、RFC 8707のresource／audience、scopeを前提とし、部分設定・metadata取得不能・不正tokenではfail closedとする。client tokenをsandbox lifecycle serverへ転送せず、既存API keyと分離する。一方、初期段階ではper-user sandbox ownership、RBAC、opaque token introspection、per-tool scopeを対象外と明記している。まだdraftであり、実装済み機能として扱うべきではない。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>Claude webとClaude Code 2.1.331以降がSkills over MCPのpublic beta対応としてclient matrixへ追加された。別commitの仕様修正はlink、OAuth draft参照、elicitation／sampling説明、互換表の訂正で、requirement変更なしと明記されている。</li><li><strong>goose：</strong>UIのtransitive dependencyであるyaml、brace-expansion、js-yaml、picomatchへoverrideを追加した。TTFTは最初のtextだけでなくthinkingまたはtool call開始でも終了するよう修正され、ACPのprovider inventory refreshは完了を待つようになった。いずれもmain branch上の変更で、release反映は別途確認が必要。</li><li><strong>agentgateway：</strong>上記session再構築に加え、Anthropic token countのBedrock／Vertex分類、Gemini streamGenerateContent、OpenAPI事前parse、health reportingなど運用経路の修正が続いた。</li><li><strong>A2A：</strong>公式documentationへRust SDKページが追加され、a2a-rsのdocumentation、docs.rs、sourceへの導線が整った。protocol変更ではない。</li><li><strong>AGENTS.md：</strong>前回以降に重要な仕様変更は確認できなかった。</li><li><strong>Agent Router：</strong>status conditionの世代整合性修正が中心で、新releaseは確認できなかった。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>MCPのAuthorizationおよびFinancial Services Interest Group charterは、SEP sponsorshipを各IG独自のcore-maintainer前提から、SEP guidelinesのWorking Group優先processへ合わせた。提案の最終acceptance権限はMaintainers／Core Maintainersに残り、protocol requirementの変更ではない。</p><p>AAIF Security &amp; Privacy WGの11月24日会合では、WG間の境界を一覧化しownerを割り当てる案、taxonomyでのagent／model用語、標準間mapping、Agentic Commerce gap document、全WG／project横断calendarが議論された。いずれも議事・提案段階であり、TC決定や正式な組織変更としては扱えない。AAIF Technical Committee、project proposal、新規加入・卒業projectには前回以降の確定更新を確認できなかった。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>事実：</strong>複数projectで、長時間維持されるsession／controller status／credential境界の鮮度と帰属が修正対象になった。</p><p><strong>分析：</strong>Agent基盤の信頼性は単発requestの成功率だけでなく、(1) policy変更が既存sessionへいつ反映されるか、(2) statusがどのdesired stateを説明するか、(3) user tokenがどこまで伝播するか、という時間軸と境界の管理へ移っている。A2A Rust SDK導線やSkills over MCPの拡大はclient多様化を進めるため、この3点をprotocol横断で測る必要性が増す。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ol><li><strong>session freshness：</strong>policy version、route generation、credential subjectをrequest logへ記録し、設定変更後も既存MCP sessionで新policyが効くことをPoCする。</li><li><strong>reconcile freshness：</strong>Kubernetes conditionはstatus値だけでなく<code>metadata.generation == condition.observedGeneration</code>をalert条件に含める。</li><li><strong>OAuth境界：</strong>Authorization Server停止、JWKS rotation、wrong audience、duplicate Authorization header、insufficient scopeをfail-closed testに含める。sandbox API keyとend-user tokenを同じsecret経路へ載せない。</li><li><strong>性能指標：</strong>TTFTはtext-onlyで測らず、thinking／tool call開始を含む共通定義を採用し、agentごとの差をなくす。</li><li><strong>supply chain：</strong>dependency overrideの存在だけで完了とせず、lockfile、SBOM、release artifactへ修正版が入ったことを確認する。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>agentgatewayのsession再構築が次のreleaseへ入る時期と、既存sessionでのpolicy／latency回帰。</li><li>OpenSandbox OSEP-0035のreview結果、per-user ownership／RBACの後続proposal、JWKS cacheとrotationの実装。</li><li>MCP Skills over MCP betaの対応client拡大と、Authorization／Financial Services IGからWGへ上がるSEP。</li><li>Security &amp; Privacy WGのseam ownership、Agentic Commerce gap document、横断calendarが正式deliverableになるか。</li><li>gooseのdependency overrideがrelease artifactへ反映されるか。</li><li>A2A Rust SDKの互換性testおよびAgent RouterのobservedGeneration修正を含むrelease。</li></ul>"
      }
    ],
    "sources": [
      [
        "agentgateway: rebuild session upstreams on each request",
        "https://github.com/agentgateway/agentgateway/commit/5e2e8da4731f0d8ab72406a29cc56fe9340a39f7"
      ],
      [
        "agentgateway: realtime guardrail buffer limits",
        "https://github.com/agentgateway/agentgateway/commit/7ba4923bb6c11524d908466321a349eebc799944"
      ],
      [
        "agentgateway: ReferenceGrant checks",
        "https://github.com/agentgateway/agentgateway/commit/971909e32fb08ee22a7bd8be4c1d8e5149c33614"
      ],
      [
        "Agent Router: observedGeneration on status conditions",
        "https://github.com/theagentrouter/agent-router/commit/8019fa2fe9f14a1e59874c59e557ee82fabffcce"
      ],
      [
        "OpenSandbox OSEP-0035: OAuth 2.1 Resource Server support",
        "https://github.com/opensandbox-group/OpenSandbox/commit/2f025f9330c5737dfad96c2496d92dd7c68b1aa9"
      ],
      [
        "MCP client matrix: Claude Skills over MCP",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/3c8eb0c4e70b0b3af6471fc0cf3419c7098fdf39"
      ],
      [
        "MCP specification corrections, no requirement changes",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/2bbace557bbf2cb5d03d6f9b48905415cd7607b0"
      ],
      [
        "MCP IG charters: SEP sponsorship alignment",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/b878313e34638206d13ddd9df57501567fac58fc"
      ],
      [
        "goose: vulnerable UI dependency overrides",
        "https://github.com/aaif-goose/goose/commit/02acced1e332824cba1ce1aa0e4cd0fcc29c0b55"
      ],
      [
        "goose: TTFT for text, thinking or tool call",
        "https://github.com/aaif-goose/goose/commit/c2e9d41adf3f5f6fd537709eca61f7fb118672c4"
      ],
      [
        "goose: ACP inventory refresh",
        "https://github.com/aaif-goose/goose/commit/03a343f9fe309a2c2cfe63a5561cbfe9ab38762e"
      ],
      [
        "A2A: Rust SDK documentation page",
        "https://github.com/a2aproject/A2A/commit/80e4d59e98797fa101cb39506f967cfe4136d528"
      ],
      [
        "AAIF Security & Privacy WG meeting notes, 2026-11-24",
        "https://github.com/aaif/wg-security-and-privacy/commit/753c03bf04b76f3966c5d723a6a29674a4b202c4"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "AGENTS.md repository",
        "https://github.com/agentsmd/agents.md"
      ]
    ]
  },
  {
    "date": "2026-11-24",
    "level": "MEDIUM",
    "tags": [
      "Operations",
      "MCP",
      "Security",
      "A2A"
    ],
    "title": "Exit 0を疑い、MCP境界を分割・検証する",
    "summary": "MCP Core Primitives WGが始動。agentgatewayは複数endpointとSSE耐障害性を強化し、OpenSandboxは1.3.0-rc.3を公開。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>MCPはCore Primitives Working Groupのcharterを公開し、tool resultのshape・stability・audienceを現在の主要課題として明文化した。agentgatewayはstandalone構成で複数MCP endpointを提供できるようにし、SSE decoderも自前実装へ置換した。OpenSandboxは1.3.0-rc.3を準備し、egress forward mode、FastPath caller authentication、全SDKの不完全stream検出などをrelease候補へまとめた。AAIF公式ブログは、長期Agent運用ではexit code 0と業務成果を分けて記録すべきだと報告した。</p><p><strong>分析：</strong>本日の共通点は、Agentの「正常」をprocess終了、単一endpoint、単一result schemaだけで判断しないことにある。実行結果の意味、通信境界、stream完全性、実際のside effectを別々に観測・検証する設計へ進んでいる。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>MCP Core Primitives WGがtool resultの契約を正式な検討対象へ</h3><p>新charterは、<code>content</code>、<code>structuredContent</code>、<code>outputSchema</code>、annotationの間でformatとaudienceの責務が混在し、仕様・extension・host文書に一貫しない指針があると整理した。現在の作業項目は、result shape、同じtool結果型のidentityとbreaking change判定を含むstability、model・programmatic code・MCP App・userへ何を渡すかというaudienceである。progressive discoveryは別WGの担当とし、Core Primitives WGのscopeから除外した。</p><p>これは新しいprotocol revisionではなく、今後のSEPと仕様変更を作るための責任境界である。運用側は、tool名とinputだけでなく、result type/version、利用対象、schema変更の互換性を契約試験へ入れる準備が必要になる。</p><h3>agentgatewayが一つのlistenerで複数MCP endpointを分離</h3><p>standalone modeへ<code>mcp.endpoints</code>が追加され、<code>/mcp</code>、<code>/sales/mcp</code>のようにpathごとにtarget、stateful mode、CORS、JWT、MCP authorizationを分けられる。共通policyを継承しつつ、endpoint policyは同種policyを置換し、authorization ruleは共通ruleと合成する。endpoint pathはUI、LLM、<code>/.well-known</code>等との重複を拒否する。</p><p>同時にSSE decoderを保守停止した外部crateから置換し、read境界を跨ぐCRLF、bare CR、oversized event後の継続を扱えるようにした。passthroughは大きすぎるeventをskipして後続を転送し、変換経路はfailする。未知のOpenAPI operationId欠落やcookie parameterも、client初回接続時ではなくlocal config load時に拒否する。</p><h3>OpenSandbox 1.3.0-rc.3と「exit 0では足りない」運用モデル</h3><p>rc.3はDocker/Kubernetes非pool runtime向けegress forward mode、RootfsOnly restore時のCPU/Memory override、任意有効化のFastPath caller auth、snapshot recoveryの全件pagination、foreground SSEがterminal eventなしでEOFになった場合の全5 SDK共通failure化を含む。これはrelease candidateで、imageは公開するがSDK/CLI packageは1.3.0 stableまで保留される。</p><p>AAIF公式の運用記事は、exit codeと<code>progress/no_progress</code>を分離し、model、token、cost、success criteria、成果物へ付けるrun IDをrun journalへ記録する方式を説明した。reporter障害はjobを止めずdisk spoolへ退避し、side effect確認後にだけcursorを進める。これは仕様変更ではなく実運用事例だが、Agentic OpsのSLO設計に直接使える一次情報である。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>Core Primitives WG charterを追加。VS Code GitHub CopilotもSkills over MCP対応clientとしてmatrixへ追加された。core specification revisionの更新ではない。</li><li><strong>AGENTS.md：</strong>前回以降のcommit・release変更なし。</li><li><strong>goose：</strong>external backend接続時、client-local pathをremote側が読めない非画像attachmentをUIで拒否し、画像だけを許可する修正をmainへ追加。依存更新を除く重要差分として扱う。stable v1.60.2には未収録。</li><li><strong>agentgateway：</strong>複数MCP endpoint、SSE decoder、local OpenAPI validation、delegated providerとendpointのhealth分離をmainへ追加。provider selection失敗時にbackup priorityへfailoverできるようhealth判定を分離した。stable v1.7.0には未収録。</li><li><strong>A2A：</strong>前回以降の仕様・release差分なし。latest stableはv1.0.1。</li><li><strong>Agent Router：</strong>前回以降の新commit・releaseなし。latest stableはv1.3.0。</li><li><strong>OpenSandbox：</strong>1.3.0-rc.3を準備。rc.2からのupgrade対象だが、production stableとしては扱わない。latest stableは1.2.1。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>MCP Core Primitives WGはGoogleとAnthropicのlead、週次60分のworking session、専用repositoryとDiscord channel、WG consensusからCore Maintainer approvalへ進むdecision rightsをcharterに記載した。active workのうちresult shapeはproblem statement approved、stabilityはfeedback募集、audienceは担当・日程未確定である。</p><p>AAIF Technical Committeeとproject-proposals repositoryには前回以降のcommitがなく、新規加入、卒業、stage変更、certificationの公式決定も確認されなかった。OpenSandboxのFastPath caller authはrc.3へ任意機能として入ったが、既定では無効であり、TLS、ServiceAccount TokenRequest、audience、namespace/RPC authorizationを揃えて初めて有効になる。</p><p><strong>分析：</strong>標準化の焦点はAPI項目の追加だけでなく、結果型のidentity、audience、compatibilityを誰が決めるかへ移っている。MCP toolをgatewayで複数tenantへ公開する場合、WGのresult契約とgatewayのendpoint policyを同じconformance testで追跡するとよい。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>Outcome-aware observability：</strong>process exitと業務成果を分け、<code>progress</code>、criteria、cost、run IDを記録する。greenなexit 0が連続してもproduction entryがno_progressならalert対象にする。</p><p><strong>Policy boundary per endpoint：</strong>一つのMCP gatewayに複数pathを置き、target・state・auth・CORSを分離する。共有policyとendpoint policyのmerge/replace規則がconfiguration contractになる。</p><p><strong>Stream completeness：</strong>SSEのline ending、read split、oversized event、EOF前terminal eventを明示的に扱う。途中まで得たoutputをsuccessへ変換しないことが、Agentの監査性を支える。</p><p><strong>Fail early：</strong>OpenAPI schema、local path attachment、provider/endpoint healthを実行後ではなくconfig load・UI入力・selection段階で検出し、修復可能な場所へerrorを返す。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ul><li>各scheduled Agentにexpected outcomeとrequired criteriaを宣言し、exit codeとは別に<code>progress</code>、<code>no_progress</code>、<code>findings</code>を記録する。非zeroを意図的に使うjobはfailureと区別する。</li><li>side effectが外部systemに受理された後だけcursor/checkpointを進める。重複と欠落のどちらを優先回避するかをrunbookに明記する。</li><li>agentgatewayの複数endpoint PoCでは、path重複、共通と個別authorizationの合成、CORS置換、stateful override、UIからのendpoint選択をtestする。</li><li>SSE test corpusへLF/CR/CRLF、delimiter分割、oversized event後の正常event、terminal eventなしEOF、slow consumerを追加する。</li><li>OpenSandbox rc.3はcanary namespaceで試し、egress forward modeのUDP/IPv6 fail-closed、ServiceAccount token refresh、TLS CA rotation、全SDKのincomplete stream failureを確認する。</li><li>external goose backendではPDF等のlocal file pathをpromptへ埋め込まず、upload可能な共有storageまたは明示的なfile transfer経路を用意する。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Core Primitives WGのresult shape/stability/audience problem statementとSEP番号、March specへの収録可否。</li><li>agentgatewayの複数MCP endpoint・SSE decoder・health分離を含む次期release。</li><li>OpenSandbox 1.3.0 stableの公開、rc.3との差分、SDK/CLI package出荷。</li><li>AAIF Observability & Traceability WGがrun outcome、criteria、cost、expected scheduleを共通語彙へ落とすか。</li><li>goose external backendにおける非画像file transferの正式な代替経路。</li><li>AGENTS.md、A2A、Agent Router、AAIF TC/project proposals。現時点で新しい公式差分なし。</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP Core Primitives Working Group charter",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/b0be8f0f2481be8d5ea5294cf3fa57cd03cedc48"
      ],
      [
        "MCP client matrix: VS Code Skills over MCP",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/1c5f400671ba9ac6d558de907b815be4d2c37548"
      ],
      [
        "agentgateway multiple MCP endpoints",
        "https://github.com/agentgateway/agentgateway/commit/a2d4d388c9dd97563ddea768effdd0112f2e219a"
      ],
      [
        "agentgateway in-tree SSE decoder",
        "https://github.com/agentgateway/agentgateway/commit/c14430eb32ec08291ac6ae1578e3ae3a15a8e4d7"
      ],
      [
        "agentgateway delegated provider health",
        "https://github.com/agentgateway/agentgateway/commit/96a967c90e6b8da6f8ce4ede19749d44ba88c735"
      ],
      [
        "agentgateway OpenAPI validation at config load",
        "https://github.com/agentgateway/agentgateway/commit/72aea7570d4c56c164c7d2e9b3da7a0f6a546e4e"
      ],
      [
        "goose external backend attachment validation",
        "https://github.com/aaif-goose/goose/commit/059fee25f13fa92be561a7d42cdd04ececef5a98"
      ],
      [
        "OpenSandbox 1.3.0-rc.3 release notes",
        "https://github.com/opensandbox-group/OpenSandbox/commit/d1d4dc6800d955a33c259dcb0f6ed48a5aa0f5ce"
      ],
      [
        "OpenSandbox Fast Sandbox System Authentication guide",
        "https://github.com/opensandbox-group/OpenSandbox/commit/c79fd036a5d863fe0048bef2ef97289fa7fc6a39"
      ],
      [
        "AAIF: Exit 0 is not success",
        "https://aaif.io/blog/exit-0-is-not-success-monitoring-a-fleet-of-long-running-agents"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "Agent Router v1.3.0 release notes",
        "https://theagentrouter.ai/release-notes/"
      ]
    ]
  },
  {
    "date": "2026-11-23",
    "level": "MEDIUM",
    "tags": [
      "Operations",
      "Security",
      "MCP",
      "A2A"
    ],
    "title": "無限待機と欠落成功を止め、Sandbox境界を可観測に",
    "summary": "gooseはOAuth停止を有限化。OpenSandboxは出力欠落、callback例外、Pool再作成時の旧予約混入を修正した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>gooseはDatabricks OAuthのdiscovery・refresh・authorization-code exchangeへ接続10秒、request 30秒のtimeoutを追加した。OpenSandboxはslow consumerでJupyter出力末尾を失いながら成功終了する問題、Kotlin SDKがexecution handler例外をlogだけにして処理継続する問題、同名Pool再作成後に旧UIDの予約が混入する問題をmainで修正した。</p><p><strong>分析：</strong>本日の共通点は、Agent実行を止めるlock、stream、callback、controller reservationを「内部実装」として隠さず、停止・欠落・所有権不整合をcallerとoperatorが判定できる形へ戻すことにある。正式releaseの更新はないが、長時間稼働するAgentic Ops基盤では重要な信頼性差分である。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>gooseがOAuth停止によるprocess全体のhangを有限化</h3><p>Databricks providerではOAuth処理中に<code>OAUTH_MUTEX</code>を保持し、各model requestもtoken参照のため同じlockを取得する。従来はdiscoveryやtoken endpointが応答しないとlockが永久に解放されず、process内の全model callがerrorなしで停止し得た。修正後は接続10秒・request 30秒で失敗し、lockを解放してcallerへerrorを返す。interactive browser loginの60秒待ちは別経路で残るため、headless環境でexpired tokenからbrowser flowへfallbackする場合は最大待ち時間とerror分類を引き続き確認する必要がある。</p><h3>OpenSandboxが「成功だが出力欠落」を修正</h3><p>Jupyter実行ではresult channelが10件で詰まり、SSE clientや<code>on_stdout</code> hookが遅いと、送信中の出力をactivityとして数える前にreply deadlineが発火した。従来は15行中11行だけを返し、残りを捨ててもsuccess terminalを送る再現例があった。修正はin-flight送信数とdelivery countを追跡し、consumerへの送信が進行中ならdeadline終了を待つ。LLMの回答本文、監査log、command outputの末尾が欠けるのに成功扱いされる事故を防ぐ。</p><h3>実行callbackの例外とPool所有権をcallerへ返す</h3><p>Kotlin SDKはcommand、command-session、code runのhandler例外をSSE loop内で捕捉してlogだけ残し、後続eventを処理して正常returnしていた。修正後は既存のexception converterへ到達し、original causeを保持した<code>SandboxException</code>としてcallを失敗させる。recoverable errorを継続したい場合はhandler内で明示的に処理する必要があり、挙動変更として注意が必要である。</p><p>Kubernetes Pool allocatorはreservationをnamespaceとPool名で保持していたため、Pool削除後に同名で再作成すると、旧controller UIDのPod予約が新Poolのscale・status計算へ混入し得た。修正はcandidate外reservationのPod controller UIDを確認し、foreign reservationをschedule結果とmemoryから除去する。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>extension client matrixへArchestra.AIのSkills対応と、mcp-useのApps・Skills対応を追加。仕様revisionやInspectorの新releaseではなく、相互運用性の実装evidence更新である。</li><li><strong>AGENTS.md：</strong>公式repositoryに前回以降のcommit・release変更なし。</li><li><strong>goose：</strong>Databricks OAuth HTTP timeoutをmainへ追加。最新stableはv1.60.2で、この修正は未収録。</li><li><strong>agentgateway：</strong>最新stableはv1.7.0。前回以降の新commit・releaseなし。</li><li><strong>A2A：</strong>最新stableはv1.0.1。specification・releaseに新しい実質変更なし。</li><li><strong>Agent Router：</strong>最新stableはv1.3.0。前回以降の新commit・releaseなし。</li><li><strong>OpenSandbox：</strong>最新stableは1.2.1。mainでslow consumer時の出力保持、Kotlin handler例外伝播、Pool UID分離、Classic DNS lease所有権、HTTP/2/3 cookie分割のcredential resolver統合、OTLP gRPC metrics exportを追加した。release収録済みとは扱わない。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Technical Committee、project proposals、新規加入・卒業project、stage変更、認定に前回以降の公式差分はない。OpenSandboxではOSEP-0034としてFastPath caller authenticationの設計提案がmainへ統合されたが、runtime実装ではない。</p><p>OSEP-0034はKubernetes発行の短期ServiceAccount tokenを使い、in-cluster・external server・ingress gatewayからの全business RPCを常時認証する案である。audienceとcaller identityを分離し、local JWT verification、automatic refresh、namespace/RPC authorization、fail-closedを要求する。一方、external kubeconfigとTLS certificateのlife cycleは別途残り、Helmのreference TLS統合もdesign review中である。</p><p><strong>分析：</strong>MCP client matrixの更新とFastPath認証提案は、標準やAPIの存在だけでなく「どのclientが何を実装し、どのcaller identityで呼べるか」を機械的に確認する方向を示す。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>Bounded blocking：</strong>OAuth lockやstream deadlineのような共有資源は、timeoutを付けるだけでなく、待機中に何をlockし、誰が連鎖停止するかを可視化する必要がある。</p><p><strong>Lossless failure propagation：</strong>callback例外、stream末尾、DNS lease、credential headerを途中層が再解釈して成功へ変換しない設計が進む。OpenSandboxはHTTP/2/3で分割されたCookieだけをwire orderで結合し、その他の重複headerや上限超過は従来どおりfail closedとした。</p><p><strong>Observability transportの選択肢：</strong>execd、egress、ingress、node-agentがOTLP metricsをHTTP/protobufに加えgRPC Collectorへ送れるようになった。既定はHTTPのままで、protocol環境変数とport 4317/4318の整合が必要である。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ul><li>OAuth endpointをaccept後無応答にし、30秒前後でerrorとなり、同processの別model callが永久待機しないことを確認する。expired tokenかつheadlessの場合のbrowser fallbackも別testにする。</li><li>10件を超えるstdoutを出すsandbox jobでconsumerを意図的に遅らせ、全出力とsuccess terminalの順序、disconnect時のcancelを検査する。</li><li>Kotlin handlerから例外を投げ、command・session・codeの全経路でoriginal cause付きfailureとなるか確認する。継続可能なhandlerは内部で例外を処理する。</li><li>Poolを削除・同名再作成し、旧UIDのPod reservationが新Poolのcapacityへ数えられず、旧BatchSandbox削除でも旧Podを誤操作しないことを確認する。</li><li>同一IPを共有する複数DNS名に異なるTTLを与え、短いleaseやpolicy更新が長い有効leaseを切らないことを確認する。</li><li>OTLP gRPCを有効化する場合はCollector TLS、header、resource attribute、shutdown時flushとHTTP fallbackを比較する。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>goose OAuth timeout修正の次期release収録と、headless browser fallbackのerror handling。</li><li>OpenSandboxのstream・Kotlin SDK・Pool UID・DNS lease・OTLP gRPC修正を含む次期stable release。</li><li>OSEP-0034のruntime実装、Helm TLS統合、token audienceとnamespace authorizationのe2e test。</li><li>MCP Apps/Skills client matrixの実装増加と、同一clientでのextension version・capability差。</li><li>agentgateway、A2A、Agent Router、AGENTS.mdの次期差分。現時点で新規変更なし。</li><li>AAIF TC/WG、project proposal、新規project・stage変更・certification。現時点で追加なし。</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP extension client matrix: Archestra.AI and mcp-use",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/862397cec702e8f828713071da501cf56158e8fc"
      ],
      [
        "goose Databricks OAuth request timeouts",
        "https://github.com/aaif-goose/goose/commit/fd3803e2af915079ad7d81f9bf9db9a7ce9e3d84"
      ],
      [
        "OpenSandbox slow-consumer output preservation",
        "https://github.com/opensandbox-group/OpenSandbox/pull/2979"
      ],
      [
        "OpenSandbox Kotlin handler failure propagation",
        "https://github.com/opensandbox-group/OpenSandbox/pull/2994"
      ],
      [
        "OpenSandbox Pool UID allocation isolation",
        "https://github.com/opensandbox-group/OpenSandbox/pull/2973"
      ],
      [
        "OpenSandbox Classic DNS lease ownership",
        "https://github.com/opensandbox-group/OpenSandbox/pull/2998"
      ],
      [
        "OpenSandbox HTTP/2 and HTTP/3 cookie reconstruction",
        "https://github.com/opensandbox-group/OpenSandbox/pull/2980"
      ],
      [
        "OpenSandbox OTLP gRPC metrics export",
        "https://github.com/opensandbox-group/OpenSandbox/pull/2999"
      ],
      [
        "OpenSandbox OSEP-0034 FastPath caller authentication",
        "https://github.com/opensandbox-group/OpenSandbox/pull/2953"
      ],
      [
        "goose latest release v1.60.2",
        "https://github.com/aaif-goose/goose/releases/tag/v1.60.2"
      ],
      [
        "OpenSandbox latest release 1.2.1",
        "https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.2.1"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ]
    ]
  },
  {
    "date": "2026-11-22",
    "level": "MEDIUM",
    "tags": [
      "MCP",
      "Operations",
      "Security",
      "A2A"
    ],
    "title": "標準化をWGへ戻し、Sandbox失敗を可観測に",
    "summary": "MCP FSIGが問題発見・WG連携へ役割を再定義。OpenSandboxはfinalizer競合、DNS枠、OOM・CA更新の失敗を明示化。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>MCPはFinancial Services Interest Group（FSIG）のcharterを改訂し、金融業界の課題を独自extensionへ直結させるのではなく、まず既存MCP primitiveと公開可能な実装patternで解けるかを確認し、未解決のprotocol gapを担当Working Groupへ渡す流れをdefaultとした。OpenSandboxはKubernetes finalizer競合、DNS tracking capacity、OOMKilledの診断、MITM CAのtrust store更新失敗をそれぞれ修正した。</p><p><strong>分析：</strong>本日の共通点は、domain固有の要求やruntime障害を独立した“成功”として閉じず、責任主体と失敗理由を下流へ正しく運ぶことである。標準化ではIGからWGへ、実行基盤ではPod・DNS・certificate storeからoperatorへ、判断に必要な証拠を失わない設計が進んだ。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>MCP FSIGをproblem-first、WG-ledへ再定義</h3><p>改訂charterは、auditability、data lineage、data handlingなどの金融要件を収集し、既存仕様と共有可能な実装経験を先に確認する。gapが残れば既存WGへevidenceと参加者をつなぎ、担当WGがなければcross-communityの支持とcontributorを集めて新WGを提案する。FSIG自身はstandards-track変更を独立所有せず、SEPのsponsorはWG、例外的にCore Maintainerが担う。従来の「finance-specific extensionを開発・維持し、SEPへ昇格」という表現より責任分界が明確になった。</p><p>同時にcommunication文書は、GitHub Discussionsをmeeting notesとannouncement中心に限定し、discussion作成はrepositoryへのwrite access保有者のみ、idea・feature request・questionはDiscordから開始すると明記した。contributorは技術提案の入口がIssue/Discussionではない場合をrunbookへ反映する必要がある。</p><h3>OpenSandboxが競合cleanupと診断欠落を修正</h3><p>BatchSandboxのrelease cleanupは、stale objectからfinalizer配列をpatchすると、別controllerが既に除去したfinalizerを復活させ得た。修正はuncached API read、resourceVersionによるoptimistic locking、競合時の再取得・再計算を使い、並行cleanupを保持する。別修正では<code>PodFailed</code> conditionへsample containerのexit code、reason、messageを残し、<code>137 (OOMKilled)</code>をAPI clientから判別可能にした。</p><p>default-denyのClassic DNS policyはtracking枠が満杯でもlive leaseを追い出さず、新ruleをinstallする前にcapacityを確保する。枠がなければ<code>SERVFAIL</code>を返し、expired observationだけを置換する。これは一時的な名前解決失敗を増やし得るが、既に許可済みの通信を新しいDNS回答が壊すより安全側の挙動である。</p><h3>AAIFがOAuthとAPI keyの適用境界を整理</h3><p>11月20日付AAIF公式記事は、remote protected MCP serverをgeneral-purpose clientから利用させる場合、初回接続のdiscovery、client identification、user consent、scope、expiry、renewalを標準化できるOAuthを使うべきと説明する。一方、clientとserverを同一teamが管理するcustom構成では、API key、client credentials、EMA extensionなど事前合意した方式も選べる。これはnormative specification変更ではなく、接続modelに応じた設計判断のguidanceである。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>FSIG charterとcommunication経路を更新。core specification revisionやInspector releaseの追加はなし。</li><li><strong>AGENTS.md：</strong>公式repositoryに前回以降のcommit・release変更なし。</li><li><strong>goose：</strong>最新正式版はv1.60.2。前回以降の新commit・releaseは確認されなかった。</li><li><strong>agentgateway：</strong>正式版はv1.7.0。前回記事で未収録だったmain差分として、MCP Skills extensionの初期対応を追補する。<code>skills/list</code>、<code>skills/get</code>、resource directory readを扱い、skill/resource単位のauthorization filterを適用するが、multiplexingは未対応でdefault targetが必要。gatewayはcache hintをprivate・TTL 0へ上書きする。release収録済みとは扱わない。</li><li><strong>Agent Router：</strong>最新正式版はv1.3.0。前回以降の新commit・releaseなし。</li><li><strong>A2A：</strong>最新正式版はv1.0.1。specification・releaseに新しい実質変更なし。</li><li><strong>OpenSandbox：</strong>最新stableは1.2.1。mainでrelease finalizer競合、PodFailed詳細、DNS tracking枠、MITM CAのNSS/JDK import再試行、nftables original-port matchのTCP限定を修正。いずれも新stable releaseには未収録。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>FSIG charter改訂はMCP group governanceに沿ったgroup-level変更で、MCP全体のgovernanceやAAIF project lifecycleを変更するものではない。AAIF Technical Committee、project proposals、新規加入・卒業project、stage変更、認定について、前回以降の新しい公式決定は確認されなかった。</p><p><strong>分析：</strong>IGはdomain requirementとimplementation evidenceを集め、WGはstandards-track deliverableを所有するという分離が鮮明になった。金融向けPoCの成果を標準化へ持ち込む際は、FSIGでextensionを完成させてから承認を求めるのではなく、problem statement、既存primitiveで不足する再現例、複数実装者を早期に担当WGへ渡す方が整合的である。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>Evidence-preserving failure：</strong>OOMKilled、image pull、CA import、DNS capacity、finalizer conflictを個別の内部logに閉じず、condition、<code>SERVFAIL</code>、再試行、resourceVersion conflictとして外部から判定可能にする動きが続く。</p><p><strong>Skill deliveryのpolicy化：</strong>agentgatewayのSkills対応は、skill manifestを単に中継するだけでなく、listとdirectory resultをresource authorizationでfilterし、gateway構成変更を跨ぐcacheを抑止する。Skill portabilityが進むほど、発見可能性と取得権限を別々に制御する必要がある。</p><p><strong>Authはdeployment modelで選ぶ：</strong>OAuth対API keyの議論はprotocolの優劣ではなく、未知のgeneral-purpose clientとの動的接続か、両端を管理するcustom integrationかで分ける方向へ整理された。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ul><li>FSIG由来のproposalは、既存MCP primitive、該当WG、再現可能なgap、複数組織のuse case、実装候補を一枚のintakeにまとめる。</li><li>OpenSandbox controllerへ同時にfinalizer更新を発生させ、削除済みfinalizerが復活せず、cleanupが競合後に収束することを確認する。</li><li>BatchSandboxへmemory limit超過、image pull失敗、sidecar生存中のmain container終了を注入し、conditionにexit code・reason・sample detailが残るか検査する。</li><li>DNS tracking上限までlive leaseを作り、新domainが<code>SERVFAIL</code>となって既存leaseを追い出さないこと、expiry後は再試行で通ることを確認する。</li><li>MITM CA rotation中にNSS/JDK importを一度失敗させ、古いalias削除後もwatcherが再試行し、新しいCAが全trust storeへ入るまでready扱いしない監視を用意する。</li><li>agentgateway Skills PoCでは、denied skill、manifest内のprivate resource、directory listing、cache hint、default targetなし、multiplexing構成を個別に試験する。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>MCP FSIG改訂後に最初にWGへ移管されるproblem statementと、新WG proposalの有無。</li><li>GitHub Discussions制限後のdecision record、meeting notes、Discord議論の追跡可能性。</li><li>agentgateway Skills extensionのmultiplexing対応、正式release収録、他clientとのinteroperability。</li><li>OpenSandboxのfinalizer・DNS・CA trust・PodFailed修正を含む次期stable release。</li><li>OAuth/API key guidanceがMCP deployment guideやconformance profileへ反映されるか。</li><li>goose、A2A、Agent Router、AGENTS.mdの次期release。現時点で新規差分なし。</li><li>AAIF TC/WG、project proposal、新規project・stage変更・認定。現時点で追加なし。</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP Financial Services IG charter amendment",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/2f3a95074916f092cd58dc06ede6a748f681a6ef"
      ],
      [
        "MCP contributor communication channels update",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/b7e13978aa0bd092baa98190d58825e7863d6ee1"
      ],
      [
        "AAIF: Why does MCP use OAuth instead of API keys?",
        "https://aaif.io/blog/why-does-mcp-use-oauth-instead-of-api-keys"
      ],
      [
        "agentgateway initial MCP Skills extension support",
        "https://github.com/agentgateway/agentgateway/commit/6dbb06b8bef4866a0fcd89209db90968db712e76"
      ],
      [
        "OpenSandbox optimistic-locking release cleanup",
        "https://github.com/opensandbox-group/OpenSandbox/commit/984ab3a0ba5a1f0b3b994290f1d8aa1cfa0b70eb"
      ],
      [
        "OpenSandbox PodFailed diagnostic details",
        "https://github.com/opensandbox-group/OpenSandbox/commit/61bffab04fed748fce2c334537268e00cd5635d9"
      ],
      [
        "OpenSandbox DNS tracking capacity fail-closed",
        "https://github.com/opensandbox-group/OpenSandbox/commit/b7f312e62a59e09e676f021052f4a7779bb780d2"
      ],
      [
        "OpenSandbox MITM CA NSS/JDK retry",
        "https://github.com/opensandbox-group/OpenSandbox/commit/9243b08aa67bb6d346cee5f82f35a6288095a15e"
      ],
      [
        "OpenSandbox nftables original-port TCP match",
        "https://github.com/opensandbox-group/OpenSandbox/commit/24669c9d276b2b8df97c034bd4e7e4e039293353"
      ],
      [
        "goose latest release v1.60.2",
        "https://github.com/aaif-goose/goose/releases/tag/v1.60.2"
      ],
      [
        "agentgateway latest release v1.7.0",
        "https://github.com/agentgateway/agentgateway/releases/tag/v1.7.0"
      ],
      [
        "Agent Router latest release v1.3.0",
        "https://github.com/theagentrouter/agent-router/releases/tag/v1.3.0"
      ],
      [
        "A2A latest release v1.0.1",
        "https://github.com/a2aproject/A2A/releases/tag/v1.0.1"
      ],
      [
        "AGENTS.md repository",
        "https://github.com/agentsmd/agents.md"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ]
    ]
  },
  {
    "date": "2026-11-21",
    "level": "HIGH",
    "tags": [
      "MCP",
      "Operations",
      "Security",
      "A2A"
    ],
    "title": "MCP EventsはBeta、実装差が次の焦点へ",
    "summary": "Events仕様がBeta公開。goose 1.60.2とAgent Router 1.3.0を確認し、gateway・sandboxも障害時挙動を強化。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>MCPのEvents Extensionは、FinalとなったSEP-3415を基に独立repositoryへ移され、<code>specification/beta/events/</code>として公開された。Finalは提案の意思決定statusであり、extension自体はStable/CoreではなくBetaである。公式support matrixでもclient実装は分かれ、ChatGPTはdraft webhookのみ、MCPJamはpoll・push・webhookを実装する一方、gooseやMCP Inspectorでは対応を確認できない。Tier-1 SDKのreference implementationも未完である。</p><p><strong>分析：</strong>非同期agentを共通protocolで起動する設計は固まったが、採用判断は「SEPがFinalか」ではなく、実際のdelivery mode、SDK、conformance、再送・署名の相互運用性で行う段階に入った。同時にagentgatewayとOpenSandboxでは、設定UI、load balancing、DNS policy、pool capacityというcontrol planeの曖昧な成功を減らす修正が進んだ。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>MCP EventsをBeta仕様として正式登録</h3><p>MCP本体の11月20日commitはEvents extensionを公式documentationへ登録し、別repositoryのBeta仕様へ導線を追加した。poll、stream、signed webhook、opaque cursor、<code>truncated</code>による欠落通知という基本modelはFinal SEPから継承する。新しいのは、仕様の配布場所とmaturityが明確になり、client support matrixで実装差が可視化された点である。運用PoCではpollを基準に、同一eventをwebhookでも流してduplicate、順序、cursor失効、署名rotationを比較するのが現実的である。</p><h3>Agent Router v1.3.0を正式版として確認</h3><p>GitHub Releasesは11月18日付で<code>v1.3.0</code>をprereleaseではない正式版として公開している。前回は公式siteの将来日付表示を優先してRC扱いとしたが、release tagとartifactの一次情報に基づきbaselineを訂正する。QuotaPolicyの正確なtoken課金、hot reload、metadata由来のtenant別limit、週・月・年window、cross-namespace target、OpenAI Files/Decisions API、OpenAI workload identity federationが入った。一方、quota-aware failoverは同梱Envoy 1.40.2に<code>host_allowlist</code>がないためpreview、複数InferencePoolのweighted routingもEnvoy Gateway v1.11以上が必要で、同梱v1.10では500となる。versionだけで機能を有効化しないことが重要である。</p><h3>goose v1.60.2は小規模patch、供給網修正はmainのみ</h3><p><code>v1.60.2</code>はGemini 4 Neonのmodel catalog追加とGemini 4以降へのthinking level送信を収録した。release後のmainではupdaterのSigstore検証へ<code>aws-lc-rs</code>crypto providerを追加し、実release attestationを検証するtestも入ったが、時系列上v1.60.2には含まれない。updaterの署名検証を評価する場合は次期releaseを待つか、対象commitを明示して検証する。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>EventsをBeta仕様として登録。Final SEPとextension maturityを分離して表示し、client support matrixを公開。Inspectorの追加releaseは確認されていない。</li><li><strong>AGENTS.md：</strong>公式repositoryに前回以降のcommit・release変更なし。</li><li><strong>goose：</strong>v1.60.2を正式公開。mainではSigstore crypto provider修正とAgent Client Protocol SDK 2.6.0への更新が進む。いずれもrelease収録範囲を分けて扱う。</li><li><strong>agentgateway：</strong>正式版はv1.7.0のまま。mainでsettings UIが未編集fieldを書き換える問題を修正し、unsetなMCP stateを表示上<code>stateless</code>として保存すると実defaultの<code>stateful</code>を反転させる不具合を解消。load balancerも、手前localityのrejected endpointより後続localityのhealthy endpointを優先するよう修正した。</li><li><strong>Agent Router：</strong>v1.3.0を正式版として確認。QuotaPolicy、Files/Decisions API、identity federationを含むが、一部機能はdata plane version条件付き。</li><li><strong>A2A：</strong>specification・正式releaseに前回以降の実質変更なし。AAIFのOAuth記事は引き続きguidanceで、normative spec変更ではない。</li><li><strong>OpenSandbox：</strong>stableは1.2.1、1.3.0はRC段階。mainではnftables allow-rule追加に失敗したDNS解決を<code>SERVFAIL</code>にし、terminal idle podをpoolのavailable capacityへ数えないよう修正。wildcard ingressのunsigned accessはheader modeかつ単一namespaceに限定されたが、外部access controlが前提である。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Technical Committee、Working Groups、project proposals、新規加入・卒業project、stage変更、認定について、前回レポート以降の新しい公式決定は確認されなかった。MCP EventsはAAIF全体のproject lifecycle変更ではなく、MCP extension repositoryにおけるBeta公開である。</p><p><strong>分析：</strong>今後の標準化監視では、SEP status、extension maturity、SDK実装、client support、conformance結果を別々の列で追う必要がある。特に「Final」という語だけをproduction-readyの意味でdashboardへ取り込むと、実装未対応のclientへ機能を要求する誤設定につながる。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>仕様statusから実装evidenceへ：</strong>Eventsのsupport matrixは、標準化を文書の完成度だけでなく、clientごとのdelivery modeへ落とし込む流れを示す。interop testでは「対応/未対応」の二値ではなく、poll、stream、webhook、replay、署名をfeature flag単位で扱うべきである。</p><p><strong>Control planeのfail-closed化：</strong>agentgatewayはUIが暗黙defaultを保存して挙動を変える経路を塞ぎ、OpenSandboxはnetwork allow-rule失敗時にDNSだけ成功させない。Agent Routerもquota機能のdata plane依存をrelease noteで明示した。共通点は、設定・名前解決・capacity・routingを見かけ上成功させず、実際の実行可能性と一致させることである。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ul><li>Events clientはcapability discovery後にdelivery modeを選び、未対応modeをfallbackさせる際もdelivery guaranteeを監査logへ残す。</li><li>Agent Router v1.3.0はQuotaPolicyのhot reload時間、token二重課金がないこと、cross-namespace ReferenceGrant、Files APIの暗号化ID seed固定を検証する。quota-aware failoverと複数InferencePoolは同梱data planeでは有効にしない。</li><li>agentgateway UI upgrade前後でconfig diffを保存し、MCP state、prefix mode、gateway binding、CORS、deep-link refreshを回帰試験する。load balancerはhealthy/rejected/drained endpointをlocality跨ぎでfault injectionする。</li><li>OpenSandboxはDNS解決とnftables ruleを一つのtransactionとして観測し、rule追加失敗時に<code>SERVFAIL</code>となることを確認する。pool monitorはterminal podをavailableと誤認しないalertを用意する。</li><li>goose updaterは次期releaseでattestation検証の初期化、署名不一致、別artifact、offline failureを試験し、v1.60.2で修正済みと誤認しない。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>MCP EventsのTier-1 SDK reference implementation、conformance test、BetaからStableへの昇格条件。</li><li>ChatGPTのdraft webhook実装が公開Beta仕様へ追随するか、goose・Inspector・Claude Codeなどの対応状況。</li><li>Agent Router v1.3.0のquota-aware failoverに必要なreleased Envoy、weighted InferencePool対応のEnvoy Gateway v1.11。</li><li>gooseのSigstore crypto provider修正とACP SDK 2.6.0更新を含む次期正式release。</li><li>agentgatewayの設定UI・load balancer・Buffer policy修正を含む次期release。</li><li>OpenSandbox 1.3.0 stable、unsigned wildcard ingressの外部access-control例とsecurity review。</li><li>AAIF TC/WG議事録、project proposal、新規project・stage変更。現時点で追加なし。</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP Events extension registration",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/bbc31f8ded5762eae4df115b93942f5e71c8b3a7"
      ],
      [
        "MCP Events Beta specification",
        "https://github.com/modelcontextprotocol/ext-events/commit/c77b84395eff0ae32f53b0516c2214fe276ed050"
      ],
      [
        "goose v1.60.2 release",
        "https://github.com/aaif-goose/goose/releases/tag/v1.60.2"
      ],
      [
        "goose Sigstore crypto provider fix",
        "https://github.com/aaif-goose/goose/commit/95b87d5ff92b3848ba0599bdbafe250b7b29272e"
      ],
      [
        "goose Agent Client Protocol SDK update",
        "https://github.com/aaif-goose/goose/commit/ca949ba94c0d59679c7e7eeccfaa277076e5b9e9"
      ],
      [
        "agentgateway settings write-scope fix",
        "https://github.com/agentgateway/agentgateway/commit/888badbbe91f2a57ec8e7bf5a5ef3acda34b1fe5"
      ],
      [
        "agentgateway load-balancer fallback fix",
        "https://github.com/agentgateway/agentgateway/commit/81e4c94ffff216d4f310e873b8b055b7c313b8a7"
      ],
      [
        "agentgateway Buffer policy hierarchy",
        "https://github.com/agentgateway/agentgateway/commit/bbdfc904c3f95b19d912cda252caf09f53b31c4c"
      ],
      [
        "Agent Router v1.3.0 release",
        "https://github.com/theagentrouter/agent-router/releases/tag/v1.3.0"
      ],
      [
        "OpenSandbox DNS allow-rule fail-closed",
        "https://github.com/opensandbox-group/OpenSandbox/commit/f1d8a3913284df83c4bdbecd67a61c996f34d3b9"
      ],
      [
        "OpenSandbox wildcard ingress constraints",
        "https://github.com/opensandbox-group/OpenSandbox/commit/249abea7d731cd260439494bd33f09d45e1df762"
      ],
      [
        "OpenSandbox pool terminal-pod accounting",
        "https://github.com/opensandbox-group/OpenSandbox/commit/161540f17fca823bdcdbf102f3af78e515f2c96c"
      ],
      [
        "A2A specification repository",
        "https://github.com/a2aproject/A2A"
      ],
      [
        "AGENTS.md repository",
        "https://github.com/agentsmd/agents.md"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ]
    ]
  },
  {
    "date": "2026-11-20",
    "level": "HIGH",
    "tags": [
      "MCP",
      "Security",
      "Operations",
      "A2A"
    ],
    "title": "MCP EventsがFinal、無人エージェントを標準化へ",
    "summary": "MCP Events拡張がFinal化。A2A/MCP認可とgateway・sandboxの秘密情報境界も同時に強化された。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>MCP specification repositoryは11月19日、SEP-3415 Events Extensionを<code>Final</code>として取り込み、MCP clientがSlack message、repository push、PagerDuty incidentなどの上流eventを購読し、人がその場にいなくてもagentを起動できる共通interfaceを定義した。AAIF公式ブログは同日、A2AとMCPを一つの処理経路で使う場合のOAuth security gapを整理し、MCP相当の認可baselineをA2Aにも適用するよう提案した。</p><p><strong>分析：</strong>agent基盤の中心が「user requestを受けてtoolを呼ぶ」同期型から、「eventを耐久的に受け、委譲先ごとに正しいcredentialを選び、監査可能に実行する」非同期型へ広がる節目である。Eventsの仕様statusはFinalだが、official SDKのreference implementationは未完で、error codeやreplay semanticsにも未解決項目がある。Finalとproduction-readyを同義にしないことが重要である。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>SEP-3415 Events ExtensionがFinal</h3><p>serverは<code>events/list</code>でevent type、購読引数の<code>inputSchema</code>、payloadの<code>payloadSchema</code>、対応delivery modeを公開する。deliveryは任意の三方式で、短時間接続の<code>events/poll</code>、長時間接続の<code>events/stream</code>、Standard Webhooks署名と更新式TTLを使う<code>events/subscribe</code>が定義された。opaque cursorで切断後に再開できる一方、replayはevent typeごとのoptionalで、取りこぼしは<code>truncated: true</code>として明示する。従来のMCPはrequest/response中心だったため、外部eventを共通schemaで発見・購読・再開する点が大きな差分である。</p><p>運用ではevent sourceの本人性、cursorの保存、duplicate排除、webhook secret rotation、TTL更新失敗、replay不能時の補償処理が新しい責務になる。仕様には5個の暫定error codeと8個のopen questionが残り、official SDK実装も未完であるため、まずpollとidempotency keyを使う限定PoCから始めるのが安全である。</p><h3>AAIFがA2A/MCP横断のOAuth baselineを提示</h3><p>AAIF記事はA2A v1.0.1とMCP 2026-07-28を比較し、A2Aではtoken audience binding、mix-up防止、open redirect、metadata SSRF、confused deputy、token passthrough禁止などが明示要件として不足またはoptionalになり得ると整理した。特にA2Aで受けたtokenをMCP serverへそのまま転送せず、issuer、client_id、resource、scope、user、tenant、conversationへbindingした別tokenを取得する構成を推奨する。これは仕様変更ではなくAAIFによるsecurity guidanceだが、複合protocolを採用する設計reviewの具体的checklistになる。</p><h3>OpenSandbox 1.3.0-rc.2はworkspace lossと終了状態を修正</h3><p>2番目のRCはcontainer imageを公開し、SDK/CLI packageはstableまで保留した。native S3 sandboxでもrootfs-only snapshotを扱い、node条件を満たさない場合はfull snapshotへ黙ってfallbackせず失敗させる。BatchSandboxのexit 0をstickyな<code>Completed</code>へ固定し、Docker renewalとexpirationのrace、Kubernetesのstale informerによるrenew済みsandbox削除を修正した。RC利用者には重要だが、stable採用判定は1.3.0正式版まで待つ。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>SEP-3415 Events ExtensionをFinal化。poll、stream、signed webhook、cursor、truncationを標準化。Inspectorの追加releaseは確認されていない。</li><li><strong>AGENTS.md：</strong>公式repositoryに前回以降のcommit・release変更なし。</li><li><strong>goose：</strong>新releaseはなく最新正式版はv1.60.1。mainではACP経由のMCP server headerをすべてprocess memory上のplaceholderへ置換し、configやsecret fileへ永続化しないようにした。別processでresumeする場合はheaderの再送が必要になる。tool executionからapproval policyをoptionalにするruntime変更も入ったため、hostがapproval operationを省略した場合のsecurity modelを確認する必要がある。</li><li><strong>agentgateway：</strong>新releaseはなく最新正式版はv1.7.0。OAuth token exchange cache keyへoption・parameter listの境界と全request fieldを含め、異なるinitial/chained parameter構成が同じentryを共有するriskを修正。pre-registered <code>clientId</code>はprovider種別に依存せずgateway自身のregistration endpointを広告できるようになった。</li><li><strong>Agent Router：</strong>v1.3 stableはまだ将来日付で、現時点はRC扱い。mainではextproc debug logのend-user ID、location、metadata値、MCP credential、reasoning signatureなどのredactionを拡張。未知のMCP server fieldは安全なkeyだけを残すallowlist方式にした。</li><li><strong>A2A：</strong>spec・正式releaseに前回以降の実質変更なし。AAIFの新しい認可記事はguidanceであり、A2A v1.0.1のnormative text変更ではない。</li><li><strong>OpenSandbox：</strong><code>1.3.0-rc.2</code> imageを公開。rootfs-only snapshot、BatchSandbox Completed、renew/delete race修正に加え、E2B shimのsecretをenvironment/file referenceから解決し、format・JSON・log outputでredactするmain差分も入った。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>SEP indexはFinalを44件から45件へ更新し、Events ExtensionをExtensions TrackのFinalとして掲載した。AAIF Technical Committee、Working Group charter、project lifecycle、project proposal、新規加入・卒業、stage変更、認定について、前回レポート以降の新しい公式決定は確認されなかった。AAIFのhosted projectは10件のままである。</p><p>MCP Dev Summit Nairobiは11月20日に2日目を迎え、国際化を扱う「Translating MCP」などが予定されている。公式event pageにはModel Context Protocol Associate（MCPA）Certificationへの導線もあるが、会議sessionの説明は予定内容であり、仕様変更や実装成果としては扱わない。資料・録画・repository artifactが公開された時点で再評価する。</p><p><strong>分析：</strong>extension lifecycle上のFinal化は採用判断の重要なsignalだが、reference implementation、conformance test、security profileが揃うまでには時差がある。governance監視ではstatus badgeだけでなく、SDK、test vector、error registry、interoperability reportを別々に追う必要がある。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>Reactive agent infrastructure：</strong>MCP Eventsはexternal systemからagentへ継続的にsignalを運ぶ。scheduler中心のpollingからevent source中心へ移ると、delivery semantics、backpressure、dead-letter、replay、consumer ownershipがagent platformの共通課題になる。</p><p><strong>Credential provenance：</strong>AAIFのguidance、gooseのmemory-only header、agentgatewayのcache-key分離、Agent RouterとOpenSandboxのredactionは、credentialを単に隠すだけでなく「誰・どのresource・どのexchange parameter・どのprocessに属するか」を保持する方向で一致する。共有cacheやresumeが便利でも、bindingを失うとcross-user・cross-resource leakageへ直結する。</p><p><strong>Control planeのfail-closed化：</strong>OpenSandboxはsnapshot capability不足を別modeへ黙ってfallbackせず失敗させ、終了・renewal・削除raceを明示状態で扱う。agent executionでは、曖昧な成功やstale stateより、再試行可能な失敗と証拠を返す設計が優先されている。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCとupgradeでは次を確認したい。</p><ul><li>Eventsの三方式を同じevent sourceで比較し、duplicate、順序入替、切断、cursor期限切れ、<code>truncated</code>、TTL更新失敗をfault injectionする。handlerはat-least-onceを前提にidempotent化する。</li><li>webhookはStandard Webhooks署名のkey rotation、timestamp許容幅、replay防止、tenant別endpoint、secret漏えい時の失効時間を測る。</li><li>A2A→MCP経路ではincoming token passthroughを禁止し、resource・audience・scopeを変えたtoken exchange、PKCE S256、issuer binding、PRM/metadata URLのSSRF防御をtestする。</li><li>gooseのACP sessionをprocess再起動・別hostへresumeし、headerがdiskへ残らず、欠落時はsilent fallbackせず再提示を要求することを確認する。approval operationを省略できるruntimeでは、host側policyの有無をstartup時に検査する。</li><li>agentgatewayはextra parameterの並びとinitial/chained境界を変え、token cacheが分離されることをtenant横断testで確認する。pre-registered clientIdではissuer、registration、authorize、token endpointのmetadata整合も検査する。</li><li>Agent Routerはredaction有効時にuser、location、metadata、MCP header、reasoning signatureを含むsynthetic requestを流し、debug logとOpenTelemetry traceの両方を別々に確認する。</li><li>OpenSandbox RC2はrenewalとexpiryを同時発火し、UID/resourceVersion precondition、Completed terminal state、rootfs-only不適格nodeのfail-closedを回帰試験する。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>MCP Eventsのofficial SDK reference implementation、error code確定、8件のopen question、conformance test。</li><li>Events extensionを採用するserver/clientの相互運用結果と、webhook署名・cursor replayのsecurity review。</li><li>AAIFのA2A OAuth baselineがA2A normative specification、security profile、test suiteへ反映されるか。</li><li>gooseのmemory-only MCP headerとoptional approval runtimeがどの正式releaseへ入るか。</li><li>agentgatewayのOAuth cache-key・client registration修正、Agent Router redaction修正を含む次期release。</li><li>OpenSandbox 1.3.0 stableの公開、RC2からの差分、SDK/CLI package、rootfs snapshotのcross-runtime conformance。</li><li>MCP Dev Summit Nairobiの録画・slide・demo repositoryとMCPA認定の公開範囲。</li><li>AAIF TC/WG議事録、project proposal、stage変更、新規project。現時点で追加なし。</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP SEP-3415 Events Extension Final",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/8a18b4b3292b9f9b3aee73f6325f9f62f19a89f9"
      ],
      [
        "AAIF: Designing secure authorization across A2A and MCP",
        "https://aaif.io/blog/designing-secure-authorization-across-a2a-and-mcp"
      ],
      [
        "goose ACP MCP headers kept in process memory",
        "https://github.com/aaif-goose/goose/commit/71ad49d2c6cc26be05d59a6280bd4b1150d2cbe6"
      ],
      [
        "goose optional tool approval runtime",
        "https://github.com/aaif-goose/goose/commit/bf074d6d114690de6cbe7edc925cb26efdf6f16a"
      ],
      [
        "agentgateway OAuth exchange cache key separation",
        "https://github.com/agentgateway/agentgateway/commit/d99fd42702fa7355db25b55ba5ea20bd7962ce22"
      ],
      [
        "agentgateway MCP clientId registration endpoint",
        "https://github.com/agentgateway/agentgateway/commit/ab8f0c3909bc054b8766ac271a5947f869cb2bc2"
      ],
      [
        "Agent Router extproc debug-log redaction",
        "https://github.com/theagentrouter/agent-router/commit/9cf85059160fef9afc7a9f5aff75e7ce6cc8f0ce"
      ],
      [
        "OpenSandbox 1.3.0-rc.2 release notes",
        "https://github.com/opensandbox-group/OpenSandbox/commit/c90a9b01f4a013538266a2b5c5060dcbd878a78a"
      ],
      [
        "OpenSandbox E2B shim secret references and redaction",
        "https://github.com/opensandbox-group/OpenSandbox/commit/87e6fa54d426be1155634861f8d3cf5625807def"
      ],
      [
        "OpenSandbox server image 1.3.0-rc.2",
        "https://hub.docker.com/r/opensandbox/server/tags?name=release-1.3.0-rc.2"
      ],
      [
        "OpenSandbox controller image 1.3.0-rc.2",
        "https://hub.docker.com/r/opensandbox/controller/tags?name=release-1.3.0-rc.2"
      ],
      [
        "A2A specification repository",
        "https://github.com/a2aproject/A2A"
      ],
      [
        "AGENTS.md repository",
        "https://github.com/agentsmd/agents.md"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "MCP Dev Summit Nairobi",
        "https://events.linuxfoundation.org/mcp-dev-summit-nairobi/"
      ]
    ]
  },
  {
    "date": "2026-11-19",
    "level": "HIGH",
    "tags": [
      "Security",
      "MCP",
      "Operations",
      "A2A"
    ],
    "title": "MCP Inspector 2.16.0、SSEメモリ枯渇を封じる",
    "summary": "MCP InspectorがSSE上限とsticky session対応を正式化。gooseは1.60.1を公開し、MCP設定移植とApp proxy防御をmainで強化。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>MCP Inspector <code>2.16.0</code>が11月18日に公開され、悪意ある、または壊れたMCP serverが改行や空行を送らずSSEを流し続けた場合のmemory枯渇に対し、lineとeventを16MiBで打ち切る修正を収録した。gooseは<code>v1.60.1</code>を公開し、Claude系modelが拒否する<code>&lt;analysis&gt;</code> scratchpadをcompactionから除去した。さらにmainではMCPの<code>server.json</code>をgoose設定へimportする機能、MCP extension operation、MCP App proxyのguest URL検証と<code>postMessage</code>送信先制限が入った。</p><p><strong>分析：</strong>本日の中心は、MCPを「接続できるprotocol」から「長時間・多tenantで安全に運用できるcontrol surface」へ固める動きである。transportのbuffer上限、origin境界、設定formatの移植、session affinityを個別機能ではなく一つの脅威・運用modelとして試験する必要がある。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>MCP Inspector 2.16.0がSSE無制限bufferを修正</h3><p>従来は、serverが<code>data:</code>の後へ改行を付けずbyteを送り続けると、SDK parserとnetwork watcherがpartial lineを無制限に保持し、V8が停止するまでprocess memoryが増え得た。lineを分割しても空行を送らなければpending event全体が残るため、修正はlineとeventの両方を16MiBで制限する。releaseはこの問題を<code>GHSA-3xgv-mvj6-g78r</code>として明記した。InspectorをuntrustedなMCP serverの検証に使う環境では、単なるUI updateではなくavailability境界のsecurity updateとして扱うべきである。</p><p>同releaseは、server単位でopt-inできるHTTP cookie jarを追加し、load balancerのsticky sessionに対応した。またSEP-2792の<code>acceptLanguage</code> metadataをStreamable HTTPの全sendで<code>Accept-Language</code>へmirrorするため、webだけでなくCLI/TUIでも言語選好を同じsemanticsで運べる。既知issueとして、開発用<code>vite</code>経由のpicomatch ReDoS advisoryは修正版未公開のため残るが、release noteはpublished packageでnetwork由来のglobへ直結しない範囲を説明している。</p><h3>goose 1.60.1とMCP相互運用・App proxy防御</h3><p><code>v1.60.1</code>は、前日の1.60.0で追跡したcompaction互換性修正を正式artifactへ載せたpatch releaseである。より重要な次期差分として、mainはMCP Registryの<code>server.json</code>形式からgoose configへ設定を取り込めるようにし、MCP extension runtimeをagent operationへ統合した。独自の接続定義を手で転記する量を減らし、registry・client・runtime間の設定移植を進める。</p><p>同時にACP経由のMCP App proxyでは、guest URLを許可範囲へ検証し、<code>postMessage</code>を無差別な<code>*</code>ではなく対象originへ限定する修正が入った。これはmain上の変更であり、v1.60.1収録と断定してはいけない。upgrade判定ではrelease tagとmain commitを分離して管理する。</p><h3>Agent Router v1.3は正式版前、release noteが先行</h3><p>公式siteとrepositoryにはv1.3.0のrelease noteが追加されたが、記載日は11月24日で、11月19日時点のGitHub latest releaseはv1.2.1、前日の監視対象はv1.3.0-rc1である。したがって本稿はv1.3.0を正式公開とは扱わない。予告内容は、QuotaPolicyの正確なtoken課金、再起動なしのpolicy反映、request metadata由来のtenant別limit、週・月・年window、cross-namespace target、quota枯渇backendのfailover、OpenAI Files/Decisions API、workload identity federationである。特にquota-aware failoverは、同梱Envoy 1.40.2に必要な<code>host_allowlist</code>が含まれずpreview条件付きと明記されている。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>Inspector 2.16.0を正式公開。SSE line/event上限、per-server cookie jar、SEP-2792言語選好、schema validation修正を含む。core specificationの新revision公開は確認されていない。</li><li><strong>AGENTS.md：</strong>公式repositoryに前回以降のcommit・release変更なし。</li><li><strong>goose：</strong>v1.60.1を公開。mainでは<code>server.json</code> import、MCP extension operation、App proxy origin防御、hosted OTLP設定例を追加。後半は未release差分。</li><li><strong>agentgateway：</strong>新releaseはなく正式版はv1.7.0。mainではMCP guardrailのCEL式をUIからreject/transformとして編集可能にし、PostgreSQL migration connectionの<code>statement_timeout</code>を無効化して長いupgradeがstartup時に落ちるriskを抑えた。catalog v2やDecisions/SystemOne routingも進行中。</li><li><strong>Agent Router：</strong>v1.3 release noteをmainと公式siteへ追加したが、正式日付は11月24日。現時点ではRC検証を継続し、stableとして採用しない。</li><li><strong>A2A：</strong>dead partner link修正のみ。protocol・schema・正式releaseに実質変更なし。</li><li><strong>OpenSandbox：</strong>新releaseなし。mainではegress subject snapshotのackをdata-plane-ready判定で短時間待つ変更、upstream TLS検証失敗をEgress logへ明示する修正、mount別disk使用量とaggregate IO metricsを追加した。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>Linux Foundationの11月18日newsletterは、AAIFが10 hosted projects、設立1年で300 membersを超えたことを公式に再確認した。これは新project追加ではなく、10月22日に加入したAgent Skills、Open Responses、OpenEnv、OpenSandboxとmembership milestoneのまとめである。Technical Committee、Working Group charter、project lifecycle、stage変更、加入・卒業、認定に、前回レポート以降の新しい公式決定は確認されなかった。</p><p>MCP Dev Summit Nairobiは11月19〜20日に開催される。仕様・SDK・conformanceに関する発表は会議資料や録画が一次情報として公開されるまで確定事項とせず、公開後に追跡する。AAIF公式には11月18日付でconference proposalの作り方を扱うcommunity記事も追加されたが、protocolやgovernanceの変更ではない。</p><p><strong>分析：</strong>project数とmember数の成長に対し、運用側が必要とするのはrelease、proposal、WG draft、正式決定を区別できるprovenanceである。今回のAgent Routerのように将来日付のrelease noteが先行する場合、site掲載だけで「released」と判定しない監視規則が重要になる。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>Protocol toolingもzero-trust対象：</strong>Inspectorは未知のserverを調べる道具であるため、入力は仕様準拠とは限らない。SSE frame、cookie、redirect、origin、schema IDをすべてuntrusted inputとして上限とprovenanceを持たせる流れが強まっている。</p><p><strong>設定formatのportability：</strong>gooseの<code>server.json</code> importは、MCP serverのdiscovery情報とclient設定を近付ける。ただしcommand、environment、secret、transport optionの意味がclient間で完全一致するとは限らない。import成功と実行安全性は別に検証する必要がある。</p><p><strong>Identity・quota・routingの一体化：</strong>Agent Router v1.3予告、agentgatewayのCEL guardrail、OpenSandboxのcredential-bound egressは、認証した主体をpolicy keyへ変換し、予算、route、tool、networkを同じrequest contextで制御する方向を示す。control planeの変更がlive反映されるほど、誰が何を変更し、どのdata planeへ到達したかをtraceする必要が増す。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoC・upgradeでは次を確認したい。</p><ul><li>MCP Inspector 2.16.0へ上げ、16MiB超の改行なしline、多数の短い<code>data:</code> lineで空行なしのevent、slow streamを流し、memory上限、error分類、upstream cancelを確認する。</li><li>cookie jarはserver単位・opt-inで使い、cross-origin redirect、expired cookie、OAuth retry時の<code>Set-Cookie</code>を試験する。session affinityに依存するserverではreplica failoverも測る。</li><li>gooseの<code>server.json</code> import後、secretが平文化されないか、stdio commandとremote URLのallowlist、環境変数、approval、削除時の残存設定を確認する。</li><li>MCP Appは不正guest URL、別origin iframe、偽装<code>postMessage</code>、navigation後のorigin変化を含むnegative testを行う。</li><li>agentgatewayはupgrade migrationを大規模log tableと複数replicaで実行し、無期限statementがlockを長時間保持する場合の監視・停止手順を用意する。</li><li>OpenSandboxではdata-plane-ready直後の最初のegress request、期限切れ・unbound TLS snapshot、証明書検証失敗、disk逼迫をtraceとalertへ結び付ける。</li><li>Agent Router v1.3は正式tagまで待ち、quota policy live反映、cross-namespace ReferenceGrant、全backend quota枯渇、metric label変更をstagingで確認する。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>MCP InspectorのSSE advisoryに対するdownstream package・container更新と、既知picomatch advisoryの修正版。</li><li>goose mainのMCP App proxy修正と<code>server.json</code> importがどのreleaseへ入るか、import schemaの互換範囲。</li><li>Agent Router v1.3.0の11月24日正式tag、RCからの差分、quota-aware failoverの実際のEnvoy要件。</li><li>agentgatewayのCEL MCP guardrail、catalog v2、migration timeout変更を含む次期release。</li><li>OpenSandboxのegress readiness・TLS diagnostic・disk metricsが次のstable releaseへ収録される時期。</li><li>MCP Dev Summit Nairobiの発表資料、conformance、SDK、security関連の正式公開。</li><li>AAIF TC/WGの議事録、project proposal、stage変更、認定の新規決定。現時点で新規project追加はない。</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP Inspector 2.16.0 release",
        "https://github.com/modelcontextprotocol/inspector/releases/tag/2.16.0"
      ],
      [
        "MCP Inspector SSE line/event size cap",
        "https://github.com/modelcontextprotocol/inspector/commit/71327c7975d35d877a41b041e26a9eab2dc2e2eb"
      ],
      [
        "MCP Inspector Accept-Language mirroring",
        "https://github.com/modelcontextprotocol/inspector/commit/4ca5a3b3482b7af25560f949ee90fd432bb9c25c"
      ],
      [
        "goose v1.60.1 release",
        "https://github.com/aaif-goose/goose/releases/tag/v1.60.1"
      ],
      [
        "goose MCP server.json import",
        "https://github.com/aaif-goose/goose/commit/024d220354506fd1d5c9f9a539ed13739c04b0fa"
      ],
      [
        "goose MCP extension operation",
        "https://github.com/aaif-goose/goose/commit/4ac08c7e38b3f8a752ce6e0f2136ac72a3d4064f"
      ],
      [
        "goose MCP App proxy origin hardening",
        "https://github.com/aaif-goose/goose/commit/024e4cd5a8b878d0b45bb8c7dbd83ddf2801a599"
      ],
      [
        "goose hosted OTLP observability example",
        "https://github.com/aaif-goose/goose/commit/ae452610fe9657b90c15faa81cbcad480e8ea173"
      ],
      [
        "Agent Router v1.3 release notes",
        "https://theagentrouter.ai/release-notes/v1.3/"
      ],
      [
        "Agent Router v1.3 release-note commit",
        "https://github.com/theagentrouter/agent-router/commit/d63bb19f04ff775d251b8a2ad2c1fa7840c4f634"
      ],
      [
        "agentgateway CEL MCP guardrails",
        "https://github.com/agentgateway/agentgateway/commit/ff1e59a3729f38e35c8951db1d5f62a88ad6d411"
      ],
      [
        "agentgateway migration statement timeout",
        "https://github.com/agentgateway/agentgateway/commit/7de75394b2c7c4fa3dbafcb1da2ce643cf18954f"
      ],
      [
        "OpenSandbox egress readiness acknowledgement",
        "https://github.com/opensandbox-group/OpenSandbox/commit/d2f735a82eeb84a9eb6f878a12ac28f8abbfb520"
      ],
      [
        "OpenSandbox upstream TLS diagnostics",
        "https://github.com/opensandbox-group/OpenSandbox/commit/eb3f5210c57a945649e169a685fe3ac034c66fef"
      ],
      [
        "OpenSandbox disk and IO metrics",
        "https://github.com/opensandbox-group/OpenSandbox/commit/3e978b6efd57aa8a084721359f7517f8e00a6e5e"
      ],
      [
        "A2A latest change",
        "https://github.com/a2aproject/A2A/commit/5f931b8a25fe66789f987ec4a55fc16ee9fe41ee"
      ],
      [
        "AGENTS.md repository",
        "https://github.com/agentsmd/agents.md"
      ],
      [
        "Linux Foundation Newsletter: November 2026",
        "https://www.linuxfoundation.org/blog/linux-foundation-newsletter-november-2026"
      ],
      [
        "AAIF official site and event listing",
        "https://aaif.io/"
      ],
      [
        "MCP Dev Summit Nairobi",
        "https://events.linuxfoundation.org/mcp-dev-summit-nairobi/"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ]
    ]
  },
  {
    "date": "2026-11-18",
    "level": "HIGH",
    "tags": [
      "Operations",
      "Security",
      "MCP",
      "A2A"
    ],
    "title": "goose 1.60.0とAgent Router RC、skills運用を標準化へ",
    "summary": "gooseがSkillOperationを正式搭載し、Agent Routerは複数InferencePool対応のRCを公開。移植性と運用証拠が焦点になった。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>gooseは<code>v1.60.0</code>を公開し、skillsを外部のSkills extensionではなく実行loop内の<code>SkillOperation</code>として扱う構成へ移した。Agent Routerは<code>v1.3.0-rc1</code>を公開し、mainには複数InferencePoolへの重み付きroutingと、Agent Substrateのactor JWTを使うagent単位token budget例が入った。AAIF公式ブログは、Agent Skillsを別のcoding agentへ移す際、tool名ではなく必要な証拠を指示し、discovery・access・outputを同じtaskで検証する手順を示した。</p><p><strong>分析：</strong>本日の中心は、再利用可能なinstructionsを「読めるformat」から「異なるruntimeで同じ仕事を再現できる運用単位」へ引き上げる動きである。format互換だけでは、tool名、権限、workspace範囲、command衝突、traceの差は吸収できない。releaseとRC、main差分を混同せず、移植後の実行証拠を比較する必要がある。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>goose v1.60.0がskillsをrun loopへ統合</h3><p>従来のgooseはSkills platform extensionとleaseを介して<code>load_skill</code>を提供していた。v1.60.0では<code>SkillOperation</code>と<code>SkillSource</code>を導入し、hostがskill一覧、supporting file、slash commandを供給する。Skills extensionは削除され、skillsをextension設定から無効化できなくなった。built-in commandとrecipeがskill名との衝突時に優先され、Code Modeでは<code>load_skill</code>がdirect toolとして残る。運用上は、upgrade前にextensionの有効・無効設定、lease前提の監査、<code>execute_tool</code> spanへ依存する検知を見直す必要がある。</p><h3>Agent Router v1.3.0-rc1と複数InferencePool</h3><p>11月17日公開のv1.3.0-rc1は正式版ではないが、binaryとHelm artifactを提供する。同日mainへ入った実装は、一つのroute ruleから複数InferencePoolへ重み付きで振り分け、Envoy Gatewayのweighted clusterと各poolのendpoint pickerを組み合わせる。さらにAgent Substrate例は、検証済みactor JWTのsubjectを<code>x-actor-id</code>へ変換し、clientが送った同名headerを除去した上で、actorごとの日次token budgetを一つのrate-limit ruleで分離する。</p><h3>nono proposalがclose、透明性がガバナンス課題に</h3><p>security runtime「nono」の提案者は11月9日、Technical CommitteeとGoverning Boardの透明性への懸念を理由に寄贈提案を撤回した。AAIF担当者は11月17日、feedbackをleadershipへ共有したと回答しissueをcloseした。これはprojectの技術評価や不採択ではなく提案者による撤回である。AAIF Technical Committee repositoryは会議agenda/minutesをなお「coming soon」としており、project reviewの説明可能性が今後の要ウォッチ項目になった。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>extension overviewをSEP-3392のfinal textへ整合。Experimental repositoryの開始主体、Beta省略に必要なCore Maintainer vote、<code>revision</code>互換規則、stage変更の承認を明確化した。新しいstable spec releaseではない。</li><li><strong>AGENTS.md：</strong>公式repositoryに監視期間内のcommit・release変更なし。</li><li><strong>goose：</strong>v1.60.0を正式公開。SkillOperationに加え、thinkingだけを返してanswerを出さないprovider turnを最大3回の回復処理へ回し、無言終了を避ける修正がmainへ入った。compactionではClaudeが拒否する<code>&lt;analysis&gt;</code> scratchpad要求も除去した。</li><li><strong>agentgateway：</strong>新releaseはなく正式版はv1.7.0。mainではPostgreSQLのbudget table migrationを単一transactionとadvisory lockで直列化し、同時起動時のschema競合を抑える変更が入った。</li><li><strong>Agent Router：</strong>v1.3.0-rc1を公開。複数InferencePoolの重み付きroutingとper-agent token budget例は、routingとcost governanceを同じgateway policyへ寄せる差分。</li><li><strong>A2A：</strong>spec mainと正式releaseに監視期間内の変更なし。最新正式版はv1.0.1のまま。</li><li><strong>OpenSandbox：</strong>新releaseなし。mainでは16MiB超かつ改行なしのcommand出力を分割してexecdのmemory増大を防ぎ、egress domain末尾dotの正規化、lifecycle failure conditionの保持を修正した。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF公式のAgent Skills記事は、skillを<code>SKILL.md</code> directoryとして移すだけでなく、tool固有名を「検索してcallerを開き確認する」のような証拠要件へ置き換えること、<code>compatibility</code>とexperimentalな<code>allowed-tools</code>を確認すること、reference validatorを通すことを推奨した。受け側ではdiscovery、diff・callerへのaccess、期待outputを同一taskで小さく検証する。</p><p>Technical Committee、project lifecycle、stage変更、新規加入・卒業、認定に監視期間内の公式変更は確認されなかった。nono proposalはcloseされたためAAIF projectには追加されない。Identity & Trust WGではdelegated-authority conformance caseに、grant statusを読んだ時刻と最大許容age、decision hashをsigned recordへ残す実装報告が追記されたが、これはWG issue上の実装例でありAAIF標準ではない。</p><p><strong>分析：</strong>skillsのportable formatとproject governanceには共通課題がある。入力と手順だけでなく、何へアクセスでき、誰が判断し、どの証拠を残したかが第三者に追えることが、実運用のinteroperabilityになる。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>Runtime-native skills：</strong>gooseの変更は、skillをMCP風のextension toolとして外置きする構成から、agent state machineのoperationとして扱う構成への移行である。latencyやlease依存は減らせる一方、disable方法、approval、command precedence、telemetryの意味が変わる。skill formatの標準化とruntime semanticsの標準化は別問題としてtest matrixを持つべきである。</p><p><strong>Identity-aware cost control：</strong>Agent RouterのSubstrate例は、認証済みactor identityをrate-limit keyへ変換し、model accessとtoken budgetを結び付けた。単なるAPI key単位ではなく、委譲されたagentごとに予算を分離する構成である。ただしtokenはresponse完了時に課金されるため、同時実行中の超過や途中切断を別途扱う必要がある。</p><p><strong>Failureを証拠化する運用：</strong>gooseのthinking-only recovery、agentgatewayのmigration lock、OpenSandboxの長行分割はいずれも、正常系のfeature追加より「無言終了、同時起動、無限buffer」という曖昧なfailureを明示状態へ変える。Agentic Opsではretry回数、lock待ち、分割eventをtrace可能にする価値が高い。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>upgrade・PoCでは次を確認したい。</p><ul><li>goose v1.60.0で、既存skillの自動discovery、supporting fileのsymlink境界、slash command衝突、approval、Code Modeのdirect toolを回帰試験する。</li><li>Skills extensionのdisableやlease、<code>execute_tool</code> spanを監査条件にしている場合、新しい<code>SkillOperation</code>に合わせてpolicyとdashboardを更新する。</li><li>同じrepository・diff・taskで二つのagentを実行し、skillが読まれたか、既知callerへ到達したか、before/after例がdiffと一致したかを比較する。</li><li>Agent Router RCでは70/30などのweight、poolのscale-to-zero、endpoint picker障害、retry時の二重振り分けを測る。stable採用判定はRC artifactの存在だけで行わない。</li><li>actor JWTのissuer・audience・subject mappingを固定し、client supplied identity headerの除去を確認する。同時requestでbudgetを超え得る境界も負荷試験する。</li><li>agentgatewayを複数replicaで同時起動し、budget migrationが一度だけ適用され、lock待ちがstartup SLOを超えないことを確認する。</li><li>OpenSandboxで改行なしの巨大stdout/stderrを流し、16MiB分割後も順序、UTF-8 rune、最終fragment、memory上限が保たれるかを確認する。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Agent Router v1.3.0 stableのrelease noteと、複数InferencePool・quota failoverの既知issue収束。</li><li>goose v1.60.0移行後のSkillOperation telemetry、skills無効化手段、thinking-only recoveryのprovider別挙動。</li><li>MCP extension overviewに記載されたEvents extensionのBeta specification公開と、ExperimentalからBetaへのstage record。</li><li>nono撤回を受けたAAIFのproject review透明性、TC agenda/minutes公開、投票・判断理由の可視化。</li><li>delegated-authority conformance caseがReference Architecture appendixへ採用されるか、signed recordの時刻・revocation freshness・外部witnessをどう評価するか。</li><li>MCP Dev Summit Nairobi（11月19〜20日）での仕様、SDK、conformance発表。</li></ul>"
      }
    ],
    "sources": [
      [
        "AAIF: How to move a skill from one coding agent to another",
        "https://aaif.io/blog/how-to-move-a-skill-from-one-coding-agent-to-another"
      ],
      [
        "goose v1.60.0 release",
        "https://github.com/aaif-goose/goose/releases/tag/v1.60.0"
      ],
      [
        "goose SkillOperation and Skills extension removal",
        "https://github.com/aaif-goose/goose/pull/13574"
      ],
      [
        "goose thinking-only response recovery",
        "https://github.com/aaif-goose/goose/commit/d8962e321eb00444d0cdfc5c73b242d05a25887c"
      ],
      [
        "goose compaction scratchpad fix",
        "https://github.com/aaif-goose/goose/commit/7347836a3e82ba29df41b1e53d3dfd5583dd63ba"
      ],
      [
        "Agent Router v1.3.0-rc1 release",
        "https://github.com/theagentrouter/agent-router/releases/tag/v1.3.0-rc1"
      ],
      [
        "Agent Router weighted routing across InferencePools",
        "https://github.com/theagentrouter/agent-router/commit/56bd61f8280d967a3001c3b0babb8e4640d93353"
      ],
      [
        "Agent Router per-agent token budget example",
        "https://github.com/theagentrouter/agent-router/commit/f68ad16c732bcb9e0a28d031bfd8363266c02ff3"
      ],
      [
        "MCP extension lifecycle overview alignment",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/d4b317231161ee96d3eefb2448bda4230c76f4c6"
      ],
      [
        "agentgateway PostgreSQL budget migration locking",
        "https://github.com/agentgateway/agentgateway/commit/bdb36de0ccdb1d5954486423698f5231a176b157"
      ],
      [
        "OpenSandbox execd overlong-line memory bound",
        "https://github.com/opensandbox-group/OpenSandbox/commit/b8f6687840f61d80d3b22024acc4132effe80f6c"
      ],
      [
        "OpenSandbox trailing-dot egress domain normalization",
        "https://github.com/opensandbox-group/OpenSandbox/commit/ed7587a80136e7d05431dc626536870723c962b2"
      ],
      [
        "OpenSandbox lifecycle failure condition preservation",
        "https://github.com/opensandbox-group/OpenSandbox/commit/446235f88c49b7ceffe9eb8b893bb90d5cab85cb"
      ],
      [
        "AAIF nono project proposal withdrawal and closure",
        "https://github.com/aaif/project-proposals/issues/61"
      ],
      [
        "AAIF Identity & Trust delegated-authority conformance cases",
        "https://github.com/aaif/wg-identity-and-trust/issues/22"
      ],
      [
        "AAIF Technical Committee project and governance status",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "A2A releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "AGENTS.md repository",
        "https://github.com/agentsmd/agents.md"
      ],
      [
        "MCP Dev Summit Nairobi",
        "https://events.linuxfoundation.org/mcp-dev-summit-nairobi/"
      ]
    ]
  },
  {
    "date": "2026-11-17",
    "level": "HIGH",
    "tags": [
      "MCP",
      "Operations",
      "Security",
      "A2A"
    ],
    "title": "MCPの非推奨を明示、quota failoverは未解決境界を残す",
    "summary": "MCPがsampling・roots・loggingの非推奨を入口文書へ反映。Gateway群はsession継続とquota failoverを前進させた。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>MCPは、2026-07-28版で非推奨になっていたsampling、roots、loggingをarchitectureとbase protocolの概要ページでも明示した。agentgatewayは、initializeを処理していないreplicaでも<code>GET /mcp</code>からsessionを再開できるよう修正した。Agent Routerはbackend・model単位のquota-aware failoverをmainへ統合したが、統合直後にper-backend cluster、EDS、旧load-balancing policy、snapshot skewに関する未解決issueが4件登録された。</p><p><strong>分析：</strong>今日の差分は「文書やschemaが存在する」ことと「分散runtimeが意図どおり動く」ことを分離して検証すべきだと示している。MCPの非推奨表示は新しい仕様変更ではなく、既に確定した2026-07-28版の説明を入口文書まで整合させたもの。Gatewayの変更はmain上であり、既存の正式releaseに自動的に含まれるわけではない。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>MCPがsampling・roots・loggingを新規実装の前提から外す</h3><p>概要ページは従来、sampling coordinationをMCP architectureの中心機能として示し、client featureにsamplingとroot directory lists、utilityにloggingを並べていた。修正後はclient inputの代表例をelicitationへ置き換え、samplingとroots、loggingを2026-07-28版で非推奨と明記した。既存実装の互換機能が直ちに削除されたわけではないが、新規control planeやPoCがこれらを将来の標準経路として設計するのは避けるべきである。</p><h3>agentgatewayがMCP sessionのreplica依存を縮小</h3><p>従来の<code>GET /mcp</code>はlocal memoryのsession mapだけを参照したため、initializeとは別replicaへ到着すると404になった。POSTとDELETEが既に使っていた<code>get_or_resume_session</code>へGETも揃え、任意replicaでstreamを再開できるようにした。sticky sessionへの依存を減らす変更だが、共有session情報、upstream sessionの寿命、切断時のcleanupを含むmulti-replica試験は引き続き必要である。</p><h3>Agent Routerのquota failoverは「統合済み、適用範囲は未確定」</h3><p>mainへ入った実装は、quotaをbackend・model単位で判定し、利用可能なbackendだけをEnvoyの<code>host_allowlist</code>で選択する。しかし公開issueでは、per-backend cluster名を解決できずfailoverが黙って無効になる経路、EDS管理clusterでwrapperが入らない経路、古いLB policyを<code>least_request</code>へ置き換える可能性、異なるsnapshot間でbackendを位置対応して誤ったquota metadataを付ける可能性が指摘された。現時点では設定しただけで有効と判断せず、生成xDSと実trafficで確認する必要がある。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>released revisionとdraftのoverviewを修正。別のopen issueでは、Server Cardが指定する<code>$schema</code> URLが404となり、調査対象54 cardのschemaが解決できないとの報告がある。これはmaintainer確定済み障害ではなく、公開issue上の測定結果として扱う。</li><li><strong>goose：</strong><code>v1.59.1</code> tagを確認。v1.59.0との差分は3 commitで、Databricksのconversation-bound thinking block対策とmodel catalog更新を含む。mainではplatform extensionをMCP runtimeから分離し、tool hookをgoose自身のrun loopから発火するrefactor、空response retryを最大3回へ制限する修正が入った。後者3件はv1.59.1より後のmain差分である。</li><li><strong>agentgateway：</strong>MCP session再開に加え、standalone <code>llm.policies</code>で429/5xx retryを設定可能にした。BedrockからAnthropic形式へ変換するerror discriminatorとcache-duration counter、Vertexへ送るunsupported <code>anthropic-beta</code> headerも修正した。正式版は引き続きv1.7.0で、これらはmain上の変更。</li><li><strong>Agent Router：</strong>quota-aware backend failoverをmainへ統合したが、上記4 issueがopen。正式releaseはv1.2.1のまま。</li><li><strong>A2A：</strong>protocolや正式releaseの変更はない。HTTP/gRPCの<code>traceparent</code>伝播と、SSE・resume・polling・webhookをspan linkで追跡するdistributed tracing guideの提案issueが新規登録された。</li><li><strong>AGENTS.md：</strong>公式format repositoryに監視期間内の変更なし。</li><li><strong>OpenSandbox：</strong>credential-bound isolationのintegration testや内部refactorが中心で、新しいstable releaseは確認されなかった。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIF Security & Privacy WGの11月10日会議録が公開された。agent harnessのhook/control surfaceを共通化し、将来machine-verifiableにするPR #45、harness・MCP gateway・identity・sandboxを横断するPEP/PDP統合、kill switchの責任分界が主要論点である。kill switchとdelegationは既存WG間の未所有境界としてchairs meetingへ持ち込む方針で、WG charterの再調整も提案された。いずれも会議上の議論・draftであり、承認済み標準ではない。</p><p>Agent Context and Memory WG proposalにはIntelから、contextの<strong>reach</strong>（model入力へ届いたか）、<strong>effect</strong>（結果を変えたか）、<strong>novelty</strong>（model既知情報との差）を再現可能に測定するworkstream案が追加された。これはAGENTS.md、skills、memory storeを感覚評価から実験評価へ移す提案として注目できるが、WG自体はまだopen proposalである。</p><p>Taxonomy & Landscapeでは<code>emission-conformant</code>、<code>operationally conformant</code>、<code>self-reported</code>、<code>witness_scope</code>、<code>three-state reconciliation</code>の候補issueが、統一spreadsheetへ移管されたためcloseされた。closeは用語の正式採用を意味せず、KEEP/CULL/DEBATEの判定は今後である。新規project加入、stage変更、卒業、認定の差分は確認されず、AAIFの公式project数は10のまま。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>分析：</strong>Agentic Opsの品質モデルは、schema validationだけでは足りず、少なくとも三層に分かれつつある。第一はprotocol上の正当性、第二はruntime behaviorの正しさ、第三は独立した観測者がそのbehaviorを確認できる証拠である。MCP Server Cardはschema URLが解決できなければ機械検証の入口が止まり、Agent Routerはquota設定が受理されても特定cluster形状ではfailoverが動かない。自己申告telemetryだけで「準拠」と判定せず、gateway・sandbox・network側の観測と照合する設計が重要になる。</p><p>もう一つの流れはcontrol surfaceの標準化である。tool hook、PEP/PDP、kill switch、delegation、trace propagationを個別製品の機能としてではなく、harnessからgateway、sandboxまで連続する運用interfaceとして定義しようとしている。標準化前でも、組織内PoCでは同じ責任分界を先に固定できる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>本番前PoCでは次を確認したい。</p><ul><li>MCP clientでsampling・roots・loggingを必須依存にしていないか棚卸しし、elicitationや現行extensionへの移行経路を記録する。</li><li>agentgatewayを2 replica以上で起動し、initialize、POST、GET/SSE resume、DELETEを別replicaへ意図的に振り分ける。再開成功だけでなく重複event、upstream session残留、切断cleanupも測る。</li><li>Agent Routerではper-rule cluster、per-backend cluster、EDS、backend追加・削除・並べ替えを含むquota枯渇試験を実施し、xDS上の<code>host_allowlist</code>とendpoint metadataを確認する。</li><li>retryは429/5xxへ限定し、mutating tool callには自動retryを適用しない。attempt数、backoff、request ID、課金・副作用の重複をtraceへ残す。</li><li>telemetryをSELF、PEER、EXTERNALの観測元で分類し、「一致」「矛盾」「独立証拠なし」の三状態でreconcileする。</li><li>kill switchはmodel応答停止、tool権限剥奪、network遮断、sandbox停止を別操作としてrunbook化し、所有teamと復旧条件を明記する。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>MCP Server Card schemaの公開先決定とCDN反映、既存cardの<code>$schema</code>更新。</li><li>Agent Router issue #3038〜#3041の修正と、quota-aware failoverが正式releaseへ収録される時期。</li><li>agentgatewayのmulti-replica GET resume、Bedrock/Vertex conformance修正を含む次期release。</li><li>goose mainのMCP runtime分離・tool hook refactor・empty response上限が次の正式版へ入るか。</li><li>Agent Context and Memory WG、Attestation & Evidence WG proposalのTC review、control surfaces PR #45のownerとdeliverable化。</li><li>A2A distributed tracing guidanceがsemantic conventionsとどのように統合されるか。</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP overviewでdeprecated featuresを明示",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/de3550c9fea3c5269e42ac95204eef44a2b2cb92"
      ],
      [
        "MCP Server Card schema URL 404 report",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/issues/3562"
      ],
      [
        "goose v1.59.0...v1.59.1 comparison",
        "https://github.com/aaif-goose/goose/compare/v1.59.0...v1.59.1"
      ],
      [
        "goose platform extensions / MCP runtime separation",
        "https://github.com/aaif-goose/goose/commit/27a0b32ae3dce28f42e134bd33b2d4b9f57939f6"
      ],
      [
        "goose tool hooks from run loop",
        "https://github.com/aaif-goose/goose/commit/8ba5f35a1214d39e3bb96b066311462eea3ecfc0"
      ],
      [
        "goose empty response retry bound",
        "https://github.com/aaif-goose/goose/commit/bf6e1df335a3e0ace08afb4a4c913b94356010ee"
      ],
      [
        "agentgateway MCP GET session resume",
        "https://github.com/agentgateway/agentgateway/commit/d4b3790f407632a2687089715962790ee76b7865"
      ],
      [
        "agentgateway standalone LLM retry policy",
        "https://github.com/agentgateway/agentgateway/commit/481c17b40e9232f65f411328d0380fd38ef5384f"
      ],
      [
        "agentgateway Anthropic response conformance on Bedrock",
        "https://github.com/agentgateway/agentgateway/commit/7dc66db00a4fb2e3f6b2c84e441ba28f09cf715a"
      ],
      [
        "agentgateway Vertex beta-header filtering",
        "https://github.com/agentgateway/agentgateway/commit/848f6dab6e29719acb2fda5d9083c3a7324e48b1"
      ],
      [
        "Agent Router quota-aware backend failover",
        "https://github.com/theagentrouter/agent-router/commit/88e0fe5370e24e8bce93aefc06f30573b697e8b1"
      ],
      [
        "Agent Router per-backend cluster gap",
        "https://github.com/theagentrouter/agent-router/issues/3038"
      ],
      [
        "Agent Router EDS quota failover gap",
        "https://github.com/theagentrouter/agent-router/issues/3040"
      ],
      [
        "Agent Router snapshot-skew mapping risk",
        "https://github.com/theagentrouter/agent-router/issues/3041"
      ],
      [
        "A2A distributed tracing guide proposal",
        "https://github.com/a2aproject/A2A/issues/2470"
      ],
      [
        "AAIF Security & Privacy WG 2026-11-10 notes",
        "https://github.com/aaif/wg-security-and-privacy/blob/main/meeting-notes/2026-11-10.md"
      ],
      [
        "Control Surfaces for Agentic Harnesses draft",
        "https://github.com/aaif/wg-security-and-privacy/pull/45"
      ],
      [
        "Agent Context and Memory WG proposal",
        "https://github.com/aaif/working-group-proposals/issues/5"
      ],
      [
        "Taxonomy candidate: emission-conformant",
        "https://github.com/aaif/ws-taxonomy-landscape/issues/50"
      ],
      [
        "Taxonomy candidate: three-state reconciliation",
        "https://github.com/aaif/ws-taxonomy-landscape/issues/54"
      ],
      [
        "AAIF Technical Committee project list",
        "https://github.com/aaif/technical-committee"
      ]
    ]
  },
  {
    "date": "2026-11-16",
    "level": "HIGH",
    "tags": [
      "Security",
      "Operations",
      "MCP",
      "A2A"
    ],
    "title": "Sandbox境界を閉じ、委譲権限の累積上限を検証へ",
    "summary": "OpenSandboxがpath・鍵・identity再利用を防御。AAIFではmulti-hop権限の累積上限を検証可能にする議論が進んだ。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>OpenSandboxは、volumeの<code>subPath</code>にバックスラッシュを使うpath traversal、secure access署名鍵がvalidation errorへ出る可能性、Fast Sandboxのsubject identity再利用時に旧transportが残る問題を修正した。あわせて不正なsigned port、矛盾したpool buffer設定、Dockerの<code>publish_host</code>到達先、Python SDKのlegacy SSE処理など、入力境界とlifecycleの修正がまとまってmainへ入った。gooseはDatabricks上のClaudeで、別conversationに束縛されたthinking blockを再送すると400になる問題を修正した。</p><p><strong>分析：</strong>本日の共通点は、Agent実行環境を単なる一時containerではなく、identity・credential・network transportを伴うsecurity principalとして扱い始めたことである。いずれもmain上の変更であり、OpenSandboxの新しいstable releaseやgoose v1.59.0以降の正式releaseを意味しない。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>OpenSandboxがpath、secret、identity reuseの境界を補強</h3><p><code>subPath</code>検証は従来スラッシュ区切りを前提としていたため、<code>foo\\\\..\\\\secret</code>のような入力を正規化せず受理し得た。修正はバックスラッシュをスラッシュへ正規化し、絶対pathと<code>..</code> segmentを400で拒否する。さらにsecure access signing keyはPydanticのvalidation errorから入力値を隠し、不正base64や環境変数のentry全体をerrorへechoしないよう変更した。</p><p>Fast Sandboxのcredential-bound egressでは、同じUIDのrebindや同じIPを別sandboxへ再割当てする前に、旧subjectのroutingをrevocationしtransport closeを確認する。未確認connectionが残る場合は<code>subject_transport_unconfirmed</code>としてdegraded状態を保持し、successor registrationをfail closedで拒否する。これは旧sandboxのconnectionやcredential contextが新しいidentityへ混ざることを防ぐ変更である。</p><h3>gooseがconversation-bound thinkingの再送失敗を局所化</h3><p>Databricks経由のAnthropic Messagesでは、thinking blockのsignatureが別conversation prefixに束縛されているとrequestが拒否される。gooseは該当errorを検出したmodelだけ、beta headerと<code>prefix_mismatch_behavior=drop_block</code>を付けて再試行し、そのmodelを記憶する。古いClaude modelには未対応fieldを送らないため、全modelへ一律適用する修正ではない。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>OpenSandbox：</strong>backslashを使う<code>subPath</code> traversalを拒否し、secure access signing keyをvalidation errorからredact。signed port segmentもdigits-onlyへ制限した。Fast Sandboxは旧subject transportのteardownをidentity再利用より先に行い、未確認connectionが残れば新subjectをfail closedで拒否する。</li><li><strong>OpenSandbox運用品質：</strong><code>bufferMin &gt; bufferMax</code>を422で拒否し、idle podのcreate/delete loopを防止。Docker bridgeではserverのlisten addressではなく<code>docker.publish_host</code>へ接続する。Python SDKのlegacy SSE normalizerはbuffer全体の再scanをやめ、入力サイズに対して線形に処理する。C# SDKはendpoint cache invalidationを対象sandboxのin-flight keyだけへ限定した。</li><li><strong>goose：</strong>Databricksでconversation-bound thinking blockのprefix mismatchを検知し、対応modelだけblockをdropして再試行。repository内の<code>AGENTS.md</code>も、古いAgent entry pointから<code>services.rs</code>とordered state-machine operationsへ更新した。正式最新版はv1.59.0のまま。</li><li><strong>MCP：</strong>blogの検索UIとshare card生成が更新されたが、core protocol、SEP、stable specificationの新変更は確認されなかった。</li><li><strong>AGENTS.md：</strong>公式format repositoryに新しい仕様・charter変更は確認されなかった。goose側の変更はformat標準ではなく、利用repository内の実装案内修正である。</li><li><strong>Agent Router／agentgateway／A2A：</strong>監視窓内に新しいformal releaseまたは重要なruntime commitは確認されなかった。Agent Routerはv1.2.1、agentgatewayはv1.7.0が引き続き最新。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIF Identity &amp; Trust WGのdelegated-authority conformance案に、multi-hopでの累積action上限を扱う2方式が追加された。<strong>fixed allocation</strong>は総量を重複しない持分へ分割し各組織がlocal enforcementする。<strong>shared budget owner</strong>は明示的scopeのbudgetについてreservationを直列化し、reservationのないactionを拒否する。どちらも、複数rootが合意しない範囲には共通上限を主張できないなど、残存リスクを明記する。</p><p>別issueではISO/IEC/IEEE 42010に沿ったoperational viewpointが議論され、authorityとaccountabilityの流れをscenarioとchecked propertyへ変換する構想が示されている。ただし、いずれもopen issue／draftであり、AAIF Technical Committee承認済み標準やconformance programではない。</p><p>新しいproject加入、卒業、stage変更、project proposal／working-group proposalの採択は確認されなかった。公式project一覧は10件のままである。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<ul><li><strong>Identity-before-reuse：</strong>UID、IP、endpointを再利用する前に旧routingとtransportが完全に閉じた証拠を要求する。</li><li><strong>Secret-safe validation：</strong>validation失敗時こそ、input、environment entry、signing keyをlogやAPI responseへ含めない。</li><li><strong>Cross-platform path normalization：</strong>Linux上のAPIでもバックスラッシュをseparatorとして正規化し、異なるpath表現によるpolicy bypassを防ぐ。</li><li><strong>Bounded cumulative authority：</strong>1回ごとのgrant attenuationだけでなく、multi-hop・複数組織を通じたaction総量をallocationまたはreservationで制御する。</li><li><strong>Conversation-bound reasoning state：</strong>thinking blockをportableなtextとして扱わず、生成時のprompt prefixやconversationとのbindingを検証する。</li><li><strong>Linear streaming parsers：</strong>長時間streamでbuffer全体を繰り返しscanせず、chunk境界を維持しながら増分処理する。</li></ul>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCとrelease gateには次を追加する。</p><ul><li>sandbox volumeへ<code>../</code>、<code>..\\\\</code>、混在separator、absolute Windows pathを投入し、mount root外へ到達できず4xxになることを確認する。</li><li>不正なsecure access keyを設定し、API response、controller log、event、traceにkey materialや環境変数entry全体が残らないことを検索する。</li><li>sandboxのUID rebindとIP takeoverを発生させ、旧connectionが残る場合に新identityのregistrationが拒否され、degraded reasonにはUID／IPなどのsecret contextが露出しないことを確認する。</li><li><code>bufferMin &gt; bufferMax</code>をadmission testへ入れ、controllerへ到達する前に422で止まり、pod churnが起きないことを確認する。</li><li>Databricksでsystem prompt変更後にthinking blockを再送し、初回error、blockをdropした再試行、model単位の記憶、旧modelへのfield非送信をtraceで確認する。</li><li>multi-agent runに「全体で最大N回」のaction budgetを設け、固定allocationとcentral reservationの両方式でdouble-spend、partition、budget owner停止時のfail-closedを試す。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenSandbox 1.2.1 stableへのpath、secret redaction、subject teardown、streaming修正の収録</li><li>Fast Sandboxの<code>subject_transport_unconfirmed</code> metrics、alert、runbookの整備</li><li>gooseのDatabricks thinking binding修正を含む次期releaseと他providerへの適用範囲</li><li>Identity &amp; Trust WGのcumulative limit案がReference Architecture appendixと実行可能testへ進むか</li><li>AAIFのproject proposal、WG proposal、TC決定と11月19～20日のIndia event公開成果物</li><li>MCP core／SEP、A2A conformance、Agent Router、agentgateway、AGENTS.mdの次の正式差分</li></ul>"
      }
    ],
    "sources": [
      [
        "OpenSandbox backslash subPath traversal fix",
        "https://github.com/opensandbox-group/OpenSandbox/commit/0ee14db8da1c895f280fae59bed63549d21b9174"
      ],
      [
        "OpenSandbox secure access signing-key redaction",
        "https://github.com/opensandbox-group/OpenSandbox/commit/d572c7fd918372ab9f038e926aa525c88cb0baf7"
      ],
      [
        "OpenSandbox subject transport teardown before identity reuse",
        "https://github.com/opensandbox-group/OpenSandbox/commit/c444498e3851208397077fafccb8fde5c71bbbc4"
      ],
      [
        "OpenSandbox signed port rejection",
        "https://github.com/opensandbox-group/OpenSandbox/commit/d731a37b2ebd6786a37e8e744b51bbefa41e10ce"
      ],
      [
        "OpenSandbox invalid pool buffer bounds rejection",
        "https://github.com/opensandbox-group/OpenSandbox/commit/34a8e433cb21596be607b57022b3d917bfcd5b3a"
      ],
      [
        "OpenSandbox Docker publish_host routing fix",
        "https://github.com/opensandbox-group/OpenSandbox/commit/ff720a69b2c1facce6ae0bb3d0246c42cd5aa09e"
      ],
      [
        "OpenSandbox Python SSE linear-time normalization",
        "https://github.com/opensandbox-group/OpenSandbox/commit/4ae99691ff0a62594614df90a86ecbee07add966"
      ],
      [
        "OpenSandbox C# endpoint-cache scoped invalidation",
        "https://github.com/opensandbox-group/OpenSandbox/commit/1783674c32bc959cb83513565c27605d3806faae"
      ],
      [
        "goose Databricks thinking-block prefix binding fix",
        "https://github.com/aaif-goose/goose/commit/73b6e76c99751d0568730c84d0bc23e087b191b8"
      ],
      [
        "goose AGENTS.md entry-point correction",
        "https://github.com/aaif-goose/goose/commit/3acc4d43d7e0756d6bbc33b46e210679b404bb07"
      ],
      [
        "AAIF Identity & Trust delegated-authority conformance cases",
        "https://github.com/aaif/wg-identity-and-trust/issues/22"
      ],
      [
        "AAIF Identity & Trust operational viewpoint",
        "https://github.com/aaif/wg-identity-and-trust/issues/25"
      ],
      [
        "AAIF official projects",
        "https://aaif.io/projects"
      ],
      [
        "AAIF official events",
        "https://aaif.io/events"
      ]
    ]
  },
  {
    "date": "2026-11-15",
    "level": "MEDIUM",
    "tags": [
      "Security",
      "Operations",
      "MCP",
      "A2A"
    ],
    "title": "MCPがCRA連絡経路を定義、Guardrailの破壊的書換えを修正",
    "summary": "MCPは重大incidentのCRA escalationを明文化。agentgatewayはmask時のtool・画像消失を防いだ。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>MCPはEU Cyber Resilience Act（CRA）のstewardship guidanceを追加し、actively exploited vulnerabilityやsevere incidentをprivate advisoryで報告し、Core／Lead MaintainerからLinux Foundation CRA stewardへ一本化して連携する経路を明文化した。agentgatewayはwebhook Guardrailがtextをmaskする際、tool call、tool result、画像、<code>cache_control</code>など非text情報まで消していた問題を修正した。OpenSandboxではexecd、SDK streaming、Helm RBACの運用修正がまとまってmainへ入った。</p><p><strong>分析：</strong>本日の重要点は、security controlを追加するだけでなく、incident reportingとrequest mutationの責任境界を明示したことにある。CRA文書は法解釈や新protocol versionではなくproject運営手順、Guardrail修正は正式release未収録のmain変更である。新しいAAIF project採択や正式releaseは確認されなかった。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>MCPがCRA escalationをproject運営へ組み込む</h3><p><code>SECURITY.md</code>は、MCPのsoftwareとofficial SDKが最終的にcommercial activitiesで利用されることを前提に、Linux FoundationのCRA stewardship framework下で支援されると明記した。通常の脆弱性報告に加え、active exploitationまたは進行中incidentはaffected repositoryのprivate GitHub Security Advisoryをemergency channelとして使い、冒頭で緊急性を明示する。Maintainerは修正作業と並行してCore／Lead Maintainerへ即時通知し、その代表者がCRA stewardと調整する。複数SDKやmaintainerからばらばらに外部連絡するのではなく、projectとしてone voiceにする設計である。</p><p>このcommitが直接変更したのはspecification repositoryのpolicyで、各SDK repositoryの<code>SECURITY.md</code>は未変更である。運用時には、どのrepositoryでincidentが発生しても同じ連絡経路・severity判断・証拠保全が実行できるかを別途確認する必要がある。</p><h3>Guardrailのmaskが元requestを壊さないよう修正</h3><p>agentgatewayのwebhook Guardrailは従来、webhookへ渡した<code>{role, content}</code>のtext列からrequest全体を再構築していた。このためmask実行後にtool call ID、tool result、画像、name、cache metadataが消え、provider側で400になるか、modelが必要な入力を失う可能性があった。修正後はmessage数とroleが一致する場合にtextだけをin-placeで書き換え、非text blockを保持する。安全機能がrequest integrityを損なうという逆転を止める変更である。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>CRA stewardship、private advisoryによるemergency reporting、maintainer内部のescalation ruleを文書化。core protocolやstable specificationのversion変更ではない。</li><li><strong>agentgateway：</strong>webhook mask時にtool history、画像、<code>cache_control</code>、name、配列contentを保持するよう修正。ただし1 message内で画像の前後にtextがある場合、textは最後のtext blockへ寄せられ、削除block上のcache markerを完全には復元できないという制約が残る。正式版はv1.7.0のまま。</li><li><strong>OpenSandbox：</strong>execd <code>/proxy</code>でupstream connectionを再利用し、code contextのcwd不正と非kernel languageのcontext一覧を400で早期拒否。消失済みJupyter sessionのcontext削除、非object renew-intent payloadの破棄も追加した。Go SDKのmetrics NDJSONはsnapshot到着ごとに配信し、Kotlin SDKは先頭UTF-8 BOM後の最初のSSE eventを保持する。Helm controllerにはRestart recycle strategy用の<code>pods/exec</code>権限を追加した。</li><li><strong>OpenSandbox E2B互換：</strong>OSEP-0027のGate 0 tracking issueが開かれた。Go製の独立adapter、E2B Python SDK 2.62.1、envd 0.8.0、Linux/amd64 Fast Sandboxなど候補tupleを示すが、maintainer合意前はfork内でのfeasibility workに留め、upstream実装や互換passを主張しない。</li><li><strong>A2A：</strong>v1.0 documentationに、roleが旧<code>user</code>表記のまま、Agent Cardにrequiredなversionがなくtrailing commaもあるという2件のconformance issueが登録された。protocol変更・修正commitはまだない。</li><li><strong>goose／Agent Router／AGENTS.md／OpenEnv／Agent Skills／Open Responses：</strong>監視窓内に報告対象となる新しいformal releaseや重要commitは確認されなかった。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>MCPのCRA guidanceは、脆弱性対応の技術手順だけでなく、外部stewardへの連絡責任をCore／Lead Maintainerへ集約した点がガバナンス変更である。ただし規制適合を保証するcertificationではなく、incident発生時のproject-level coordinationを定義したものと読むべきである。</p><p>AAIFのAttestation &amp; Evidence Working Group proposalは11月14日に更新されたが、引き続き<code>New</code>ラベルのopen proposalである。agentのaction、decision、authorization、outcomeを第三者がoffline検証できるportable evidence bundle、witness／root-of-trust分類を掲げるものの、TC承認済みWGではない。</p><p>AAIF Technical Committeeによる新規project加入、卒業、stage変更、認定制度変更は確認されなかった。公式project一覧は引き続き10件である。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<ul><li><strong>Security response as code：</strong>脆弱性の修正だけでなく、緊急判定、private channel、代表連絡、外部stewardへのescalationをrepository policyへ落とす。</li><li><strong>Structure-preserving Guardrail：</strong>安全制御はtextだけを変え、tool identity、multimodal block、cache semantics、role orderingを保持する。</li><li><strong>Fail explicit：</strong>不正cwd、非対応language、型違反payloadを内部timeoutや曖昧な500へ持ち込まず、早期4xxまたは破棄へ変換する。</li><li><strong>Streaming correctness：</strong>NDJSONやSSEのchunk境界、BOM、connection reuseをSDK間で揃え、観測値や最初のeventを失わない。</li><li><strong>Pinned compatibility evidence：</strong>E2B互換を名称だけで主張せず、SDK、envd、kernel、Firecracker、template、restore recipeの正確なtupleを記録する。</li></ul>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>運用PoCでは次をrelease gateへ加える。</p><ul><li>active exploitationを想定したtabletop exerciseを行い、private advisory作成、内部通知、CRA steward連携、複数SDKへのcoordinated fix、公開advisoryまでのownerと時刻を記録する。</li><li>Guardrail mask対象requestにtool call／result、画像、cache marker、nameを混在させ、mask後もID参照とprovider validationが成立するか確認する。</li><li>画像前後にtextを置くedge caseで順序・cache markerが変わる既知制約を評価し、semantic差が許容できなければrejectへ倒す。</li><li>OpenSandboxのinvalid cwd、非kernel language、非object renew payload、既に消えたJupyter sessionをnegative testし、400／cleanup／dropがrunbook通りか確認する。</li><li>Go metrics streamを低頻度で流して各snapshotが即時届くか、Kotlin SSEへBOMを付けても最初のeventを失わないかをcross-SDK conformance testへ入れる。</li><li>Restart recycle strategyを使うclusterでは追加された<code>pods/exec</code>権限の対象namespace・ServiceAccount・audit logを確認し、不要なdeploymentでは権限を付与しない。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>MCP CRA policyが各official SDKの<code>SECURITY.md</code>とincident runbookへ展開されるか</li><li>agentgateway Guardrail修正を含む次期releaseと、画像前後text／cache markerの残存制約</li><li>OpenSandbox 1.2.1 stableへのexecd・SDK・Helm修正収録</li><li>OSEP-0027 Gate 0のmaintainer合意、envd-only templateのREADY／credential初期化検証</li><li>A2A v1.0 documentationのrole、version、JSON構文修正とconformance CI</li><li>Attestation &amp; Evidence WG proposalのco-chair、liaison、TC review移行</li><li>AAIF TC／project proposalsの正式採択、11月15日Ulaanbaatar community eventと11月19～20日Nairobi Summitの公開成果物</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP EU CRA stewardship guidance",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/122e27e869b71a7947661b60c1cb10dc512346fa"
      ],
      [
        "agentgateway webhook Guardrail structure-preserving mask",
        "https://github.com/agentgateway/agentgateway/commit/063df1f94edb5c6e1c7d66281776bf02534a62c0"
      ],
      [
        "OpenSandbox execd shared transport",
        "https://github.com/opensandbox-group/OpenSandbox/commit/f500745f36d6bfb0e9290324a7b125ac29428b98"
      ],
      [
        "OpenSandbox invalid context cwd fail-fast",
        "https://github.com/opensandbox-group/OpenSandbox/commit/0119815b53d12097477dbb0399ea45bcc8ef4175"
      ],
      [
        "OpenSandbox delete gone Jupyter session context",
        "https://github.com/opensandbox-group/OpenSandbox/commit/074ae99ecc02e93decdc4470210a509bae3031f4"
      ],
      [
        "OpenSandbox renew-intent payload validation",
        "https://github.com/opensandbox-group/OpenSandbox/commit/ef1451397ea6c51b1fd9d8eb2b476b46dc886036"
      ],
      [
        "OpenSandbox Kotlin SSE BOM fix",
        "https://github.com/opensandbox-group/OpenSandbox/commit/3779b093851ba551b6d45c4953eefd9525576a31"
      ],
      [
        "OpenSandbox Go metrics NDJSON streaming fix",
        "https://github.com/opensandbox-group/OpenSandbox/commit/e3c16a630da1d1683a50f8b098ec61871478e766"
      ],
      [
        "OpenSandbox OSEP-0027 Gate 0 tracking",
        "https://github.com/opensandbox-group/OpenSandbox/issues/2839"
      ],
      [
        "A2A v1 role example issue",
        "https://github.com/a2aproject/A2A/issues/2460"
      ],
      [
        "A2A Agent Card example issue",
        "https://github.com/a2aproject/A2A/issues/2461"
      ],
      [
        "AAIF Attestation & Evidence WG proposal",
        "https://github.com/aaif/working-group-proposals/issues/6"
      ],
      [
        "AAIF official projects",
        "https://aaif.io/projects"
      ],
      [
        "AAIF official events",
        "https://aaif.io/events"
      ]
    ]
  },
  {
    "date": "2026-11-14",
    "level": "MEDIUM",
    "tags": [
      "Operations",
      "Security",
      "MCP",
      "A2A"
    ],
    "title": "E2B互換案とGateway実効状態の整合",
    "summary": "OpenSandboxはE2B互換プロファイルをdraft化。agentgatewayはstatus誤表示と入力欠落を修正した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>前回レポート以降、OpenSandboxはE2B SDKからFast Sandboxを利用するための<strong>任意互換プロファイル</strong>をOSEP-0027として追加した。agentgatewayは、転送不能なdelegated routeを<code>ResolvedRefs=True</code>と表示していた不整合、MessagesからResponsesへ変換する際にdocument blockを黙って捨てる問題、重複Host headerの受理を修正した。gooseはpromptを含むrequest logをUnix上でowner-onlyへ制限し、OpenEnvは同一sessionへ複数WebSocketが接続した際のidle reaper競合を修正した。</p><p><strong>分析：</strong>本日の共通テーマは、API互換そのものよりも「互換層が入力を欠落させない」「control planeのstatusがdata planeの実効状態を表す」「監査・運用artifactが適切な権限で保存される」という運用品質である。新しい正式releaseやAAIF project採択は確認されず、変更はmain統合またはdraft proposal段階である。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>OpenSandboxがE2B互換を任意プロファイルとして提案</h3><p>OSEP-0027は、E2Bの主要SDK workflowをOpenSandbox Fast Sandboxへ接続するcontrol-plane adapterと<code>envd</code> deliveryを定義する。既存OpenSandbox APIを置き換えるのではなく、二つのSDK経路を併存させ、create、connect、commands、filesystem、timeout、manual pause／full-state resumeなどを段階的に検証する設計である。互換profileを明示することで、E2B固有挙動をOpenSandbox core contractへ無制限に持ち込まない点が重要だ。現状のstatusは<code>draft</code>で、実装済み機能や1.2.1収録を意味しない。</p><h3>agentgatewayが「緑だが転送不能」を修正</h3><p>delegated child HTTPRouteのbackendが存在しなくても、statusが常に<code>ResolvedRefs=True</code>になる問題を修正した。data planeは既にrouteをdropしていたため、従来は実際には使えないrouteを監視系がhealthyと判断し得た。修正後はconversion errorをstatusへ伝播し、missing backendなどを<code>ResolvedRefs=False</code>として報告する。GitOpsや自動rollbackでは、この種のstatus fidelityが安全性を左右する。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>OpenSandbox：</strong>OSEP-0027をdraft追加。あわせてFast Sandboxのhardening検証が進む一方、operatorが与えた<code>EXECD_ISOLATION_CONFIG</code>をrequest envで上書きできる可能性を指摘するissueも開いている。互換adapterの利便性と、request境界でのreserved key保護を同時に確認する必要がある。</li><li><strong>agentgateway：</strong>delegated routeの実際の<code>ResolvedRefs</code>をstatusへ反映。MessagesのdocumentをResponsesの<code>input_file</code>／<code>input_text</code>へ変換し、表現不能なsourceはsilent dropではなくerrorにした。さらに重複Host headerを拒否し、request authorityの曖昧性を縮小した。いずれもmainへの統合で、v1.7.0以降の正式release収録待ち。</li><li><strong>goose：</strong>Unixでlog directoryを<code>0700</code>、request logを<code>0600</code>へ制限。symlink、所有者不一致、hard linkを検査し、旧versionが作成した緩いpermissionも縮小する。request logにはfull promptが入り得るため、単なるfile permission調整ではなくlocal information disclosure対策である。最新版は引き続きv1.59.0で、この修正は未収録。</li><li><strong>OpenEnv：</strong>同一sessionに複数WebSocketが接続した場合、処理中operationをsetではなくcountで管理するよう修正。片方のsocketが終了しても別socketのstep実行中はidle reaperがenvironmentを閉じない。</li><li><strong>A2A：</strong>partner list更新が中心。仕様例の一部がrequiredな<code>messageId</code>を欠くissueが新規登録されたが、protocol revisionやformal releaseはない。</li><li><strong>MCP：</strong>前回報告したWG-sponsored SEP process以降、監視窓内の新しいcore protocol変更はない。</li><li><strong>Agent Router／AGENTS.md／Agent Skills／Open Responses：</strong>報告対象となる重要な新commit・formal releaseは確認されなかった。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIF公式project一覧は引き続き10件で、Technical Committeeによる新規加入、卒業、stage変更、認定制度変更は確認できなかった。project proposals／working-group proposalsにも、前回以降に確定した採択はない。</p><p>OSEP-0027はOpenSandbox内のenhancement proposalであり、AAIF全体の標準ではない。E2B互換の初期profileを狭く定義し、delivery gateとcommunity workstreamを分ける構造は、互換性を「全面的に同じ」と宣言せず、検証可能なcapability setとして管理する点で実務的である。</p><p>A2Aの<code>messageId</code>不足は仕様本文ではrequired、exampleでは欠落というdocumentation conformance問題であり、厳格実装がexampleを拒否し得る。修正が入るまではexampleをgolden fixtureとして無条件に信用しない方がよい。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<ul><li><strong>Compatibility profile：</strong>API名の互換だけでなく、lifecycle、timeout、pause／resume、error、cleanupまでをcapability単位で宣言する。</li><li><strong>Effective-state observability：</strong>controllerがdesired stateを受理したかではなく、実際にbackendが解決されtrafficを処理できるかをstatusへ反映する。</li><li><strong>Lossless translation：</strong>provider間format変換で未対応入力を黙って落とさず、型付きerrorで停止する。誤った成功応答より明示的失敗を優先する。</li><li><strong>Local artifact hardening：</strong>prompt、tool input、responseを含むlogは秘密情報として扱い、permission、symlink、ownership、retentionを一体で制御する。</li><li><strong>Session concurrency accounting：</strong>session単位のbooleanではなくoperation数を数え、複数transportや再接続時のresource reclamationと処理中状態を正しく分離する。</li></ul>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCとrelease gateでは次を優先する。</p><ul><li>E2B互換adapterでcreate、connect、command、file transfer、manual pause／resume、timeout、cleanupを同一fixtureで比較し、非対応capabilityを明示する。</li><li>存在しないServiceを参照するdelegated routeを投入し、data plane dropと<code>ResolvedRefs=False</code>が同時に観測できるか確認する。</li><li>PDF／URL／file ID／text documentをMessagesからResponsesへ変換し、modelが実際に内容を参照したかをcanary questionとtraceで検証する。未対応sourceは成功扱いにしない。</li><li>重複Host、Hostと<code>:authority</code>の不一致、proxy chain経由のauthorityをnegative testし、route・OAuth resource・audit logが同じidentityを指すか確認する。</li><li>goose request logの新規fileが<code>0600</code>、directoryが<code>0700</code>であること、既存の緩いpermissionが縮小されること、symlink／hard linkがfail closedになることを試験する。</li><li>OpenEnvで同一sessionへ2本以上のWebSocketを接続し、一方の短いoperation終了後も他方の長時間stepがidle reaperに閉じられないことを確認する。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OSEP-0027のstatus遷移、reference adapter、compatibility fixture、1.2.x／次期releaseへの収録範囲</li><li><code>EXECD_ISOLATION_CONFIG</code>などoperator-owned env keyの上書き防止</li><li>agentgatewayのstatus、document変換、duplicate Host修正を含む次期正式release</li><li>agentgateway timeout retry issue #4388とMCP discoveryのfail-open semantics</li><li>goose request-log保護の正式release収録とWindows側の同等control</li><li>OpenEnvのmulti-socket session修正を含むreleaseとidle-reaper telemetry</li><li>A2A specification exampleの<code>messageId</code>修正とconformance testへの反映</li><li>AAIF TC／Working Groups／project proposalsの正式採択、MCP Dev Summit Nairobiの公開成果物</li></ul>"
      }
    ],
    "sources": [
      [
        "OpenSandbox OSEP-0027 commit",
        "https://github.com/opensandbox-group/OpenSandbox/commit/e564cd1896ffa0d53a4ae09a7c610e30c26bb5f5"
      ],
      [
        "OpenSandbox issue #2834 — reserved execd config env keys",
        "https://github.com/opensandbox-group/OpenSandbox/issues/2834"
      ],
      [
        "agentgateway delegated route ResolvedRefs fix",
        "https://github.com/agentgateway/agentgateway/commit/a8cf9d718d7dc6b396a9c944027e154c455b5e3a"
      ],
      [
        "agentgateway Messages document conversion fix",
        "https://github.com/agentgateway/agentgateway/commit/ee377fe7e9ed2a6583507a46de8170f4817a4edd"
      ],
      [
        "agentgateway duplicate Host rejection",
        "https://github.com/agentgateway/agentgateway/commit/c5119558780499edd1f63493e6a287fc1359032d"
      ],
      [
        "goose request log permission hardening",
        "https://github.com/aaif-goose/goose/commit/2734890948f73c910b778e04f35f1a1c23a6ecc0"
      ],
      [
        "OpenEnv in-flight operation accounting fix",
        "https://github.com/openenv/OpenEnv/commit/c477f92b480a713f11fa721a4a733cb0c5c6138a"
      ],
      [
        "A2A issue #2453 — required messageId missing from examples",
        "https://github.com/a2aproject/A2A/issues/2453"
      ],
      [
        "AAIF official projects",
        "https://aaif.io/projects"
      ],
      [
        "AAIF official events",
        "https://aaif.io/events"
      ]
    ]
  },
  {
    "date": "2026-11-13",
    "level": "MEDIUM",
    "tags": [
      "Operations",
      "MCP",
      "Security",
      "A2A"
    ],
    "title": "OpenSandbox RC2、SEPをWGスポンサー制へ",
    "summary": "Resource-aware復元とfail-closed運用をRCへ収録。MCPはSEPの責任主体を個人からWGへ移した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>OpenSandboxは<code>1.2.1-rc.2</code>をpre-releaseとして公開し、resource-awareなCPU／memory形状の保存・復元、unknown fieldの422拒否、controller再起動時のlive sandbox Pod保護、network policyのfail-open修正を収録しました。stable <code>1.2.1</code>向けversion整合とrelease notesもmainへ統合されましたが、stable tag／releaseはまだ確認できません。MCPはSEPの通常スポンサーを個人MaintainerからWorking Groupへ移し、未スポンサー案を正式SEPではなくdraft PRとして扱う手順へ更新しました。</p><p><strong>分析：</strong>今日の軸は、sandboxの実効状態をartifactへ残して復元することと、標準化提案の責任主体を継続的なgroupへ置くことです。runtimeの再現性と標準化の説明責任を、個人の記憶ではなく検証可能なstateとprocessへ寄せています。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>OpenSandbox 1.2.1-rc.2</h3><p>OSEP-0026により、templateの実効CPU／memory形状をbuild時に記録し、<code>ResourceAware</code> poolでper-sandbox limitとして適用、snapshot restoreでも元のlimitを再生します。従来はshaped sandboxを復元するとpool defaultへ戻る、またはFastPathが拒否する経路がありました。さらに、unknown fieldを黙って無視せず422で拒否し、誤記した<code>readonly</code>やvolume optionが安全でない既定動作へ落ちるのを防ぎます。</p><p>network側では、無関係なscopeのPATCHで既存denyが消えるfail-openを修正し、experimental subject runtimeは現在のfence／generation／digestに対するACKがなければdata plane readyを503で拒否します。RCではimageが公開され、SDK／CLI packageはstable bumpまで保留です。</p><h3>MCP：SEPをWorking Group起点へ</h3><p>proposalはroadmapとの整合を確認し、該当WGでconsensusを得てからWGがsponsorし、Core Maintainersへ送る流れになりました。未スポンサー案は<code>wg-support-needed</code>付きdraft PRで、正式なSEP statusを持ちません。Core Maintainerによる直接sponsorは例外です。proposal数を増やすより、実装・追跡まで担うgroup ownershipを明確にする変更です。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>OpenSandbox：</strong><code>1.2.1-rc.2</code>を公開。stable <code>1.2.1</code>のrelease note、chart、SDK version整合はmainへ統合済みですが、stable release自体は未確認です。</li><li><strong>MCP：</strong>WG-sponsored SEP processに更新。Registry v1.8.9のdocsも取り込み、複数server名で同一remote URLを共有できる説明やaggregatorの差分同期を反映しました。core protocolの新versionではありません。</li><li><strong>goose：</strong>MCP client capabilityを<code>elicitation: {form:{}}</code>として明示し、serverが対応方式を判定できるようにしました。<code>rmcp</code> 3.9.0へ更新する一方、<code>RUSTSEC-2026-0459</code>はapplication-owned session DBを前提に一時ignoreしています。同一userによるDB／WAL書換えまでは防がないと明記されており、正式release未収録です。</li><li><strong>OpenEnv：</strong>digest-pinned imageを使うHarbor taskをHF Jobs上で<code>openenv validate --sandbox hf-sandbox</code>実行可能にしました。flavor capacityを事前検証し、job cancel後の停止確認に失敗するとcleanup incompleteとしてERRORにします。</li><li><strong>agentgateway：</strong>offline OSS scanner imageのbuild修正のみ。LLM backend timeoutでper-request retryが発火しないissue #4388は未解決です。</li><li><strong>A2A／Agent Router／AGENTS.md：</strong>前回以降に重要な仕様・実装commit、新formal releaseは確認できませんでした。</li><li><strong>Agent Skills／Open Responses：</strong>報告対象となる重要差分は確認できませんでした。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Observability &amp; Traceability WGの11月11日meeting notesでは、ATIF v2のagent trajectory形式とOpenTelemetry GenAI semanticsの整合、agent behavior trace model、Agentic Observability white paperが議論されました。ただしmeeting summaryであり、採択済みAAIF specificationではありません。Technical Committeeによる新規project加入・卒業・stage変更、認定制度変更は確認できませんでした。Attestation &amp; Evidence WG案とAgentic Resource Registry案も更新されていますが、いずれもproposal段階です。</p><p><strong>分析：</strong>trajectoryを単なるlog exportではなく、長時間workflowを再現・評価できるportable artifactとして扱う方向が見えます。OTelとの変換規則が固まれば、runtime telemetryとevaluation datasetを二重収集せずに済む可能性があります。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>Sandboxでは「同じimage」だけでなく、CPU／memory limit、VMM version、network policy ACKまで復元対象へ広がっています。artifact digestが同じでもresource shapeやpolicy generationが違えば、性能・安全性・評価結果は再現できません。</p><p>MCPのform elicitation capability明示は、単なるboolean対応から対応方式のnegotiationへ進む例です。一方、gooseが一時受容したSQLite advisoryは、local application DBをtrustedとみなす境界を示します。session directory permissionだけで十分か、desktop sync、backup、shared workspaceを含めて脅威modelを再確認する必要があります。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoC／upgrade検証では次を確認してください。</p><ul><li>OpenSandbox RC2でsnapshot前後のCPU／memory limitとcgroup値が一致し、非対応poolではfieldを黙って適用しないこと。</li><li>controller restart直後にlive sandbox Podがevictされず、network policyの部分PATCHでも既存denyが残ること。</li><li>unknown fieldを含むcreate requestが422となり、安全でないdefaultへ落ちないこと。</li><li>gooseがform elicitationだけを宣言し、未対応方式のserver requestを誤受理しないこと。</li><li>session DBとWALを同一userが書換えられる環境を洗い出し、RUSTSEC例外をSBOM／risk registerへ期限付きで記録すること。</li><li>HF Jobs validationでimage digest、flavor、namespace、job IDをevidenceへ残し、cancel後60秒以内の停止を確認すること。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenSandbox stable <code>1.2.1</code> tag、SDK／CLI package、RC2からの差分。</li><li>OpenSandbox issue #2770のOTLP success誤記録と#2768のEOF待ちtimeout。</li><li>MCPの<code>wg-support-needed</code> draftから正式SEPへ進む所要時間とWG負荷。</li><li>gooseのSQLite advisory例外解除、SQLx／libsqlite更新、次期formal release。</li><li>ATIF v2、OTel GenAI semantics、agent behavior trace modelの相互変換仕様。</li><li>agentgateway #4388のtimeout retry semantics。</li><li>AAIF TC、Working Groups、project proposalsの正式な採択・stage変更。</li></ul>"
      }
    ],
    "sources": [
      [
        "OpenSandbox 1.2.1-rc.2 release",
        "https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.2.1-rc.2"
      ],
      [
        "OpenSandbox — prepare 1.2.1 umbrella release",
        "https://github.com/opensandbox-group/OpenSandbox/commit/dc4c26eaf06131c74c1067ec62e309d11f77040d"
      ],
      [
        "OpenSandbox — network security rules hot reload",
        "https://github.com/opensandbox-group/OpenSandbox/commit/b69b269a5425554ce6c67e28caf579248c1a9d63"
      ],
      [
        "MCP — Working Group sponsored SEP process",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/99a8e4605c4278b6f905c98e585f98b393b15623"
      ],
      [
        "MCP — Registry v1.8.9 documentation",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/06e923405df3df242f1471b9300d9db90ebd10fd"
      ],
      [
        "goose — declare form elicitation capability",
        "https://github.com/aaif-goose/goose/commit/b52c291687dd07bf9c59353b4dfb619dcc1ab954"
      ],
      [
        "goose — rmcp 3.9.0 and temporary SQLite advisory exception",
        "https://github.com/aaif-goose/goose/commit/910d084edd7b6eaddae8ca5c2c99a1b14777333d"
      ],
      [
        "OpenEnv — Harbor validation on HF Sandbox",
        "https://github.com/openenv/OpenEnv/commit/ca6df26a616ccfa38dc7fb8cd7589531e2074c1f"
      ],
      [
        "agentgateway — timeout retry issue #4388",
        "https://github.com/agentgateway/agentgateway/issues/4388"
      ],
      [
        "AAIF Observability & Traceability WG — 2026-11-11 meeting notes",
        "https://github.com/aaif/wg-observability-and-traceability/commit/42e2b81f3de6120743bf52ac31de5c63cda920a2"
      ],
      [
        "AAIF Working Group Proposal — Attestation & Evidence #6",
        "https://github.com/aaif/working-group-proposals/issues/6"
      ],
      [
        "AAIF Project Proposal — Agentic Resource Registry #59",
        "https://github.com/aaif/project-proposals/issues/59"
      ],
      [
        "AAIF News",
        "https://aaif.io/news"
      ]
    ]
  },
  {
    "date": "2026-11-12",
    "level": "MEDIUM",
    "tags": [
      "MCP",
      "Operations",
      "A2A",
      "Security"
    ],
    "title": "MCPが半年周期を固定、失敗の明示化が前進",
    "summary": "次期仕様は2027-03-30。gooseとOpenSandboxは途中失敗や入力不備を機械判定しやすくした。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>MCPは仕様releaseを原則3月・9月の最終火曜日とする半年周期へ移し、次回を2027年3月30日、versionを<code>2027-03-30</code>としました。gooseはprovider stream内のerror event、壊れたJSON、正常な終端eventがない早期切断を成功扱いせず、呼び出し元へ返す修正をmainへ統合。OpenSandboxもnetwork policy／Fast Sandbox route／不正なpool specを構造化された4xx errorへ写像しました。</p><p><strong>分析：</strong>今日の共通項は「新しいagent能力」より、release時期と失敗状態を機械判定できるようにすることです。長時間・多段のagent workflowでは、曖昧な成功や500への丸め込みが再実行、課金、監査を壊します。calendarとerror contractを固定する変更は、Agentic Opsの土台として重要です。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>MCP：仕様を年2回のrelease trainへ</h3><p>proposalが間に合わない場合は仕様全体を遅らせず、後続releaseへ送る方針です。Luca ChangがDen Delimarsky、David Soria Parraとともに次cycleのrelease managerへ加わります。SDK betaやproposal deadlineもrelease日から逆算して共有するため、実装者は「specが止まる時点」を前提に互換試験を組めます。これはprocess変更であり、本日時点のstable spec更新ではありません。</p><h3>file transfer extensionは実験段階</h3><p>MCPは<code>io.modelcontextprotocol/files</code> extensionを公開しました。大容量byte列をmodel contextへ通さず、client、tool、外部storage間で直接転送する設計で、<code>2026-07-28</code>以降を対象とします。ただし未承認・reference implementationなしの実験で、任意機能です。年内stable化を目標としていますが、現時点でproduction依存を固定する段階ではありません。</p><h3>goose：途中切断を正常完了に見せない</h3><p>Anthropic系streamのerrorをauthentication、rate limit、billing、context length、server errorへ分類し、decode失敗も無視せず返すようになりました。さらに正常なmessage stopがないstreamをpremature completionとして扱います。途中まで生成されたtool callを実行してしまう事故を抑える、fail-closed寄りの修正です。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>半年release cycleと実験的file transferを公開。新stable specではありません。</li><li><strong>goose：</strong>stream error／早期終了を表面化。durable executionのDapr連携案とMCP app proxyのiframe hardening案はissue段階で未統合です。</li><li><strong>Agent2Agent（A2A）：</strong>spec siteのmain pageを刷新。push notification config不存在時のerrorがPython／Javaの404、JS／Goの500系に分かれる問題はTSC Review中で、canonical errorは未決定です。</li><li><strong>OpenSandbox：</strong>policy validationを<code>SANDBOX::INVALID_PARAMETER</code>、Fast Sandbox不在を構造化404、Kubernetesが拒否したpool specを400へ変換。SDKがretry可否を判定しやすくなりました。一方、失敗したdownloadをOTLP metricがsuccessと記録するissueと、Go SDKがexecution完了後もEOFを待ってtimeoutするissueは未解決です。</li><li><strong>agentgateway：</strong>model catalog更新以外の重要なmain差分と新formal releaseは確認できませんでした。</li><li><strong>Agent Router：</strong>前回のsecurity dependency修正以降、重要な新差分／releaseは確認できませんでした。</li><li><strong>AGENTS.md：</strong>仕様上の新commitなし。Agent Skills、Open Responses、OpenEnvも前回以降の重大な仕様・governance変更は確認できませんでした。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>MCPのrelease guidanceはSEP-3398を事実上の運用指針とし、個別proposalの遅れと仕様releaseを切り離します。AAIF Technical Committee、Working Groups、project proposal群では、前回以降に採択・卒業・stage変更が確定した新案件は確認できませんでした。Linux FoundationのAgent Name Service発表は関連領域の動きですが、AAIFの新hosted projectとしては発表されていません。</p><p><strong>分析：</strong>年2回のrelease trainはenterprise導入のchange windowを作りやすくします。一方、experimental extensionやTSC Review中のerror semanticsをstable仕様と混同しないよう、採択状態をdependency台帳に持つ必要があります。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>file transferは「file本体をLLM contextへ載せる」方式から、modelにはmetadataとticketだけを見せ、data planeはstorageへ直送する方式へ向かっています。token消費、memory、機密data露出を減らせる反面、署名付きURLの寿命、destination制約、content-type／size検証、転送監査が新しいcontrol pointになります。</p><p>もう一つは、provider／sandbox／agent間で失敗をtyped errorへ正規化する流れです。HTTP statusだけでなく、retryable、operator action required、authentication、quota、invalid inputを区別できれば、agentが無限retryするのを防ぎ、SLOとcostを同じeventから追跡できます。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>PoCでは次を確認してください。</p><ul><li>MCP：2027年3月30日から逆算し、proposal freeze、SDK beta、client/server compatibility testをrelease calendarへ登録する。</li><li>file transfer：large fileをmodelへinlineしないこと、upload ticketのscope／TTL、egress allowlist、malware scan、hash照合、監査logを確認する。</li><li>goose：streamをmessage stop前に切断し、toolが実行されず明示的errorになることをfailure injectionで検証する。</li><li>A2A：存在しないpush configを各SDKへ送り、HTTP／gRPC statusとretry policyの差を記録する。</li><li>OpenSandbox：不正policy／pool specが4xx typed errorになることに加え、失敗downloadのmetricがsuccessにならないかnegative testを置く。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>MCP file transfer extensionのapproval、reference implementation、security review、stable化。</li><li>2027-03-30 release向けproposal deadlineとSDK beta／freeze日程。</li><li>gooseのstream修正を含む正式releaseと、durable execution／iframe hardening issueの採否。</li><li>A2A issue #2126のcanonical error決定とSDK横断test。</li><li>OpenSandbox issue #2770（OTLP success誤記録）と#2768（EOF待ちtimeout）の修正統合。</li><li>AAIF Technical Committee／Working Groupsの新規採択、project stage変更、security・observability guidance。</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP Blog — A More Predictable Release Cycle for MCP",
        "https://blog.modelcontextprotocol.io/posts/mcp-release-cycle/"
      ],
      [
        "MCP Blog — Exploring File Uploads and Downloads in MCP",
        "https://blog.modelcontextprotocol.io/posts/exploring-file-uploads-and-downloads-in-mcp/"
      ],
      [
        "MCP — release cycle commit",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/9a67316897f90f97bcd2ee939ca8e7e1532a27d3"
      ],
      [
        "goose — surface stream errors and premature completion",
        "https://github.com/aaif-goose/goose/commit/0f8a0b99fda6017fa949e4356a0652f3e2273a26"
      ],
      [
        "goose — Durable Execution proposal #13445",
        "https://github.com/aaif-goose/goose/issues/13445"
      ],
      [
        "goose — harden MCP app proxy iframe #13444",
        "https://github.com/aaif-goose/goose/issues/13444"
      ],
      [
        "A2A — canonical missing push-config error #2126",
        "https://github.com/a2aproject/A2A/issues/2126"
      ],
      [
        "A2A — specification main page update",
        "https://github.com/a2aproject/A2A/commit/ff00f967ecf48dffccf92c8f98042c72230139ce"
      ],
      [
        "OpenSandbox — structured policy errors",
        "https://github.com/opensandbox-group/OpenSandbox/commit/c2d7ca41c69638da1dba575fee9f4215fb8683b6"
      ],
      [
        "OpenSandbox — invalid pool spec returns 400",
        "https://github.com/opensandbox-group/OpenSandbox/commit/4ac3edeab94ab885c63fbc2d4639119a8ec2dd19"
      ],
      [
        "OpenSandbox — failed download telemetry mismatch #2770",
        "https://github.com/opensandbox-group/OpenSandbox/issues/2770"
      ],
      [
        "OpenSandbox — Go SDK waits for EOF #2768",
        "https://github.com/opensandbox-group/OpenSandbox/issues/2768"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF News",
        "https://aaif.io/news"
      ]
    ]
  },
  {
    "date": "2026-11-11",
    "level": "HIGH",
    "tags": [
      "Security",
      "MCP",
      "Operations",
      "A2A"
    ],
    "title": "脆弱性を潰し、MCP鍵と高速tier計測を運用可能に",
    "summary": "Agent Routerは到達可能な脆弱性を解消。MCP鍵ローテーションと高速tier課金も実運用へ寄った。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>Agent Routerは<code>govulncheck</code>で到達可能と判定された11件と、Trivyが検出した高severityの<code>go-jose</code>脆弱性に対応するdependency更新をmainへ統合しました。同時に、MCP session暗号化のfallback seedを既存Kubernetes Secretから読めるようにし、agentgatewayはAnthropic fast modeを<code>usage.speed</code>から識別してfast rateで計上する修正を統合しました。</p><p><strong>分析：</strong>今日の差分は新機能の量より、既存のagent trafficを安全かつ正しく運用するcontrolが中心です。脆弱性、鍵ローテーション、利用量・課金という別々の問題が「実際に適用された状態を観測し、監査可能な値として残す」方向へ収束しています。いずれもmain上の変更で、新しいformal releaseを意味しません。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>Agent Router：到達可能な脆弱性を解消</h3><p><code>x/net</code>、<code>x/crypto</code>、OpenTelemetry log SDK／exporter、<code>moby/go-archive</code>、<code>klauspost/compress</code>にまたがる11件を修正版へ上げ、controllerとgateway imageで検出された<code>go-jose/v4</code>も4.1.6へ更新しました。更新後の<code>govulncheck</code>は到達可能な問題を報告しないとされています。運用側は「mainで修正済み」と「利用中release／imageで修正済み」を分け、次の配布artifactでSBOMとscanを再確認すべきです。</p><h3>MCP session鍵のfallbackも外部Secret化</h3><p>Helmに<code>controller.mcp.sessionEncryption.fallback.existingSecret</code>が加わりました。primary seedだけでなく、rotation中に旧sessionを復号するfallback seedもSecret manager／GitOps管理のSecretから注入できます。旧seedをvaluesへ平文複写せず、sessionを維持したままrotationできる構成です。</p><h3>agentgateway：Anthropic fast modeの2倍過小計上を修正</h3><p>Anthropicはfast modeを<code>service_tier</code>ではなく<code>usage.speed</code>で返すため、従来はstandard rateで計上されていました。buffered、streaming、detect modeで<code>speed=fast</code>を正規化し、catalogにfast tierを追加します。gateway telemetryをquotaやchargebackに使う環境では、過去期間の再集計可否も確認対象です。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>前回のcommunity documentation再構成以降、protocol／governanceの重要な新commitはありません。直近はdevelopment dependency更新で、stable specificationの新versionではありません。</li><li><strong>goose：</strong><code>advertised_tools</code>を未回答tool requestの間だけ保持し、完了済みmessageやcheckpointへ繰り返し永続化しない修正を統合。長いsessionのDB肥大とmetadata重複を抑えます。tool image batch順序、Bedrock非streaming時のtruncation報告、MCP exampleのTokio runtimeも修正され、mainのversionは1.59.0へbumpされました。</li><li><strong>agentgateway：</strong>Anthropic fast tierの計測・catalog対応が中心。新formal releaseは未確認です。</li><li><strong>Agent Router：</strong>脆弱性とMCP fallback Secretに加え、finalizer write競合時にreconcileを再queueする修正を統合。削除処理のstuck回避に効きます。</li><li><strong>OpenSandbox：</strong>不正なfile search globを400で拒否し、空のegress targetをCLI usage errorに変更。network isolation guideのPython例も実APIへ修正しました。</li><li><strong>OpenEnv：</strong>validation benchでstartup fault witness、完全なbundle inventory、想定外のdirect Hugging Face start拒否を強化。環境が「起動した」だけでなく証拠bundleの完全性を判定する方向です。</li><li><strong>A2A／AGENTS.md：</strong>監視窓内に新実装commit／releaseはありません。A2Aの最新mainは11月5日、AGENTS.mdは9月10日のままです。</li><li><strong>Agent Skills／Open Responses：</strong>監視窓内の重要な新規差分は確認できませんでした。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>Attestation &amp; Evidence Working Group案：</strong>AAIF proposal #6は11月10日に更新されましたが、labelは<code>New</code>、issueはopenで、TC承認済みWGではありません。案はagentのaction、decision、authorization、outcomeについて、組織境界を越えてoffline検証できるportable evidence bundle、witness／root-of-trust分類、90日でのEvidence Classes and Gap Analysisを提案します。Observability &amp; Traceabilityが「何を観測したか」を扱うのに対し、AE-WG案は「第三者が後から検証できる証拠として何を残すか」を分離する構想です。</p><p>AAIF Technical Committeeの公式tableは10 projectのままで、監視窓内に新しい加入・卒業・stage変更はありません。OpenEnvとAgent Skillsのproposal issueは更新対象に現れましたが、両者はすでに公式table掲載済みで、新規加入ニュースとしては扱いません。AAIF／Linux Foundationの公式news、認定、eventにも新しい正式発表は確認できませんでした。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>1. Security scanをrelease判定へ結ぶ：</strong>mainのscan cleanだけでなく、配布image、Helm chart、transitive dependency、SBOMの一致までrelease gateにする必要があります。</p><p><strong>2. Secret rotationをsession continuityと同時設計する：</strong>primary／fallbackの二鍵期間、revision、rollout、旧鍵廃棄を明文化すると、MCP sessionを切らずにcredential hygieneを保てます。</p><p><strong>3. Evidenceをtelemetryの次の層として扱う：</strong>OpenEnvのvalidation witnessとAE-WG案は、logの有無から、誰がどの条件で生成し完全性をどう検証するかへ焦点を移しています。</p><p><strong>4. 課金semanticをprovider差分から正規化する：</strong><code>service_tier</code>と<code>speed</code>のfield差はgatewayで共通semanticへ変換しないとbudget controlとSLO判断を誤らせます。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ul><li>Agent Router修正commitを含むimageをstagingでbuildし、<code>govulncheck</code>、Trivy、SBOM diffを保存する。修正release前にmain imageを使うなら例外承認とrollback先を明記する。</li><li>MCP seedをSecret manager管理にし、primary=A／fallback=Bからprimary=C／fallback=Aへrotation。既存session継続、新規暗号化、revision rollout、旧B無効化を確認する。</li><li>Anthropic fast requestをbuffered／streaming／detectで流し、<code>service_tier=fast</code>、token量、catalog rate、請求見積りの一致を検証する。</li><li>controllerへresourceVersion conflictを注入し、finalizer failure後の再queue、deletion latency、retry countを観測する。</li><li>OpenEnvでstartup witness欠落、duplicate key、bundle inventory欠落を負例にし、validationがfail closedになるか確認する。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Agent Routerの脆弱性修正とMCP fallback Secretが次のsigned release／containerへ入る時期。</li><li>agentgateway fast tier補正後のbilling reconciliation、dashboardとCEL policyへの影響。</li><li>goose 1.59.0のformal release artifactと、durable tool metadata修正のDB縮小効果。</li><li>Attestation &amp; Evidence WG案が<code>New</code>からTC reviewへ進むか、Observability、Identity、Security WGとの境界が明文化されるか。</li><li>OpenEnv validation witnessがRFC／releaseへ入り、portable evidence schemaが定義されるか。</li><li>MCP、A2A、AGENTS.mdの次の仕様・governance更新。変更がない状態も継続監視する。</li><li>AAIF project proposal、stage変更、MCPA certification、次回eventの公式発表。</li></ul>"
      }
    ],
    "sources": [
      [
        "Agent Router — clear govulncheck and Trivy findings",
        "https://github.com/theagentrouter/agent-router/commit/f954c0ab19e7708601f86fc2c54c9dfdee4b1383"
      ],
      [
        "Agent Router — existing Secret for MCP fallback seed",
        "https://github.com/theagentrouter/agent-router/commit/2c11deced19a4a63d8e6c5cbbb938d6b55793934"
      ],
      [
        "Agent Router — requeue finalizer write failures",
        "https://github.com/theagentrouter/agent-router/commit/165733c58c0edcc18fc315229349e8597aaa2c65"
      ],
      [
        "agentgateway — price Anthropic fast mode at fast rates",
        "https://github.com/agentgateway/agentgateway/commit/f75ea8c76271c5960bc4da4b00cf0894bd8785e1"
      ],
      [
        "goose — omit repeated advertised_tools from persisted metadata",
        "https://github.com/aaif-goose/goose/commit/72849d8e9c85a011b30ebac31dce8c0806cfff8c"
      ],
      [
        "goose — preserve tool-image batch ordering",
        "https://github.com/aaif-goose/goose/commit/72da1bc1d406bf70f8b25a51c0ab9c8c12ba92e8"
      ],
      [
        "goose — Bedrock truncation reporting",
        "https://github.com/aaif-goose/goose/commit/3cf332836a13e6adb864f4c028309a7e0b0b6d27"
      ],
      [
        "goose — Tokio runtime for MCP example",
        "https://github.com/aaif-goose/goose/commit/83d2e92e807372dff9dd61f8c9e46f6c4f070036"
      ],
      [
        "OpenSandbox — reject invalid file search pattern",
        "https://github.com/opensandbox-group/OpenSandbox/commit/383e84faf09de806fc33d2c6020b195fd56cf241"
      ],
      [
        "OpenSandbox — reject empty egress target",
        "https://github.com/opensandbox-group/OpenSandbox/commit/f12086664126de57a10e7edb6a4d32952fa7cab9"
      ],
      [
        "OpenEnv — validation evidence fixes",
        "https://github.com/openenv/OpenEnv/commit/029c08f8122c8059e4aa05cd5bfd08092a75db75"
      ],
      [
        "AAIF Working Group Proposal — Attestation & Evidence #6",
        "https://github.com/aaif/working-group-proposals/issues/6"
      ],
      [
        "AAIF Technical Committee — projects and stages",
        "https://github.com/aaif/technical-committee/blob/main/README.md"
      ],
      [
        "MCP — repository history",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commits/main/"
      ],
      [
        "A2A — repository history",
        "https://github.com/a2aproject/A2A/commits/main/"
      ],
      [
        "AGENTS.md — repository history",
        "https://github.com/agentsmd/agents.md/commits/main/"
      ],
      [
        "AAIF News",
        "https://aaif.io/news"
      ],
      [
        "Linux Foundation — press releases",
        "https://www.linuxfoundation.org/press"
      ],
      [
        "goose — releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "agentgateway — releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "Agent Router — releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ]
    ]
  },
  {
    "date": "2026-11-10",
    "level": "HIGH",
    "tags": [
      "MCP",
      "Security",
      "Operations",
      "A2A"
    ],
    "title": "Toolを遅延公開し、認可とsandbox起動をrequestへ束縛",
    "summary": "gooseがMCP toolを必要時に公開。Agent RouterとOpenSandboxは認可・起動境界をfail closedへ寄せた。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>gooseはMCP tool schemaを最初から全件modelへ渡さず、必要なtool名を<code>enable_tools</code>で有効化して次のresponseから利用する最小実装をmainへ統合しました。Agent RouterはOAuth Protected Resource Metadataの<code>resource</code>を固定設定ではなくrequestのscheme・authority・MCP pathから生成できるようにしました。OpenSandboxはFast Sandboxで、subjectに対応する最新policy snapshotがdata planeからACKされるまでactivationを503で止めるreadiness gateを導入しています。</p><p><strong>分析：</strong>共通点は、agentへ渡す能力、OAuthのresource identity、sandboxの通信policyを起動時の静的設定だけで確定せず、実際のrequestとcurrent stateへ束縛することです。いずれもmain上の変更であり、新しいformal releaseではありません。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>goose：MCP tool schemaを必要時にだけmodelへ公開</h3><p><code>GOOSE_TOOL_DEFERRAL: lookup</code>を有効にすると、gooseはMCP tool名をsystem instructionsへ載せますが、schemaはmodelへ即時advertiseしません。modelが<code>enable_tools</code>へ正確なmodel-visible tool名を渡すと、成功したtool responseに記録されたtoolだけが次のresponseで利用可能になります。platform toolは従来どおり即時利用でき、<code>GOOSE_TOOL_DEFERRAL_ALWAYS_LOAD</code>で常時公開するtoolも指定できます。</p><p>この変更は、多数のMCP serverを接続した際のcontext消費を抑え、Progressive Disclosureを実行経路へ入れるものです。一方、誤ったtool選択、二段階呼び出しによるlatency、権限の異なる同名tool、compactionやclear後の再有効化を検証する必要があります。</p><h3>Agent Router：OAuth resource identityをrequestから導出</h3><p>従来はMCPRouteへ外部URLを手動設定する必要があり、別hostname、非標準port、TLS終端構成ではmetadataの<code>resource</code>が実際の接続先とずれる可能性がありました。変更後は設定を省略でき、metadata documentと403 challengeはrequestのscheme、Host、MCP pathからresourceを生成します。401 challengeはEnvoy側で<code>X-Forwarded-Proto</code>とauthorityから生成します。固定値は引き続き優先されます。</p><p>hostごとのmetadata混同を避けるため、動的生成時は<code>Cache-Control: no-store</code>を付けます。host allow-listはproxyではなくHTTPRouteのhostname matchへ委ねるため、forwarded headerとGateway設定を含むE2E試験が重要です。</p><h3>OpenSandbox：policy ACK前のsandbox activationを拒否</h3><p>Fast Sandboxはcurrent control epoch、registration、fence、snapshot digestが一致したACKを確認するまで<code>data-plane-ready</code>を503にします。policy apply後にACK状態が変わった場合はdeny-firstへrollbackし、rollback失敗もpendingとして再試行します。古いchildや別registrationのACKで新しいsubjectをactiveにしないためのfail-closed化です。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>community documentationを再構成。SEP、Working／Interest Group、charter、communication、decision recordの入口を整理し、proposal discussionからsponsor、PR、番号付与までの経路を明文化しました。protocol schemaやstable specificationの新versionではありません。</li><li><strong>goose：</strong>deferred MCP toolsをmainへ統合。HTTP(S)の<code>GOOSE_DOCS_ROOT</code>を正しく扱う修正、voice instructionsの起動単位設定も入りました。native A2A serverとremote A2A delegationはissue #13388の提案段階です。</li><li><strong>Agent Router：</strong>request由来のProtected Resource Metadataに加え、Bedrockの<code>guardrail_intervened</code>をOpenAI互換の<code>finish_reason: content_filter</code>へ変換。正式releaseは1.2.1のままです。</li><li><strong>OpenSandbox：</strong>Fast Sandboxのsubject readiness gateとrollback再試行を統合。node-agent componentのmaintainer nominationも反映されました。正式release待ちです。</li><li><strong>agentgateway：</strong>model catalogとbrotli dependency更新が中心。standalone認証のdefaultがKubernetesのStrictと異なりOptionalになるissue #4355、MCP guardrailがerror／server-initiated messageを通すissue #4245、delegated routeが壊れていても<code>ResolvedRefs=True</code>を返すissue #4352はopenで、修正済みとは扱いません。</li><li><strong>A2A：</strong>前回報告したphysical-validity extension proposal以外に新しい実装commit・releaseはありません。</li><li><strong>AGENTS.md／OpenEnv／Agent Skills／Open Responses：</strong>監視窓内に重要な新規差分は確認できませんでした。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>MCP community process：</strong>仕様変更は関連WGで議論・承認し、discussionへのlinkをPRへ残す流れが再整理されました。GitHub organization memberでない提案者はdraft SEPとprototypeをgroup channelへ提示し、Maintainer sponsorがauthor名を保持してPRを開く経路を使います。meetingの自動記録は公式Google Meet transcriptionに限定し、第三者AI notetakerを許可しない規則も文書化されています。</p><p><strong>AAIF project proposal：</strong><code>nono</code> proposal #61は<code>TC Vote</code>へ進みました。kernel-enforced sandbox、credential保護、instruction／skill provenance、audit・recoveryを組み合わせ、goose、MCP、AGENTS.md、gateway群をhost側で補完するSandbox-stage提案です。ただしcontribution agreementはunsigned、paperworkはreview中で、加入決定ではありません。AGNTCY proposal #57はDirectory、OASF、SLIM、Identity、Observe、SHADI等をGrowth-stageでAAIFへ移す案を更新しましたが、labelは引き続き<code>New</code>です。</p><p>AAIF Technical Committee repository、新規卒業project、認定制度、AAIF／Linux Foundation公式newsには新しい正式決定を確認できませんでした。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>1. Capabilityを段階公開する：</strong>接続可能なtool全体をmodel contextへ常駐させず、候補名、schema有効化、実行の三段階へ分けます。context削減だけでなく、権限・consent・auditをtool activationへ結び付けられます。</p><p><strong>2. Resource identityをrequestへ束縛する：</strong>OAuth metadataのresource、401／403 challenge、実際のroute authorityが一致しなければ、token audienceやincremental authorizationの検証が崩れます。静的URL設定からrequest-derived identityへの移行が進んでいます。</p><p><strong>3. ACKを観測してからactiveにする：</strong>control planeがpolicyを送った事実ではなく、対象data planeが現在のdigestを適用したことをactivation条件にします。Agentic runtimeでもdesired stateとeffective stateの差を明示する設計です。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p><strong>deferred toolのPoC：</strong></p><ul><li>50〜500 tool接続時のprompt token、初回latency、tool selection精度をeager方式と比較する。</li><li><code>enable_tools</code>へ存在しないtool、permission外tool、同名toolを渡した場合に利用可能にならないことを確認する。</li><li>compaction後は有効toolが維持され、session clear後は再有効化が必要になることを監査logと合わせて確認する。</li></ul><p><strong>OAuth metadataのPoC：</strong>複数hostname、TLS終端、非標準port、<code>X-Forwarded-Proto</code>欠落・複数値、Host mismatchを試し、metadataのresourceと401／403のmetadata URLが一致することを確認します。cacheが別hostのdocumentを再利用しないことも検証します。</p><p><strong>sandbox readinessのPoC：</strong>child未接続、古いACK、policy更新中のchild交換、rollback失敗、fence変更を注入し、subjectがdeny-firstのままactiveにならないことを確認します。503回数、ACK待ち時間、rollback retry、Terminating／stuck subjectをSLO化すると運用判断へつながります。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>goose deferred MCP toolsが次の正式releaseへ入るか、token削減とselection精度のbenchmarkが公開されるか。</li><li>goose native A2A proposal #13388が実装へ進み、contextId、confirmation、CancelTaskが相互運用試験されるか。</li><li>Agent Routerのrequest-derived resourceがproxy chain、hostname、cacheを跨ぐconformance testへ発展するか。</li><li>OpenSandbox readiness gateとrollback retryがstable releaseへ収録されるか。</li><li>agentgatewayのauthentication default、MCP guardrail blind spot、delegated route statusのopen issueが修正されるか。</li><li>nono proposalのcontribution agreement、TC vote結果、AAIF Sandbox加入。AGNTCY proposalが<code>New</code>から進むか。</li><li>MCP community process再編後のSEP sponsor待ち時間、decision record、WG throughput。</li></ul>"
      }
    ],
    "sources": [
      [
        "goose — minimal deferred MCP tools",
        "https://github.com/aaif-goose/goose/commit/c94a2abef71b7382a9710b8d7c338b007ddaadf3"
      ],
      [
        "goose — native A2A support proposal #13388",
        "https://github.com/aaif-goose/goose/issues/13388"
      ],
      [
        "Agent Router — derive Protected Resource Metadata resource from request",
        "https://github.com/theagentrouter/agent-router/commit/185d62fa71dcfdd934b5c6bb19b6efb8eb02de6f"
      ],
      [
        "Agent Router — map Bedrock guardrail intervention to content_filter",
        "https://github.com/theagentrouter/agent-router/commit/a67043b74a0aaccaa958c61cb5aeb3e0b5682d99"
      ],
      [
        "OpenSandbox — Fast Sandbox subject readiness gate",
        "https://github.com/opensandbox-group/OpenSandbox/commit/2b71e9553a004b093f56e1b779cb9e5557d3c55c"
      ],
      [
        "OpenSandbox — retry deny-first restoration",
        "https://github.com/opensandbox-group/OpenSandbox/commit/b59c2eb2e3e4f29dd084b22581db41881b257358"
      ],
      [
        "MCP — community documentation restructure",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/394567887feccae8b3e27c7c84106edb5fbac116"
      ],
      [
        "agentgateway — standalone authentication default issue #4355",
        "https://github.com/agentgateway/agentgateway/issues/4355"
      ],
      [
        "agentgateway — MCP guardrail blind spot issue #4245",
        "https://github.com/agentgateway/agentgateway/issues/4245"
      ],
      [
        "agentgateway — delegated route status issue #4352",
        "https://github.com/agentgateway/agentgateway/issues/4352"
      ],
      [
        "AAIF Project Proposal — nono #61",
        "https://github.com/aaif/project-proposals/issues/61"
      ],
      [
        "AAIF Project Proposal — AGNTCY #57",
        "https://github.com/aaif/project-proposals/issues/57"
      ],
      [
        "AAIF Technical Committee — repository history",
        "https://github.com/aaif/technical-committee/commits/main/"
      ],
      [
        "AAIF News",
        "https://aaif.io/news"
      ],
      [
        "Linux Foundation — press releases",
        "https://www.linuxfoundation.org/press"
      ],
      [
        "MCP — releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ],
      [
        "goose — releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "agentgateway — releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "Agent Router — releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ]
    ]
  },
  {
    "date": "2026-11-09",
    "level": "HIGH",
    "tags": [
      "MCP",
      "Security",
      "Operations",
      "A2A"
    ],
    "title": "MCP認可を現行化、deny消失のfail-openを閉じる",
    "summary": "MCPのOAuthガイドを再構成。OpenSandboxはpolicy更新でdenyが消える不具合を修正した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>MCPは2026-07-28版とdraftのauthorization guideを再構成し、Client ID Metadata Documentsを主要なclient登録経路、Dynamic Client Registration（DCR）をdeprecatedとして整理しました。JWTのaudience、issuer、scope、Origin、key取得上限など、実装時に外せない検証もsampleへ反映しています。OpenSandboxは、無関係な<code>PATCH /policy</code>が既存deny ruleを落としてblocked trafficを許可し得るfail-open不具合を修正しました。</p><p><strong>分析：</strong>今日の共通点は、認可を「tokenを持っているか」や「policy objectが存在するか」ではなく、discovery、audience、scope、更新前後のdeny保持まで含むstate transitionとして検証することです。MCPはguideとcontribution policyの更新、OpenSandboxはmain上の実装修正です。新しいMCP仕様versionや対象OSSのformal releaseは確認できませんでした。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>MCP：OAuth guideを現行仕様へ合わせ、安全なdefaultを明示</h3><p>新guideはMCP serverをOAuth resource server、MCP clientをuserの代理となるOAuth clientとして整理しました。Protected Resource Metadataとauthorization server metadataを発見し、metadataの<code>issuer</code>完全一致とPKCE対応を確認します。authorization requestとtoken exchangeにはMCP serverを示す<code>resource</code>を含め、callbackでは<code>iss</code>、resource serverではtokenの<code>aud</code>、<code>iss</code>、scopeを検証します。</p><p>Client ID Metadata Documentsを第一の動的登録経路とし、DCRはlegacy compatibility向けのdeprecated経路になりました。OriginはMCP pathだけでなくserverの全pathで検証し、JWKS等のkey downloadにはsize制限を設けます。MCP session ID headerはauthorization identityとして使わず、無視するよう記載されました。これはnormative specificationの新releaseではなく、現行2026-07-28版とdraftの実装guide更新です。</p><h3>OpenSandbox：unrelated PATCHでdenyが消えるfail-openを修正</h3><p>従来のegress policy mergeは、patch ruleと既存ruleで同じ<code>seen</code> setを共有していました。既存policyに同一scopeのallowとdenyがあると、別scopeへの無関係なPATCHでも後続denyが重複扱いで消える場合がありました。nft layerはIP／CIDR／port ruleでdeny-winsのため、更新前に遮断されていた宛先が更新後に到達可能になります。</p><p>修正後はpatchが触れたscopeだけを置換し、触れていないscopeの既存ruleは重複を含め保持します。issue #2663はsecurity bugとしてclosedになりました。同時にFast Sandboxはsubject単位のport-scoped ruleを実装し、allowよりdenyを優先します。いずれもmain差分で、正式release待ちです。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>authorization guide更新に加え、Skills extensionの参照先を<code>specification/stable</code>から<code>specification/beta</code>へ訂正しました。SEP-2640がFinalでも、extension artifact自体のmaturityはBetaです。</li><li><strong>OpenSandbox：</strong>Fast Sandboxのport-scoped egress、deny保持修正、vault／policy mutation時のsubject snapshot再installをmainへ統合。API requestのclosed objectで未知fieldを422拒否する修正も入り、<code>readonly</code>の綴り違いが黙って落ちてread-write mountになる例を防ぎます。</li><li><strong>goose：</strong>GPT-Live互換のendpoint、model、keyを設定可能にしました。custom endpointはHTTP(S)のみとし、credential・query・fragmentを含むURLを拒否、WebRTC negotiationはredirectを追わない設計です。正式releaseはv1.57.0のままです。</li><li><strong>agentgateway：</strong>code差分はありません。issue #4351でMCP incremental authorizationの実装gapが提起され、STS失敗の403 challenge伝播、ExtMCP、複数virtual MCPのoptional backendをどう再認可するかが未解決です。</li><li><strong>Agent Router：</strong>AIServiceBackendのfinalizer除去が409 Conflictになるとrequeueされず、resourceがTerminatingに残り得るissue #2995がopenです。修正commitや新releaseはまだありません。</li><li><strong>A2A：</strong>physical system向け出力をdeterministic ruleで検証する能力をAgent Card extensionとしてadvertiseする提案 #2439がopenになりました。登録extensionでも採択仕様でもありません。</li><li><strong>AGENTS.md／OpenEnv／Agent Skills／Open Responses：</strong>監視窓内に重要commitやformal releaseの差分は確認できませんでした。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>MCP contribution policy：</strong>specification変更は該当Working Groupへ提出・議論し、明示的承認を得てからSEP／PRを開く手順になりました。PRを開けるのは<code>modelcontextprotocol</code> organization memberに限定され、非memberはissueまたはWorking Groupから参加します。proposalの入口をWGへ集約し、Core Maintainer review前の問題設定とprototype検証を強める変更です。</p><p><strong>Maturity表示：</strong>Skills over MCPはSEPがFinalでも、配布仕様の参照先はBetaです。「proposalの意思決定状態」と「利用artifactの安定性」を別軸で扱う必要があります。</p><p><strong>AAIF全体：</strong>Technical Committee、Security／Observability WGで新しい採択決定はなく、新規加入・卒業projectも確認できませんでした。Runkite proposalは外部integration evidenceを追記しましたが、labelは<code>New</code>で、TC sponsor、独立production adopter、foundation加入は未確定です。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>1. Authorization discoveryを運用契約として扱う：</strong>PRM、issuer、PKCE、Client ID Metadata、resource／audienceを一連のchainとして検証します。agentgatewayのincremental authorization issueは、spec上の403 scope challengeをgatewayのfilter、aggregation、fail-open構成まで運ぶ難しさを示します。</p><p><strong>2. Policy mutationもsecurity境界になる：</strong>POST時にdenyが正しくても、PATCH mergeで消えればpolicy engineはfail-openになります。更新APIには「触れていないdenyが不変」というinvariantとbefore／after差分監査が必要です。</p><p><strong>3. Statusを一語で表さない：</strong>SEP Final、extension Beta、main実装、release artifactを分けてinventory化する動きが強まっています。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p><strong>MCP OAuthのPoC確認項目：</strong></p><ul><li>PRMのresource不一致、metadata issuer不一致、PKCE非対応を接続前に拒否する。</li><li>tokenの<code>aud</code>、<code>iss</code>、scope、期限をresource server自身で検証し、session IDで代替しない。</li><li>OriginをMCP endpoint以外でも検証し、JWKS／metadata取得へtimeout・size上限・redirect policyを設ける。</li><li>追加scopeが必要なtool callで403と<code>WWW-Authenticate</code>がgateway越しにclientへ届き、単なる500やtool消失にならない。</li></ul><p><strong>Egress policy回帰試験：</strong>同一target／portにallowとdenyを置き、無関係scopeのPATCH後もdenyが残ることをclassic／Fast Sandbox双方で確認します。port-only rule、snapshot、relay、restart後のsubject isolationも試験し、policy hashと差分をaudit logへ残します。</p><p><strong>Kubernetes運用：</strong>Agent RouterではSecret、BackendSecurityPolicy、AIServiceBackendの同時削除をstress testし、finalizer 409後にresourceが残留しないかを監視します。issue解決まではTerminating durationとfinalizer errorをalert対象にします。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>MCP authorization guideの検証要件が各v2 SDK、conformance、server templateへ反映されるか。</li><li>MCP WG承認・organization membership中心のcontribution flowがSEP throughputと公開性へ与える影響。</li><li>Skills extensionがBetaからStableへ進む条件と、host側consent／origin／cache test。</li><li>OpenSandboxのdeny保持、port-scoped Fast Sandbox、unknown-field拒否が次のstable releaseへ収録されるか。</li><li>agentgateway incremental authorizationの403 challenge伝播設計と、optional MCP backendの再認可UX。</li><li>Agent Router finalizer issue #2995のmerge-patch／requeue修正。</li><li>A2A physical-validity extension proposalのsponsor、schema、audit evidence、conformance。</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP — authorization guide rework for 2026-07-28",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/fd502785f2732ae0028de7e9fa34d6ebcd950c65"
      ],
      [
        "MCP — Working Group-based contribution policy",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/e5a28a6841fd85b4624399c77d1d7ce764dc5420"
      ],
      [
        "MCP — point Skills specification links to Beta",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/94f4ebc8ecb3764584bc30d5139d57c03692b734"
      ],
      [
        "OpenSandbox — keep untouched same-scope rules on PATCH merge",
        "https://github.com/opensandbox-group/OpenSandbox/commit/1e1ba54cb0e91fa67b05e1cd2071a0676784adcd"
      ],
      [
        "OpenSandbox — deny-removal fail-open issue #2663",
        "https://github.com/opensandbox-group/OpenSandbox/issues/2663"
      ],
      [
        "OpenSandbox — Fast Sandbox port-scoped rules per subject",
        "https://github.com/opensandbox-group/OpenSandbox/commit/888f711fbe9cd0a14d291055536becda6318fa24"
      ],
      [
        "OpenSandbox — install subject snapshots on vault and policy mutations",
        "https://github.com/opensandbox-group/OpenSandbox/commit/f67aecaa9ae8f8613ec3a8e1eada5a5828a20d6e"
      ],
      [
        "OpenSandbox — reject unknown request fields",
        "https://github.com/opensandbox-group/OpenSandbox/commit/de378fbd6742f32e7bb5389230dabf8b18e5dd4e"
      ],
      [
        "goose — configurable GPT-Live endpoint, model and key",
        "https://github.com/aaif-goose/goose/commit/5bad61a87c27c313aec5187bfb72e69b594086b5"
      ],
      [
        "agentgateway — MCP Incremental Authorization issue #4351",
        "https://github.com/agentgateway/agentgateway/issues/4351"
      ],
      [
        "Agent Router — finalizer 409 can leave AIServiceBackend Terminating",
        "https://github.com/theagentrouter/agent-router/issues/2995"
      ],
      [
        "A2A — physical-validity verification extension proposal",
        "https://github.com/a2aproject/A2A/issues/2439"
      ],
      [
        "AAIF Project Proposal — Runkite",
        "https://github.com/aaif/project-proposals/issues/69"
      ],
      [
        "AAIF Technical Committee — repository history",
        "https://github.com/aaif/technical-committee/commits/main/"
      ],
      [
        "AAIF News",
        "https://aaif.io/news"
      ],
      [
        "MCP — releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ],
      [
        "goose — releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "agentgateway — releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ]
    ]
  },
  {
    "date": "2026-11-08",
    "level": "HIGH",
    "tags": [
      "Security",
      "Operations",
      "A2A",
      "MCP"
    ],
    "title": "機密計算でもCredential寿命は短くならない",
    "summary": "AAIF Security WGが信頼境界を訂正。OpenSandboxはresolver caller認証を設計した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>AAIF Security & Privacy WGは、confidential computingのcredential保護に関する表現を修正しました。hardware isolationはhostからguestを守りますが、guest内softwareがcredentialを外へ出した場合、その有効期間とblast radiusはcredential自体の期限・権限・失効能力で決まります。OpenSandboxはOSEP-0025で、egressから外部credential resolverを呼ぶ際にsandbox subjectを短命Ed25519 JWTで証明する設計を追加しました。A2Aにはpublic URLを持たないagentをmessaging meshで接続するcustom protocol binding案が提出されました。</p><p><strong>分析：</strong>今日の共通項は、「隔離された場所で動く」ことと「正しい主体が正しい相手を呼ぶ」ことを別々に証明する必要がある点です。Security WGの文書修正は正式なbest-practice差分、OpenSandboxは設計とmain実装、A2Aは未採択proposalです。監視窓内に新しいformal releaseは確認できませんでした。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>AAIF Security WG：confidential computingの過大評価を訂正</h3><p>従来表は、confidential computingならcredentialの露出期間は「該当なし」、blast radiusはenclave内に限定されるように読めました。修正後は、露出期間はcredentialの有効期限と失効に従い、guest softwareがcredentialを公開すればblast radiusはその権限全体へ及ぶ、と明記しました。hardware isolationが守るのはplatform threat model内のhost accessです。guest application、sidecar、debug endpoint、prompt-driven toolがbearer tokenを読み出せるなら、それらはtrusted computing baseです。</p><p>運用上はconfidential VM／enclaveだけで完結せず、workload identity、短命token、最小権限、audience制限、guest内のcredential読取制御を組み合わせる必要があります。</p><h3>OpenSandbox：resolver callerをsubjectとoriginへbind</h3><p>OSEP-0025は、egressがresolverへ接続するたびに<code>OpenSandbox-Egress-Credential</code>へself-contained JWTを付ける設計です。resolverはlifecycle serverのJWKSを使ってoffline検証し、<code>aud</code>をresolver originへ、<code>sub</code>をresolve documentのsubjectへ一致させます。algはEdDSAへ固定し、<code>none</code>やHMAC confusionを拒否します。<code>exp-iat</code>は最大1時間、30秒leeway、未知の<code>kid</code>や署名不正、subject不一致は401です。</p><p>署名keyはMITM CA seedと分離し、通常sandboxは1 sandbox 1 keypair、Fast Sandboxはpool単位とします。これは直接resolverを叩いて別sandboxのcredentialを得る経路を閉じる設計ですが、statusは<code>implementing</code>で、production実装済みとは扱えません。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>OpenSandbox：</strong>OSEP-0025のcaller authentication設計を追加。別commitではFast Sandboxのbinding時に確定したsubject decision snapshotを保存し、egress child再起動時へ再適用する実装をmainへ統合しました。fence変更・unload時にはsnapshotを破棄します。PTY終了前の出力flush、切断したshellの通知も改善されています。stableは1.2.0、1.2.1-rc.1より後のmain差分です。</li><li><strong>A2A：</strong>issue #2438で、public inbound endpointを持たないagent向けmessaging bindingが提案されました。A2A v1.0のoperationとdata modelを署名frameへ載せ、outbound connection、offline queue、ordered delivery、sender verificationを提供する案です。Ed25519 per-message署名は現行A2A security schemeの外にある明示的deviationで、採択仕様ではありません。</li><li><strong>MCP：</strong>documentation build toolをpinするCI変更のみ。protocol、stable specification、releaseに実質差分はありません。</li><li><strong>AGENTS.md／goose／agentgateway／Agent Router：</strong>監視窓内に新しい重要commitやformal releaseは確認できませんでした。gooseはv1.57.0、agentgatewayはv1.7.0、Agent Routerはv1.2.1のままです。</li><li><strong>OpenEnv／Agent Skills／Open Responses：</strong>監視窓内の重要差分なし。OpenEnv stableはv0.12.0です。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>Security guidance：</strong>confidential computingの表修正は、hardware boundaryとcredential boundaryを分離するAAIF WGの正式文書差分です。Security WG以外のWorking Group、Technical Committeeでは、監視窓内に新しい決定を確認できませんでした。</p><p><strong>Project proposal：</strong>proposal #59は名称をObservalから<strong>Agentic Resource Registry（ARR）</strong>へ更新しました。Agent Skills、MCP server、hook、prompt、sandbox、bundled agentをversion付きで審査・公開し、複数harness向けnative configとlockfileを生成するself-hosted registry案です。traceを正確なresource versionへ結び付け、bundled MCP server経由のA2A delegationにdepth／fanout／loop上限を持たせます。ただしlabelは<code>New</code>／<code>Sandbox</code>で、TC採択やAAIF加入を意味しません。</p><p>新規project加入・卒業、仕様version、認定制度の新発表は確認できませんでした。AAIF MumbaiのAgentic AI Dayは11月7日に開催されましたが、成果物や標準決定の公開はまだ確認できません。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>1. Isolationとidentityの分離：</strong>TEEやconfidential VMはhost脅威を減らしますが、guest内で使えるbearer tokenの権限は変えません。隔離、短命identity、audience、subject、revocationを別controlとして設計する流れです。</p><p><strong>2. 呼出単位のattestation：</strong>OpenSandbox案は、network到達性だけでresolverを信頼せず、各TCP resolveをoriginとsandbox subjectへbindします。key rotation、JWKS cache、pool lifecycleまで含む点が実装上の焦点です。</p><p><strong>3. inbound不要のagent interop：</strong>A2Aのmessaging案は、firewall内・laptop・断続接続agentをoutbound-onlyで結ぶ方向を示します。ただしpresence、admission、重複・replay、bridge越しの意味同等性はtransport側の課題として残ります。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p><strong>Credential境界のPoC：</strong>confidential VM内のapplication、sidecar、debug toolからtokenを読み出せる前提で脅威試験を行い、TTL、audience、scope、revocation、auditが漏えい後の影響を制限するか確認します。hardware isolationをtoken lifetimeの代替にしません。</p><p><strong>OSEP-0025の実装前テスト：</strong></p><ul><li>署名不正、<code>alg=none</code>、audience／subject不一致、expired／future token、未知<code>kid</code>を拒否する。</li><li>JWKS rotationとstale cache、resolver停止、clock skewでfail-openしない。</li><li>署名keyとMITM CA seedのrotation・read権限・障害domainが分離される。</li><li>egress再起動後は最新の確定snapshotだけを再適用し、fence変更後の古いpolicyを使わない。</li></ul><p><strong>A2A messaging評価：</strong>offline queue、順序、重複、再送、sender key rotationを試験し、同じAgent Card／Task操作がHTTP bindingとbridge越しで同じ意味になるかをconformance項目にします。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenSandbox OSEP-0025の実装commit、JWKS endpoint、key rotation、1.2.1 stableへの収録。</li><li>subject decision snapshot replayが正式releaseされ、pool fenceとstale decisionの試験が追加されるか。</li><li>A2A issue #2438がmaintainer sponsorを得て、experimental binding名・security scheme・conformance fixtureが標準化へ進むか。</li><li>ARR proposal #59のTC sponsor、legal/IP review、独立adopter、AAIF Sandbox採択判断。</li><li>Security WGの訂正がreference architectureやcredential guidanceへ展開されるか。</li><li>MCP、AGENTS.md、goose、agentgateway、Agent Routerの次のformal releaseとsecurity artifact。</li></ul>"
      }
    ],
    "sources": [
      [
        "AAIF Security & Privacy WG — confidential-computing credential exposure correction",
        "https://github.com/aaif/wg-security-and-privacy/commit/f9fc39165fb5d8eb088f9efec10912f30a5672c9"
      ],
      [
        "OpenSandbox — OSEP-0025 credential resolver caller authentication",
        "https://github.com/opensandbox-group/OpenSandbox/commit/1f3ec4f27432ea2386cb8b357d70d2036c11f81c"
      ],
      [
        "OpenSandbox — Fast Sandbox subject decision snapshot replay",
        "https://github.com/opensandbox-group/OpenSandbox/commit/2c6b3389e927376828c7434a5fd20b5815b02ef9"
      ],
      [
        "A2A — Agent Messaging custom protocol binding proposal",
        "https://github.com/a2aproject/A2A/issues/2438"
      ],
      [
        "AAIF Project Proposal — Agentic Resource Registry",
        "https://github.com/aaif/project-proposals/issues/59"
      ],
      [
        "MCP — documentation build tooling pin",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/cf59bb0d8b43e711420f5f7313aa6cca3f1e1898"
      ],
      [
        "AAIF — Agentic AI Day Mumbai event",
        "https://aaif.io/events?tab=community"
      ],
      [
        "AAIF Technical Committee — repository history",
        "https://github.com/aaif/technical-committee/commits/main/"
      ],
      [
        "goose — releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "agentgateway — releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "Agent Router — releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "AGENTS.md — repository history",
        "https://github.com/agentsmd/agents.md/commits/main/"
      ],
      [
        "OpenEnv — releases",
        "https://github.com/openenv/OpenEnv/releases"
      ]
    ]
  },
  {
    "date": "2026-11-07",
    "level": "HIGH",
    "tags": [
      "MCP",
      "Security",
      "Operations",
      "A2A"
    ],
    "title": "MCPの型検証とsession境界を締める",
    "summary": "Agent Router 1.2.1を正式確認。MCPはoneOfの型検証を迂回できる例を修正した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>Agent Routerの公式release noteにv1.2.1が掲載され、MCP proxyのloopback限定、sessionとMCPRouteの紐付け、promptSelectorの実行時強制、secretとlogの保護、異常な2xx応答への耐性をまとめました。MCP本体は、<code>oneOf</code>のbranch内へ型制約を置くと不正な値が「branch不成立」として見逃され得るTool入力schema例を修正し、SEP-2106のcomposition例を現行仕様へ反映しました。</p><p><strong>分析：</strong>今日の共通点は、agentの入口で「形式上valid」なrequestを通すだけでなく、route、型、資源shape、selector、secretの境界を実行時にも保持することです。Agent Router v1.2.1は正式release、MCPは仕様文書・生成schemaの修正です。一方、agentgatewayとOpenSandboxの差分はmainへ入った段階で、次の正式release待ちです。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>Agent Router v1.2.1：MCPのsession、secret、logを同時に強化</h3><p><strong>何が変わったか：</strong>MCP proxyは<code>127.0.0.1:9856</code>へbindし、session IDを作成元のMCPRouteへ固定しました。別routeでの再利用は400になります。<code>promptSelector</code>は一覧表示だけでなく<code>prompts/get</code>と補完にも適用され、非表示promptを名前で直接取得する抜け道を閉じます。session暗号化seedはcommand lineやPod specから外れ、filter設定のSecret経由へ移動しました。debug logは<code>api-key</code>、<code>x-amz-security-token</code>、<code>authorization</code>、<code>x-api-key</code>をredactし、OAuth metadataの読取は1 MiBで制限されます。</p><p>さらにAnthropic usage欠落、null image、Gemini/Bedrockのnull blockなど、upstreamが2xxを返しながらbodyが欠損する場合にexternal processorを落とさない修正を含みます。API変更や新たなbreaking changeはなく、MCPRouteを提供するGateway Podだけがupgrade時に一度rollします。seedを変えなければ既存sessionを維持できます。</p><h3>MCP：<code>oneOf</code>の型検証を迂回できる公式例を修正</h3><p>従来例は<code>id</code>と<code>name</code>の型定義を各<code>oneOf</code> branch内へ置いていました。この形では、例えば<code>{id:&quot;r1&quot;, name:123}</code>が、型違反したbranchを単に不成立扱いにして別branchだけで通る可能性があります。修正後は<code>properties</code>をrootへ上げ、branchには「どのfieldが必須か」だけを残しました。これにより片方だけを受理しつつ、その値の型は常に検証されます。生成UIがrootの<code>properties</code>から引数一覧を作る場合に、引数が空表示になる問題も避けられます。</p><p>これはJSON Schemaそのものの変更ではなく、公式例とguidanceの安全修正です。2026-07-28版とdraftの双方へ反映され、新しいMCP仕様versionは出ていません。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>Agent Router：</strong>v1.2.1に加え、公式Python SDKの紹介記事を追加しました。LiteLLM互換importからGatewayを必ず経由させ、provider key、retry、limit、OpenTelemetryをprocessごとのlibrary設定から共有control planeへ移す設計です。alpha段階なのでAPI安定性は要確認です。</li><li><strong>agentgateway：</strong>main上で、OpenAPIから生成したMCP serverのinitialize時にclientが要求した対応済み旧versionをechoし、initializeを持たない新version要求には対応可能なversionへfallbackする修正が入りました。A2A Agent Cardがすでに公開pathをadvertiseする場合にpathを二重付与しない修正、DBへのlog永続化を無効化する選択肢も追加されています。正式releaseはv1.7.0のままです。</li><li><strong>OpenSandbox：</strong>snapshotへ記録したCPU・memory limitをresource-aware poolでrestore時に再適用し、caller指定とsnapshot記録が不一致、または記録外のresource keyが追加された場合は拒否するOSEP-0026実装をmainへ統合しました。まだ正式releaseではありません。</li><li><strong>A2A：</strong>v1.0.x向けMACP experimental extension提案が新規open issueとして提出されました。固定participant、TTL、append-only履歴を持つbounded coordination sessionを既存A2A messageで運ぶ案ですが、server、gateway、public demoは未実装です。別issueではgRPC error detailがheader size上限を受け、6 SDKで扱いが異なる点が提起されました。いずれも採択仕様ではありません。</li><li><strong>goose：</strong>監視窓内に新しいformal releaseや主要runtime変更は確認できませんでした。正式最新版は前日までに確認したv1.57.0です。</li><li><strong>AGENTS.md／Agent Skills／Open Responses／OpenEnv：</strong>監視窓内に新しいformal releaseや重大な仕様変更は確認できませんでした。OpenEnvはv0.12.0、Open Responsesはv0.6.0のままです。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>新規project proposal：</strong>RunkiteがSandbox候補として申請されました。model loopそのものではなく、認証、run admission、dispatch、human approval、spend accounting、audit、connectorを担うself-hosted control planeを提案し、agentをMCP toolとして公開します。ただし現時点は単独maintainer、独立production adopterの提示なし、A2A互換も未主張です。</p><p><strong>更新されたproposal：</strong>Zekoは、agent間のreservation、budget、commitmentをzero-knowledge proofで検証できる共有state layerとしてSandbox申請を更新しました。両issueともラベルは<code>New</code>で、Technical Committeeの採択、AAIF傘下入り、asset移管を意味しません。Technical Committee、Observability WG、Security WGには監視窓内の新規決定を確認できませんでした。</p><p><strong>A2A標準化：</strong>MACP提案は既存fieldとTaskStateを増やさないprofile extensionを志向します。interop vectorがある点は前進ですが、proposal phaseであり、運用境界やserver実装がないため、production設計へ組み込む段階ではありません。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p><strong>1. Schema compositionは「存在」と「型」を分離する。</strong> <code>oneOf</code>/<code>anyOf</code> branchはpresence条件に絞り、fieldの型や共通制約はrootへ上げる形が安全です。生成client、form、policy engineがrootの<code>properties</code>を読むことも想定できます。</p><p><strong>2. Gatewayがagent runtimeの共有control planeになる。</strong> Agent RouterのPython SDKは、client libraryがproviderごとのkeyやretryを抱える構成から、thin client＋gatewayへ寄せます。agentgatewayのprotocol negotiationやA2A path修正も、同じgatewayが複数protocolを吸収する際の互換性境界を整える動きです。</p><p><strong>3. 再現性はimageだけでなく資源shapeまで含む。</strong> OpenSandboxのsnapshot replayはfilesystem状態に加え、CPU・memoryのshapeをrestore contractとして扱います。再現実験やincident replayでは、image digest、input、secret version、network policy、resource limitを一組で記録する設計が有効です。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p><strong>Agent Router 1.2.1のcanary確認項目：</strong></p><ul><li>MCPRouteを持つGatewayだけが一度rollし、同じseedで既存sessionが継続すること。</li><li>別routeへのsession ID再利用が400、selector外promptの<code>get</code>と補完が拒否されること。</li><li>seedがPod specとprocess argsに出ず、4種のcredential headerがdebug logへ残らないこと。</li><li>欠損fieldやnull blockを含む2xx upstream responseでprocessorがcrashしないこと。</li></ul><p><strong>MCP schema監査：</strong>repository内の<code>oneOf</code>/<code>anyOf</code>を検索し、root <code>properties</code>、branch内<code>required</code>、型違反を混ぜたnegative testを追加します。<code>{id:&quot;r1&quot;, name:123}</code>のような「一方は正しいが他方が壊れている」入力を必ず含めます。</p><p><strong>Snapshot restore試験：</strong>記録と同一limit、limit省略、不一致limit、記録外key、resource-awareでないpoolを分けて検証し、拒否理由をaudit logへ残します。Python SDKはlocal gatewayとshared gatewayの双方でprovider key境界、fallback、rate limit、trace correlationを比較してから採用判断します。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Agent Router v1.2.1 upgrade後のMCP session継続性、Gateway roll範囲、log redaction。</li><li>MCP composition guidanceが各SDKのschema generator、client form、conformance testへ反映されるか。</li><li>agentgatewayのMCP version negotiation、A2A Agent Card path、log DB無効化が次releaseへ入るか。</li><li>OpenSandbox OSEP-0026が正式releaseされ、snapshot format互換性と旧snapshotの扱いが明文化されるか。</li><li>RunkiteとZekoのsponsor、legal/IP review、independent adoption evidence、TC審議。現時点では監視対象への暫定追加に留める。</li><li>A2A MACP extensionとgRPC error detail issueがbinding guidanceまたはconformance suiteへ進むか。</li></ul>"
      }
    ],
    "sources": [
      [
        "Agent Router — v1.2 release notes",
        "https://theagentrouter.ai/release-notes/v1.2/"
      ],
      [
        "Agent Router — v1.2.1 release note commit",
        "https://github.com/theagentrouter/agent-router/commit/d41f08217b8d8c362f85f0d5094b2fd072fbb4c4"
      ],
      [
        "Agent Router — Python SDK announcement commit",
        "https://github.com/theagentrouter/agent-router/commit/0f2d6bbddf03f17f28b3c40047753a5f747973f3"
      ],
      [
        "MCP — fix oneOf type-check bypass and render SEP-2106 examples",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/38353251fab3bdeead03dd8283b9e66076ce1a7f"
      ],
      [
        "agentgateway — negotiate OpenAPI initialize protocol version",
        "https://github.com/agentgateway/agentgateway/commit/d327d10bc92bb5459482a19a79d0b3b6f83c3636"
      ],
      [
        "agentgateway — keep already-public A2A Agent Card interface paths",
        "https://github.com/agentgateway/agentgateway/commit/465533da7f667d284c563d8e46e4af665d1a3c91"
      ],
      [
        "agentgateway — releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "OpenSandbox — OSEP-0026 snapshot replay merge",
        "https://github.com/opensandbox-group/OpenSandbox/commit/0da12cf7ca9c07a178992a3665bf8833fb1984bd"
      ],
      [
        "AAIF Project Proposal — Runkite",
        "https://github.com/aaif/project-proposals/issues/69"
      ],
      [
        "AAIF Project Proposal — Zeko",
        "https://github.com/aaif/project-proposals/issues/68"
      ],
      [
        "A2A — MACP experimental extension proposal",
        "https://github.com/a2aproject/A2A/issues/2432"
      ],
      [
        "A2A — gRPC error detail interoperability issue",
        "https://github.com/a2aproject/A2A/issues/2433"
      ],
      [
        "AAIF Technical Committee — repository history",
        "https://github.com/aaif/technical-committee/commits/main/"
      ],
      [
        "AAIF Observability WG — repository history",
        "https://github.com/aaif/wg-observability/commits/main/"
      ],
      [
        "AAIF Security WG — repository history",
        "https://github.com/aaif/wg-security/commits/main/"
      ],
      [
        "goose — releases",
        "https://github.com/block/goose/releases"
      ],
      [
        "AGENTS.md — repository history",
        "https://github.com/agentsmd/agents.md/commits/main/"
      ],
      [
        "Open Responses — releases",
        "https://github.com/openresponses/openresponses/releases"
      ],
      [
        "OpenEnv — releases",
        "https://github.com/openenv/OpenEnv/releases"
      ]
    ]
  },
  {
    "date": "2026-11-06",
    "level": "HIGH",
    "tags": [
      "Security",
      "Operations",
      "MCP",
      "A2A"
    ],
    "title": "実行環境を再現し、補助APIの秘密を漏らさない",
    "summary": "OpenEnv 0.12.0を正式公開。Agent Routerはtoken-count系のrequest body redactionを補完した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>OpenEnv 0.12.0がPython packageとして公開され、v0.11.0から70 commit分の実行環境、session継続性、学習・評価例をまとめました。Agent Routerは生成本体だけでなく、input token計数やtokenizeといった補助endpointのrequest bodyをredaction対象へ広げました。agentgatewayはMCP stdio backendへtimeoutとpending requestの確実な回収を追加し、gooseはOAuth token更新とsession DB初期化の競合を抑えました。</p><p><strong>分析：</strong>信頼性の評価軸が、正常な推論だけでなく、補助API、credential更新、切断、timeout、再起動を含む全経路で秘密と状態を一貫して扱えるかへ広がっています。正式artifactはOpenEnv 0.12.0だけで、Agent Router、agentgateway、goose、OpenSandboxの差分はmain上です。A2Aのextension応答は未解決issueで、確定仕様ではありません。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>OpenEnv 0.12.0、実行環境と学習例を正式artifact化</h3><p><strong>何が変わったか：</strong>v0.11.0から70 commitを収録し、明示的な<code>SessionLostError</code>、transportとenvironmentの接続継続性、SudokuのSFT→GRPO、Kubernetes echo、Agent World Model／FinQA／QED／Reasoning Gym／TextArenaの更新をまとめました。PyPIのsdistとwheelはGitHub Actionsのtrusted publishingに由来するprovenanceを持ち、release commitへ結び付いています。</p><p><strong>Security上の差分：</strong>Hugging Face sandbox向けlocal auth proxyはHTTP／WebSocket redirectを拒否し、注入したAuthorization headerが別originへ再送されたりHTTPSからHTTPへdowngradeされたりする経路を閉じました。credentialを含み得るtarget URLの例外表示も抑制し、proxy threadが停止しない場合はsilentに残さずerrorにします。</p><h3>Agent Router、token-count系requestもredaction</h3><p><code>/v1/responses/input_tokens</code>、Anthropicの<code>/v1/messages/count_tokens</code>、tokenizeの<code>chat_template_kwargs</code>でinstructions、user、input、system、message contentを秘匿対象へ加えました。OpenAI Files APIのsingle-backend対応ではopaque IDを暗号化し、seedをprocess引数ではなくconfig bundleで渡します。いずれもmain差分で、正式releaseはまだです。</p><h3>agentgateway、stdio toolの待ち続けを止める</h3><p>MCP stdio requestがbackend timeoutを尊重し、既定10秒で<code>UpstreamCallTimeout</code>になります。callerがdropされた場合もpending entryを除去し、不要になったqueued requestはprocessへ送らず捨てます。OTLP access logにはrecord bodyとtimestampが加わり、trace／span相関を保ったままcollectorで読める形になりました。これもmain差分です。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>OpenEnv：</strong>0.12.0を正式公開。PyPI artifact provenance、session継続性、auth proxy hardening、学習・評価例を収録。mainは0.12.1.dev0へ進みました。</li><li><strong>Agent Router：</strong>token-count／tokenize系redaction、OpenAI Files APIの暗号化ID、Claude Sonnet 5.5の<code>thinking.type=between_tools</code>変換をmainへ追加。新しい正式releaseはありません。</li><li><strong>agentgateway：</strong>MCP stdio timeout、OTLP access log body／timestamp、HTTP/2 pool deadlock修正、GCP access／ID token credential、DNS <code>maxTTL</code>をmainへ追加。stableはv1.7.0です。</li><li><strong>goose：</strong>Databricks OAuthを期限5分前にrefreshし、server拒否後は強制更新します。mutexで同時更新を直列化し、早期refresh失敗時はまだ有効なtokenをfallback利用します。SQLite migrationをsingle-connection poolで完了後にapplication poolを開く変更と、ACP session/listのclient-owned tagもmainへ入りました。正式releaseはv1.57.0です。</li><li><strong>A2A：</strong>A2A CLI用OAuth Client ID Metadata Documentを安定URLへ公開。応答で有効化済みextensionを<code>A2A-Extensions</code>へechoする挙動がSDK間で異なるissue #2428がopenです。spec／release変更はありません。</li><li><strong>OpenSandbox：</strong>Kubernetes informerのwrite trackingをobject／resourceVersion単位にし、更新対象以外のcache hitを維持するmain修正が入りました。1.2.1-rc.1より後の差分です。</li><li><strong>MCP／AGENTS.md：</strong>前回以降、core spec、正式release、重要commitの差分なし。</li><li><strong>Agent Skills／Open Responses：</strong>前回以降の重要差分なし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>AAIF：</strong>Technical Committeeの新決定、Working Group成果物、project proposalの新規提出・採択、project加入・卒業は前回以降確認できませんでした。Voice Agents Forum開催後のslides、録画、決定事項も一次情報としてはまだ公開を確認できません。</p><p><strong>A2A相互運用：</strong>issue #2428では、要求extensionのうちserverが有効化したものをresponse headerへ返す実装がJavaScript／.NETとPython／Java／Rustで異なり、GoではgRPC trailerに限られると報告されています。streamingではheaderを確定する時点も曖昧です。重要課題ですが、現時点ではopen issueで、仕様変更として扱うべきではありません。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<h3>補助endpointも同じdata boundaryで守る</h3><p>token count、tokenize、file ID、model discoveryは主推論経路ではありませんが、prompt、schema、credential、tenant情報を通します。route名ではなくdata classでredactionとretentionを適用する必要があります。</p><h3>credentialの時間軸を運用する</h3><p>OAuthは期限だけでなくserver拒否をsignalにし、concurrent refreshを一つに束ねます。暗号化IDはseedを隠すだけでなく、rollout間で永続化し、rotationと旧key fallbackを設計しなければ既存IDを失います。</p><h3>timeout後の状態回収までをfailure semanticsに含める</h3><p>timeoutを返すだけではpending map、queue、process、connection poolが残ります。callerへ明示的に失敗を返しつつ内部状態を再利用可能に戻す設計が重要です。</p><h3>artifact provenanceを運用入力へ</h3><p>package artifact、build workflow、source commit、hashをdeployment記録へ結び付けることで、再現性とincident時の追跡性が上がります。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p><strong>PoC確認項目：</strong></p><ol><li><strong>Artifact固定：</strong>OpenEnv 0.12.0のPyPI provenance、source commit、wheel／sdist SHA256を検証しlockfileへ固定する。session切断時のretry／再作成／fail分類を決める。</li><li><strong>Redirect防御：</strong>same-origin、cross-origin、HTTPS→HTTP、WebSocket redirectを注入し、Authorizationが転送されずURLもerror logへ残らないことを確認する。</li><li><strong>Redaction matrix：</strong>generation、input_tokens、count_tokens、tokenize、file uploadを同じsecret corpusで流し、application log、trace、OTLP、error、debug dumpの全sinkを検査する。</li><li><strong>Opaque ID key lifecycle：</strong>encryption seedをreplica／rollout間で固定し、canary混在、backup復元、rotation、旧key fallback、誤seed起動を試す。</li><li><strong>stdio failure injection：</strong>応答なし、遅延、caller cancel、process crashを起こし、timeout、pending消去、queued request廃棄、次requestでの再利用を観測する。</li><li><strong>Token refresh：</strong>期限前refresh失敗、401拒否、並行request、clock skewを注入し、上書き競合やrefresh stormを防ぐ。</li><li><strong>A2A extension：</strong>主要SDKのHTTP、streaming、gRPCで要求extensionと応答header／trailerをmatrix化し、未合意挙動へ依存しない。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenEnv 0.12.0のGitHub release note／documentation同期と0.12.1のpost-release差分。</li><li>Agent Routerのredaction、Files API暗号化ID、between-tools thinkingを収録する正式releaseとkey rotation手順。</li><li>agentgatewayのstdio timeout、OTLP access log、HTTP/2 pool修正、GCP token credentialを収録する次期release。</li><li>gooseのOAuth refresh、session DB初期化、ACP tagを収録する正式release。</li><li>A2A issue #2428の仕様判断、SDK実装統一、TCK追加。</li><li>OpenSandbox 1.2.1 stableとpost-RCのinformer cache修正取り込み。</li><li>AAIF Technical Committee／Working Groups／project proposalsの新決定と、Voice Agents Forumの一次資料公開。</li></ul>"
      }
    ],
    "sources": [
      [
        "OpenEnv — Release 0.12.0 commit",
        "https://github.com/openenv/OpenEnv/commit/c22aa5f4eb5bb9eab7ad40c2baaefce0397464e4"
      ],
      [
        "OpenEnv — v0.11.0...v0.12.0 compare",
        "https://github.com/openenv/OpenEnv/compare/v0.11.0...v0.12.0"
      ],
      [
        "PyPI — openenv 0.12.0",
        "https://pypi.org/project/openenv/0.12.0/"
      ],
      [
        "OpenEnv — Harden local auth proxy",
        "https://github.com/openenv/OpenEnv/commit/94e607e3b5d48b76da2681c8c2914547a2e718a9"
      ],
      [
        "Agent Router — Request body redaction",
        "https://github.com/theagentrouter/agent-router/commit/a0b874dcfb876e9044842bc281d9eee758b0401a"
      ],
      [
        "Agent Router — OpenAI Files API",
        "https://github.com/theagentrouter/agent-router/commit/d52faad433d93737e0944061d67b5271c9004cb3"
      ],
      [
        "Agent Router — Between-tools thinking",
        "https://github.com/theagentrouter/agent-router/commit/dc5a3047c98c31abd7558bb62525175a1d222ef8"
      ],
      [
        "agentgateway — MCP stdio timeout",
        "https://github.com/agentgateway/agentgateway/commit/42acba4d4cefee655b0db62b52ca5dfa033eda59"
      ],
      [
        "agentgateway — OTLP access log record",
        "https://github.com/agentgateway/agentgateway/commit/969a8cf6f38269efbfab00482aa2fa437447e1ae"
      ],
      [
        "agentgateway — HTTP/2 pool deadlock fix",
        "https://github.com/agentgateway/agentgateway/commit/c5ce21bc8ff0066110e9d324f60a6840d56ff20a"
      ],
      [
        "agentgateway — GCP dynamic token credentials",
        "https://github.com/agentgateway/agentgateway/commit/006f9619e65eaabe6115951e7f1307f80694f788"
      ],
      [
        "agentgateway — DNS maxTTL",
        "https://github.com/agentgateway/agentgateway/commit/2faf7b45a594a198614e0a5bc8897cdd47da728e"
      ],
      [
        "goose — OAuth token refresh",
        "https://github.com/aaif-goose/goose/commit/ec4c7134416e0f1c68402980e5bc87578643a5fd"
      ],
      [
        "goose — Session DB initialization",
        "https://github.com/aaif-goose/goose/commit/0d66b6efdbb9aa5912c55bb45f1daff24b249ba3"
      ],
      [
        "goose — ACP session tags",
        "https://github.com/aaif-goose/goose/commit/609d3432d397e0a35b4c6b95afbd3d99fe694811"
      ],
      [
        "A2A — CLI OAuth client metadata",
        "https://github.com/a2aproject/A2A/commit/9fff3e08ab33bb7674e7d98fc7c08ae8592bb4bd"
      ],
      [
        "A2A — Extension response interoperability #2428",
        "https://github.com/a2aproject/A2A/issues/2428"
      ],
      [
        "OpenSandbox — Per-object informer tracking",
        "https://github.com/opensandbox-group/OpenSandbox/commit/8071f2c79f4f8d63a77b39d686bba9f0c7fee7e"
      ],
      [
        "OpenSandbox — Reuse Kubernetes config",
        "https://github.com/opensandbox-group/OpenSandbox/commit/702a97c7113d89fa8e1bde08c9110e8da82c7cea"
      ],
      [
        "AAIF Technical Committee",
        "https://github.com/aaif/technical-committee"
      ],
      [
        "AAIF Project Proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "AAIF — Voice Agents Forum",
        "https://aaif.live/events/voiceagentssf"
      ]
    ]
  },
  {
    "date": "2026-11-05",
    "level": "MEDIUM",
    "tags": [
      "Operations",
      "Security",
      "MCP",
      "A2A"
    ],
    "title": "承認hookとCredential交換、証拠保持を運用化",
    "summary": "OpenSandbox 1.2.1-rc.1、gooseの承認hook、Agent Skills governance、Zeko提案を確認。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>OpenSandboxは1.2.1-rc.1を公開し、Credential Vault Exchangeをegress、server、5 SDK、E2E試験、利用ガイドまで通しました。gooseはGDKにtool承認、実行前後hook、停止判定を追加しました。Agent SkillsはLinux Foundation配下のgovernanceとmaintainer構成を採択し、AAIF project proposalには検証可能な共有状態と条件付き支払いを扱うZekoが提出されました。</p><p><strong>分析：</strong>今日の共通項は、agentの制御点を暗黙のpromptから明示的な実行境界へ移すことです。tool実行前の承認、credential解決時のfail-closed、実行後の観測、証拠の保持・削除を別のpolicy pointとして扱うことで、権限、監査、privacy、復旧を一つのrunへ結び付けられます。ただしOpenSandboxはRC、gooseとagentgatewayはmain差分、Zekoは未採択提案であり、stable仕様として扱ってはいけません。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>OpenSandbox 1.2.1-rc.1、Credential Vault Exchangeをend-to-end化</h3><p><strong>何が変わったか：</strong>requestごとに外部resolverからheader値を取得し、egress先へ注入するOSEP-0025がserver、Python／Java／TypeScript／Go／Kotlin／C# SDK、fast-sandbox E2Eへ広がりました。解決失敗はfail-closedで、解決済みsecretを永続化・cache・APIでread backしません。atomic upload、rootfs snapshot digest検証、Kubernetes起動timeout診断、namespace限定informer cacheも含まれます。</p><p><strong>重要な留保：</strong>今回のartifactはRCです。container imageは公開済みですがSDK／CLI packageは1.2.1 stableまで保留されています。またresolver caller認証は次段階へ延期され、現時点ではHTTPS resolverをegressからのみ到達可能にするか、UDS permission／network scopeで防御する必要があります。Kotlin／C#はsource互換でも1.2.0とのABI互換性がなく再compileが必要です。</p><h3>goose GDK、承認とhookの順序をAPI化</h3><p><code>ToolApprovalOperation</code>が各callをAllow／Deny／Askで判定し、operationを実装しない場合はtool callを実行しません。承認後に<code>PreToolCallHook</code>、実行後に結果を観測する<code>PostToolCallHook</code>が走ります。StopHookは停止を拒否してmodelへ作業を戻せますが、1 user turnあたり既定8回で上限です。未処理tool callはerrorとして返し、user入力待ちへ移ります。これはmain上の変更で、公式releaseはまだv1.57.0です。</p><h3>Agent Skills、仕様変更の責任線を確定</h3><p>Lead Maintainers、Core Maintainers、Maintainers、Contributorsの階層と、Lead＋Coreで構成するTSCを定義しました。実質的な仕様変更にはCore承認が必要で、将来の番号付きproposalは提案、sponsor、review、decision、finalと少なくとも1つの動作実装を要求します。TSC Representativeは未指定です。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>OpenSandbox：</strong>1.2.1-rc.1を公開。Credential Vault Exchange、atomic upload、snapshot整合性、起動診断を収録。stableは1.2.0です。</li><li><strong>goose：</strong>GDKへstop／approval／pre・post tool hook／未処理call操作を追加。完了済みdelegateを必須follow-up message付きで再開する変更も入りました。正式releaseはv1.57.0です。</li><li><strong>agentgateway：</strong>response圧縮policyがgzip、brotli、deflate、zstdをclient negotiationし、stream／SSE、既圧縮、range、<code>no-transform</code>は除外します。request解凍は認証・認可後、body-aware route policy前です。model discoveryはprovider-nativeなpreferred endpointを返し、Bedrockは必要時にConverseへfallback、invoke metricsからtoken usageを取得します。いずれもmain差分で、stableはv1.7.0です。</li><li><strong>A2A：</strong><code>params</code>省略JSON-RPC requestをPython SDKは受理しGo SDKはparse errorにする相互運用issue #2424がopenです。仕様・release変更はなくstableはv1.0.1です。</li><li><strong>MCP：</strong>前回以降のcore spec／release差分なし。stable specは2026-07-28です。</li><li><strong>Agent Router：</strong>重要なmain／release差分なし。stableはv1.2.0、pre-releaseはv1.2.1-rc2です。</li><li><strong>AGENTS.md／Open Responses：</strong>重要なcommit、release差分なし。</li><li><strong>OpenEnv：</strong>GitHub Actions依存更新のみで機能差分なし。v0.11.0が最新です。</li><li><strong>Agent Skills：</strong>governanceとmaintainer rosterを採択。仕様本文の新versionではありません。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確定事項：</strong>Agent SkillsはLF Projects配下で、code／specをApache-2.0、文書をCC BY 4.0とし、個人単位のmaintainer責任とTSCを定義しました。Core Maintainersは複数組織にまたがる構成です。</p><p><strong>未採択事項：</strong>AAIF project-proposals #68としてZekoがSandbox lifecycleを提案しました。ZK proof、共有状態、budget、work commitment、条件付き支払いをagent協調へ持ち込み、MCP／A2A／goose／agentgateway等との関係を説明していますが、現時点ではZeko Labsによる提案で、独立したproduction adoptionやTC sponsor、AAIF加入決定は確認できません。</p><p><strong>WG作業文書：</strong>Observability &amp; Traceability WGは承認証拠の保持表現を「永久保存」から、保持根拠を宣言するtamper-evident storageとtyped tombstoneへ修正しました。外部timestampとchain linkingで削除後も整合性を検証する案です。Agent Session Recordとの議論では、callごとに複数承認が適用され得ること、外部観測receiptの発行者scope、「未観測」と「発生しなかった」を分けることが論点です。いずれもWG成果物で、正式標準ではありません。</p><p>AAIF Technical Committeeによる新規project採択・卒業、MCP／A2Aの新spec revisionは前回以降確認できませんでした。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<h3>一つのtool callを複数のpolicy stageで扱う</h3><p>approvalは実行可否、pre-hookは実行直前の副作用を伴う検査、post-hookは結果観測、stop-hookはturn終了判定です。これらを一つのcallbackに押し込まず、同じcall IDとdecision recordで連結する設計が進んでいます。</p><h3>Credentialをsandboxに保存せず、出口で解決する</h3><p>agentへsecret値を渡さずegress境界で動的にheaderへ変換すれば、prompt injectionやfilesystem流出のblast radiusを小さくできます。一方でresolver自体が高権限になり、caller認証、到達範囲、障害時fail-closedが新しい運用課題になります。</p><h3>証拠の完全性と削除権を両立する</h3><p>改ざん不能を「個人識別子を永久保存すること」と同一視せず、retention basis、typed tombstone、外部timestamp、hash chainで監査可能性を残す方向です。</p><h3>変換を減らし、native protocolを選ぶ</h3><p>agentgatewayのpreferred endpoint metadataとBedrock fallbackは、clientが利用可能ならprovider-native経路を選び、必要な場合だけprotocol変換する考え方です。変換層を減らすほど、tool、usage、error semanticsの欠落を抑えやすくなります。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p><strong>PoC確認項目：</strong></p><ol><li><strong>Approval chain：</strong>1つのtool callへAsk→user承認→pre-hook→実行→post-hookを通し、各decision、actor、時刻、input digest、result digestを同じoperation IDへ記録する。Deny、hook error、cancel、stop拒否の分岐も試す。</li><li><strong>Credential境界：</strong>resolver停止、timeout、偽endpoint、DNS変更、複数header、再試行を注入し、secretがsandbox log、snapshot、cache、API responseへ残らずfail-closedになることを確認する。RC imageと未公開SDK packageを混同しない。</li><li><strong>Compression policy：</strong>認証はencoded body、body-aware policyはdecoded bodyを見る順序を確認する。多重Content-Encoding、unsupported encoding、zip bomb、SSE、range、<code>no-transform</code>をnegative testに含める。</li><li><strong>Evidence lifecycle：</strong>approval recordのretention根拠、削除主体、typed tombstone schema、外部timestamp、chain再検証、backupからの消去期限を定める。「未観測」を「未実行」と表示しない。</li><li><strong>Protocol selection：</strong>model metadataからnative endpointを選んだ場合とtranslation経路で、tool schema、stream error、usage、cost、trace属性が一致するか比較する。</li><li><strong>ABI／rollout：</strong>OpenSandbox Kotlin／C# clientを再compileし、1.2.0 stableと1.2.1-rc.1をcanary分離する。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenSandbox 1.2.1 stableとSDK／CLI package公開、resolver caller認証の実装、RC後の互換性変更。</li><li>goose GDK control hookを収録する正式release、default approval policy、hook telemetry schema。</li><li>agentgatewayの圧縮、preferred endpoint、Bedrock fallback／usage取得を収録する次期release。</li><li>Agent SkillsのTSC Representative選任と番号付きproposal processの運用開始。</li><li>Zeko proposal #68へのTC sponsor、審査、独立実装／production adoptionの提示。採択前はAAIF projectとして扱わない。</li><li>Observability WGのapproval applicability、external receipt、tombstone表現とOpenTelemetry GenAI SIGへのmapping。</li><li>A2A #2424で<code>params</code>省略を空objectとみなすか、SDK間で合意されるか。</li><li>Voice Agents Forum後に公開されるlatency、handoff、evaluation、observabilityの一次資料。</li></ul>"
      }
    ],
    "sources": [
      [
        "OpenSandbox — 1.2.1-rc.1 release",
        "https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.2.1-rc.1"
      ],
      [
        "goose — Add stop, approval, and tool hook operations",
        "https://github.com/aaif-goose/goose/commit/bfe8ccd23de1d2c47a4cb2970d522f093ae7f2ba"
      ],
      [
        "goose — Resume completed delegates with a follow-up message",
        "https://github.com/aaif-goose/goose/commit/71dd9a9aa2344247a51bc349f4d0b97c2dbff4bd"
      ],
      [
        "goose — Official releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "Agent Skills — Adopt governance and maintainer roster",
        "https://github.com/agentskills/agentskills/commit/83021e2be457a9b6679148719c1f6074f0ad975e"
      ],
      [
        "AAIF project proposal — Zeko #68",
        "https://github.com/aaif/project-proposals/issues/68"
      ],
      [
        "AAIF Observability WG — Retention and typed tombstones",
        "https://github.com/aaif/wg-observability-and-traceability/commit/bbcac36693002be677c403bff7e400c15b23f39d"
      ],
      [
        "AAIF Observability WG — Liaison roster",
        "https://github.com/aaif/wg-observability-and-traceability/commit/724dbfed713f99b90313d5477ca5ace28d4ed232"
      ],
      [
        "AAIF Observability WG — Agent Session Record discussion #41",
        "https://github.com/aaif/wg-observability-and-traceability/issues/41"
      ],
      [
        "agentgateway — Compression policy",
        "https://github.com/agentgateway/agentgateway/commit/5e999c3999a861277b1a98b0256065358347bfe8"
      ],
      [
        "agentgateway — Preferred native model endpoints",
        "https://github.com/agentgateway/agentgateway/commit/134897e1975fa26fa5c5b8ba45d720d05d3f7fb8"
      ],
      [
        "agentgateway — Bedrock Converse fallback",
        "https://github.com/agentgateway/agentgateway/commit/778a822ce48a28fdf589e68b4b515d0399cdeb7f"
      ],
      [
        "agentgateway — Bedrock invocation metrics",
        "https://github.com/agentgateway/agentgateway/commit/451f3674906d91af9e5f3c5672f79c7f7e906500"
      ],
      [
        "A2A — Missing params interoperability issue #2424",
        "https://github.com/a2aproject/A2A/issues/2424"
      ],
      [
        "MCP — 2026-07-28 release",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases/tag/2026-07-28"
      ],
      [
        "A2A — v1.0.1 release",
        "https://github.com/a2aproject/A2A/releases/tag/v1.0.1"
      ],
      [
        "agentgateway — v1.7.0 release",
        "https://github.com/agentgateway/agentgateway/releases/tag/v1.7.0"
      ],
      [
        "Agent Router — v1.2.1-rc2 release",
        "https://github.com/theagentrouter/agent-router/releases/tag/v1.2.1-rc2"
      ],
      [
        "OpenEnv — v0.11.0 release",
        "https://github.com/openenv/OpenEnv/releases/tag/v0.11.0"
      ],
      [
        "AGENTS.md — Official repository",
        "https://github.com/agentsmd/agents.md"
      ],
      [
        "Open Responses — Official repository",
        "https://github.com/openresponses/openresponses"
      ],
      [
        "AAIF — Voice Agents Forum",
        "https://aaif.live/events/voiceagentssf"
      ]
    ]
  },
  {
    "date": "2026-11-04",
    "level": "MEDIUM",
    "tags": [
      "Operations",
      "Security",
      "MCP",
      "A2A"
    ],
    "title": "途中失敗を成功扱いせず、context価値を測る",
    "summary": "agentgatewayがstream途中errorをclientへ伝播。gooseは古いtool出力の関連度をshadow観測する。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>前回レポート以降、agentgatewayはLLM streamの途中でprovider errorが発生した場合に、短い正常応答として終了せずChat Completions clientへerrorを伝える修正をmainへ追加しました。gooseは古いtool outputの関連度をDecision APIで評価するopt-inのshadow operationを追加しましたが、会話やmain inference requestは変更しません。OpenSandboxではOSEP-0025 credential exchangeがKotlin／C# SDKと利用ガイドへ広がりました。</p><p><strong>分析：</strong>今日の共通テーマは、欠落や途中失敗を「成功らしい結果」に変換しないことと、最適化を実行前に観測することです。stream error、context pruning、credential形状、wake timeoutを明示的な状態として扱えば、retry、課金、監査、ユーザー表示を同じ事実に基づいて判断できます。いずれもmain差分で、MCP／A2Aの新しい正式仕様やAAIF標準採択ではありません。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>agentgateway、stream途中errorをChat Completions clientへ伝播</h3><p><strong>従来との違い：</strong>Anthropic streamが途中で<code>overloaded_error</code>などを返すと、Messages→Chat Completions変換がeventを捨て、<code>[DONE]</code>で閉じていました。clientにはfinish reasonのない短い成功応答に見え、誤った再利用や課金判定につながります。修正後はOpenAI互換のerror chunkへ変換し、overload、rate limit、billing errorなどをSDKが例外として扱えます。error前のtext／tool callはrequest logへ残ります。Bedrock／Gemini変換とResponses clientは未対応範囲です。</p><h3>goose、context relevanceをshadow観測</h3><p><strong>何が変わったか：</strong><code>GOOSE_CONTEXT_RELEVANCE_SHADOW=true</code>の明示的opt-in時だけ、古いtool outputを最大12候補までDecisionProviderへ送り、関連度と「削除候補だったか」を記録します。判定timeoutは6秒、履歴は20 turnに制限され、入力もboundedです。現在はobservation-onlyで、conversationを削除・圧縮せずmain inferenceにも影響しません。</p><p><strong>なぜ重要か：</strong>context削減はtoken costを下げる一方、障害調査の過去証拠を消す危険があります。まずshadowで「削除しても回答品質を損なわなかったか」を測る設計なら、production pruningのthresholdを実データで決められます。source versionは1.58.0へbumpされましたが、公式release一覧の最新はv1.57.0であり、v1.58.0正式公開は未確認です。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>agentgateway：</strong>mid-stream error伝播に加え、HTTP/2 peerが想定より小さい同時stream上限を通知した場合に新connectionへ分散する修正、downstream cancel時にext_proc calloutをcancelする修正、Azure OpenAI Decisions API対応が入りました。stableはv1.7.0です。</li><li><strong>goose：</strong>context relevance shadow operationを追加し、source versionを1.58.0へ更新。正式releaseはv1.57.0が最新です。</li><li><strong>OpenSandbox：</strong>Kotlin／C# SDKがexchange sourceとtypeless exchange authを扱い、inlineとexchangeの混在をclient側でもfail fastに拒否します。controller informer cacheをnamespaceへ限定するoption、wake park budgetがflight lifetime以上の設定拒否、Go retry backoff overflow防止も追加。stable releaseは1.2.0で、credential exchange guideは1.2.1予定と記載しています。</li><li><strong>MCP：</strong>Ruby SDK Tier 1記事を更新し、mcp gem 1.8.2、Tier 1要件、残るgap、次回spec releaseが2027年3月であることを整理。Gleanをextension support matrixへ追加しました。core spec／release差分はありません。</li><li><strong>OpenEnv：</strong>Wordle training testで<code>--env-url</code>を明示する修正のみ。v0.11.0が最新です。</li><li><strong>A2A：</strong>link checker issueのみ。protocol／release差分なし。stableはv1.0.1です。</li><li><strong>Agent Router／AGENTS.md／Agent Skills／Open Responses：</strong>前回以降の重要な仕様・正式release差分は確認できませんでした。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Technical Committee、Security & Privacy WG、Observability & Traceability WG、project proposals、Working Group proposalsに、前回レポート以降の新規decision、project加入・卒業、proposal採択は確認できませんでした。kdeps #65、URACE #67、Attestation & Evidence WGなど既存proposalは未採択のままです。</p><p>MCPのRuby SDK Tier 1更新はSDK品質とsupport expectationの整理であり、protocol revisionの変更ではありません。A2Aにも新規extension採択やTSC decisionはありません。</p><p>AAIF公式blogは11月3日、agent運用コストをtoken代だけで測らず、infrastructure、people、governance、quality、riskを含むTotal Cost of AIとして扱う論考を公開しました。紹介された一企業監査ではmodel consumptionが総AI支出のおよそ4分の1でしたが、一般化されたbenchmarkではありません。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<h3>部分応答と成功を分離する</h3><p>streamがtextを返した後にerrorになった場合、部分出力を証跡へ残しつつ処理結果はfailureとする必要があります。HTTP 200や<code>[DONE]</code>だけで成功を判定せず、protocol-nativeなerror、finish reason、usage、retryabilityを一組で記録する方向です。</p><h3>Context pruningを品質実験として扱う</h3><p>古いtool outputを「古いから不要」と一律削除せず、turn goalと最近の証拠に対する関連度をshadowで測ります。削減量だけでなく、後続turnで再取得が増えたか、誤回答やtool再実行が増えたかまで評価する必要があります。</p><h3>Costをrequest単価からrun全体へ拡張する</h3><p>model token、gateway／sandbox、Decision API、retry、human review、security control、失敗後の復旧を同じrunへ紐付けることで、安価なmodel呼び出しが全体として高コストになるケースを捉えられます。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p><strong>PoC確認項目：</strong></p><ol><li><strong>Stream failure：</strong>text／tool callの後にoverload、rate limit、billing errorを注入し、clientが成功扱いせず、部分出力とerror分類をtraceへ残すことを確認する。</li><li><strong>Protocol coverage：</strong>Anthropic→Chat CompletionsだけでなくBedrock、Gemini、Responses経路でも同じfailure semanticsになるかを別々に試験する。</li><li><strong>Shadow pruning：</strong>候補数、Decision timeout、追加token、判定cost、would-drop率、後続の再取得率を計測し、実際に削除する前に品質差をA/B評価する。</li><li><strong>HTTP/2 capacity：</strong>peerのSETTINGSで同時stream数を小さく変更し、requestが満杯connectionで待たず新connectionへ逃げるか測る。</li><li><strong>Cancellation：</strong>downstream切断時にext_proc／EPP queue slot、provider request、sandbox処理が残存しないことを確認する。</li><li><strong>Credential shape：</strong>inline sourceへendpoint、exchange sourceへvalue、typeless authへheadersを混ぜ、全SDKでwire送信前に拒否されるか確認する。</li><li><strong>TCA：</strong>run単位でmodel、Decision API、gateway、sandbox、retry、human approval、incident対応のcostを集計する。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>goose v1.58.0の正式releaseとcontext relevance shadowのtelemetry schema、pruning本適用条件。</li><li>agentgatewayのmid-stream error対応がBedrock／Gemini／Responses経路へ拡張されるか。</li><li>HTTP/2 capacity修正とext_proc cancellationを収録する次期release。</li><li>OpenSandbox 1.2.1正式公開、exchange credentialの全SDK parity、resolver運用guide。</li><li>namespace限定cacheで監視対象外resourceが生じるconfiguration risk。</li><li>MCP Ruby SDK Tier 1の残るgapと2027年3月releaseへのSDK追随。</li><li>AAIF TC／WGのproposal判断、新規project lifecycle変更。</li><li>11月5日のVoice Agents Forum、11月19〜20日のMCP Dev Summit Nairobi。</li></ul>"
      }
    ],
    "sources": [
      [
        "agentgateway — Propagate mid-stream errors to Chat Completions clients",
        "https://github.com/agentgateway/agentgateway/commit/b9431ce0b8b8dbc21a2b9b82248e6ff5db97be56"
      ],
      [
        "agentgateway — Respect peer HTTP/2 stream limits",
        "https://github.com/agentgateway/agentgateway/commit/833f871d797d2a0dcee0540616d2f38493824908"
      ],
      [
        "agentgateway — Cancel ext_proc callouts on downstream cancellation",
        "https://github.com/agentgateway/agentgateway/commit/9efd0cf162e18a1b4496ce09147af7f752e3e05c"
      ],
      [
        "agentgateway — Azure OpenAI Decisions API",
        "https://github.com/agentgateway/agentgateway/commit/566db9aa92af2f66e0bc6309eb9dd986561561fe"
      ],
      [
        "goose — Opt-in context relevance shadow operation",
        "https://github.com/aaif-goose/goose/commit/0aa212e61d43e35ee2875ca5aa23c28ebac882c7"
      ],
      [
        "goose — Source version bump to 1.58.0",
        "https://github.com/aaif-goose/goose/commit/461285bbf03f7a55233b84dfd8847bbd892516a2"
      ],
      [
        "goose — Official releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "OpenSandbox — Kotlin and C# exchange credential sources",
        "https://github.com/opensandbox-group/OpenSandbox/commit/9f0b1eda730abc08fd2d1684c25ca13709209b9b"
      ],
      [
        "OpenSandbox — Exchange credential user guide",
        "https://github.com/opensandbox-group/OpenSandbox/commit/7468190b8a16eb84b0933e4a4f697560215f828e"
      ],
      [
        "OpenSandbox — Scope controller informer cache by namespace",
        "https://github.com/opensandbox-group/OpenSandbox/commit/cf0d035a68c7b6f89720a6c5203d400b1e03ffd2"
      ],
      [
        "OpenSandbox — Enforce wake timeout budget ordering",
        "https://github.com/opensandbox-group/OpenSandbox/commit/7a9fd49a2ab5f634eefe7872865439363fa236c3"
      ],
      [
        "OpenSandbox — Saturate Go retry backoff",
        "https://github.com/opensandbox-group/OpenSandbox/commit/0cd177da88401db1713c5864df4c4c6530a3f081"
      ],
      [
        "MCP — Update Ruby SDK Tier 1 post",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/dfb142a648eb9fde42e74334c89fb1a0405d0056"
      ],
      [
        "MCP — Add Glean to extension support matrix",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/66c6a64582db1cffb744f03cf5273304a5931959"
      ],
      [
        "AAIF — Total cost of AI over value realized",
        "https://aaif.io/blog/total-cost-of-ai-over-value-realized"
      ],
      [
        "AAIF — Events",
        "https://aaif.io/events"
      ],
      [
        "MCP — 2026-07-28 release",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases/tag/2026-07-28"
      ],
      [
        "agentgateway — v1.7.0 release",
        "https://github.com/agentgateway/agentgateway/releases/tag/v1.7.0"
      ],
      [
        "A2A — v1.0.1 release",
        "https://github.com/a2aproject/A2A/releases/tag/v1.0.1"
      ],
      [
        "Agent Router — v1.2.1-rc2 release",
        "https://github.com/theagentrouter/agent-router/releases/tag/v1.2.1-rc2"
      ],
      [
        "OpenEnv — v0.11.0 release",
        "https://github.com/openenv/OpenEnv/releases/tag/v0.11.0"
      ],
      [
        "OpenSandbox — 1.2.0 release",
        "https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.2.0"
      ]
    ]
  },
  {
    "date": "2026-11-03",
    "level": "MEDIUM",
    "tags": [
      "Operations",
      "Security",
      "MCP",
      "A2A"
    ],
    "title": "Credential交換をE2E検証、routing pathを正規化",
    "summary": "OpenSandboxがcredential exchangeをE2E検証。agentgatewayは多段model routingとpath normalizationを追加。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>前回レポート以降、OpenSandboxのOSEP-0025は基礎実装からFast Sandboxを通すE2E検証へ進みました。agentgatewayはvirtual modelを多段に合成するroutingと、HTTP route／policy／upstream間のpath解釈を揃えるnormalizationをmainへ追加しました。AAIF Security & Privacy WGではkill switch資料が改訂され、gooseでは存在しないscreenshot toolをmodelへ案内していたpromptが修正されました。</p><p><strong>分析：</strong>今日の共通項は「失敗時も境界を曖昧にしない」ことです。credential resolver停止時のfail closed、path解釈差の除去、実在しないtoolの明示、revocation伝播時間の測定は、agentic runtimeを推論任せにせず検証可能なcontrolへ移す動きです。いずれもmainまたはWG資料の更新であり、新しい正式release／標準採択ではありません。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>OpenSandbox、credential exchangeをFast Sandboxで横断検証</h3><p><strong>何が変わったか：</strong>OSEP-0025のE2E testは、relay経由のexchange source、offline rehydrate、fence restart、VAULT export／import、sealed vault、IP takeover、shared process、TLS／SNI、origin-scoped Bearer、resolver障害と復旧を一連で検証します。credential headerやredaction materialをsnapshotへ保存せず、resolver停止時は407で拒否し、復旧後はfreshな署名を得ることも確認対象です。これは機能形式を変えるPRではなく、既存設計が隔離・再起動・障害をまたいでも成立することを証明するtest／harness追加です。</p><p><strong>運用上の注意：</strong>E2E fixtureは<code>SSL_CERT_FILE</code>がprocess全体のtrust poolを置き換える点を警告しています。本番ではhost trust storeへのCA導入、またはresolver専用CA poolを用意し、業務trafficのtrust rootを誤って狭めない設計が必要です。</p><h3>agentgateway、nested virtual modelとHTTP path normalizationを追加</h3><p>weighted／conditional／failoverのtargetに別のvirtual modelを指定でき、例えば「条件分岐→重み付け→failover→具体model」を一つのrouting graphとして表現できるようになりました。併せてHTTP frontendでpercent decode、slash merge、dot-segment除去などをroutingとpolicy評価の前へ統一し、元pathはaccess logへ保持します。malformed encodingやNULは400で拒否され、escaped slashの拒否とunescapeは同時指定できません。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>OpenSandbox：</strong>credential exchangeのFast Sandbox E2Eを追加。Go SDKでは異常な<code>Retry-After</code>による長時間停止を避けるためserver指定待機を60秒で上限化しました。未出現container log streamのretention後prune、data-plane-ready hook再送の冪等化も入りました。stableは1.2.0で、新規releaseはありません。</li><li><strong>agentgateway：</strong>nested virtual model、HTTP path normalization、stream chunkにmodel fieldがない場合の許容などをmainへ追加。stableはv1.7.0です。</li><li><strong>goose：</strong>Computer Controllerのsystem promptを修正し、独立screenshot toolは存在せず、scriptで画像へ保存後<code>read_image</code>する手順へ変更しました。desktopではthinkingをdefaultで折り畳む設定も追加。releaseはv1.57.0のままです。</li><li><strong>A2A：</strong>protocol／release差分はありません。open issue #2421で「公開はしないが本人からの依頼時に提供する情報」をskillへ表すoptional extensionが提案されました。未採択です。</li><li><strong>MCP：</strong>新規commit／releaseなし。stable specは2026-07-28です。</li><li><strong>Agent Router：</strong>stable v1.2.0、pre-release v1.2.1-rc2から変更なし。</li><li><strong>OpenEnv：</strong>Authlib依存更新のみ。v0.11.0が最新です。</li><li><strong>AGENTS.md／Agent Skills／Open Responses：</strong>前回以降の重要な仕様・release差分は確認できませんでした。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<h3>Security & Privacy WG、kill switchの測定値と適用範囲を明確化</h3><p><strong>確認済み事実：</strong>改訂資料はMintIDをApache-2.0のprotocol、ZadQを最初のvalidator／issuer実装として区別し、10秒有効のrequest-bound ZK proof、本人credential配下のcascade revocation、issuer emergency status rootを説明しました。chainへkillを記録してから全verifierが拒否する上限を245秒とし、外部試験の一測定では27.5秒時点で受理、33.8秒以降に拒否したと訂正しています。対象は責任主体となるpersonを伴うopen internetで、SPIFFEやservice accountを使うenterprise domainとは分けています。</p><p><strong>標準化状況：</strong>OpenID CAEP、Shared Signals Framework、RFC 7009、back-channel logout、transaction tokenとの整合が議論され、MCP serverがauth時にagentをblockするeventへの応用も示されました。ただし、これはWGのdiscussion note／presentation改訂で、AAIF標準の採択ではありません。</p><p>A2A issue #2421はoptional extension URIと<code>personEntry</code>、<code>assistantAccess</code>、reply statusを提案しますが、本人依頼の証明やdelegation chainが未解決です。AAIF Technical Committeeの新規decision、新規project加入・卒業、新規proposal採択は確認できませんでした。kdeps #65とURACE #67はopenのままです。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<h3>Controlの意味を経路全体で一致させる</h3><p>path normalizationは単なるURL整形ではありません。gatewayのroute matcher、authorization policy、upstreamが同じrequestを別pathとして解釈すると、policy bypassやcache poisoningの余地が生まれます。固定順で正規化し、original pathを監査用に残す設計は、実行値と証跡の両立を狙っています。</p><h3>Routing graphの表現力と検証責任が同時に増える</h3><p>nested virtual modelにより障害時のfallbackやtenant別model選択を再利用できます。一方、循環、到達不能target、policy継承、cost／latency上限、各branchのobservabilityを静的・動的に検証する必要があります。</p><h3>Revocationをprotocol横断eventとして扱う</h3><p>identityのkill signalをMCP、A2A、gateway、sandboxが別々にpollするだけでは、停止時間とauditがばらつきます。subject、credential chain、effective time、reason、proofを共通eventとして配布し、各層で拒否開始時刻を測る設計が重要です。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p><strong>PoCで確認する項目：</strong></p><ol><li><strong>Credential隔離：</strong>resolver停止、TLS／SNI不一致、VAULT export／import、process restart、IP takeoverを注入し、materialがsnapshot・logへ残らず、未署名requestへdowngradeしないことを確認する。</li><li><strong>Trust store：</strong>test用CA設定がprocess全体の外向きTLSを壊さないかを検証し、resolver専用CA poolを優先する。</li><li><strong>Path差分：</strong><code>//</code>、<code>../</code>、unreserved percent encoding、escaped slash、NUL、不正encodingをroute／policy／upstreamへ通し、判定が一致することを確認する。</li><li><strong>Routing graph：</strong>nested weighted／conditional／failoverの各branchでmodel、policy、cost、latency、fallback理由をtraceへ記録し、循環と空targetをdeploy前に拒否する。</li><li><strong>Retry budget：</strong>巨大な<code>Retry-After</code>を注入し、SDKの60秒上限だけでなくworkflow全体のdeadline、jitter、circuit breakerが守られるか測る。</li><li><strong>Revocation SLO：</strong>kill event記録からgateway、MCP server、A2A agent、sandboxの拒否開始までを個別に計測し、最遅componentを可視化する。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenSandbox OSEP-0025のproduction統合、専用resolver CA pool、正式releaseへの収録。</li><li>agentgateway nested routingのcycle detection、policy inheritance、config validation、次期release。</li><li>HTTP normalizationが既存route、signed URL、upstream frameworkへ与える互換性影響。</li><li>AAIF Security & Privacy WGのkill switchがCAEP／SSFやMCP auth eventへ具体化するか。</li><li>A2A extension proposal #2421の本人性、delegation、privacy、採否。</li><li>kdeps #65、URACE #67のTC reviewとproject lifecycle判断。</li><li>11月5日のVoice Agents ForumおよびObservability & Traceability WGのstate／context／reasoning議論。</li><li>MCP、goose、Agent Router、OpenEnv、AGENTS.md、Agent Skills、Open Responsesの次期正式artifact。</li></ul>"
      }
    ],
    "sources": [
      [
        "OpenSandbox — Fast Sandbox credential exchange E2E",
        "https://github.com/opensandbox-group/OpenSandbox/pull/2547"
      ],
      [
        "OpenSandbox — Cap Retry-After on generic retry path",
        "https://github.com/opensandbox-group/OpenSandbox/pull/2508"
      ],
      [
        "OpenSandbox — Prune never-observed container log streams",
        "https://github.com/opensandbox-group/OpenSandbox/pull/2471"
      ],
      [
        "OpenSandbox — Idempotent data-plane-ready replay",
        "https://github.com/opensandbox-group/OpenSandbox/pull/2510"
      ],
      [
        "agentgateway — Support nested virtual models",
        "https://github.com/agentgateway/agentgateway/commit/5f6d0870236ba19497e371fd7d92708198e4906c"
      ],
      [
        "agentgateway — HTTP path normalization",
        "https://github.com/agentgateway/agentgateway/commit/d7e9f0d1f14d6e0b59bca4f0a46a96a856ad03e6"
      ],
      [
        "goose — Correct Computer Controller screenshot guidance",
        "https://github.com/aaif-goose/goose/commit/16829596e90232c0eb6b498abe950755c6d880d5"
      ],
      [
        "AAIF Security & Privacy WG — Kill switch revisions",
        "https://github.com/aaif/wg-security-and-privacy/commit/dae0a06fe4da39524d05fdc6cd7a63acf60f3c64"
      ],
      [
        "A2A — On Request extension proposal #2421",
        "https://github.com/a2aproject/A2A/issues/2421"
      ],
      [
        "AAIF — Upcoming events",
        "https://aaif.io/events"
      ],
      [
        "AAIF Observability & Traceability WG",
        "https://github.com/aaif/wg-observability"
      ],
      [
        "MCP — 2026-07-28 release",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases/tag/2026-07-28"
      ],
      [
        "goose — v1.57.0 release",
        "https://github.com/aaif-goose/goose/releases/tag/v1.57.0"
      ],
      [
        "agentgateway — v1.7.0 release",
        "https://github.com/agentgateway/agentgateway/releases/tag/v1.7.0"
      ],
      [
        "A2A — v1.0.1 release",
        "https://github.com/a2aproject/A2A/releases/tag/v1.0.1"
      ],
      [
        "Agent Router — v1.2.1-rc2 release",
        "https://github.com/theagentrouter/agent-router/releases/tag/v1.2.1-rc2"
      ],
      [
        "OpenEnv — v0.11.0 release",
        "https://github.com/openenv/OpenEnv/releases/tag/v0.11.0"
      ],
      [
        "OpenSandbox — 1.2.0 release",
        "https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.2.0"
      ]
    ]
  },
  {
    "date": "2026-11-02",
    "level": "MEDIUM",
    "tags": [
      "Security",
      "Operations",
      "MCP",
      "A2A"
    ],
    "title": "動的credentialを外出しし、tool選択をfail closedへ",
    "summary": "OpenSandboxのcredential exchange基盤、MCP tool annotationの信頼境界、URACE新規提案を確認。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>前回レポート以降の実装差分はOpenSandboxに集中しました。OSEP-0025「Credential Vault Exchange and Delegated Header Resolution」がmergeされ、credentialをsandbox内へ静的配布する代わりに、egressがrequestごとにUDSまたはHTTPSのresolverへ問い合わせ、freshなheaderとredaction情報を得るためのvault model、resolver client、fail-closed validationがmainへ入りました。MCPでは、clientが見せるtoolを絞る／tool callを強制する場合に、untrusted serverの<code>readOnlyHint</code>などをどう扱うかという仕様上の空白がissue #3492として提示されました。AAIFにはURACEの新規project proposalが提出されています。</p><p><strong>分析：</strong>共通する論点は「実行時に受け取った自己申告を、そのまま権限拡大へ使わない」です。credentialはresolverへ隔離し、tool annotationは信頼済みのout-of-band根拠なしに許可集合を広げず、project proposalも提出者の成熟度主張とAAIFの審査結果を分離して扱う必要があります。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>OpenSandbox、per-request credential exchangeの基盤をmerge</h3><p><strong>何が変わったか：</strong>OSEP-0025は、<code>exchange</code> credential sourceにresolver endpointを宣言し、typeless auth bindingで対象requestを結び付けるmodelを追加しました。resolverはrequest contextとegress由来のsubjectを受け、complete header setとredactionを返します。materialはvault readへ露出せず、永続化・cacheも行わず、resolver停止、timeout、version skewではuncredentialed pass-throughへdowngradeせず拒否します。</p><p><strong>実装状況：</strong>PR #2501はexchange source、typeless auth、cross-lock、snapshot markerとcapability gateを実装しましたが、resolve network call自体は含みません。PR #2500はUDS／HTTPS resolver client、origin単位のBearer token、redirect禁止、2秒default timeout、in-flight上限、strict JSON envelope、header／body size上限、error taxonomy、redaction統合を実装しました。したがって、提案と基礎部品はmainへ入りましたが、全経路の統合完了や正式releaseを意味しません。live revision runtimeは現時点でexchange credentialを拒否します。</p><h3>MCP、強制tool選択とuntrusted annotationの空白を議論</h3><p><strong>確認済み事実：</strong>issue #3492は、clientがtoolの可視集合を絞る、またはmodel API側でtool callを強制する場合、untrusted serverのannotationを使って安全なtool集合を広げるべきではないと問題提起しました。報告者の試験では、強制選択で816回中460回のwriteが発生し、requestが許可したclassへ限定すると0回になったとされています。これはissue提出者の計測であり、MCPの正式なconformance結果ではありません。</p><p><strong>運用上の含意：</strong>現行specはtool annotationをtrusted server由来でない限りuntrustedとする一方、「trusted」の判定方法や、許可toolが0件になった場合の挙動を定義していません。現時点ではspec変更ではなくopen issueです。client側でserver trust、tool class、human approvalを別controlとして持ち、wire metadataだけで強制集合を拡張しない設計が安全です。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>OpenSandbox：</strong>OSEP-0025 proposal、vault core、resolver clientが11月1日にmergeされました。加えて、MCP serverがSDK由来の予期されたerrorをgeneric messageへ潰さずclientへ返す修正、Python SSE command streamの無限待ちをidle timeoutで止める修正、download body読取中のtransport errorをSDK exceptionへ統一する修正、未接続terminalのPTY sessionを削除する修正が入りました。stableは1.2.0のままで、これらmain差分の正式releaseは未確認です。</li><li><strong>MCP：</strong>新規commit／releaseはありません。tool annotationと強制選択のtrust boundaryがissue #3492で議論中です。stable specは2026-07-28のままです。</li><li><strong>goose：</strong>v1.57.0が最新。前回以降の新規重要commit／releaseは確認できませんでした。</li><li><strong>agentgateway：</strong>v1.7.0が最新。前回以降の重要差分はありません。</li><li><strong>A2A：</strong>v1.0.1がstableで、protocol／release差分はありません。</li><li><strong>Agent Router：</strong>stable v1.2.0、pre-release v1.2.1-rc2のままです。</li><li><strong>OpenEnv：</strong>v0.11.0が最新。前回以降の重要差分はありません。</li><li><strong>AGENTS.md／Agent Skills／Open Responses：</strong>仕様・release・重要commitの新規差分は確認できませんでした。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<h3>URACEがAAIF project proposalを提出</h3><p><strong>確認済み事実：</strong>11月1日、URACE（Unified Runtime for Autonomous Collaborative Evolution）がAAIF project-proposals issue #67を提出しました。P2P-firstのlifecycle control planeとして、AI executorの提案、qualification gate、accepted operation、audit trail、feature exchangeを扱う構想です。Apache-2.0、Growth stageを希望し、proposalは現在<code>New</code> label、open状態です。</p><p><strong>未確定事項：</strong>これはAAIFへの加入決定ではありません。proposal自身が、TC sponsor未定、founder-ledかつ単独maintainer、CIはmanual、GOVERNANCE.md／CONTRIBUTING.md／SECURITY.mdは加入後に整備予定と記載しています。2,677 tests、1,343 capabilities、post-quantum cryptoなどの数値も提出者の自己申告であり、TC review、独立maintainer、adoption evidence、security processの確認が必要です。</p><p>AAIF Technical Committee、Working Group proposals、既存project lifecycleには前回以降の新規decisionを確認できませんでした。新規加入・卒業・正式標準化変更はありません。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<h3>Secret配布からrequest-time exchangeへ</h3><p>静的tokenをsandboxやagentへ渡す方式は、漏えい面積、rotation遅延、tenant間共有の危険を増やします。resolverがsubject、destination、binding、request contextを受けて短命headerを返す方式なら、credential materialをworkloadから分離し、request単位のpolicyとredactionを適用できます。ただしresolver自体が新しいtier-0 dependencyになるため、origin pinning、timeout、concurrency limit、fail-closed、auditが不可欠です。</p><h3>Metadataはpermissionではなくhint</h3><p>MCPの<code>readOnlyHint</code>や<code>destructiveHint</code>は、信頼済みserverから得た場合でもauthorizationの代替ではありません。retrievalでtool集合を絞るsystemほど、modelへ渡す前にrequest-scoped allow-listとhuman approvalを適用し、hintは表示やrisk scoringへ限定する設計が重要です。</p><h3>Sandbox APIもfailure semanticsを揃える</h3><p>OpenSandboxの同日修正は、MCP clientへactionable SDK errorを返す、SSEを無期限に待たない、stream中のtransport errorをSDK exceptionへ統一する、接続前に失敗したPTYを回収するという内容です。agentic runtimeでは「失敗の種類」と「残存resource」を機械判定できることがretry safetyに直結します。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p><strong>推奨PoC確認項目：</strong></p><ol><li><strong>resolver outage：</strong>UDS拒否、TLS失敗、timeout、malformed JSON、redirect、oversized headerを注入し、credentialなしでoriginへ流れないことを確認する。</li><li><strong>origin scope：</strong>resolver endpointを別host／portへ差し替え、Bearer tokenが未登録originやproxyへ送信されないことをpacket／traceで検証する。</li><li><strong>secret lifetime：</strong>resolved header valueがvault read、log、trace、snapshot、core dumpへ残らず、redactionがheader valueの変形にも効くか確認する。</li><li><strong>tool gate：</strong>untrusted MCP serverが<code>readOnlyHint: true</code>を返してもrequest-scoped allow-listが広がらないこと、許可toolが0件ならforced callを行わないことをtestする。</li><li><strong>failure taxonomy：</strong>MCP tool error、SSE idle timeout、download read failure、terminal connect failureを異なるretry policyへmappingし、orphan session／connection leakがないことを測る。</li><li><strong>proposal due diligence：</strong>URACEは加入済みprojectとして扱わず、CI再現性、maintainer bus factor、crypto review、token economyのgovernanceとregulatory riskを審査項目にする。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenSandbox OSEP-0025のT2b／T3b統合、sidecarとfast-sandboxの同等性、正式releaseへの収録。</li><li>resolver latency、cache禁止、concurrency上限がhigh-throughput egressへ与える影響。</li><li>MCP issue #3492がspec note、SEP、Tool Annotations IGのartifactへ進むか。</li><li>MCPで「trusted server」とout-of-band trustを定義する動き。</li><li>URACE proposal #67のTC sponsor、review結果、lifecycle stage、CI／governance／security文書の整備。</li><li>11月5日のVoice Agents Forumと、AAIF TC／WGでの新規proposal・project lifecycle決定。</li><li>goose、agentgateway、A2A、Agent Router、OpenEnv、AGENTS.md、Agent Skills、Open Responsesの次期正式artifact。</li></ul>"
      }
    ],
    "sources": [
      [
        "OpenSandbox — OSEP-0025 proposal",
        "https://github.com/opensandbox-group/OpenSandbox/pull/2457"
      ],
      [
        "OpenSandbox — OSEP-0025 resolver client transport",
        "https://github.com/opensandbox-group/OpenSandbox/pull/2500"
      ],
      [
        "OpenSandbox — Exchange credential vault core",
        "https://github.com/opensandbox-group/OpenSandbox/pull/2501"
      ],
      [
        "OpenSandbox — Report SDK errors to MCP clients",
        "https://github.com/opensandbox-group/OpenSandbox/pull/2524"
      ],
      [
        "OpenSandbox — Bound Python SSE streams with read timeout",
        "https://github.com/opensandbox-group/OpenSandbox/pull/2527"
      ],
      [
        "OpenSandbox — Delete PTY when terminal WebSocket never opens",
        "https://github.com/opensandbox-group/OpenSandbox/commit/a6c0cfc509af6253f59a4d7b97b6ede21a5d797d"
      ],
      [
        "MCP — Tool annotations and forced tool selection issue #3492",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/issues/3492"
      ],
      [
        "AAIF — URACE project proposal #67",
        "https://github.com/aaif/project-proposals/issues/67"
      ],
      [
        "AAIF — Upcoming events",
        "https://aaif.io/events"
      ],
      [
        "MCP — 2026-07-28 release",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases/tag/2026-07-28"
      ],
      [
        "goose — v1.57.0 release",
        "https://github.com/aaif-goose/goose/releases/tag/v1.57.0"
      ],
      [
        "agentgateway — v1.7.0 release",
        "https://github.com/agentgateway/agentgateway/releases/tag/v1.7.0"
      ],
      [
        "A2A — v1.0.1 release",
        "https://github.com/a2aproject/A2A/releases/tag/v1.0.1"
      ],
      [
        "Agent Router — v1.2.1-rc2 release",
        "https://github.com/theagentrouter/agent-router/releases/tag/v1.2.1-rc2"
      ],
      [
        "OpenEnv — v0.11.0 release",
        "https://github.com/openenv/OpenEnv/releases/tag/v0.11.0"
      ],
      [
        "OpenSandbox — 1.2.0 release",
        "https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.2.0"
      ]
    ]
  },
  {
    "date": "2026-11-01",
    "level": "MEDIUM",
    "tags": [
      "MCP",
      "Security",
      "Operations",
      "A2A"
    ],
    "title": "MCP Security IGを受付・routing機能へ再編",
    "summary": "Security課題の受付、担当groupへの移管、月次追跡を明文化。SDK世代差も文書で可視化した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>前回レポート以降の重要差分はMCPに集中しました。Security Interest Group（IG）は、自ら全security課題を解決する場ではなく、MCP固有の脅威、security関連proposal、既存repositoryに収まらないdisclosureを最初に受け付け、Auth IG、Transports WG、Registry WG、Tool Annotations IG、SDK maintainersなど、実装責任を持つgroupへ振り分けるrouting groupとしてcharterを再定義しました。会合は隔週office hourから、公開agendaに基づく月次forum callと月次digestへ変更されます。</p><p><strong>分析：</strong>security窓口の価値は、相談件数ではなく、誰が判断し、どのartifactへ修正を反映し、いつまで追跡するかを明確にできるかで決まります。今回の変更はsecurity workを一つのgroupへ集中させず、protocol、transport、registry、SDKそれぞれのownerへ戻す運用設計です。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>MCP Security IGを「受付とrouting」の場へ</h3><p><strong>何が変わったか：</strong>Security IGのmissionにtriage and routingが明記されました。Discord／GitHubからsecurity topicを受け付け、threat modelingで共通の攻撃面を整理したうえで、担当groupまたはSEPへ移します。月次callのagendaは事前公開され、routed item、未解決topic、advisoryをまとめる月次digestも運用に追加されます。</p><p><strong>従来との違い：</strong>従来のcharterはthreatのcatalog化、proposal review、WG／SEP化を中心としていました。新しいcharterは「Security IGが最終ownerではない」ことを明確にし、担当groupへのhandoffを主要責務に置きます。運用では、報告時に受付ID、担当group、関連issue／SEP、次回確認日を一組で記録すると、相談がforum内で停滞するのを防げます。</p><h3>動かないtutorialとSDK世代差を修正</h3><p><strong>確認済み事実：</strong>Java／Kotlin tutorialではclone後のdirectory、Spring AI API、memory class、Kotlin SDK version、repository宣言、JAR名など、記載どおりでは動かない箇所が修正されました。同時に、最新stable Java／Kotlin SDKがMCP protocol 2025-11-25を使用し、2026-07-28だけを受理する相手とは接続できないことが注記されました。Rust client tutorialはrmcp 3系へ更新され、protocol negotiation、複数回tool loop、structured outputのJSON Schema検証、signed thinking blockを欠落させないraw block replayを組み込みました。</p><p><strong>なぜ重要か：</strong>「最新documentation」と「各SDKが実装する最新protocol revision」は同義ではありません。PoCでtutorialが起動しても、client、server、gatewayのrevision matrixが一致しなければproduction相互運用性は保証されません。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>Security IGをrouting groupへ再編。Java／Kotlin／Rustのbuild tutorialとInspector 2.13.0文書を更新しました。Inspector CLIではload test閾値違反とHTTP 429に専用exit codeが追加され、automationがstderr文面を解析せずfailure class、<code>Retry-After</code>、methodを判定できる説明になりました。</li><li><strong>goose：</strong>GDKを公式siteで紹介するdocumentation更新のみ。正式最新版はv1.57.0で、前回以降の重要なruntime commit／releaseは確認できませんでした。</li><li><strong>agentgateway：</strong>正式最新版はv1.7.0。前回以降の重要な新規commit／releaseは確認できませんでした。</li><li><strong>Agent Router：</strong>stableはv1.2.0、pre-releaseはv1.2.1-rc2。前回以降の重要差分はありません。</li><li><strong>A2A：</strong>protocol／SDK releaseの差分なし。stableはv1.0.1です。</li><li><strong>OpenEnv／OpenSandbox：</strong>それぞれv0.11.0／1.2.0が最新。前回記事以降の新規重要commitは確認できませんでした。</li><li><strong>AGENTS.md／Agent Skills／Open Responses：</strong>前回以降の仕様・release・重要commitは確認できませんでした。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Technical Committee、Security & Privacy WG、project proposals、Working Group proposalsに、新規加入、卒業、lifecycle変更、proposal採択は確認できませんでした。Observability & Traceability WGでは月次report templateをTCのtitle／label規則へ合わせる手続き修正が入りましたが、telemetry semantics自体の変更ではありません。</p><p>MCP Security IGの再編はsecurity標準そのものではなく、標準化作業の入口とhandoffを定めるgovernance変更です。disclosureを受け付ける場所、所有group、SEP化の経路を分離することで、security requirementを適切な仕様・SDK・registry実装へ反映しやすくします。</p><p><strong>運用での使い方：</strong>組織内でもsecurity intake teamと修正ownerを分け、intake ticketに<code>affected_layer</code>、<code>owner_group</code>、<code>normative_artifact</code>、<code>disclosure_status</code>、<code>next_review</code>を持たせる構成が有効です。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<h3>Security forumからrouting control planeへ</h3><p>agentic systemの攻撃面はauthorization、transport、tool metadata、registry、SDKにまたがります。横断groupが全修正を持つより、共通threat modelを維持しつつ、各control planeのownerへ責任を渡す方が変更をnormative artifactへ落とし込みやすくなります。</p><h3>Protocol versionをdeployment metadataとして扱う</h3><p>MCP documentationは、SDKが新protocol revisionを同時には採用しないことを明記しました。product versionだけでなく、clientが提示するrevision、serverが受理するrevision、gatewayの変換範囲をinventoryとtraceへ記録する必要があります。</p><h3>実行可能なdocumentationをconformance入口に</h3><p>今回のtutorial修正は単なる誤字修正ではありません。dependency version、build command、tool loop上限、structured output検証、signed block保持といった、本番障害に直結する前提をsampleへ組み込みました。documentation exampleをCIでbuild／executeすることが、SDK更新時の初期conformance testになります。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p><strong>推奨PoC確認項目：</strong></p><ol><li><strong>revision matrix：</strong>2025-11-25 clientと2026-07-28-only serverを組み合わせ、initializationが期待どおり失敗するか確認する。silent downgradeを許さない。</li><li><strong>routing SLA：</strong>security reportをAuth、Transport、Registry、SDKの各categoryへ振り分け、owner未設定時間、handoff回数、SEP／修正issue到達時間を測る。</li><li><strong>tutorial CI：</strong>Java、Kotlin、Rust sampleをclean environmentで定期buildし、dependency更新、JAR名、directory、API破壊を検出する。</li><li><strong>tool loop safety：</strong>Rust sampleと同様にtool turn上限、request timeout、structured output schema検証を必須化し、signed reasoning blockをprovider往復で保持する。</li><li><strong>Inspector自動化：</strong>exit code 10／11を別々に処理し、load threshold違反はrelease gate、429は<code>Retry-After</code>を尊重したbackoffへ分岐する。</li></ol><p><strong>分析：</strong>security incidentを「受付済み」にするだけでは閉じません。担当artifactへ修正が入り、対応SDK／releaseが配布され、revision matrixで再検証されるまでを一つの追跡単位にする必要があります。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>MCP Security IGの最初の月次agenda／digestと、実際にroutingされたtopic。</li><li>Security IGからAuth IG、Transports WG、Registry WG、SDK maintainerへ渡されたissue／SEPの追跡方法。</li><li>Java／Kotlin SDKが2026-07-28 revisionへ対応する時期と互換性試験。</li><li>Inspector 2.13.0のload-test／429 exit codeをCIが採用するか。</li><li>2027年3月MCP releaseへ入るsecurity、filesystem、Tasks関連SEP。</li><li>AAIF TC／WGの新規proposal、project lifecycle変更、Attestation & Evidence WG pilot。</li><li>goose、agentgateway、A2A、Agent Router、OpenEnv、OpenSandbox、AGENTS.md、Agent Skills、Open Responsesの次期正式artifact。</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP — Restructure Security IG as a routing group",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/d0e246ea3c69eafaa2806bc4cd28025703ba2c2b"
      ],
      [
        "MCP — Fix Java and Kotlin tutorials that fail as printed",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/6a6c3d42a162d1927c0d36d03838d1f626db5ade"
      ],
      [
        "MCP — Update Rust client tutorial to rmcp 3",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/0aab7058fe6471f3d7b0301e13965f10ad9cb198"
      ],
      [
        "MCP — Update Inspector documentation to 2.13.0",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/c1c81072057ed9a3eb40a1213eb7577651c1937b"
      ],
      [
        "MCP — Document SDK protocol-revision adoption differences",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/891534049ae842de72190fe4af7ce9a0f7c045e6"
      ],
      [
        "AAIF Observability & Traceability WG — Align monthly report template with TC rules",
        "https://github.com/aaif/wg-observability-and-traceability/commit/81dc934a316e97895677257cdc0977f5c3498ea2"
      ],
      [
        "goose — v1.57.0 release",
        "https://github.com/aaif-goose/goose/releases/tag/v1.57.0"
      ],
      [
        "agentgateway — v1.7.0 release",
        "https://github.com/agentgateway/agentgateway/releases/tag/v1.7.0"
      ],
      [
        "Agent Router — v1.2.1-rc2 release",
        "https://github.com/theagentrouter/agent-router/releases/tag/v1.2.1-rc2"
      ],
      [
        "A2A — v1.0.1 release",
        "https://github.com/a2aproject/A2A/releases/tag/v1.0.1"
      ],
      [
        "OpenEnv — v0.11.0 release",
        "https://github.com/openenv/OpenEnv/releases/tag/v0.11.0"
      ],
      [
        "OpenSandbox — 1.2.0 release",
        "https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.2.0"
      ]
    ]
  },
  {
    "date": "2026-10-31",
    "level": "HIGH",
    "tags": [
      "Operations",
      "Security",
      "MCP",
      "A2A"
    ],
    "title": "切断・変換の黙示的成功を止める",
    "summary": "session置換、添付欠落、credential交換、snapshot不完全を明示的な失敗へ変える。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>前回レポート以降、OpenEnvはWebSocket切断後に別environmentへ自動接続してepisodeを継続したように見せる挙動を止め、<code>SessionLostError</code>を返すようにしました。agentgatewayはOpenAIのinline fileとAnthropicのbase64 documentがBedrock変換で黙って消える問題を修正しました。OpenSandboxはcredential exchangeの未知field／null markerと、image digestを欠くrootfs snapshotを失敗扱いにしました。gooseは次の推論を発生させずにcontext内訳を確認できるreportを追加しました。</p><p><strong>分析：</strong>今日の共通シグナルは「処理が続いた」ことを成功とみなさず、state、入力、資格情報、証跡が期待どおりかを検証する方向への収束です。Agentic Opsではretryの成功率だけでなく、同じepisodeか、modelが実際に添付を見たか、credentialが意図したscopeか、snapshotが再現可能かをSLOの前提条件として扱う必要があります。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>agentgateway v1.7.0の正式releaseを確認</h3><p><strong>確認済み事実：</strong>10月27日付のv1.7.0 releaseでは、standalone MCP sessionの暗号化が既定化され、prompt guardはtool outputも既定で検査し、同名headerのCEL参照はlistを返します。dynamic backendはloopback／link-localを既定で拒否し、client向けerrorから内部detailを除去します。model metadataを返す<code>/v1/models</code>、agent session tracking、analytics、追加provider／routerも含まれます。</p><p><strong>従来との差と重要性：</strong>以前の記事ではpackageとimageの公開までは確認できたものの、stable releaseの確定を保留していました。今回は公式releaseを一次情報で確認できました。既定値の変更はsecurityを強める一方、session keyの永続化、tool outputの誤検知、header型、private backend接続に互換性影響があります。更新前にnegative testを含むmigration testが必要です。</p><h3>切断後の「別episode継続」を禁止</h3><p><strong>確認済み事実：</strong>OpenEnvのWebSocket clientは、episode中にsocketが閉じた場合、従来は再接続先の新environmentに対して<code>step()</code>が走り得ました。修正後はepisodeを担うsocketを記憶し、切断後の<code>step()</code>／<code>state()</code>は<code>SessionLostError</code>となり、<code>reset()</code>で新episodeを明示的に開始します。production MCP clientは同じHTTP MCP sessionへ再接続できるため、sessionが保持される構成ではepisode継続が可能です。</p><p><strong>運用での使い方：</strong>transport retryとdomain session recoveryを分離し、前者の成功だけでstepを再送しないことが重要です。episode ID、environment instance ID、last acknowledged stepを監査logに残し、session喪失時は自動継続ではなくreset／human approvalへ遷移させます。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP：</strong>Filesystems Working Group charterがwrite中心から一般的なfilesystem semanticsへ拡張されました。scoped listing、server-side search／glob、bulk read／seek、create・update・delete・stat、optimistic concurrency、typed error、cache／change notificationが対象です。POSIX APIの全面再現やhost sandbox policyは対象外です。Enterprise-Managed Authorizationについては、IdPがID-JAGを発行しauthorization serverが受理する実装の文書化も進みました。</li><li><strong>goose：</strong>unstable endpoint <code>_goose/unstable/context/report</code>とContext X-ray UIが追加されました。model、context limit、local tokenizerによるtoken推計、system prompt、extension instruction、tool definition、compaction summary、message等の内訳、provider-managed context、auto-compaction pendingをmodel callなしで確認できます。OpenAI Responsesではtool turnをまたぐreasoning replayも修正されました。</li><li><strong>agentgateway：</strong>OpenAI inline fileとAnthropic base64 documentをBedrock documentへ変換する修正が入りました。従来は変換経路で内容が黙って欠落していました。streaming responseのCELにもrequest側LLM contextが渡り、<code>llm.provider</code>、request model、streaming flagをresponse policyで参照できます。</li><li><strong>OpenEnv：</strong>WebSocket episodeのsession喪失を明示する修正を追加しました。</li><li><strong>OpenSandbox：</strong>OSEP-0025のcredential contractとstrict snapshot parserを実装しました。未知fieldはsnapshot全体をfail closedにし、exchange markerは厳密な形だけを許容します。rootfs snapshotは全containerのimage digestが揃った場合だけ成功し、不完全な結果はruntime podを残して再試行可能にします。null exchange markerの拒否とcredential表示のredactionも追加されました。</li><li><strong>A2A：</strong>確認できた差分はdocumentationのbroken link修正のみで、protocol／releaseの変更はありません。</li><li><strong>AGENTS.md、Agent Skills、Agent Router、Open Responses：</strong>前回以降、一次情報で重要な新規commit／releaseは確認できませんでした。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Technical Committee、Observability WG、Security WGでは前回以降の新規decisionを確認できませんでした。新規project／Working Group proposalの提出・採択も確認できません。OpenSandbox proposal #26の更新はありましたが、既にaccept済みのproposal更新であり、新規加入ではありません。</p><p>MCP Filesystems WGのcharter拡張は実装detailではなく、相互運用で標準化する境界の変更です。単純なresource writeから、探索、部分読取、競合検知、typed failure、変更通知までを共通語彙に含めます。一方でOS-level sandbox policyをscope外としたため、protocol capabilityとhost authorizationを同一視しない設計が必要です。</p><p><strong>分析：</strong>filesystem操作が標準化されても、許可されたpath、tenant境界、symlink／mount越境、TOCTOU対策はdeployment側の責任として残ります。capability negotiation、authorization、auditを三層に分けて評価すべきです。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<h3>「黙って継続」を型付き失敗へ変換</h3><p>OpenEnvの<code>SessionLostError</code>、OpenSandboxのfail-closed parser、agentgatewayのdocument変換修正は、異なる層で同じ設計原則を示します。transport、schema、format conversionの境界で情報が失われたとき、成功responseを返さないことがagent systemの再現性と説明可能性を高めます。</p><h3>context budgetを観測可能なresourceへ</h3><p>gooseのcontext reportは、token総量だけでなく何がbudgetを消費しているかを分解します。system prompt、extension instruction、tool schema、conversation、compaction summaryを別々に測れるため、tool数削減、instruction短縮、compaction閾値調整を推測ではなく計測で行えます。</p><h3>encoding最適化は実測で判断</h3><p>AAIF公式blogでは、ApifyがMCP serverへTOONを追加して30日間production A/B testを行ったものの、一貫したtoken削減が得られず、最も利用の多いtoolではかえって高コストになったため削除した事例が公開されました。形式上の圧縮率だけでなく、実際のschema、payload分布、model挙動を含むend-to-end計測が必要です。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p><strong>推奨PoC確認項目：</strong></p><ol><li><strong>session同一性：</strong>episode中にWebSocketを強制切断し、transport再接続後の<code>step()</code>が別environmentへ流れないことを確認する。persistent MCP sessionと新sessionの双方を試す。</li><li><strong>添付完全性：</strong>PDF等のinline file、同名file、複数document、未対応source typeをBedrock経路へ送り、model responseだけでなく変換後requestにdocumentが存在することをgolden testで検証する。</li><li><strong>v1.7 migration：</strong>MCP session keyのrotation／restart、tool output guard、同名headerのlist化、loopback dynamic backend拒否、client error redactionと内部logのcorrelationを確認する。</li><li><strong>credential fail closed：</strong>addon snapshotへ未知field、null exchange marker、空header／substitution違反を注入し、資格情報なしのfallback送信が起きないことを確認する。</li><li><strong>snapshot証跡：</strong>multi-container環境で一つのimage digest取得を失敗させ、成功扱いされずruntime podが再試行用に残ることを確認する。</li><li><strong>context SLO：</strong>goose reportのcategory別比率とcompaction pendingをmetric化し、tool definition肥大やinstruction増加をrelease gateへ組み込む。</li></ol><p><strong>分析：</strong>再試行率、latency、HTTP statusだけでは今回の故障を検出できません。「同じstate」「完全なinput」「正しいcredential」「再現可能なartifact」というsemantic invariantを監視項目に追加する必要があります。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>MCP Filesystems WGがlisting、search、bulk read、optimistic concurrency、typed errorをどの順序でSEP／schemaへ落とすか。</li><li>Enterprise-Managed AuthorizationのID-JAG draft version skewと、各実装のAvailable／Early access／Experimental差。</li><li>agentgateway v1.7.0利用者からのsession暗号化、prompt guard、header型変更、dynamic backend制限に関する互換性issue。</li><li>Bedrock変換で未対応のAnthropic text／URL／content source typeを明示的errorにするか、対応を拡張するか。</li><li>OpenEnvの<code>SessionLostError</code>をtraining／evaluation orchestratorがどう分類し、resetとresumeを選ぶか。</li><li>OpenSandbox OSEP-0025のresolver path完成とcredential exchangeのend-to-end test。</li><li>AAIF TC／WGの新規proposal、project graduation、security／observability共通仕様。現時点では新規decisionなし。</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP — Update Filesystems WG Charter",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/82d60be17d75e69b350c9fe77df2e8cac202ac11"
      ],
      [
        "MCP — Document Enterprise-Managed Authorization implementation support",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/710a132f56a6928b245a030376981ea73614677b"
      ],
      [
        "goose — Add context window report and viewer",
        "https://github.com/aaif-goose/goose/commit/6ec4e9a2abc0fdb13f8af2676ceaf848a1df716f"
      ],
      [
        "goose — Replay OpenAI Responses reasoning across tool turns",
        "https://github.com/aaif-goose/goose/commit/0aeb4077a9d969f8ade34d4381386728d85999e9"
      ],
      [
        "agentgateway — v1.7.0 release",
        "https://github.com/agentgateway/agentgateway/releases/tag/v1.7.0"
      ],
      [
        "agentgateway — Preserve inline files and base64 documents in Bedrock conversion",
        "https://github.com/agentgateway/agentgateway/commit/187b3d06f7c2a66e1b7c9b2884f0475e13d52607"
      ],
      [
        "agentgateway — Expose request LLM context to streaming response CEL",
        "https://github.com/agentgateway/agentgateway/commit/7b193847c02e15d259af38f2f2f5d5af51dc351b"
      ],
      [
        "OpenEnv — Raise SessionLostError after WebSocket episode loss",
        "https://github.com/openenv/OpenEnv/commit/22ca1ab2a55960fc5255bd3b7d017cbb1c0f923a"
      ],
      [
        "OpenEnv — Follow-up session-loss handling",
        "https://github.com/openenv/OpenEnv/commit/d27431a36ff5c31d2913b31b14a7483ee8460cd6"
      ],
      [
        "OpenSandbox — OSEP-0025 credential contracts and fail-closed parsing",
        "https://github.com/alibaba/OpenSandbox/commit/c2f55b20e945d89efe3d35220942a997a3551751"
      ],
      [
        "OpenSandbox — Reject null exchange markers and redact credentials",
        "https://github.com/alibaba/OpenSandbox/commit/1a1fbac66dd42cfa3a8a3f12ab0e041096047496"
      ],
      [
        "OpenSandbox — Require complete image digests for rootfs snapshots",
        "https://github.com/alibaba/OpenSandbox/commit/9603b26fda54c4654bc4c9d65c8cfa733974202d"
      ],
      [
        "AAIF — We added TOON to our MCP server, then removed it",
        "https://aaif.io/blog/we-added-toon-to-our-mcp-server-then-removed-it"
      ]
    ]
  },
  {
    "date": "2026-10-30",
    "level": "HIGH",
    "tags": [
      "MCP",
      "Operations",
      "Security",
      "A2A"
    ],
    "title": "MCP拡張の成熟度と運用証跡が前進",
    "summary": "拡張の安定性区分、実行環境の所有権、上流呼び出しの可視化が具体化した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>前回レポート以降、MCPは公式拡張をExperimental、Beta、Stableの3段階で管理するSEP-3392を取り込みました。OpenEnvはv0.11.0を正式公開し、OpenSandboxは遅延した管理イベントによるresourceの再生・所有者すり替えを防ぐstrict owner fencingをmainへ追加しました。agentgatewayではclientが指定した元modelと実際のrequest／response modelを分け、MCPを含む上流HTTP callを<code>upstreamCalls</code>としてaccess logから参照できるようになりました。</p><p><strong>分析：</strong>今日の共通項は「動くか」から「どの成熟度の契約を、誰の所有物として、どの経路・modelで実行したか」へ管理対象が広がったことです。protocol extension、sandbox、gateway、agent runtimeのそれぞれに、変更可能性・所有権・実行経路・失敗状態を機械判定できる情報が揃い始めています。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>MCP拡張にproduction採用の判断軸</h3><p><strong>確認済み事実：</strong>SEP-3392ではExperimentalは予告なしに変更・廃止可能、Betaは破壊的変更を稀にして文書化、Stableは同じcore protocol revision内で挙動を固定します。拡張はExperimentalから始まり、Extensions Track SEPでBeta、2本目のSEPでStableへ進みます。BetaからStandards Track SEPを経てcoreへ昇格する経路もあります。公式repositoryでは<code>specification/experimental</code>、<code>beta</code>、<code>stable</code>のdirectoryがstageを示します。現時点の一覧ではOAuth Client Credentials、Enterprise-Managed Authorization、MCP AppsがStable、MCP TasksがBetaでcore昇格を目指すと整理されました。</p><p><strong>なぜ重要か：</strong>これまでは「公式拡張」であることと互換性保証の強さを分けて扱いにくい状態でした。今後はinventoryへextension stageとprotocol revisionを記録し、Experimentalは検証環境限定、Betaはrollback可能な段階導入、Stableはrevision固定の互換性試験というrelease gateを設定できます。</p><h3>OpenEnv v0.11.0を正式公開</h3><p><strong>確認済み事実：</strong>10月29日のv0.11.0には、TextArena環境へ<code>reset(seed=...)</code>を転送する再現性修正、Gitea資格情報をserver URLと整合させて保存する修正、SFTからGRPOまでのWordle学習例、実験的post-training environment prototypeとRFC 014、採択済みtechnical charterが含まれます。</p><p><strong>運用上の意味：</strong>評価・学習環境ではseedを渡しただけで同一episodeになるとは限りません。v0.11.0の変更は再現性と環境service化を前進させますが、provider job、checkpoint、secret、score transportを扱うRFC 014はdesign／prototype段階です。production採用ではversion、image digest、seed、dataset revision、scorer revisionを同時に固定する必要があります。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP — HIGH：</strong>SEP-3392のextension lifecycleを取り込み。拡張IDはstageが変わっても維持され、archived directoryも定義されました。新しいcore spec releaseではありません。</li><li><strong>OpenEnv — HIGH：</strong>v0.11.0を正式公開。再現性修正、環境serviceのdesign／prototype、technical charterを収録しました。</li><li><strong>OpenSandbox — HIGH：</strong>Actions API v2向けstrict owner domain validationを追加。owner mismatch、rebind、retiring／retired ownerへの操作を拒否し、owner不在でremoveされた場合もterminal fenceを残して遅延SETによるresource復活を防ぎます。host bind mount allowlistではPOSIX rootとWindows drive rootの扱いを修正し、全SDKでpartial downloadのstatus、range、total sizeを取得可能にしました。いずれもmain上の変更で正式release収録は未確認です。</li><li><strong>agentgateway — HIGH：</strong><code>llm.originalModel</code>をfirst-class化し、cost lookupをresponse model、request model、original modelの順でfallback。さらにCEL access logへ<code>upstreamCalls</code>を追加し、MCP target、token exchange等のpolicy call、送信header、status、duration、errorをfan-outごとに記録できます。参照された場合だけ収集する設計です。package registryではv1.7.0 imageを確認できますが、GitHub Releasesの正式release note反映は未確認です。</li><li><strong>goose — MEDIUM：</strong>429応答でprovider独自経路も<code>Retry-After</code>を尊重するよう統一。OpenRouterのtyped context overflowを識別し、manual compaction失敗時は元contextを保持したままerrorを返すよう修正しました。main上の変更で、確認できる直近release lineはv1.57.0です。</li><li><strong>Open Responses — MEDIUM：</strong>charterとmaintainer rosterをrepository rootへ分離。missionをmulti-providerのlanguage model call、streaming、agent workflow合成を支える共通schemaと明記しました。protocol releaseではなくgovernance整備です。</li><li><strong>A2A：</strong>partner documentation link修正のみで、protocol仕様・正式releaseの差分はありません。</li><li><strong>AGENTS.md／Agent Skills／Agent Router：</strong>前回以降、採用判断を変える新規release・merged changeは確認されませんでした。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Technical Committeeのproject表が更新され、Agent Skills、AGENTS.md、goose、MCP、Open ResponsesをImpact Stage、Agent Router、A2A、agentgateway、OpenEnvをGrowth Stage、OpenSandboxをSandbox Stageとして一覧化しました。新規加入決定ではなく、既存projectの公式な現状整理です。</p><p>Observability &amp; Traceability WGの10月28日議事録では、agent interactionの「turn」を単一inputから一連のactionへ至る単位として定義し、stepと区別する案をOpenTelemetry GenAI SIGへ提出する方針、token usage attribution、cross-domain tracing／provenance、privacy、attestationの連携が議論されました。これはWGの作業計画で、OTel semantic conventionとして採択済みではありません。</p><p>新規project proposalとして<strong>bbot and Agent Face Protocol（AFP）</strong>が10月29日に提出されました。agentのthinking、working、waiting、error等をtransport非依存JSONで表し、MCP bindingも提案しています。現時点ではSandbox希望の審査中proposalであり、AAIF projectとして採択された事実はありません。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<ol><li><strong>成熟度をmachine-readableな契約へ：</strong>extension stageとprotocol revisionをSBOM／service catalogへ入れ、採用可能範囲をpolicyで判定する。</li><li><strong>所有者フェンシング：</strong>resource IDだけでなくowner epoch／terminal stateを永続化し、遅延eventやcontrol-plane再起動で削除済みresourceが復活しないようにする。</li><li><strong>model identityの分離：</strong>client指定model、alias／policy適用後model、response modelを別々に記録し、routing、課金、品質評価の根拠を失わない。</li><li><strong>上流callを一級telemetryへ：</strong>fan-out、token exchange、MCP target callをrequest traceの下に結び、失敗箇所と実際に送ったcredential contextを追跡する。</li><li><strong>turn semanticsの標準化：</strong>step、tool call、turn、sessionを区別してtoken、latency、approval、outcomeを同じ粒度で集計する。</li></ol><p><strong>分析：</strong>observabilityの価値はlog項目の多さではなく、client意図、policy変換、実行、外部作用、結果を同じ因果鎖で復元できることに移っています。credentialそのものを保存せず、audience、issuer、key ID、policy decision、digestなど検証に必要な最小metadataへ落とす設計が重要です。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>本日の差分をPoC／release gateへ落とす場合、次を優先できます。</p><ul><li>MCP extension inventoryにstage、extension ID、protocol revision、fallback behaviorを追加し、Experimentalをproductionで拒否するpolicyを試す。</li><li>Stable extensionでもcore昇格と同一視せず、相手がextensionを広告しない場合のgraceful degradationとrollbackを確認する。</li><li>OpenSandboxでowner Aのresourceへowner Bがrebind／removeを試みる、remove後に遅延SETを注入する、control plane再起動後にterminal fenceが残る、というnegative testを行う。</li><li>host mount allowlistは<code>/</code>を許可できても共有環境では狭いprefixを使用し、空listが全bind mountを拒否することをtestする。</li><li>agentgatewayでalias／virtual model／provider rewriteを通し、original、request、response modelとcost attributionが一致するか検証する。</li><li><code>upstreamCalls</code>でtoken exchange、cache hit、MCP fan-out、transport failureを追跡しつつ、authorization headerを平文保存しないredaction ruleを先に適用する。</li><li>gooseの429 testではdelay-secondsとHTTP-date形式、異常に長い値、context overflow、manual compaction失敗後の次prompt継続を確認する。</li><li>OpenEnvの再現性試験では同一seedを複数process・複数runで繰り返し、observation、reward、termination reasonまで比較する。</li></ul>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>MCP各公式extensionのstage変更、Tasksのcore昇格SEP、Stable extensionと次protocol revisionの関係</li><li>agentgateway v1.7.0のGitHub Release公開、<code>upstreamCalls</code>とoriginal modelの正式収録・upgrade note</li><li>OpenSandbox strict owner fencingの正式release収録、snapshot／state transfer対応、retired fenceの保持期間</li><li>OpenEnv RFC 014のproduction implementation、security review、provider job障害時のepisode semantics</li><li>Observability WGのturn定義PR、OpenTelemetry GenAI SIGでのreview、cross-domain provenanceとprivacy要件</li><li>bbot／AFP proposal #66のTC sponsor、multi-vendor implementation、accessibility・security review</li><li>Open Responses charterに基づくTSC構成と次期schema release</li><li>gooseのRetry-After／compaction修正を含む正式release</li><li>A2A、AGENTS.md、Agent Skills、Agent Routerの次期仕様・release</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP — SEP-3392 Extension Lifecycle",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/84d845729393f79b3fd3d392aa17cb86f5b6f95c"
      ],
      [
        "OpenEnv — v0.11.0 release",
        "https://github.com/openenv/OpenEnv/releases/tag/v0.11.0"
      ],
      [
        "OpenEnv — Release 0.11.0 commit",
        "https://github.com/openenv/OpenEnv/commit/2c6f5cee196bfac3af14e06329b007a26a5068a3"
      ],
      [
        "OpenSandbox — strict legacy management and owner fencing",
        "https://github.com/opensandbox-group/OpenSandbox/commit/9b7ddab6d5438c251c448af4b200678eeff0c41e"
      ],
      [
        "OpenSandbox — host path root allowlists",
        "https://github.com/opensandbox-group/OpenSandbox/commit/e680ff82a52bfbce7d2d0ba9dde45775b7e8a3cf"
      ],
      [
        "OpenSandbox — SDK download response metadata",
        "https://github.com/opensandbox-group/OpenSandbox/commit/97031ea81fee1b853e4cd89e5490b1be9f5ead55"
      ],
      [
        "agentgateway — original model as first-class concept",
        "https://github.com/agentgateway/agentgateway/commit/1a72e4cc62b6ac3308c7541d03699e453aad2221"
      ],
      [
        "agentgateway — upstreamCalls in CEL access logs",
        "https://github.com/agentgateway/agentgateway/commit/014fd2a5208a75501d02ca0006ae55eb00ce808b"
      ],
      [
        "agentgateway — package registry",
        "https://github.com/agentgateway/agentgateway/pkgs/container/agentgateway"
      ],
      [
        "goose — honor Retry-After across provider paths",
        "https://github.com/aaif-goose/goose/commit/361003ea3263587f4241a0f906affdcc0d5c9c1f"
      ],
      [
        "goose — typed OpenRouter context overflow",
        "https://github.com/aaif-goose/goose/commit/b6c0093e9ebe26bda7adae5b0e16e826885ebc4e"
      ],
      [
        "goose — preserve context on manual compaction failure",
        "https://github.com/aaif-goose/goose/commit/c85a58d7c71033d4a0ffdb3419a9f948f1254cf9"
      ],
      [
        "AAIF Technical Committee — project lifecycle table",
        "https://github.com/aaif/technical-committee/commit/ac08e71a9073be6cf7f8c77bb0ad913893fe6d87"
      ],
      [
        "AAIF Observability & Traceability WG — 2026-10-28 meeting summary",
        "https://github.com/aaif/wg-observability-and-traceability/commit/03fe412fff46cf88f59e3d5148a02e4c9d7009dd"
      ],
      [
        "AAIF Project Proposal — bbot and Agent Face Protocol",
        "https://github.com/aaif/project-proposals/issues/66"
      ],
      [
        "Open Responses — root charter and maintainer roster",
        "https://github.com/openresponses/openresponses/commit/dce9ddb91921427c2ba06901c7dfaf0cc7056799"
      ],
      [
        "A2A — documentation partner link fix",
        "https://github.com/a2aproject/A2A/commit/d9240be42b60dbddcc7e4760d8a9b683fbcff8a6"
      ]
    ]
  },
  {
    "date": "2026-10-29",
    "level": "HIGH",
    "tags": [
      "MCP",
      "Operations",
      "Security",
      "A2A"
    ],
    "title": "MCP周期確定、証跡・鍵レス運用が前進",
    "summary": "仕様リリース、検証可能な証跡、短期資格情報、隔離実行の境界が具体化した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>確認済み事実：</strong>前回公開記事（10月26日）以降、MCPは仕様公開を3月・9月の年2回へ固定するプロセスをAcceptedにしました。AAIFのSecurity &amp; Privacy WGでは、Agentの行為・判断・承認・結果を第三者が検証できる証拠にする「Attestation &amp; Evidence WG」が90日間のpilot候補として議論されています。実装側ではAgent RouterのWorkload Identity Federation、OpenSandboxのatomic upload、OpenEnvのEnvironment Services RFCがmainへ入りました。</p><p><strong>分析：</strong>今回の共通項は、Agentの能力追加ではなく、<em>いつ仕様が固まるか、誰が何を実行したか、どのidentityで外部APIを呼んだか、失敗時に状態を壊さないか</em>を制御可能にすることです。production導入ではmodel精度と同じ重さで、release calendar、証跡、短期credential、atomicityを設計対象にする必要があります。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<h3>MCPは3月・9月の予測可能なrelease cadenceへ</h3><p><strong>確認済み事実：</strong>AcceptedとなったSEP-3398は、原則として毎年3月・9月の最終火曜日に仕様を公開します。各cycleは8か月で、計画開始、Core Maintainer review、soft freeze、Tier 1 SDK beta、hard freezeを明示します。未完成のSEPはrelease日を遅らせず次cycleへ送られ、2026年12月予定だった次回releaseは2027年3月へ移ります。</p><p><strong>なぜ重要か：</strong>仕様、SDK、gateway、clientの更新時期を一つのcalendarで計画できます。企業側はsoft freeze後に互換性試験を始め、SDK betaでstagingを回し、hard freeze後にproduction rollout判定を行うrelease trainを組めます。</p><h3>検証可能なAgent証跡がcross-WG課題へ</h3><p><strong>確認済み事実：</strong>10月27日のSecurity &amp; Privacy WG議事録では、Attestation &amp; Evidence WGを90日間のpilotとして進める案が共有されました。提案は、Agentのaction、decision、authorization、outcomeについて、後から第三者が検証できるportable evidence bundle、witness・root of trust、multi-party attestationを扱います。正式なWG採択ではなくproposal段階です。</p><p><strong>分析：</strong>OpenTelemetry traceは「観測した内容」を残せますが、それだけで改ざん耐性や当事者間の一致を証明するわけではありません。今後はtrace IDに加えて、署名、policy revision、approval、外部作用、evidence completenessを結び付ける設計が必要になります。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP — HIGH：</strong>SEP-3398でrelease周期をAccepted。旧protocol versionでは<code>initialize</code>中の<code>capabilities.extensions</code>を使う既存実装があることも文書化され、相手がextensionを広告しない場合はgraceful degradationするよう整理されました。Tasks対応表などの文書更新はありますが、新しい正式spec releaseはありません。</li><li><strong>Agent Router — HIGH：</strong><code>OpenAICredentials</code>とWorkload Identity Federationを追加。controllerがSPIFFE JWT-SVIDまたはOIDC subject tokenをOpenAIの短期access tokenへ交換し、期限前にrotationします。policyから任意のtoken URLを指定できず、subject token送信先を固定している点も重要です。これはmain上の変更で、安定版への収録は未確認です。</li><li><strong>OpenSandbox — HIGH：</strong>既存fileのuploadをstaging file経由のatomic replaceへ変更。書込み失敗時に旧fileを保持し、staging fileを<code>0600</code>で作成して通常・隔離directory listingから隠します。Go SDKのcode interpreter断片結合や、ublk wedgeのself-healも進みました。main上の変更で正式release収録は未確認です。</li><li><strong>OpenEnv — MEDIUM：</strong>RFC 014「Environment Services」をdesign-onlyで採択。episodeと外部provider jobの連携、checkpoint scoring、network policy、cancel、secret・score transportを扱います。加えてLinux Foundation Projects向けtechnical charterがrepositoryへ追加されました。RFCは実装完了を意味しません。</li><li><strong>goose — MEDIUM：</strong>source versionは1.57.0へbumpされましたが、GitHub Releasesで確認できる正式最新版はv1.56.0です。Bedrockでdocument block非対応modelをdefault inferenceへfallbackする修正、process内のAgent／AgentManagerを一つのStateMachineServicesへ統合する変更、zstdのRUSTSEC対応がmainへ入りました。</li><li><strong>agentgateway — MEDIUM：</strong>Gemini 4／Gemma 4では<code>thinkingBudget</code>ではなくmodel familyに応じた<code>thinkingLevel</code>を送るよう修正。MCP Appsの<code>ui://</code> URI delimiterをclient互換性に合わせて設定可能にしました。go-jose v4.1.6へ更新し、JWK parsing時のRSA modulusを既定4096 bitへ制限するsecurity fixも取り込んでいます。release pageで確認できるstableはv1.6.0です。</li><li><strong>A2A：</strong>LF Projects antitrust policy追加のみで、protocol仕様・正式releaseの差分はありません。</li><li><strong>AGENTS.md／Agent Skills／Open Responses：</strong>前回以降の新規commit・releaseは確認されませんでした。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認済み事実：</strong>AAIF Technical Committee、project加入・卒業、既存10projectのlifecycle変更に新しい確定決定はありません。一方、Security &amp; Privacy WG議事録は、現在のWG構成を10projectとのfeedback loopが働く形へ再編する案、Attestation &amp; Evidenceをcross-cutting workstreamまたはWGとして扱う案を記録しています。Observability &amp; Traceability WGの月次報告は、coding agent間でOpenTelemetry span構造、session ID、usage attribute、approval記録が不統一なため、gooseの現行telemetryをreference baselineにしてgapを実証する方針を示しました。</p><p>新規proposalとして、MCP tool descriptionのprompt injectionをcanonical schemaとstatic predicateで検査する<strong>ToolSurface</strong>、YAMLからAgent applianceを構築する<strong>kdeps</strong>が提出されています。また、Attestation &amp; Evidence WG proposalも公開されています。いずれも審査中で、AAIF傘下への正式加入・WG設置は未決定です。</p><p>AAIF公式ブログは、MCPをtool interface、microVMをexecution boundaryとして分離する構成を解説しました。別記事では、採用領域のOpen Job Context Protocol（OJCP）が6つのMCP tool、<code>/.well-known/ojcp.json</code>、HTTP Message Signatures、candidate consentを組み合わせる案を紹介しています。これらは参考実装・提案であり、MCP coreやAAIF community specificationとして採択済みとは確認していません。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<ol><li><strong>calendar-driven interoperability：</strong>仕様releaseを固定し、SDK betaとfreezeを明示することで、protocol・SDK・gatewayの互換性試験を同期する。</li><li><strong>workload identityから短期tokenへ：</strong>静的API keyを配らず、SPIFFE／OIDCのsubject tokenをscopeされた短期credentialへ交換し、rotationと監査をcontrol planeが担う。</li><li><strong>traceからevidenceへ：</strong>spanの記録だけでなく、誰の観測か、どのpolicy・approvalに基づくか、外部作用が確定したか、後から検証可能かを証拠bundleにする。</li><li><strong>failure atomicity：</strong>upload、sandbox command、ticket作成などの外部作用を、途中失敗しても旧状態を維持できる操作と、事後照会・冪等keyが必要な操作へ分ける。</li><li><strong>interfaceとenforcementの分離：</strong>MCPはtool invocationを標準化しても、CPU・memory・network・filesystem・credential境界はsandboxとpolicy engineが別途強制する。</li></ol><p><strong>分析：</strong>AAIF stackはprotocolの接続性だけでなく、identity、release engineering、sandbox、evidenceを横断する方向へ進んでいます。単一OSSの機能比較より、これらの境界で意味が失われないかをE2Eで検証することが重要です。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>次のPoC項目をrelease gateへ追加できます。</p><ul><li>MCPのsoft freeze後にclient／server／gateway matrixを固定し、Tier 1 SDK betaで旧version・新version・extension未対応相手のgraceful degradationを試す。</li><li>Agent RouterでSPIFFE socket unavailable、audience不一致、expired JWT、OpenAI token exchange 401、rotation失敗を再現し、policy statusとtraffic拒否を確認する。</li><li>controllerのSPIFFE IDから取得可能なOpenAI service accountを最小化し、Kubernetes RBAC・ReferenceGrant・NetworkPolicyを合わせて検証する。</li><li>OpenSandbox upload中にdisk full、process kill、symlink swapを発生させ、旧file保持、staging fileのmode、listing非表示、残骸回収を確認する。</li><li>Agent traceへ<code>agent_id</code>、<code>session_id</code>、<code>policy_revision</code>、<code>approval_id</code>、<code>external_effect</code>、<code>evidence_digest</code>を関連付ける。秘密値や個人情報は証跡へ直接保存しない。</li><li>MCP経由のcode executionでは、tool authorizationとsandbox isolationを別々にnegative testし、network deny、credential非注入、CPU／memory／wall-clock上限を確認する。</li></ul><p>特に自動復旧では、「traceがある」ことを「安全にretryできる」ことと同一視してはいけません。外部作用が不明なら状態照会へ分岐し、二重実行を防ぐ必要があります。</p>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>2027年3月MCP release calendarの具体日程、soft freeze、Tier 1 SDK beta</li><li>SEP-3398に基づく次cycle優先SEPとTasks／Events／Skills extensionの扱い</li><li>Attestation &amp; Evidence WGの90日pilot承認、charter、evidence class、conformance artifact</li><li>ToolSurface／kdeps proposalのTC review、sponsor、security・governance確認</li><li>Agent RouterのOpenAI Workload Identity Federationを収録する正式releaseとdata-plane E2E</li><li>OpenSandbox atomic uploadの正式release収録、crash残骸GC、cross-SDK挙動</li><li>OpenEnv RFC 014のprototype・security review・provider障害時のepisode semantics</li><li>goose v1.57.0の正式releaseとStateMachineServices移行後のsession互換性</li><li>agentgateway v1.7.0の正式release確認、JWK上限変更による既存keyへの影響</li><li>A2A、AGENTS.md、Agent Skills、Open Responsesの次期仕様・release</li><li>AAIFのVoice Agents Forum（11月5日）で公開されるlatency、interrupt、tool recovery、observability成果物</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP — SEP-3398 Release Cycle Updates",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/ccaf9102ec5eb656eab50ca8333ef49dcd259c26"
      ],
      [
        "MCP — Legacy extension negotiation guidance",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/2ff7595300887f96c3dc28309be5e0cfcd156486"
      ],
      [
        "AAIF Security & Privacy WG — 2026-10-27 meeting notes",
        "https://github.com/aaif/wg-security-and-privacy/commit/7718f615757b989a79c4b908d9d1238231c8c3e3"
      ],
      [
        "AAIF Observability & Traceability WG — September report",
        "https://github.com/aaif/wg-observability-and-traceability/commit/c2e042ba1ff06ed750f7080504268a81c818f479"
      ],
      [
        "AAIF Working Group Proposal — Attestation & Evidence WG",
        "https://github.com/aaif/working-group-proposals/issues/6"
      ],
      [
        "AAIF Project Proposal — ToolSurface",
        "https://github.com/aaif/project-proposals/issues/64"
      ],
      [
        "AAIF Project Proposal — kdeps",
        "https://github.com/aaif/project-proposals/issues/65"
      ],
      [
        "Agent Router — OpenAI Workload Identity Federation",
        "https://github.com/theagentrouter/agent-router/commit/3b8f8393107eeab706d907b155dbfcbc70b7f596"
      ],
      [
        "OpenSandbox — Atomic upload replacement",
        "https://github.com/opensandbox-group/OpenSandbox/commit/90bb5ad676e9e3ac07c41b9fb450976ab8c33325"
      ],
      [
        "OpenSandbox — Private hidden upload staging",
        "https://github.com/opensandbox-group/OpenSandbox/commit/c941c435ac00ef643e3ad4e5d63f2a718df29150"
      ],
      [
        "OpenEnv — RFC 014 Environment Services",
        "https://github.com/openenv/OpenEnv/commit/aca76d95347bbbfb6017709dfa9bc666ca893489"
      ],
      [
        "OpenEnv — Adopted technical charter",
        "https://github.com/openenv/OpenEnv/commit/568fedb0f8e5accb6dbad03d962a492d4542173d"
      ],
      [
        "goose — Source version 1.57.0 bump",
        "https://github.com/aaif-goose/goose/commit/8a16788137c8af25f9d6d17ee87bbedb53ea9325"
      ],
      [
        "goose — Bedrock fallback for models without document blocks",
        "https://github.com/aaif-goose/goose/commit/ee8500d5e060eea6f2bcee92e8a5e351f12c3a70"
      ],
      [
        "goose — StateMachineServices refactor",
        "https://github.com/aaif-goose/goose/commit/3bff323e5f9666e4006d8333a99fd0d2d2b9286e"
      ],
      [
        "agentgateway — Gemini 4 and Gemma 4 thinking levels",
        "https://github.com/agentgateway/agentgateway/commit/a94094d1dd264d0310ef47193a815c57525900cc"
      ],
      [
        "agentgateway — MCP ui:// delimiter interoperability",
        "https://github.com/agentgateway/agentgateway/commit/da72b0a04938810af81b0ce52130bfe0ac1487a8"
      ],
      [
        "agentgateway — go-jose v4.1.6 security update",
        "https://github.com/agentgateway/agentgateway/commit/2d009429f32a24b12e06b0d107523c1702e0493f"
      ],
      [
        "A2A — LF Projects antitrust policy",
        "https://github.com/a2aproject/A2A/commit/89699392a324fb24ac19824041f3bbda131789ad"
      ],
      [
        "AAIF Blog — Isolating agent-generated code with MCP and Microsandbox",
        "https://aaif.io/blog/isolating-agent-generated-code-with-mcp-and-microsandbox"
      ],
      [
        "AAIF Blog — Agents are applying for jobs: building an open protocol for hiring",
        "https://aaif.io/blog/agents-are-applying-for-jobs-building-an-open-protocol-for-hiring"
      ],
      [
        "AAIF Blog — Where voice agents fail in production: Part 1",
        "https://aaif.io/blog/where-voice-agents-fail-in-production-part-1-latency-turns-and-interruptions"
      ],
      [
        "goose releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "agentgateway releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "Agent Router releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "OpenSandbox releases",
        "https://github.com/opensandbox-group/OpenSandbox/releases"
      ]
    ]
  },
  {
    "date": "2026-10-26",
    "level": "MEDIUM",
    "tags": [
      "Operations",
      "Security"
    ],
    "title": "OpenEnvの運営拡大、通信・隔離境界を修正",
    "summary": "TC参加と、企業CA・CONNECT・DNS・隔離sessionの運用修正が進んだ。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>今日の差分は、Agent基盤が「接続できる」段階から、企業networkと長時間運用の例外を正しく扱う段階へ進んでいることを示す。</strong>gooseはVoice用WebSocketを通常のHTTP clientと同じTLS設定へ統合し、OSのtrust storeや構成済みcustom CAを利用できるようにした。agentgatewayはHTTP/2のCONNECT先を<code>:authority</code>から保持し、tunnel再入場後も要求されたportを失わないよう修正した。</p><p>OpenSandboxでは、DNS over TCPのforward、client切断後もisolated sessionを維持する実行model、同時Docker lifecycle操作の404／409への整理、metadata・resource名の末尾空白拒否など、productionで起きる境界条件がまとめて補強された。<strong>いずれも新機能の追加より、control planeとdata planeの間で意味を失わないことに重点がある。</strong></p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>OpenEnvのgovernance文書が更新され、BenchFlowがTechnical Committee参加組織として、PostTrain Arenaがcommunity initiativeとして追加された。</strong>これはOpenEnvを環境記述のinterfaceだけでなく、環境を使ったpost-trainingと評価のecosystemへ接続する動きである。確認できたのはgovernance文書への追加であり、AAIF全体のTC構成変更や新project加入を意味するものではない。</p><p>gooseのVoice WebSocketは、従来の個別WebSocket TLS stackから<code>reqwest</code>系clientへ寄せられた。provider APIで使うsystem trust、custom CA、client certificate設定をVoice接続にも適用し、未信頼証明書は拒否しつつ、明示的に構成したCAと正しいhostnameは受け入れるtestが追加された。企業proxyやprivate PKI下でVoiceだけ接続失敗する差を縮める変更だが、main上のcommitであり正式release収録は未確認である。</p><p>agentgatewayではSubstrate ingressのCONNECT targetをheaderの<code>Host</code>から推測せず、元のURI authorityとしてconnectionに保持する。HTTP/2ではCONNECT先が<code>:authority</code>に入り、従来は<code>application.example:9090</code>がport 80へ誤配送され得た。HTTP/1でHostが食い違う場合とHTTP/2の双方に回帰testが追加されている。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>OpenEnv — MEDIUM：</strong>BenchFlowをTechnical Committeeへ、PostTrain Arenaをcommunity initiativeへ追加。protocol実装と、環境を使ったtraining／held-out評価の接点がgovernance上に明示された。</li><li><strong>goose — MEDIUM：</strong>Voice WebSocketがsystem trustとprovider TLS設定を利用。custom CA、hostname検証、未信頼証明書拒否をtest。正式最新版v1.56.0より後のmain変更。</li><li><strong>agentgateway — MEDIUM：</strong>Substrate ingressでCONNECT authorityをtunnel再入場まで保持し、HTTP/2やHost不一致時のport誤配送を修正。</li><li><strong>OpenSandbox — MEDIUM：</strong>clientがTCPで送ったDNS queryをupstreamにもTCPでforward。isolated sessionではforeground runがcancel／disconnectされてもsessionを残し、後続runを可能にした。Docker同時操作は「対象消失」を404、「別操作中」を409へmapする。</li><li><strong>OpenSandbox — Security：</strong>JavaScript SDKはAPI key headerの大文字小文字にかかわらず利用者の明示値を優先。label、volume、PVC名はregexの部分一致ではなく全文一致とし、末尾改行・空白を拒否した。Fast Sandbox egressはOSEP-0023に沿いsubject再bind中のpolicy／credential vault遷移を収束させる大規模修正を取り込んだ。</li><li><strong>MCP／A2A／AGENTS.md／Agent Skills／Open Responses／Agent Router：</strong>前回以降、新しい重要commit、正式release、仕様変更は確認できなかった。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認できた事実：</strong>OpenEnvの<code>GOVERNANCE.md</code>は、BenchFlowをTCの参加組織一覧へ追加し、PostTrain ArenaをOpenEnv ecosystemのcommunity initiativeとして列挙した。AAIFのproject proposal repositoryとWorking Group proposal repositoryには、前回以降の新しいcommitは確認できず、新規加入・卒業project、Working Group採択、AAIF仕様変更も確認できなかった。</p><p><strong>分析：</strong>環境protocolのgovernanceにtraining／evaluation運営者が入ることで、API互換性だけでなく、taskの再現性、verifierの信頼性、held-out評価、compute quota、artifact provenanceが標準化議題になりやすい。PoCでは「OpenEnv互換」を接続成功だけで判定せず、同じtask snapshotとseedでscore・artifact・失敗分類が再現するかを見るべきである。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>第一は<strong>transport semanticsの保存</strong>である。CONNECTのauthority、DNSのUDP／TCP選択、WebSocketのtrust設定は、protocol層を跨ぐと失われやすい。Agent gatewayやsandboxは内部変換のたびにこれらを明示的なcontextとして保持する必要がある。</p><p>第二は<strong>sessionとrunの分離</strong>である。OpenSandboxはforeground runのcancelやclient切断をisolated session終了と同一視しなくなった。長時間Agentでは、network断をworkload停止へ直結させず、session lease、run ID、再接続、明示closeを別々に管理する方向が重要になる。</p><p>第三は<strong>入力境界の全文検証</strong>である。metadataやresource名をregexの先頭一致だけで受理すると、改行や余分なsuffixが後段のKubernetes名、監査log、policy照合で別の意味を持ち得る。正規化前後の値と、明示headerの優先順位まで含めたnegative testが必要である。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ol><li>企業CAを導入した環境で、gooseの通常API、MCP、Voice WebSocketが同じtrust policyを使うか確認する。未信頼CA、誤hostname、期限切れ、mTLS client certificateを分けてtestする。</li><li>agentgatewayでHTTP/1 CONNECT、HTTP/2 CONNECT、Hostとauthority不一致、非標準portを通し、宛先portとpolicy判定が一致するかtraceする。</li><li>DNS responseを512 byte超やDNSSEC付きにし、UDP truncation後のTCP、clientが最初からTCPを使う場合、egress deny時の挙動を確認する。</li><li>isolated session実行中にSDK processをkill、networkを切断、cancelを送信し、sessionが残るか、次のrunを受け付けるか、孤立sessionがlease／TTLで回収されるかを測る。</li><li>Docker create／start／stop／deleteを並行実行し、404と409をretry可能性の異なるstructured errorとしてAgentへ渡す。409はbackoff後に状態再取得、404はdesired stateと照合して停止する。</li><li>API key headerをcase違いで二重指定しない。明示値、環境fallback、metrics／diagnostic clientの全経路で同一credentialが選ばれるか監査logで確認する。</li><li>OpenEnv taskのPoCではtask snapshot、model、seed、verifier version、training artifact digestを保存し、PostTrain Arena型評価を再実行可能にする。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>gooseのsystem trust／custom CA修正を含む次回正式releaseと、Voice以外のWebSocket経路とのconformance。</li><li>agentgatewayのCONNECT authority修正が含まれるrelease、HTTP/3 CONNECTやextended CONNECTへの適用。</li><li>OpenSandbox 1.2.0正式版と、DNS TCP、isolated session keepalive、Docker conflict、Fast Sandbox subject遷移の収録状況。</li><li>isolated sessionのdisconnect後TTL、quota、課金、強制回収、observability指標。</li><li>OSEP-0023の実装収束後に公開されるsecurity review、credential vaultのfencing、rebind中の503契約。</li><li>OpenEnv TCでBenchFlowが担う範囲と、PostTrain Arenaのtask／verifier provenance・held-out評価規則。</li><li>AAIF Technical Committee、Working Groups、project proposals、新規加入・卒業projectの次の一次情報。</li><li>MCP、A2A、AGENTS.md、Agent Router、Agent Skills、Open Responsesの次の正式artifact。</li></ul>"
      }
    ],
    "sources": [
      [
        "OpenEnv — Add BenchFlow to Technical Committee and PostTrain Arena to community initiatives",
        "https://github.com/openenv/OpenEnv/commit/9b2c0bea348d0d0844e8ebef485a9f6ec3bce8b0"
      ],
      [
        "goose — Use system trust for Voice WebSockets",
        "https://github.com/aaif-goose/goose/commit/e45707d29730e7d8e90b318b3d1bf67520e70a97"
      ],
      [
        "goose releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "agentgateway — Preserve CONNECT authority for Substrate ingress",
        "https://github.com/agentgateway/agentgateway/commit/cfa8d1b84996b0c4e3ce204a81a86bd64f257921"
      ],
      [
        "OpenSandbox — Forward DNS over TCP",
        "https://github.com/opensandbox-group/OpenSandbox/commit/98733555f51529a836d4b2c0761c4812044764b7"
      ],
      [
        "OpenSandbox — Keep isolated session alive after run cancellation or disconnect",
        "https://github.com/opensandbox-group/OpenSandbox/commit/707e2b639f4d946d28399e27ece3012cc0d7bcef"
      ],
      [
        "OpenSandbox — Map concurrent Docker lifecycle conflicts to 404/409",
        "https://github.com/opensandbox-group/OpenSandbox/commit/19c33747cc564281976aa965ad4a92a5b95c212f"
      ],
      [
        "OpenSandbox — Converge Fast Sandbox subject transitions for OSEP-0023",
        "https://github.com/opensandbox-group/OpenSandbox/commit/a224ca1c028e003ca2cb53c542713f038cd52c26"
      ],
      [
        "OpenSandbox — Honor JavaScript API key headers regardless of casing",
        "https://github.com/opensandbox-group/OpenSandbox/commit/1b25b8334a0826f9ad3ef9437cd56b58d31b65bf"
      ],
      [
        "OpenSandbox — Reject trailing newlines in labels and resource names",
        "https://github.com/opensandbox-group/OpenSandbox/commit/563da4b75918f14f207626be8612dff4d119bcad"
      ],
      [
        "OpenSandbox releases",
        "https://github.com/opensandbox-group/OpenSandbox/releases"
      ],
      [
        "AAIF project proposals",
        "https://github.com/aaif/project-proposals"
      ],
      [
        "AAIF working group proposals",
        "https://github.com/aaif/working-group-proposals"
      ],
      [
        "MCP releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ],
      [
        "A2A releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "AGENTS.md commits",
        "https://github.com/agentsmd/agents.md/commits/main"
      ]
    ]
  },
  {
    "date": "2026-10-25",
    "level": "HIGH",
    "tags": [
      "Security",
      "Operations",
      "MCP"
    ],
    "title": "gooseとOpenSandbox、外部実行をfail-closed化",
    "summary": "policy取得失敗と非冪等retryを安全側へ倒す修正が進んだ。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>今日の共通テーマは、外部から取得するpolicyと外部作用を伴うretryを「安全だと確認できない限り進めない」ことである。</strong>gooseは拡張機能allowlistをHTTPSでのみ取得し、redirect先も同じ条件で再検査するよう変更した。policyが取得・解析できない場合は拡張機能のinstallを停止し、設定済みallowlistが空ならdeny-allとして扱う。</p><p>OpenSandboxではGo SDKのretry規則をmethod別に変更した。GET等の冪等methodは一時的な429／502／503／504を再試行する一方、sandbox作成、command実行、file更新などを含み得るPOST／PATCHは、requestが送信前だったと証明できる接続・TLS失敗だけを既定のretry対象にする。<strong>Agentが判断を誤る前に、runtimeとSDKが危険な曖昧性を閉じる方向が明確になった。</strong></p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p>gooseの<code>GOOSE_ALLOWLIST</code>は、初期URLだけでなく最大10回のredirect先もHTTPSか検証し、全体を30秒でtimeoutする。HTTPへのdowngrade、壊れたURL、証明書・network error、HTTP error、形式不正を検知するとpolicyを利用不能としてinstallをblockする。従来、未設定と空listの区別が曖昧だったが、未設定はpolicyなし、空の<code>extensions: []</code>は明示的deny-allとなった。この変更はv1.56.0公開後のmainにあり、正式releaseには未収録である。</p><p>OpenSandboxのGo SDKは、非冪等writeのstatus-code retryをopt-inへ変更した。例外は<code>OpenSandbox-Wake: expired</code>付き503で、serverがrequestをsandboxへ転送していないことを示すためmethodを問わず安全に再送できる。SSE接続のbootstrapは部分実行やcommand送信済みの可能性があるためgeneric retryを使わない。これは「通信失敗」と「未実行」を同義にしない実装であり、deployや復旧操作を扱うAgentic Opsに直接関係する。</p><p>AAIFは初のAnnual Technical Excellence Awards受賞者も発表した。特にOpen Agentic AI Innovation Awardでは、MCP serverごとにAgentへ渡すtoolをscopeするSRE向けharness <strong>AURA</strong>、実行証跡を残すAgenTrust、AGENTS.mdとMCPを実案件へ組み込むVstormが選ばれた。標準化だけでなく、productionでの最小権限と監査可能性を評価軸に置いた点が重要である。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>goose — HIGH：</strong>allowlist URLをHTTPS限定にし、redirect、timeout、HTTP／network error、YAML構造を検証。policy取得失敗時はinstallをblockし、空allowlistをdeny-allとして扱う。GDKはv0.1.0-alpha.13を公開したが、goose本体の正式最新版はv1.56.0。</li><li><strong>OpenSandbox — HIGH：</strong>Go SDKでPOST／PATCHのstatus retryを既定無効化。Go／Kotlin SDKはcommandの<code>execution_complete.exit_code</code>を保持し、Python SDKはstream先頭のUTF-8 BOMで最初のSSE eventを失わないよう修正した。code interpreterは429等の構造化errorと<code>Retry-After</code>を保持する。</li><li><strong>OpenSandbox runtime — MEDIUM：</strong>Docker snapshotから復元する際にsystem labelを新sandboxへ継承せず、image labelを利用者指定metadataとして返さないよう修正。PTY takeover時は出力write中でも専用close codeを送る。stableは1.1.1、pre-releaseは1.2.0-rc.2で、今回のmain修正はその後の変更。</li><li><strong>AAIF project proposal：</strong>kernel-enforced sandbox、credential proxy、policy、監査log、Sigstoreによるinstruction検証を提供する<code>nono</code> proposal #61に更新があった。Sandbox stage希望だが、TC承認・GB投票・加入決定を示すlabelはまだ確認できないため、現時点ではAAIF傘下projectとして扱わない。</li><li><strong>MCP／A2A／AGENTS.md：</strong>前回以降の新しい仕様・正式release・重要commitなし。</li><li><strong>agentgateway／Agent Router：</strong>前回記事で扱ったMCP metadata、Bedrock Tool、session seed Secret化以降の新しい重要差分なし。</li><li><strong>Agent Skills／Open Responses／OpenEnv：</strong>前回記事以降の重要commit・正式releaseなし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認できた事実：</strong>AAIF初のTechnical Excellence Awardsは、Governing BoardとTechnical Advisory Council、communityからなるvolunteer Selection Committeeが3部門を審査し、foundationが最高位のKeystone Awardを授与した。MCPの認可・Python SDK、MCP Meetup Tokyo、agentgatewayの普及、SRE harness、実行証跡など、仕様作成と現場実装の双方が評価された。</p><p><code>nono</code>はAAIF project proposalとして公開されているが、提案は加入決定ではない。proposal本文はApache-2.0、maintainer council、NEP、private disclosure、Sigstore attestation、外部security audit予定を示す一方、TC／GBによる正式承認は未確認である。</p><p><strong>分析：</strong>既存OpenSandboxがcontainer／Kubernetes単位の隔離を担うのに対し、nonoはhost上のAgent processへfilesystem、network、command、credential policyを適用する提案である。両者は競合だけでなく、local developer Agentとserver-side sandboxという異なるdeployment境界を補完する可能性がある。採択判断では、OSごとのenforcement差、fail-open経路、policy bypass、credential proxy、監査証跡を比較する必要がある。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>第一は<strong>fail-closed policy distribution</strong>である。中央policyは便利だが、取得失敗を「制限なし」と解釈するとcontrol plane障害がそのまま権限拡大になる。未設定、空policy、取得失敗、形式不正を別状態として扱う必要がある。</p><p>第二は<strong>effect-aware retry</strong>である。HTTP statusだけでretryを決めず、methodの冪等性、request送信前か、serverがbackendへforwardしたか、streamが部分配信済みかを判定材料にする。AAIFが前に示した<code>external_effect=unknown</code>のfailure modelと整合する。</p><p>第三は<strong>structured execution result</strong>である。exit code、rate-limit code、Retry-After、request ID、WebSocket close reasonをSDK間で保持すれば、Agentは曖昧な文字列から推測せず、retry、停止、承認要求を決められる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ol><li>gooseのallowlist serverを停止、証明書期限切れ、HTTP redirect、redirect loop、不正YAML、空listの各状態にし、拡張機能installが安全側へ停止することを確認する。</li><li>policy取得元はHTTPSだけでなく、管理下domain、固定path、署名またはdigestも検証する。今回の変更だけでは接続先の組織的信頼やcontent改ざんを完全には保証しない。</li><li>OpenSandboxで同じPOSTを503後に再実行し、sandbox、session、command、file mutationが二重作成されないことを確認する。</li><li>write retryを有効にする場合はidempotency key、operation ID、事後状態照会を必須にし、単なるHTTP methodだけで安全性を判断しない。</li><li>Alert triageからticket作成や復旧commandへ進むworkflowでは、<code>request_sent</code>、<code>external_effect</code>、<code>retryable</code>、<code>retry_after</code>、<code>exit_code</code>をtraceへ保存する。</li><li>snapshot復元後にsystem label、tenant metadata、credential、network policyが前sandboxから残らないことをnegative testに加える。</li><li>SDK言語別に同一commandを失敗させ、Go、Kotlin、Pythonでexit code・structured error・stream eventが一致するかconformance testを行う。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>goose allowlist hardeningを収録するv1.56.xまたはv1.57.0と、URL host／IP、response size、署名検証の追加。</li><li>OpenSandbox 1.2.0正式版と、今回のretry・exit code・snapshot修正が収録されるrelease。</li><li>OpenSandbox各SDKでの非冪等retry規則とidempotency keyの標準化。</li><li>nono proposal #61のTC review、lifecycle label、contribution agreement、公開security audit。</li><li>OpenSandboxとnonoの責任分界、共通policy・audit format・Sigstore連携。</li><li>AAIF Awardsで評価されたAURA／AgenTrustの運用patternがWorking Groupやconformance資料へ発展するか。</li><li>MCP、A2A、AGENTS.md、Agent Skills、Open Responses、OpenEnv、agentgateway、Agent Routerの次の正式artifact。</li></ul>"
      }
    ],
    "sources": [
      [
        "goose — Require HTTPS and validate allowlist redirects; fail closed on policy errors",
        "https://github.com/aaif-goose/goose/commit/0276d567aa00d426161c51e9c0f52baabe5958ea"
      ],
      [
        "goose releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "OpenSandbox — Stop retrying non-idempotent writes by default",
        "https://github.com/opensandbox-group/OpenSandbox/commit/d0ee083a4e416db4cfa6932cbfebd6e3e3e3e74d"
      ],
      [
        "OpenSandbox — Surface execution_complete exit code in Go and Kotlin SDKs",
        "https://github.com/opensandbox-group/OpenSandbox/commit/c11b81b414e1d8619992b02da0b55ae023f5d4fd"
      ],
      [
        "OpenSandbox — Preserve first SSE event after UTF-8 BOM",
        "https://github.com/opensandbox-group/OpenSandbox/commit/3fb3d7fe55b4dcf1e89126cbe0eb86c433a706e2"
      ],
      [
        "OpenSandbox — Preserve structured code interpreter errors",
        "https://github.com/opensandbox-group/OpenSandbox/commit/1d03d6fbbbc89e47482e12b1de82e8dd6a51a7d7"
      ],
      [
        "OpenSandbox — Do not inherit system labels from snapshot images",
        "https://github.com/opensandbox-group/OpenSandbox/commit/830425a4abdacfdd313c85b1938c01a9226dfc07"
      ],
      [
        "OpenSandbox — Send PTY takeover close frame during output writes",
        "https://github.com/opensandbox-group/OpenSandbox/commit/9b94059a4fb2c123e6a81f4e9fd8b53c5378bef4"
      ],
      [
        "OpenSandbox releases",
        "https://github.com/opensandbox-group/OpenSandbox/releases"
      ],
      [
        "AAIF — First Annual Technical Excellence Awards winners",
        "https://aaif.io/blog/winners-of-the-first-aaif-annual-technical-excellence-awards"
      ],
      [
        "AAIF Project Proposal — nono",
        "https://github.com/aaif/project-proposals/issues/61"
      ],
      [
        "nono repository",
        "https://github.com/nolabs-ai/nono"
      ],
      [
        "nono releases",
        "https://github.com/nolabs-ai/nono/releases"
      ],
      [
        "MCP releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ],
      [
        "A2A releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "AGENTS.md commits",
        "https://github.com/agentsmd/agents.md/commits/main"
      ]
    ]
  },
  {
    "date": "2026-10-24",
    "level": "HIGH",
    "tags": [
      "Operations",
      "Security",
      "MCP"
    ],
    "title": "AAIFに4プロジェクト加入、agent stackを実行基盤まで拡張",
    "summary": "Skills・model API・RL環境・sandboxがAAIFの共通基盤へ加わった。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>AAIFはAgent Skills、Open Responses、OpenEnv、OpenSandboxの4プロジェクトを新たに受け入れ、傘下を10プロジェクトへ拡大した。</strong>従来のMCP、A2A、AGENTS.md、goose、Agent Router、agentgatewayが主に指示、接続、Agent間通信、実行・routingを担ってきたのに対し、今回の加入で能力package、model API互換、RL学習環境、隔離実行環境まで同じ中立的なgovernanceの対象になる。</p><p>同時にgoose v1.56.0が正式公開された。前日までmain上の未release変更として追っていたsubagent再開・同時実行上限、Bedrockの会話継続修正、context圧縮改善、provider別cache単価などが配布基準線へ入った。<strong>今日は「新しい構想」の発表だけでなく、実運用へ載せるrelease基準線も更新された日</strong>である。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p>4プロジェクトの役割は明確に分かれている。Agent Skillsは<code>SKILL.md</code>を中心に指示、script、reference、templateを持ち運ぶ形式。Open Responsesはproviderを越えてrequest、output item、streaming event、tool callを表現する共通model API。OpenEnvは<code>reset</code>、<code>step</code>、<code>state</code>を備えるcontainer化されたRL・評価環境。OpenSandboxはcoding／GUI Agent、評価、code実行、RL trainingを隔離するlifecycle・execution APIとDocker／Kubernetes runtimeを提供する。</p><p>これは単なるproject数の増加ではない。Skillに含まれるcodeをSandboxで実行し、Open Responses経由でmodelを切り替え、OpenEnvで同じtaskを反復評価し、MCPやA2Aで外部systemと接続する、というend-to-endの構成がAAIF内で成立する。一方、仕様が同じfoundationに入っただけで相互運用が自動的に保証されるわけではない。identity、artifact署名、network policy、trace context、cost、conformance testをプロジェクト間でどう接続するかが次の課題になる。</p><p>goose v1.56.0では、失敗・取消済みdelegate subagentの再開、親session単位の同時実行上限、automatic thinking level、Boa JavaScript runtimeによるcode mode、Bedrockへ内部確認blockを空文字送信しない修正などを正式収録した。更新判断では、機能追加だけでなく、subagent再開前の外部作用確認と<code>--dangerous-include-history</code>によるshell履歴送信範囲を確認する必要がある。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>Agent Skills — NEW：</strong>能力と手順をfolder単位で配布するopen format。scriptやresourceも同梱できるため、導入時はcode review、依存関係、署名、最小権限を監視対象にする。</li><li><strong>Open Responses — NEW：</strong>OpenAI Responses APIを基にしたmulti-provider仕様。streaming、tool invocation、item lifecycleとacceptance testを追跡する。10月22日にLF Projectsの最終Technical Charterを採用した。</li><li><strong>OpenEnv — NEW：</strong>container化したRL／評価環境を共通interfaceで利用するframework。正式最新版v0.10.0が10月22日に公開された。</li><li><strong>OpenSandbox — NEW：</strong>多言語SDK、sandbox protocol、Docker／Kubernetes runtimeを提供。正式最新版は1.1.1。filesystem identity、egress、snapshot、resource limitを重点監視する。</li><li><strong>goose — HIGH：</strong>v1.56.0を正式公開。release後のmainではcustom system promptのtemplate errorを一般promptへ黙ってfallbackせず利用者へ返す変更、Claudeへsummarized thinkingを要求する変更、caller指定session IDの検証と重複拒否も入った。</li><li><strong>agentgateway — MEDIUM：</strong>設定したpublic Authorization Server URLをMCP metadataのissuer／endpointへ反映。Bedrockの引数なしTool callを空文字でなく有効なJSON <code>{}</code>へ変換し、空のTool一覧はBedrockへ送らない。いずれもmain上で、stableはv1.6.0。</li><li><strong>Agent Router — MEDIUM：</strong>MCP session暗号化seedをprocess引数ではなくSecret由来のfilter configへ渡すよう変更し、旧seedをfallbackとして使うrotation経路を追加。stableはv1.2.0。</li><li><strong>MCP：</strong>maintainerのGitHub handleと所属情報を更新。仕様、SEP Final、releaseの変更ではない。</li><li><strong>A2A／AGENTS.md：</strong>前回以降の新しいprotocol／format変更、正式releaseなし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認できた事実：</strong>AAIFの正式発表により4プロジェクトが加入し、傘下は10になった。Agent SkillsとOpen ResponsesはImpact、OpenEnvはGrowth、OpenSandboxはSandboxとしてproposalが提出され、いずれもTechnical Committee承認を示す記録がある。加えてAAIFは会員数が305組織に達し、直近四半期にGold 7、Silver 33、Associate 18の計58組織が加わったと発表した。</p><p><strong>分析：</strong>model API、skill packaging、training environment、runtime isolationを個別に標準化しても、安全性は境界の組合せで決まる。今後のgovernanceでは、各projectのcharterだけでなく、SkillからSandboxを起動する権限、OpenEnv trajectoryのprovenance、Open ResponsesとGateway間のerror／usage semanticsなど、project横断の責任分界が重要になる。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>第一は<strong>agentic stackの部品化</strong>である。能力、model interface、evaluation environment、sandboxを交換可能な契約へ分けることで、特定vendorのAgent runtimeだけに依存しない構成を目指している。</p><p>第二は<strong>実行可能artifactを信頼境界として扱う</strong>流れである。Skillは説明文だけでなくscriptやresourceを含み、OpenEnvとOpenSandboxはcontainerや実行APIを扱う。repositoryの知名度だけで信頼せず、digest、SBOM、署名、egress、secret mount、resource quota、監査logまで含めて採用判断する必要がある。</p><p>第三は<strong>stateとidentityの可搬性</strong>である。Open Responsesのitem、gooseのcaller指定session ID、MCP session、A2A taskを連携できれば追跡性が上がる一方、外部IDの衝突、tenant越境、再生、二重実行を防ぐnamespaceとbindingが不可欠になる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ol><li>新規4プロジェクトを監視台帳へ追加し、repository、正式release、charter、security advisory、conformance testを別々に記録する。</li><li>Agent Skillsは未知のscriptを含む前提で、取得元、commit SHA、署名、依存関係を固定し、read-only filesystemとnetwork denyで試験する。</li><li>Open Responsesは同じTool callを複数providerで再生し、stream event順序、引数JSON、usage、error、cancelの差をgolden test化する。</li><li>OpenEnvとOpenSandboxではcontainer image digest、CPU／memory／時間上限、egress allowlist、secret非注入、cleanup完了をrelease gateにする。</li><li>goose v1.56.0は失敗したsubagentの再開前に、ticket作成、deploy、支払等の外部作用が完了・未実行・不明のどれか確認する。</li><li><code>GOOSE_MAX_CONCURRENT_SUBAGENTS</code>を2、5、10で比較し、LLM rate limit、CPU、memory、完了時間、失敗率を計測する。</li><li>MCP metadataはinternal host名ではなく設定済みpublic issuerを返すこと、Bedrockの引数なしToolが<code>{}</code>として到達することをE2Eで確認する。</li><li>Agent Routerのcontroller／extprocのprocess list、pod spec、logにsession encryption seedが露出せず、旧seedで作成したsessionがrotation中だけ再開できることを確認する。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Agent Skills、Open Responses、OpenEnv、OpenSandboxのrepository移管、charter、maintainer、release署名、security policy。</li><li>4プロジェクトとMCP／A2A／Gateway群を結ぶ公式integrationおよびconformance suite。</li><li>goose v1.56.0のbreaking／behavior changeと、release後main修正を含む次期patch。</li><li>Open Responsesのdated specification releaseとprovider実装間のevent互換性。</li><li>OpenEnv v0.10.0とOpenSandbox 1.1.1のcontainer isolation、egress、snapshot、multi-tenant境界。</li><li>agentgatewayのMCP Authorization Server metadata修正とBedrock Tool修正のv1.7.0収録。</li><li>Agent Routerのsession seed Secret化を含む次期releaseとrotation手順。</li><li>MCP、A2A、AGENTS.md、AAIF TC／WGの新しい正式artifact。</li></ul>"
      }
    ],
    "sources": [
      [
        "Linux Foundation — AAIF announces Agent Skills, Open Responses, OpenEnv, and OpenSandbox",
        "https://www.linuxfoundation.org/press/agentic-ai-foundation-announces-four-new-projects-agent-skills-open-responses-openenv-and-opensandbox"
      ],
      [
        "Linux Foundation — AAIF surpasses 300 members",
        "https://www.linuxfoundation.org/press/agentic-ai-foundation-surpasses-300-members-in-less-than-one-year"
      ],
      [
        "AAIF Project Proposal — Agent Skills",
        "https://github.com/aaif/project-proposals/issues/47"
      ],
      [
        "AAIF Project Proposal — Open Responses",
        "https://github.com/aaif/project-proposals/issues/41"
      ],
      [
        "AAIF Project Proposal — OpenEnv",
        "https://github.com/aaif/project-proposals/issues/50"
      ],
      [
        "AAIF Project Proposal — OpenSandbox",
        "https://github.com/aaif/project-proposals/issues/26"
      ],
      [
        "Agent Skills specification repository",
        "https://github.com/agentskills/agentskills"
      ],
      [
        "Open Responses specification repository",
        "https://github.com/openresponses/openresponses"
      ],
      [
        "Open Responses — Adopt final LF Projects technical charter",
        "https://github.com/openresponses/openresponses/commit/8907bc3b7c4300ff5c21fd647cfde9929243afa1"
      ],
      [
        "OpenEnv v0.10.0",
        "https://github.com/openenv/OpenEnv/releases/tag/v0.10.0"
      ],
      [
        "OpenSandbox 1.1.1",
        "https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.1.1"
      ],
      [
        "goose v1.56.0",
        "https://github.com/aaif-goose/goose/releases/tag/v1.56.0"
      ],
      [
        "goose — Surface custom system prompt render errors",
        "https://github.com/aaif-goose/goose/commit/c3bfc5f7b0e230180ba3164ec1ee84fd951eaf0d"
      ],
      [
        "goose — Request summarized thinking from Claude",
        "https://github.com/aaif-goose/goose/commit/e970eea8ac23067eb5f3bbad767e51cfaf917a91"
      ],
      [
        "goose — Allow validated caller-supplied session IDs",
        "https://github.com/aaif-goose/goose/commit/3effaa5f15a641017ee8a4d8009b1bdd27e49c62"
      ],
      [
        "agentgateway — Honor configured Authorization Server URL in MCP metadata",
        "https://github.com/agentgateway/agentgateway/commit/eec642991defbcd76a1c6c06d89f0448268f677e"
      ],
      [
        "agentgateway — Fix empty Bedrock tool arguments",
        "https://github.com/agentgateway/agentgateway/commit/6f68f92f80fb20da04e16ef19464c3e03fd88f29"
      ],
      [
        "Agent Router — Pass MCP session seeds through Secret-backed filter config",
        "https://github.com/theagentrouter/agent-router/commit/6d63a4f71f56e9cc370ced2da862787d8d04f06c"
      ],
      [
        "MCP — Update maintainer handle and affiliation",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/dae694f61a31f7a3ec2af3aff709e11f70f61e48"
      ],
      [
        "A2A releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "AGENTS.md commits",
        "https://github.com/agentsmd/agents.md/commits/main"
      ]
    ]
  },
  {
    "date": "2026-10-23",
    "level": "HIGH",
    "tags": [
      "Security",
      "MCP",
      "Operations"
    ],
    "title": "MCP sessionをrouteへ束縛、認可の迂回路を閉じる",
    "summary": "Agent Routerがcross-route session再利用とprompt selector迂回を修正した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>今日の中心は、認証済みsessionを利用者だけでなく、実際に通過したsecurity routeへ束縛する変更である。</strong>Agent Routerは、OAuthで保護されたMCPRoute上で作成したsessionを、同じGateway上の別の非保護routeから再開できる経路を修正した。session IDに含まれるrouteと、現在のrequestにGateway内部headerとして付与されたrouteが一致しなければ、GET、POST、DELETEのいずれでもsessionを拒否する。</p><p>同時に、<code>prompts/list</code>ではselectorで非表示にしたpromptを、名前を知る利用者が<code>prompts/get</code>またはcompletion requestで直接取得できる不整合も閉じられた。<strong>Discoveryから隠すことと、実行時に拒否することは別のcontrolであり、両方が必要</strong>という典型例である。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>cross-route session再利用の問題では、元sessionがOAuth保護routeで作られていても、別route側でJWT検証が行われなければ、caller suppliedのsubjectやclaimが認可ruleの入力になり得た。</strong>修正では、frontendが上書きする内部route headerを信頼境界とし、session ID内のrouteと現在routeを比較する。同じsubjectでもrouteが異なれば<code>session ID was issued for a different route</code>として拒否され、元routeを通ったrequestだけがbackendへ到達する。</p><p>prompt selectorについても、一覧応答だけをfilterする従来動作から、個別の<code>prompts/get</code>と<code>completion/complete</code>で同じselectorを強制する形へ変わった。Tool selectorと同様に、直接参照を実行時に検査する。これらはmain上のcommitであり、正式最新版v1.2.0には未収録である。</p><p>Agent Routerにはさらに、Envoy dynamic metadataからrequest単位のquota limitとdurationを受け取る機能が追加された。静的値をbaselineとして残し、metadataが解決できない場合はfallbackする。認証・契約tier・tenant planの判定結果を、後段のrate limitへ渡す構成が取りやすくなる。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>Agent Router — HIGH：</strong>MCP sessionを作成routeへ束縛し、OAuth保護routeから非保護routeへのsession持出しを拒否。prompt selectorを<code>prompts/get</code>とcompletionにも適用した。QuotaPolicyはdynamic metadataからlimit／durationをoverride可能になり、短寿命credentialの事前rotation windowも既定5分からglobal設定で変更できる。正式最新版はv1.2.0で、今回の変更はmain上。</li><li><strong>agentgateway — MEDIUM：</strong>v1.7.0-alpha.1をpre-releaseとして公開。stableはv1.6.0のまま。mainではGemini tool callのthought signatureをAnthropic Messagesのthinking blockまたはOpenAI Responsesのreasoning itemで保持し、次turnへ戻す修正が入った。従来は変換でsignatureが落ち、tool結果を返す2turn目がHTTP 400になる場合があった。非Gemini providerにはsignatureを渡さない。</li><li><strong>goose — MEDIUM：</strong>Toolとして起動したshellをcancel／timeoutした際、親processだけでなく所有するprocess treeをUnix process groupまたはWindows Job Object単位で終了するよう変更。正常終了後に意図的にbackground化したprocessは維持する。利用不能なdefault providerでCLIを起動した場合は、即時終了ではなくprovider設定dialogへ誘導する。</li><li><strong>MCP：</strong>前回以降の新しい仕様commit、SEP Final、正式releaseなし。</li><li><strong>A2A：</strong>新しいprotocol commit・releaseなし。正式最新版はv1.0.1。</li><li><strong>AGENTS.md：</strong>新規commit・releaseなし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認できた事実：</strong>AGNTCon + MCPCon North Americaは10月22〜23日に開催中で、Linux Foundationはagent trustを中心テーマの一つとして案内している。ただし、session発表やdemoを採択済み仕様、security advisory、AAIFの正式決定とはみなさない。AAIF Technical Committee、Working Groups、project proposal、新規加入・卒業project、認定制度について、前回以降の新しい規範的artifactは確認できなかった。</p><p><strong>分析：</strong>Agent Routerの修正は、session identityを<code>subject</code>だけで表現できないことを示す。実際の権限は、subject、route、そこで実施されたJWT検証、適用policy、backend集合の組合せで決まる。sessionを再開するときは、それらのsecurity contextも同じであることを確認しなければならない。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>第一の流れは<strong>session-bound authorization</strong>である。長寿命MCP sessionでは、初回接続時に選ばれたroute、backend、selector、認証方式がsession状態へ持ち越される。再開requestが別routeを通れると、最初のsecurity policyを迂回できるため、session IDの暗号化やsubject bindingだけでは不十分になる。</p><p>第二は<strong>enumeration controlとauthorization enforcementの分離</strong>である。listから項目を除外することは情報露出を減らすが、名前を推測・記録・別経路で取得したcallerを止めない。Tool、prompt、resourceは、listとget／callの双方で同じselectorを評価する必要がある。</p><p>第三は<strong>認証結果をquota controlへ接続する</strong>動きである。dynamic metadataによるlimit overrideを使えば、ext_authz等が判定したtenant planをrequest単位のrate limitへ渡せる。一方、metadata namespaceとkeyを信頼できるproducerだけが書けるようにしないと、利用者自身がlimitを引き上げる危険がある。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ol><li>同じGatewayへOAuth保護routeと非保護routeを作り、保護routeで発行したsession IDを別routeのGET、POST、DELETEへ送ってすべて拒否されるか確認する。</li><li>session ID検証ではsubjectだけでなく、route、tenant、audience、認証方式、policy versionをbinding候補として整理する。</li><li><code>prompts/list</code>で除外したprompt名を直接<code>prompts/get</code>と<code>completion/complete</code>へ渡し、backendへ到達しないことをnegative testする。Toolとresourceにも同じ試験を展開する。</li><li>dynamic quota metadataを欠損、型違い、未知unit、巨大値、0、static baseline未満／超過で試験し、解決不能時のfallbackとfail modeを記録する。</li><li>metadataを書けるfilter chainとnamespaceを固定し、client headerから直接quota overrideを生成しない。</li><li>短寿命credentialのrotation windowはtoken寿命、controller停止時間、API rate limitを基に設定し、expiry前に新credentialがdata planeへ収束した時刻をmetric化する。</li><li>GeminiをAnthropic Messages／OpenAI Responses経由で呼び、tool call→tool result→次応答までthought signatureが保持されるかE2Eで確認する。</li><li>gooseで孫processを生成するshellをcancelし、orphan、open port、残存file lockがないことをLinux／Windows双方で試験する。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Agent Routerのroute bindingとprompt selector修正を含むv1.2.x／次期release、およびsecurity advisoryの公開有無。</li><li>MCP sessionへbindingすべきroute、subject、tenant、policy revisionの標準的な表現。</li><li>dynamic quota metadataのproducer認証、上限値、shadow mode、service quota対応。</li><li>agentgateway v1.7.0正式版とalphaからのbreaking／behavior change。</li><li>Gemini thought signature修正のResponses、Messages、Vertex間conformance。</li><li>goose process-tree cleanupのcontainer、SSH、background taskへの影響と正式release収録。</li><li>AGNTCon + MCPConで公開されたslide、recording、proposalがAAIF WG、MCP SEP、A2A roadmapへ反映されるか。</li><li>MCP、A2A、AGENTS.md、AAIF TC／WGの正式更新。</li></ul>"
      }
    ],
    "sources": [
      [
        "Agent Router — Bind MCP sessions to the current route",
        "https://github.com/theagentrouter/agent-router/commit/ef5ce076b40a62d11bd82d5034afcf9080b2ff41"
      ],
      [
        "Agent Router — Enforce prompt selectors for prompts/get",
        "https://github.com/theagentrouter/agent-router/commit/178b957cc9f3fbf199ba4d9f901af7490187612f"
      ],
      [
        "Agent Router — Dynamic quota limits from metadata",
        "https://github.com/theagentrouter/agent-router/commit/52ddc244907cce94370a62d0824ba4aa1d6d3cec"
      ],
      [
        "Agent Router — Configurable credential pre-rotation window",
        "https://github.com/theagentrouter/agent-router/commit/c7c4bf0b4451663850f72ff430f6460e621961b4"
      ],
      [
        "Agent Router releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "agentgateway — Preserve Gemini tool-call thought signatures",
        "https://github.com/agentgateway/agentgateway/commit/ae33d8103ef08f66115ed388d2ae9bfcf06dd389"
      ],
      [
        "agentgateway v1.7.0-alpha.1 / releases",
        "https://github.com/agentgateway/agentgateway/releases/tag/v1.7.0-alpha.1"
      ],
      [
        "goose — Terminate owned shell process trees on cancellation",
        "https://github.com/aaif-goose/goose/commit/5be3f8d3db9a2c4dfd5162bc50c3a35c648b7706"
      ],
      [
        "goose — Configure unavailable default provider",
        "https://github.com/aaif-goose/goose/commit/8069dc4aa462bd3b00ad0287d1d42954d98011b8"
      ],
      [
        "goose releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "MCP releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ],
      [
        "A2A releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "AGENTS.md commits",
        "https://github.com/agentsmd/agents.md/commits/main"
      ],
      [
        "AGNTCon + MCPCon North America schedule",
        "https://events.linuxfoundation.org/agntcon-mcpcon-north-america/"
      ],
      [
        "Linux Foundation Newsletter — October 2026",
        "https://www.linuxfoundation.org/blog/linux-foundation-newsletter-october-2026"
      ]
    ]
  },
  {
    "date": "2026-10-22",
    "level": "HIGH",
    "tags": [
      "Operations",
      "Security",
      "MCP"
    ],
    "title": "失敗を成功にせず、競合listenerをtrafficから外す",
    "summary": "gooseはACPのerror turnを失敗化。agentgatewayは競合listenerと認可ログを修正した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>今日の中心は、Agent基盤の「実行結果」と「実際に流れたtraffic」を観測上の事実と一致させる修正である。</strong>gooseはACP経由のturnがerror messageで終わった場合、prompt requestを成功として返さず、<code>turn_failed</code>として失敗させるよう変更した。agentgatewayは同じport上でhostnameやprotocolが競合するlistenerについて、状態だけを残し、data planeへはprogramしないようにした。</p><p>どちらも新しいAgent能力ではないが、運用上は重要度が高い。上位orchestratorが失敗を成功と誤認すれば次工程へ進み、競合listenerがtrafficを受ければ意図しないrouteやpolicyが選ばれる。<strong>制御面のstatus、clientへ返す結果、data planeの実態を一致させること</strong>が、Agentic Opsの安全なretry、alert、rolloutの前提になる。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>gooseのACP修正では、turn streamの最後がerrorならsession prompt全体を失敗として返す。</strong>従来はstream内にerrorがあってもrequestが正常終了したように見える場合があり、呼び出し側が成功と誤判定できた。修正後はreasonを<code>turn_failed</code>として返し、失敗時にもsession使用量の更新を試みる。認証切れやcredit不足を安全に伝える既存経路も維持される。</p><p><strong>agentgatewayはGateway APIのlistener競合を検出し、敗者listenerをtrafficから除外する。</strong>競合側は<code>Accepted=False</code>、<code>Programmed=False</code>としてstatusに残るため、単に消すのではなく「設定は存在するが配信されない」状態を運用者が把握できる。同時に、MCP authorization拒否は内部logで<code>Authorization</code>理由として識別できるようにしつつ、clientには従来どおり<code>unknown resource</code>を返し、resource列挙を防ぐ。</p><p>またMCP upstream sessionの<code>DELETE</code>が404または405を返した場合、agentgatewayはcleanup成功として扱う。404は既にsessionがなく、405はserverがclient主導の終了を許さない状態であり、500等の実障害とは分離される。不要なwarningと再試行を減らすidempotentな終了処理である。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>goose — HIGH：</strong>ACP turn末尾のerrorを明示的な失敗へ変更。MCP tool名はOpenAI等のprovider制約に合う公開名へsanitizeし、元名のhashを付けて衝突を防ぐ。server呼出しでは元のtool名を維持する。<code>--dangerous-include-history</code>は最近のshell commandをmodel contextへ渡すopt-in機能で、command lineにcredentialや機密値が残る危険を明記している。versionはmain上で1.56.0へ更新されたが、正式releaseとしての公開は確認できず、最新版はv1.55.0として扱う。</li><li><strong>agentgateway — HIGH：</strong>競合listenerをprogrammed trafficから除外し、statusは保持。MCP認可拒否の内部分類、session DELETEの404／405成功扱い、TLS終端proxyでOrigin schemeが変わる場合のCSRF判定修正が入った。Anthropic、Vertex AI Anthropic、Bedrock向けprompt cacheの一貫化と、AWS Bedrock native Runtime endpointの初期対応もmainへ入った。正式最新版はv1.6.0で、今回の変更は未release。</li><li><strong>MCP：</strong>前回記事のTasks and Events WG／Agents IG変更以降、新しい仕様commit、SEP Final、正式releaseを確認できなかった。</li><li><strong>A2A：</strong>新しいprotocol releaseはなく、正式最新版はv1.0.1。前回のTSC拡大以降の正式ガバナンス変更も確認できなかった。</li><li><strong>Agent Router：</strong>前回扱ったOAuth metadata 1 MiB上限以降、独立した大型変更や新releaseは確認できず、正式最新版はv1.2.0。</li><li><strong>AGENTS.md：</strong>前回以降の新規commit・releaseなし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認できた事実：</strong>AAIF公式blogは10月21日、Agentがuserの許可を持つことと、第三者serviceがそのAgentを受け入れることは別の判断だと整理した。Shopify UCPの例では、anonymous、署名済み、token付きの各Agentでrate limitや許可操作が異なり、購入や注文情報には適切なscopeが必要になる。本人性、委任、scope、user presenceを一つの「ログイン済み」へ潰さない考え方である。AAIF Technical Committee、Working Group、新規project proposal、加入・卒業project、認定には、前回以降の新しい正式決定を確認できなかった。</p><p><strong>分析：</strong>agentgatewayがclientへの<code>unknown resource</code>と内部の<code>Authorization</code>を分けた変更は、この考え方を運用へ落とす一例である。外部へresource存在を漏らさず、内部では認証失敗、認可拒否、存在しないresourceを区別できれば、securityを保ったまま正しいalertとremediationを選べる。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>第一の流れは<strong>failure semanticsの構造化</strong>である。HTTP statusやprocess exitだけでなく、turnがどのeventで終わったか、外部作用が発生したか、再試行可能かを上位orchestratorへ返す必要がある。gooseの<code>turn_failed</code>とagentgatewayのlistener conditionは、Agent runtimeとnetwork control planeの双方で「黙って成功にしない」設計へ寄せる。</p><p>第二は<strong>provider差を境界adapterで吸収する</strong>流れである。MCP tool名はprotocol上有効でもLLM providerに拒否され得る。公開名を安全な文字列へ変換しつつ、hashで一意性を保ち、server側には元名を送る設計により、tool実装をprovider都合で変更せずに済む。</p><p>第三は<strong>便利なcontext共有を明示的なdata exfiltration面として扱う</strong>ことだ。shell historyは復元力を高める一方、token、password、URL query、顧客名がcommand lineに残り得る。危険な機能を名前・flag・warningで明示し、既定offにすること自体がsecurity controlになる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ol><li>ACP clientのE2E testで、stream途中error、最終error、認証切れ、credit不足、usage更新失敗を分け、成功eventや次工程が発火しないことを確認する。</li><li>retry policyは<code>turn_failed</code>だけで即時再試行せず、外部Tool作用の有無、idempotency key、error classを併せて判定する。</li><li>Gateway APIへ同一port・重複hostname・異なるprotocolのlistenerを投入し、競合側が<code>Accepted=False</code>かつ実trafficを受けないことをconformance testへ加える。</li><li>MCP authorizationについて、client responseはresource存在を漏らさず、内部log／metricでは認証、認可、not foundを区別できるかを確認する。logへresource名やcredentialを過剰記録しない。</li><li>MCP session cleanupでは404／405を正常終了、5xxやtimeoutを失敗として扱い、warning rateとretry stormが減るかを観測する。</li><li>MCP tool名にdot、space、非ASCII、64文字超、sanitize後に同名となる組合せを与え、provider登録名の一意性と元toolへのroutingを試験する。</li><li><code>--dangerous-include-history</code>は共有端末、CI、production運用で無効を既定にし、利用時はshell historyへsecretを保存しない設定、redaction、短い保持期間、送信先providerのdata policyを確認する。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>goose v1.56.0の正式releaseと、ACP failure semantics／provider-safe tool名／history機能の収録範囲。</li><li>shell history contextのredaction、許可command、最大件数、audit表示の追加。</li><li>agentgatewayの競合listener修正、認可log、session DELETE処理、prompt cache、Bedrock Runtime対応を含む次期release。</li><li>listener競合時のpolicy attachment、status伝播、複数controller replicaでの一貫性。</li><li>MCP Tasks and Events WGのcallback／subscription SEPとconformance test。</li><li>A2A v1.1 roadmap、Agent Router次期release、AGENTS.mdの正式更新。</li><li>10月22〜23日のAGNTCon + MCPCon North Americaで公表される仕様、security、observability関連の一次資料。session発表と採択済み仕様は分けて扱う。</li></ul>"
      }
    ],
    "sources": [
      [
        "goose — Fail ACP prompt when turn ends on error",
        "https://github.com/aaif-goose/goose/commit/122834086b62ae39adf721de32ae59fcde904a8c"
      ],
      [
        "goose — Provider-safe MCP tool names",
        "https://github.com/aaif-goose/goose/commit/78f2ba90eabdb465e5add4482bf68c181574a4be"
      ],
      [
        "goose — Dangerous include history",
        "https://github.com/aaif-goose/goose/commit/497aa76c23b6aaa4b3d53a5372afa37645352501"
      ],
      [
        "goose releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "agentgateway — Keep conflicted listeners out of traffic",
        "https://github.com/agentgateway/agentgateway/commit/2cd6624c814098ed191fcf99da9b52cd36ac128d"
      ],
      [
        "agentgateway — Distinguish authorization denials in logs",
        "https://github.com/agentgateway/agentgateway/commit/8ce0a28abaa3b358159cab5861ccd056e0117f83"
      ],
      [
        "agentgateway — Treat MCP session DELETE 404/405 as success",
        "https://github.com/agentgateway/agentgateway/commit/01ad985e80e4ffc93d964f2666aa67a10329d52b"
      ],
      [
        "agentgateway — CSRF Origin host comparison",
        "https://github.com/agentgateway/agentgateway/commit/21b793e7b9b93a698ef8f0ee1e477fca2369eb40"
      ],
      [
        "agentgateway — Consistent prompt caching",
        "https://github.com/agentgateway/agentgateway/commit/974e1a304cacbabde4b96b9635944f27584ade7f"
      ],
      [
        "agentgateway — Native AWS Bedrock endpoint support",
        "https://github.com/agentgateway/agentgateway/commit/ea7f5edf39036722ce9d1d3e06527da97a10dc42"
      ],
      [
        "agentgateway releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "AAIF — AI agents can't just walk in",
        "https://aaif.io/blog/ai-agents-can-t-just-walk-in"
      ],
      [
        "MCP releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ],
      [
        "A2A releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "Agent Router releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "AGENTS.md commits",
        "https://github.com/agentsmd/agents.md/commits/main"
      ],
      [
        "AGNTCon + MCPCon North America",
        "https://events.linuxfoundation.org/agntcon-mcpcon-north-america/"
      ]
    ]
  },
  {
    "date": "2026-10-21",
    "level": "HIGH",
    "tags": [
      "MCP",
      "Operations",
      "Security",
      "A2A"
    ],
    "title": "MCP、TasksとEventsを正式WGへ集約",
    "summary": "MCPは長時間処理と通知を専任WGへ移管。A2AはTSCを9席へ拡大した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>今日の中心は、Agent間連携を一枚岩の「Agent仕様」にせず、長時間処理・通知・Agent境界を別々に成熟させるガバナンス変更である。</strong>MCPはTasksの安定化とcore protocol昇格、callback、subscription lifecycle、delivery semantics、event orderingを「Tasks and Events Working Group」に集約した。一方、従来のAgents Working GroupはAgents Interest Groupへ変更され、agent-as-tool、remote agent、supervisor/sub-agentの実装事例を基に、専用Agents Extensionが本当に必要かを評価する役割へ絞られた。</p><p>これはAgent連携を止める決定ではない。<strong>確定した実装課題はWGで仕様化し、まだ境界が曖昧なAgent概念はIGで検証する</strong>という分離である。同じ日に、gooseは失敗・取消済みsubagentのresumeを実装し、Agent Routerとagentgatewayは外部入力で資源消費やpanic、UI注入が起きる経路を狭めた。標準化と実装の双方が、durable executionと安全な再開へ寄っている。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>MCPのTasks and Events WGは、Tasks extensionの安定化とcore昇格に加え、serverからclientへ状態変化を能動通知するcallback機構を担当する。</strong>現在のpollingやSSE接続維持だけに依存せず、webhook等を含む仕組み、subscription、配送、transport横断の順序保証を仕様化する。目標にはaccepted SEP、Tier-1 SDK 2件以上のreference implementation、conformance testが含まれる。</p><p>Agents IGは、専用extensionを前提とせず、既存MCP primitive、Tasksの拡張、Agents Extensionの三案をprototypeで比較する。planning、memory、model選択、orchestration内部は対象外である。この線引きにより、製品固有runtimeと相互運用境界を混同しにくくなる。</p><p>A2AではBloombergのVinay Ramesh氏がTSCへ加わり、席数が8から9へ増えた。protocol releaseではないが、金融・enterprise利用者の視点がtechnical governanceへ直接入る変更である。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP — HIGH：</strong>Tasks and Events WGを設置し、旧Triggers and Events WGへTasksの責務とleadを統合。Agents WGはAgents IGへ移行した。新しいprotocol releaseそのものではなく、今後の仕様決定主体の変更である。</li><li><strong>goose — MEDIUM：</strong>失敗または取消済みdelegateをsubagent IDでresume可能にした。完了済みdelegateは再開不可で、親sessionに属するsubagentだけを再開できる。既定の再開指示は「中断地点から続ける」。正式releaseへの収録は未確認のmain変更である。</li><li><strong>agentgateway — MEDIUM：</strong>不正hostnameをTLS SNIへ変換した際のpanicをerrorへ変更。log Markdownはsanitized DOM fragmentとして描画し、<code>dangerouslySetInnerHTML</code>を除去した。LiteLLM importerは<code>default_fallbacks</code>と<code>max_fallbacks</code>を扱うが、unknown modelやconditional fallbackは意味差が残るためmanual findingを出す。正式最新版はv1.6.0で、これらはmain上の変更。</li><li><strong>Agent Router — MEDIUM：</strong>OAuth authorization server metadataを1 MiBで上限化し、超過documentをrejectする。user supplied URLからの無制限body readを防ぐhardeningである。Anthropic passthroughではquery string保持も修正された。正式最新版はv1.2.0。</li><li><strong>A2A — MEDIUM：</strong>BloombergをTSCへ追加。新しいprotocol releaseはなく、正式最新版はv1.0.1。</li><li><strong>AGENTS.md：</strong>前回以降の新規commit・releaseなし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>確認できた事実：</strong>MCPでは「仕様を決めるWG」と「要否を調べるIG」の権限が分離された。Tasks and Events WGはSEP triage、技術設計、core maintainer承認を経た仕様変更を進める。Agents IGはuse case、PoC、推奨事項を出すが、一般的なAgent frameworkやruntimeを標準化しない。A2AはTSCを9席へ拡張した。AAIF公式news、Technical Committee、新規project proposal、加入・卒業project、認定制度については、前回以降の新しい正式発表を確認できなかった。</p><p><strong>分析：</strong>MCPとA2Aの競合を意味する変更ではない。MCP側はtool／resource境界でのdurable taskとevent deliveryを詰め、Agent同士の相互運用を専用extensionにするかは保留した。実装者は「agent」という名前ではなく、task lifecycle、callback認証、ordering、replay、capability discoveryごとに適用protocolを選ぶべきである。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>注目点は<strong>resumabilityをconversation機能ではなく、運用上の状態機械として扱う流れ</strong>である。gooseは失敗・取消済みsubagentへ同じsession IDで新しい指示を追加して継続する。MCPは長時間taskと通知を専任WGへ移し、polling以外の完了通知を標準化対象にした。両者に共通するのは、実行を一回のrequest/responseへ閉じず、停止・再接続・再開を通常系として設計する点である。</p><p>同時に、境界入力を有限化する変更も続く。Agent Routerの1 MiB上限、agentgatewayのinvalid SNI error化、sanitized DOM fragmentは、metadata、hostname、logという「制御情報」にも攻撃面と障害面があることを示す。Agentic Opsではmodel outputだけでなく、discovery document、routing metadata、observability UIまで信頼境界に含める必要がある。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ol><li>MCP TasksのPoCでは、polling、SSE切断、callback再送、順序逆転、duplicate deliveryを試験し、task IDとevent IDで冪等化する。</li><li>callback endpointは署名検証、audience固定、replay window、tenant bindingを持たせる。通知受信だけでtask結果を確定せず、必要ならauthoritative stateを再取得する。</li><li>gooseのresumeでは、subagentが中断前に外部作用を起こしたかを記録する。支払、deploy、ticket作成等はidempotency keyなしで自動resumeしない。</li><li>agentgateway移行時はLiteLLMのunknown model、default fallback、再帰fallback、content policy fallbackをgolden testで比較する。変換結果のmanual／approximate findingをrelease gateにする。</li><li>OAuth metadataへ1 MiB超、slow response、invalid JSON、redirect loopを与え、memory、timeout、alternate endpointへのfallbackを確認する。</li><li>log UIへ<code>&lt;script&gt;</code>、event handler、外部imageを含むTool outputを投入し、DOM生成とnetwork requestが発生しないことをE2Eで確認する。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Tasks and Events WGが出すcallback／subscription SEP、delivery ordering、認証方式、Tier-1 SDK実装。</li><li>Agents IGが専用Agents Extension、Tasks拡張、既存primitiveのどれを推奨するか。</li><li>MCP Tasks extensionのcore protocol昇格時期とconformance coverage。</li><li>goose resume機能の正式release、resume時の重複外部作用防止、background delegate対応。</li><li>agentgateway main変更の次期release収録とLiteLLM移行時のsemantic差。</li><li>A2A TSC拡大後のroadmap・投票結果、次期protocol release。</li><li>AGNTCon + MCPCon North America（10月22〜23日）の仕様・security・observability関連発表。開催予定と採択済み仕様は区別して追跡する。</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP — Tasks and Events WG / Agents IG charter change",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/80041ab0a139a8f4fb3adbc99f7ae9113ea59671"
      ],
      [
        "A2A — Add Bloomberg to the TSC",
        "https://github.com/a2aproject/A2A/commit/98279d62316361ba8451eaef300f72b72e169185"
      ],
      [
        "goose — Resume failed or cancelled delegates",
        "https://github.com/aaif-goose/goose/commit/e0cf7a4ff74647eaa4f5060cc9fd97a4b07bc7e5"
      ],
      [
        "agentgateway — Error instead of panic on invalid SNI",
        "https://github.com/agentgateway/agentgateway/commit/f51a7fbca57dfe56bf639b8df21be49db76e9ebc"
      ],
      [
        "agentgateway — Sanitize log Markdown DOM",
        "https://github.com/agentgateway/agentgateway/commit/87c66ad02bbc33e96585bbcb3197607b00b3bd42"
      ],
      [
        "agentgateway — LiteLLM default fallbacks import",
        "https://github.com/agentgateway/agentgateway/commit/d8d1b8ecef961f610ca95642f541ade8b5f02075"
      ],
      [
        "agentgateway releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "Agent Router — Limit OAuth metadata response to 1 MiB",
        "https://github.com/theagentrouter/agent-router/commit/7bcb45477c51b2429f32a7bd895af6408fe4ed79"
      ],
      [
        "Agent Router releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "MCP releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ],
      [
        "A2A releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "AGENTS.md commits",
        "https://github.com/agentsmd/agents.md/commits/main"
      ],
      [
        "AAIF blog",
        "https://aaif.io/blog"
      ],
      [
        "AAIF news",
        "https://aaif.io/news"
      ],
      [
        "AGNTCon + MCPCon North America",
        "https://events.linuxfoundation.org/agntcon-mcpcon-north-america/"
      ]
    ]
  },
  {
    "date": "2026-10-20",
    "level": "HIGH",
    "tags": [
      "Security",
      "Operations",
      "MCP"
    ],
    "title": "動的接続先を閉じ、子Agentの暴走を抑える",
    "summary": "agentgatewayが内部宛て動的接続を既定拒否。gooseは子Agent同時実行を5に制限した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>今日の中心は、Agentが動的に決める接続先・並列数・再試行を「無制限な自由」から明示的な境界へ戻す変更である。</strong>agentgatewayはrequestごとに選ばれるdynamic backendについて、DNS解決後のloopback／link-local宛て接続を既定で拒否し、Unix socket指定も受け付けないようにした。設定やCEL式から内部service、metadata endpoint、gateway自身へ到達する経路を狭めるsecurity hardeningである。</p><p>同時にgooseは、親sessionごとのsubagent同時実行数を既定5に制限した。追加taskはslotが空くまで待機する。AAIF公式blogも、Agentの失敗を単一の<code>failed</code>へ潰さず、発生箇所、外部作用、再試行可否、次に必要な情報・承認を保存すべきだと整理した。コードと運用指針の両方が、Agentic Opsを「境界と回復可能性の設計」として扱う方向へ揃っている。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>agentgatewayのdynamic backendが、DNS解決後にloopback、link-local、特定のunspecified addressへ到達する場合、既定で拒否される。</strong>文字列上のhostnameだけを確認するのではなく、実際の解決先socket addressで判定するため、内部addressへ解決される名前にも適用される。内部接続が必要な環境向けに<code>allow_dynamic_loopback</code>があるが、明示的なopt-inとなった。</p><p>さらにstandalone modeでは、MCP session IDを暗号化するsession keyを未設定のまま起動した場合、書込み可能なfile modeではconfigへ、database modeではDBへ自動生成・保存する変更が入った。安全な既定値への移行だが、旧session IDはupgrade後に拒否されるbreaking changeであり、新しいsessionの再確立が必要になる。<code>config.session.key=disabled</code>で無効化できるものの、session IDの秘匿性を下げるため例外運用として扱うべきである。</p><p>vendor guardrailにも検査scopeが導入され、既定scopeはsystem prompt、通常message、Tool outputとなった。Tool inputはopt-in、Webhook guardrailは従来どおりsystem promptとmessageを検査する。この変更もpolicyの適用面が変わるため、upgrade前に既存ruleの再評価が必要である。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>agentgateway — HIGH：</strong>dynamic backendからloopback／link-localへの接続を既定拒否し、Unix socket targetも拒否。MCPのhost／port／path形式ではhost欄にpath等を混在させた不正設定をload時に検出する。standaloneのsession key自動生成とvendor guardrail scopeはbreaking change。正式最新版はv1.6.0で、これらはmain上の未release変更である。</li><li><strong>goose — MEDIUM：</strong><code>GOOSE_MAX_CONCURRENT_SUBAGENTS</code>を追加し、親session当たりの同時実行を既定5に制限。超過taskはqueueで待機する。custom providerがcache read／write単価を宣言でき、推定costへ反映できるようになった。長大conversationのDesktop描画も先頭20件と直近200件を中心にwindow化した。正式最新版v1.55.0には未収録。</li><li><strong>Agent Router — MEDIUM：</strong>複数controller replicaが起動時に同じMutatingWebhookConfigurationのCA bundleを更新してConflictになり、敗者replicaが再起動する競合をretry-on-conflictで修正。報告では3 replicaのfresh install 15回中10回で再現していた。正式最新版v1.2.0には未収録。</li><li><strong>MCP：</strong>前回以降の新しい仕様・SEP Final・正式releaseなし。</li><li><strong>A2A：</strong>GitHub Actions dependency更新のみで、protocol変更やreleaseなし。正式最新版はv1.0.1。</li><li><strong>AGENTS.md：</strong>新規commitなし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIF公式blogは10月19日、Agentの失敗記録について実務的な整理を公開した。規範仕様ではないが、failure recordが最低限答えるべき問いとして、①どこで失敗したか、②外部作用が発生・未発生・部分発生・不明のどれか、③再試行が適切か、④継続に情報・承認・停止の何が必要か、を提示している。承認待ちは障害ではなく、応答喪失後の外部作用不明は単純retryしてはいけないという区別が重要である。</p><p>AAIF Technical Committee、Working Groups、project proposal、新規加入・卒業project、認定制度には新しい正式決定を確認できなかった。10月22〜23日のAGNTCon + MCPCon North AmericaにはMCP、security、observability、cost、分散simulationのsessionが予定されているが、開催予定を採択済み仕様とは扱わない。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>共通テーマは<strong>bounded autonomyとrecoverable execution</strong>である。Agentへ動的routing、子Agent生成、Tool実行、retryを許すほど、従来の静的allowlistだけでは制御できない。必要なのは、名前ではなく解決後addressで接続先を評価し、並列数をresource budgetとして制限し、外部作用の確定状態を保存することである。</p><p>また、top-level statusだけでなく、<code>failure_location</code>、<code>effect_state</code>、<code>retry_class</code>、<code>required_action</code>を構造化すれば、自動retryと人間escalationを分離できる。これは単なるobservability改善ではなく、二重実行、内部network到達、承認の迂回、resource枯渇を防ぐcontrol planeの入力になる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ol><li>dynamic backendへ<code>127.0.0.1</code>、<code>::1</code>、link-local、内部IPへ解決されるDNS名、Unix socketを与え、すべて既定拒否されるかnegative testする。</li><li>cloud metadata endpointだけでなく、Prometheus、Alertmanager、管理API、Kubernetes APIなどgatewayから到達可能な内部serviceをasset inventory化する。</li><li><code>allow_dynamic_loopback</code>を使う場合はgateway単位で有効化せず、専用instance、network policy、egress proxyでblast radiusを限定する。</li><li>agentgateway upgrade前に既存MCP sessionをdrainし、session keyをSecret管理して全replicaで共有する。key rotation時のsession失効手順も決める。</li><li>guardrailのscopeごとにsystem prompt、message、Tool input、Tool outputへ同じsecret／禁止語を置き、想定した面だけが検査されるか確認する。</li><li>gooseの同時subagent数を2、5、10で比較し、CPU、memory、provider rate limit、Tool backend負荷、完了時間、失敗率を計測する。</li><li>失敗記録へ<code>location</code>、<code>external_effect</code>、<code>retryable</code>、<code>next_action</code>、idempotency keyを保存し、外部作用不明時は自動retryを止める。</li><li>Agent Routerを3 replica以上でfresh installし、CA bundle更新時のrestart countとConflict eventをrelease gateへ追加する。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>dynamic backend制限、session key、guardrail scopeを含むagentgateway次期release</li><li>dynamic DNSの再解決・DNS rebindingに対する継続的なaddress検査</li><li>session key生成失敗時に暗号化なしで継続するwarningの監視方法</li><li>guardrail scope変更による既存policyの互換性</li><li>gooseのsubagent queueに対するtimeout、cancel、公平性</li><li>cache read／write単価とprovider請求額の整合</li><li>Agent Router修正のrelease/v1.1 backportとv1.2.x収録</li><li>AAIF failure taxonomyがOpenTelemetry semantic conventionやconformance testへ発展するか</li><li>AGNTCon + MCPCon North Americaでの正式発表・新規project proposal</li><li>MCP、A2A、AGENTS.md、AAIF TC／WGの正式更新</li></ul>"
      }
    ],
    "sources": [
      [
        "agentgateway — Deny dynamic destinations resolving to loopback",
        "https://github.com/agentgateway/agentgateway/commit/9d677a3e74c6f0ebd36a6b127c0a63b829d4e047"
      ],
      [
        "agentgateway — Always use a standalone session key",
        "https://github.com/agentgateway/agentgateway/commit/20cfb34b57d5a75b710b5ccab5def9fb58138a22"
      ],
      [
        "agentgateway — Guardrail scope support",
        "https://github.com/agentgateway/agentgateway/commit/49e1f5b890b3beeb6ec95abfcb0b5e6c49bff469"
      ],
      [
        "agentgateway — Reject invalid MCP hosts",
        "https://github.com/agentgateway/agentgateway/commit/1cb1915f41021a9b7c14ebc8730a3da3b3cba619"
      ],
      [
        "agentgateway releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "goose — Limit concurrent subagents",
        "https://github.com/aaif-goose/goose/commit/62d35011344abe39997cd493613d147bb84a29c7"
      ],
      [
        "goose — Provider-defined cache prices",
        "https://github.com/aaif-goose/goose/commit/4ea7c2c6dc40cfea391df555afd7ad4eade5a659"
      ],
      [
        "goose — Bound long conversation rendering",
        "https://github.com/aaif-goose/goose/commit/cf3ce0ab545c74a35fcc35afd4e714d895647594"
      ],
      [
        "goose releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "Agent Router — Retry admission webhook CA bundle conflicts",
        "https://github.com/theagentrouter/agent-router/commit/9d32e9c010e2f4620bc91c4c7dc2841661855f0d"
      ],
      [
        "Agent Router releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "AAIF — Why agent failed does not tell you enough",
        "https://aaif.io/blog/why-agent-failed-doesn-t-tell-you-enough"
      ],
      [
        "AGNTCon + MCPCon North America",
        "https://events.linuxfoundation.org/agntcon-mcpcon-north-america/"
      ],
      [
        "MCP releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ],
      [
        "A2A releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "AGENTS.md commits",
        "https://github.com/agentsmd/agents.md/commits/main"
      ]
    ]
  },
  {
    "date": "2026-10-19",
    "level": "HIGH",
    "tags": [
      "MCP",
      "Operations"
    ],
    "title": "BedrockでMCP確認後の全ターン失敗を修正",
    "summary": "gooseが内部確認blockの空文字変換を停止。MCPではSEP索引と参照リンクを修復した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>gooseのBedrock経路で、MCP elicitationまたはTool確認を一度通ったsessionの後続turnがすべて失敗する問題が修正された。</strong>原因は、Agent内部の<code>ActionRequired</code>と<code>ToolConfirmationRequest</code>をBedrockへ渡す際、空文字の<code>ContentBlock::Text(\"\")</code>へ変換していたことにある。Bedrockはcontent list内の空text blockを拒否するため、確認処理自体が終わっていても履歴を再送する次turn以降が継続不能になっていた。</p><p>修正後は、この二種類のcontrol blockをprovider向けmessageへ変換する前に除外する。modelへ渡す会話と、人間承認・protocol制御の状態を分離する変更である。正式最新版v1.55.0公開後のmain変更であり、配布artifactには未収録である。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>事象：</strong>MCP Serverがelicitationを要求した場合、またはTool実行に利用者確認が必要な場合、gooseのsession履歴には<code>ActionRequired</code>／<code>ToolConfirmationRequest</code>が残る。Bedrock serializerはこれらを空文字へ変換していた。確認後の新しいpromptで履歴全体をBedrockへ送ると、空text fieldを含むrequestとして拒否され、以後のturnも同じ履歴を再送するため失敗が継続した。</p><p><strong>修正：</strong>control blockをfilterし、それだけで構成されたmessageは空content listとする。provider層に既存のempty-message skipがあるため、Bedrockへ不正なblockを送らない。OpenAI、Google、Databricks、Snowflakeでは既に同種のfilterを行っており、今回Bedrockの挙動を揃えた。</p><p><strong>影響：</strong>BedrockでMCP elicitationやTool approvalを使うAgentは、単発のAPI errorではなくsession継続不能になる可能性がある。v1.55.0利用時は該当flowを避ける、修正commitを限定的にbackportする、または次期releaseまで別providerで検証する判断が必要になる。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>goose — HIGH：</strong>Bedrock変換時に<code>ActionRequired</code>と<code>ToolConfirmationRequest</code>を空textへ変換せず除外するよう修正。実際のelicitation request／responseを使うregression testも追加された。正式最新版はv1.55.0で、この修正はmainのみ。</li><li><strong>MCP — LOW：</strong>SEP-2640 Skills Extension内のSEP-2133参照が404になるMarkdown記法を修正。あわせてSEP indexを再生成し、既にFinalだったSEP-2127 MCP Server Cardsのredirectを追加、Final件数を42から43へ補正した。新しいSEPが本日Finalになったわけではなく、generated documentationの同期修正である。</li><li><strong>agentgateway：</strong>前回以降の新規重要commit・releaseなし。正式最新版はv1.6.0。</li><li><strong>Agent Router：</strong>新規重要commit・releaseなし。正式最新版はv1.2.0。</li><li><strong>A2A：</strong>新規protocol変更・releaseなし。正式最新版はv1.0.1。</li><li><strong>AGENTS.md：</strong>新規commitなし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>MCPの変更は仕様内容の改訂ではなく、参照リンク、redirect、generated indexの整合性修正である。SEP-2127 MCP Server Cardsは以前からFinalであり、Final件数が43へ増えた表示だけを見て新たな標準化決定と解釈してはいけない。</p><p>この事例は、規範文書のsource、生成済みdocs、redirect、index countが別々にdriftし得ることを示す。標準の監視ではcommit messageだけでなく、SEP status metadataと生成物を照合する必要がある。AAIF Technical Committee、Working Groups、project proposal、新規加入・卒業project、認定制度には、新しい正式決定を確認できなかった。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>本日の共通テーマは<strong>control-plane messageとmodel transcriptの分離</strong>である。Agentのsessionには、利用者の発話、model出力、Tool resultだけでなく、承認要求、elicitation schema、UI状態、retry情報などが共存する。しかしproviderへ送るべきものはその一部であり、内部control eventを無理にtextへ変換すると、今回のようなvalidation failureや不要なtoken消費が生じる。</p><p>運用上はsession storeを一つに保っても、provider serializerで<code>model-visible</code>、<code>human-visible</code>、<code>control-only</code>、<code>audit-only</code>を分類する必要がある。さらにproviderごとに同じ分類規則を適用しなければ、OpenAIでは動くworkflowがBedrockでは壊れるという移植性問題になる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ol><li>MCP elicitationを要求するtest serverを用意し、accept／decline／cancel後に次の通常promptが成功するか確認する。</li><li>Tool approvalの承認・拒否後も同じsessionを継続し、Bedrock requestに空text blockが含まれないことをcaptureする。</li><li>同じ保存済みtranscriptをBedrock、OpenAI、Google系adapterへreplayし、provider間の成功率と送信message数を比較する。</li><li>control blockはmodel requestから除外しても、承認者、判断、対象Tool、policy hashをaudit logへ残す。</li><li>session failure時に新規sessionへ逃げるだけでなく、どの履歴blockがprovider validationを破ったかをdiagnosticへ記録する。</li><li>v1.55.0をproduction基準線にする場合、elicitation／approvalを含むworkflowをrelease gateへ追加する。</li><li>MCP docs監視ではSEP statusの変更と、index・redirectだけの再生成を区別する。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Bedrock control-block修正を含むgoose次期release</li><li>v1.55.0利用環境でのelicitation後session失敗報告</li><li>provider adapter間でのcontrol event filterの統一</li><li>elicitation内容を除外した後のaudit trail完全性</li><li>SEP-2640 Skills Extensionの進展とSEP-2133との関係</li><li>MCP SEP index生成を必須化するCI修正</li><li>agentgateway v1.6.x、Agent Router v1.2.x</li><li>A2A、AGENTS.md、AAIF TC／WGの正式更新</li></ul>"
      }
    ],
    "sources": [
      [
        "goose — Filter Bedrock ActionRequired and ToolConfirmationRequest blocks",
        "https://github.com/aaif-goose/goose/commit/34a222e3f2b95d8b4a43482b53c2cc957ecce26d"
      ],
      [
        "goose PR #12843 — Bedrock session failure details",
        "https://github.com/aaif-goose/goose/pull/12843"
      ],
      [
        "goose releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "MCP — Fix SEP-2640 references and regenerate SEP index",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/1155ca460e5097019f32769b38dcba194432e2fb"
      ],
      [
        "MCP releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ],
      [
        "agentgateway releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "Agent Router releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "A2A releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "AGENTS.md commits",
        "https://github.com/agentsmd/agents.md/commits/main"
      ],
      [
        "AAIF Blog",
        "https://aaif.io/blog"
      ]
    ]
  },
  {
    "date": "2026-10-18",
    "level": "LOW",
    "tags": [
      "Operations",
      "MCP"
    ],
    "title": "gooseのmodel catalog更新、正式版は変化なし",
    "summary": "provider情報の更新が中心。仕様・release・Gateway群に新たな重要差分はなく、静穏な一日となった。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>本日は大きな仕様変更、security advisory、新しい正式releaseは確認できなかった。</strong>前回レポート以降の実質的な差分は、goose mainにおけるOpenCode Go／Zen向けmodel catalogの更新である。GLM、Kimi、Qwen、MiMoなどのmodel追加とcontext limit修正が行われた。</p><p>これはprotocolやAgent実行loopの変更ではない。しかしmodel catalogは、利用者が選べるmodel、長文contextの許容量、compaction開始位置、cost・latency試験の前提を決める運用データである。コード変更が小さくても、誤ったcontext limitはsession途中の失敗や想定外の圧縮につながるため、productionでは実行時のmodel metadataを証跡として残す価値がある。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>gooseのOpenCode provider定義を更新：</strong>OpenCode Goでは、GLM 5.2／5.3系、Kimi K3、Qwen 3.7／3.8系、MiMo 2.6系などを追加し、複数modelのcontext limitを修正した。OpenCode ZenでもGLM 5.2／5.3系を追加し、Kimi K3やMiniMax M3などの上限を見直している。これはgoose v1.55.0公開後のmain変更であり、v1.55.0配布artifactへ含まれる機能とは扱わない。</p><p><strong>評価：</strong>catalog値はproviderが実際に受け付ける上限と常に一致するとは限らない。gatewayやprovider側のmodel alias、account tier、reasoning token、Tool schema分の予約領域によって、有効contextは小さくなる場合がある。宣言値だけで長時間Agentの安全上限を決めず、実測とprovider errorを併用する必要がある。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>goose — LOW：</strong>OpenCode Go／Zenのmodel catalogへ不足modelを追加し、context limitを更新。正式最新版はv1.55.0のままで、今回のcatalog修正はmainのみ。あわせてCore MaintainerのAlex Hancock氏をEmeritusへ移し、issue assignment rosterから外す名簿更新が行われた。これはmaintainer構成の変更であり、projectの停止やtechnical policy変更を意味しない。</li><li><strong>agentgateway：</strong>新しい正式releaseなし。最新はv1.6.0。backend callの大きなasync stack frameを分離する内部refactorはあるが、公開APIやpolicy semanticsの変更としては評価しない。</li><li><strong>Agent Router：</strong>新規の重要commit・releaseなし。正式最新版はv1.2.0。前日までに確認したcross-namespace quota backendは引き続きmainのみ。</li><li><strong>MCP：</strong>新しい仕様、SEP Final、security advisory、releaseなし。正式仕様は<code>2026-07-28</code>。</li><li><strong>A2A：</strong>新規protocol変更・releaseなし。正式最新版はv1.0.1。</li><li><strong>AGENTS.md：</strong>新規commitなし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>gooseではCore Maintainer一名がEmeritusへ移り、maintainer一覧と自動issue assignment用rosterが更新された。確認できる事実は役割変更までであり、後任選任、権限移譲、release承認手順の変更は示されていない。個人の異動をproject riskへ直結させず、CODEOWNERS、review分布、release signer、未処理issueの推移を継続して確認する。</p><p>AAIF Technical Committee、MCP Working Groups、project proposal、新規加入・卒業project、認定制度について、新しい正式決定は確認できなかった。会合予定やmain上の編集を採択済み標準とは扱わない。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>本日の論点は<strong>model metadataをcontrol-plane stateとして扱うこと</strong>である。Agentは同じmodel名でも、provider、endpoint、account、catalog更新時点によってcontext limitや機能が変わる。静的な設定ファイルだけを正とすると、routingは成功してもcompaction、cost推定、fallback、再現試験がずれる。</p><p>実行ごとに<code>provider</code>、<code>requested_model</code>、<code>resolved_model</code>、catalog version、declared context limit、実際のinput／output token、provider request IDを記録すれば、model追加後の品質変化を説明しやすい。これはmodel inventoryを単なるUI候補一覧ではなく、Agentic Opsの構成管理対象へ引き上げる考え方である。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ol><li>goose v1.55.0のbundled catalogとmainのcatalogを分け、検証対象のcommit SHAを固定する。</li><li>PoC開始時にprovider、model ID、declared context limit、catalog hashをsnapshotとして保存する。</li><li>context上限の70％、90％、超過付近で同じAlert triage taskを再生し、compaction時点、回答品質、p95、error種別を比較する。</li><li>catalogにあるがprovider accountでは利用できないmodelを選び、明確なerrorと安全なfallbackになるか確認する。</li><li>providerが返すlive metadataとbundled値が異なる場合、どちらを優先したかをtraceへ記録する。</li><li>maintainer変更については、review待ち時間、release署名者、security issueの応答時間を観測し、名簿変更だけでリスクを断定しない。</li><li>更新が少ない日も正常系trace、Tool成功率、token実測値を保存し、release後の比較基準にする。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>OpenCode Go／Zen catalog修正を含むgoose次期release</li><li>declared context limitとprovider実測上限の差</li><li>live model catalogとbundled fallbackの優先順位</li><li>goose maintainer roster変更後のreview・release体制</li><li>Agent Router cross-namespace quotaを含むv1.2.x</li><li>agentgateway全LLM種別rate limitを含むv1.6.x</li><li>MCP、A2A、AGENTS.md、AAIF TC／WGの正式更新</li></ul>"
      }
    ],
    "sources": [
      [
        "goose — Update OpenCode Go and Zen model catalogs",
        "https://github.com/aaif-goose/goose/commit/bfcc6ee6f1ee18d0c4c852a65c49b25f87ee40dc"
      ],
      [
        "goose — Move a Core Maintainer to Emeritus",
        "https://github.com/aaif-goose/goose/commit/59e588dfd941ae129f2938deb7acf9f80b6edd02"
      ],
      [
        "goose releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "agentgateway — Refactor backend call stack",
        "https://github.com/agentgateway/agentgateway/commit/955d56fae09b45f3cb8e85e797dbb1eb06134f77"
      ],
      [
        "agentgateway releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "Agent Router releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "MCP releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ],
      [
        "A2A releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "AGENTS.md commits",
        "https://github.com/agentsmd/agents.md/commits/main"
      ],
      [
        "AAIF Blog",
        "https://aaif.io/blog"
      ]
    ]
  },
  {
    "date": "2026-10-17",
    "level": "HIGH",
    "tags": [
      "Operations",
      "Security",
      "MCP"
    ],
    "title": "goose v1.55.0正式公開、quota境界を全経路へ",
    "summary": "trace・承認・subagent制御が正式版へ。Gateway群はnamespaceとLLM種別を越えるquota適用を補強した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>goose v1.55.0が10月16日に正式公開された。</strong>前日までmain上の変更として追跡していた、ACPからMCP Tool callへのW3C trace context伝播、provider request IDの記録、Tool承認待ち中の推論停止、親Agentからsubagentへのhook・mode・approval継承、既定225k tokenのauto-compaction上限などが、tagと配布artifactを持つproduction基準線へ移った。</p><p>Gateway側では、Agent RouterがQuotaPolicyから別namespaceのAIServiceBackendを参照できるようにし、agentgatewayはchat以外のEmbeddings、Rerank、Decisions、SystemOneにもresponse tokenを使うrate-limit処理を広げた。共通する動きは、Agent実行の経路が増えてもquota、approval、traceを一部経路だけの機能にしないことである。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>goose v1.55.0：</strong>今回のreleaseは新機能の追加だけでなく、実行制御の一本化が中心である。Sessionが選んだextensionをleaseとして固定し、初回利用時に起動する。Tool承認待ちの間は次の推論やsteeringを進めず、subagentも親sessionのhooks、Goose mode、approval方針へbindする。これにより、承認画面で見たToolとdispatch対象のずれや、子Agentだけが監査・承認を外れる構成を減らす。</p><p>ObservabilityではACP promptの<code>traceparent</code>／<code>tracestate</code>をMCP Tool callへ伝播し、providerの<code>x-request-id</code>もresponse・errorへ公開する。運用者はAlert、Agent推論、Tool実行、provider問い合わせを同じincident timelineへ結び付けられる。ただしtrace属性へprompt、credential、個人情報を載せない設計は引き続き必要である。</p><p>配布assetにはhashが公開されている。main追従ではなくv1.55.0のtag、binary／package hash、session schema、rollback先を固定してupgrade testを行える段階になった。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>goose — HIGH：</strong>v1.55.0を正式公開。AIgateway provider、ACP→MCP trace伝播、provider request ID、225k token compaction上限、subagent policy継承、Tool承認中の推論停止、legacy agent loop削除を収録した。release後のmainでは、ACPがlive model catalogを読み込む修正、Skills discoveryのGDK移動、PCTX code modeのJavaScript runtimeをV8系からBoaへ置換する変更が進行中で、これらはv1.55.0には含まれない。</li><li><strong>Agent Router — HIGH：</strong>QuotaPolicyが別namespaceのAIServiceBackendをtargetにできるようになった。許可にはbackend側namespaceの<code>ReferenceGrant</code>が必要で、未許可時は<code>RefNotPermitted</code>として扱う。namespaced identityをcontroller、xDS descriptor、ext-proc metadataまで伝播し、policy削除時も影響routeを更新する。正式最新版v1.2.0には未収録。</li><li><strong>agentgateway — HIGH：</strong>response tokenに基づくrate limitをChatだけでなくEmbeddings、Rerank、Decisions、SystemOneへ拡大。Request policy段階で<code>llmRequest</code>と<code>llm.requestModel</code>をCELから参照でき、provider変換前のrequested modelで早期判定できる。Unknown model 404やmodel authorization 403など、upstreamへ到達しないlocal responseもrequest snapshotへ残す。正式最新版はv1.6.0で、変更はmainのみ。</li><li><strong>MCP：</strong>dependency更新のみ。新仕様、SEP Final、security advisory、正式releaseなし。正式仕様は<code>2026-07-28</code>。</li><li><strong>A2A：</strong>新規protocol commit・releaseなし。正式最新版はv1.0.1。</li><li><strong>AGENTS.md：</strong>新規commitなし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIF Technical Committee、Working Groups、project proposal、加入・卒業project、認定制度について、新しい正式決定は確認できなかった。MCP、A2A、AGENTS.mdにも規範的な仕様変更はない。</p><p>goose v1.55.0はAAIF傘下repositoryから配布された正式artifactであり、main上の実験とrelease planeを分けて評価できる。一方、Agent Routerのcross-namespace quotaとagentgatewayの全LLM種別rate limitはmerge済みでも未releaseである。production導入では「mergeされた事実」「tagに収録された事実」「使用中image digest」の三つを別々に記録する。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>本日の共通テーマは<strong>policy completeness</strong>である。Chat requestだけ、親Agentだけ、同一namespaceだけ、upstream成功時だけにpolicyを適用しても、別経路が無制限なら境界として成立しない。</p><p>Quotaは<code>namespace/name</code>で対象を一意にし、cross-namespace参照はReferenceGrantで明示的に許可する。LLM rate limitはChat、Embedding、Rerank、Decisionなどformatごとにtoken取得方法が違っても、最終的な利用量を同じ会計へ収束させる。Agent実行では親子Agentのapprovalとhookを継承し、traceはprotocol境界を越えて関連付ける。機能単位ではなく、すべてのexit pathとexecution pathを列挙してpolicy coverageを測る考え方が重要になる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ol><li>goose v1.54.0とv1.55.0で同じAlert triage taskを実行し、Tool集合、approval回数、trace接続率、p95、token使用量を比較する。</li><li>承認待ち中に追加promptやsteeringを送り、承認対象のTool callより先に次の推論が始まらないことを確認する。</li><li>親Agentとsubagentのhook set、mode、approval、effective Tool setを記録し、子が親より広い権限を持たないことをnegative testする。</li><li>ACP clientからtrace contextを注入し、goose spanとMCP Server spanが同じtraceへ接続されるか確認する。</li><li>225k token上限に達する長時間sessionで、compaction後もAlert evidence、実行済みTool、未完了actionが維持されるか試験する。</li><li>Agent Routerでは別namespace参照をReferenceGrantあり／なし／削除後で試し、status、xDS、quota descriptorが正しく収束するか確認する。</li><li>agentgatewayではChat、Embedding、Rerank、Decisionsごとに既知token量を流し、rate-limit counterと実請求を照合する。</li><li>Unknown model、authorization拒否、local rate-limit拒否もrequest IDとsnapshotを残し、upstream callなしの失敗を通常traceから欠落させない。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>goose v1.55.0のupgrade issue、artifact hash、session migration</li><li>trace contextとprovider request IDのtenant境界</li><li>225k token compaction後の長時間Agent精度</li><li>Skills discoveryのGDK移動とruntime別path／symlink安全性</li><li>Boa JavaScript runtimeへの置換に伴うcode mode互換性とsandbox境界</li><li>Agent Router cross-namespace quotaを含むv1.2.x</li><li>agentgateway全LLM種別rate limitを含むv1.6.x</li><li>MCP、A2A、AGENTS.md、AAIF TC／WGの正式更新</li></ul>"
      }
    ],
    "sources": [
      [
        "goose v1.55.0 release",
        "https://github.com/aaif-goose/goose/releases/tag/v1.55.0"
      ],
      [
        "goose — Load live model catalog in goose-acp",
        "https://github.com/aaif-goose/goose/commit/3df2d7b28c49621d3ba1eb0347f3ef1ce42592f2"
      ],
      [
        "goose — Move Skills discovery into GDK",
        "https://github.com/aaif-goose/goose/commit/435868bf20345dceaad0eccad3b8cc76dc816284"
      ],
      [
        "goose — Replace PCTX code mode with Boa JavaScript runtime",
        "https://github.com/aaif-goose/goose/commit/1de2f75742457e3cf6350426e20ab8d3a579d4a8"
      ],
      [
        "Agent Router — Support cross-namespace quota backends",
        "https://github.com/theagentrouter/agent-router/commit/12fef6422579f544e84be8167d0979527d3576d4"
      ],
      [
        "Agent Router releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "agentgateway — Apply rate limit to all LLM types",
        "https://github.com/agentgateway/agentgateway/commit/ef1c6a62b92d33167819be52ae8693a6400ed11a"
      ],
      [
        "agentgateway — Expose LLM request fields to early CEL policies",
        "https://github.com/agentgateway/agentgateway/commit/884c2e6ee060629efe0e25d137ebc81474afb206"
      ],
      [
        "agentgateway — Snapshot locally answered requests",
        "https://github.com/agentgateway/agentgateway/commit/a71f417aa729158d379bbac77d677ba758ed012a"
      ],
      [
        "agentgateway releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "MCP releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ],
      [
        "A2A releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "AAIF Blog",
        "https://aaif.io/blog"
      ]
    ]
  },
  {
    "date": "2026-10-16",
    "level": "HIGH",
    "tags": [
      "Security",
      "Operations",
      "MCP"
    ],
    "title": "即時応答の秘密をredact、mirrorにも認証policyを適用",
    "summary": "Agent Routerがerror経路のcredential露出を修正。agentgatewayはmirror・budget・MCP OpenAPI運用を整理した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>本日の重要差分は、正常なupstream requestだけでなく、gatewayが途中で返すerror／deny responseも秘密情報の境界として扱うことである。</strong>Agent Router mainでは、ext-procの<code>ImmediateResponse</code>をdebug logへ出す際、header mutationに含まれるcredentialをredactするよう修正した。対象も従来の<code>authorization</code>、<code>x-api-key</code>に加え、Azureの<code>api-key</code>とAWS SigV4の<code>x-amz-security-token</code>へ拡張された。</p><p>同時にagentgatewayでは、backend mirrorをbackend authorization適用後に生成するよう順序を変更した。観測・検証用の複製trafficも本流と同じcredential policyを通すという原則が明確になった。いずれもmain上の変更で、正式releaseへの収録は未確認である。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>Agent Routerの即時応答ログをredact：</strong>malformed requestやpolicy拒否などでext-procがupstreamへ進まず即時応答を作る経路では、header mutationを含むresponse objectがdebug logへ記録されていた。今回の修正はlog用copyだけをredactし、Envoyへ返す実responseは変更しない。Azure API keyやAWS temporary credentialのsession tokenが診断ログへ残る範囲を狭める。</p><p>修正は過去ログを消さない。debug loggingを有効化していた環境では、対象headerと<code>x-aigw-*</code>を保管済みログから検索し、露出があればcredential rotation、閲覧権限、retentionを見直す必要がある。</p><p><strong>Mirrorのpolicy順序：</strong>agentgatewayはbackend mirrorをbackend authorization適用後、retry loopの外側で一度だけ生成する。authが注入・変換したheaderをmirror側にも反映しつつ、retry回数だけ複製requestが増えることを避ける。なおmirror bodyを送らないTODOが残り、payload同等性を前提にしたshadow validationには制約がある。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>Agent Router — HIGH：</strong>ext-procのImmediateResponseをlogへ出す前にsensitive header mutationをredact。Azure <code>api-key</code>とAWS <code>x-amz-security-token</code>も対象へ追加。正式最新版はv1.2.0で、修正はmainのみ。</li><li><strong>agentgateway — MEDIUM：</strong>backend mirrorをbackend authorization後へ移動し、retry時の重複mirrorを防止。LLM requestの既定32 MiB buffer limitをrequest policy評価より前に設定し、bodyを読むCEL policyにも同じ上限を適用。API key budgetはwindow省略時に生涯累積する固定上限を設定可能になった。Standalone MCPではOpenAPI schemaのserver pathを設定した非root pathで安全に上書きできる。正式最新版はv1.6.0で、いずれも未収録。</li><li><strong>goose — MEDIUM：</strong>compaction countdownをmodel promptから除外し、圧縮判断と利用者表示を分離。context freezeで保存されたkickoff messageを探索できるようにし、history置換時は対応clientへ「earlier messages archived」と通知する。Windows NSIS installerもmainへ追加されたが、公式Latestはv1.54.0。</li><li><strong>A2A — LOW：</strong>community integration／partner一覧を更新。protocol仕様変更や新releaseではなく、正式最新版はv1.0.1。</li><li><strong>MCP：</strong>dependency更新のみ。新しい仕様、SEP Final、security advisory、正式releaseなし。正式仕様は<code>2026-07-28</code>。</li><li><strong>AGENTS.md：</strong>新規commitなし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIF Technical Committee、project proposal、加入・卒業project、認定制度について、新たな正式決定は確認できなかった。10月15日に複数Working Group会合が掲載されているが、開催予定や会合自体を採択済みartifactとは扱わない。</p><p>AAIF公式blogはAGNTCon + MCPCon EUのmaintainer roundtableを公開した。MCPとA2Aの相互運用、agent-native identity、token単価ではなく完了task当たりcost、Tool選択理由まで説明できるobservability、working implementationとconformance testを伴う標準化が論点になった。規範的仕様ではないが、今後のWG・SEPを評価する観点として有用である。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>本日の共通テーマは<strong>secondary pathをfirst-class security boundaryとして扱うこと</strong>である。正常なbackend callだけを保護しても、error response、mirror、retry、compaction、budget resetなどの副経路が別のpolicy順序やlog処理を使えば、秘密漏えい・二重実行・会計ずれが起きる。</p><p>Mirrorは「観測用だから安全」ではない。本流のauthorization後に生成し、どのheaderが複製されたか、bodyが複製されないか、samplingとretryが何回のexternal callを生むかを記録する必要がある。Context compactionもmodelへ内部countdownを見せず、利用者向け通知とagent-visible stateを分離することで、model behaviorへの不要な影響を減らす方向である。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ol><li>Agent Routerでmalformed request、auth拒否、rate-limit拒否を発生させ、debug logにAzure key、AWS session token、override credentialが残らないことを確認する。</li><li>修正版導入前の集中log、backup、support bundleを検索し、秘密が見つかればrotationとaccess auditを実施する。</li><li>Mirror先を検証環境に固定し、backend auth適用後のheader、route、tenant identityが本流と一致するか確認する。</li><li>retryを意図的に発生させ、本流が複数attemptでもmirrorはrequest当たり一度だけ送られることをmetricで検証する。</li><li>mirror bodyが現時点で空である前提をrunbookへ記載し、payload比較型shadow testで誤判定しない。</li><li>32 MiB近傍と超過のLLM requestをrequest CEL policyへ送り、memory使用量、拒否status、log量を測る。</li><li>resetなしbudgetは生涯上限として扱い、超過時にRetry-Afterがない挙動と解除・増額手順を試験する。</li><li>MCP OpenAPI path overrideでは<code>//</code>、query、fragment、backslash、spaceを拒否し、authority／path rewriteをnegative testする。</li><li>goose compaction前後で利用者表示、agent-visible history、Tool resultの連続性を比較する。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Agent RouterのImmediateResponse redactionを含むv1.2.xとsecurity note</li><li>過去logにおけるAzure／AWS credential露出の報告</li><li>agentgateway mirror body対応とmirror専用credential policy</li><li>request policy前の32 MiB上限を含むv1.6.x</li><li>resetなしbudgetの管理API、audit trail、解除手順</li><li>MCP OpenAPI path overrideのKubernetes API対応</li><li>goose v1.55.0の正式releaseとcompaction回帰issue</li><li>A2A integration一覧のconformance情報</li><li>MCP、AGENTS.md、AAIF TC／WGの正式artifact</li></ul>"
      }
    ],
    "sources": [
      [
        "Agent Router — Redact sensitive information in ImmediateResponse logs",
        "https://github.com/theagentrouter/agent-router/commit/ca3e5166d9b6c491ea9acbcb9eaba2c6db1c4990"
      ],
      [
        "Agent Router releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "agentgateway — Apply backend authorization before backend mirrors",
        "https://github.com/agentgateway/agentgateway/commit/dcfd4e547473a30a10786884fe7d9bdc5aec6153"
      ],
      [
        "agentgateway — Set LLM buffer limit before request policies",
        "https://github.com/agentgateway/agentgateway/commit/777d6eadb6577ab8e479ccf84e7d324de5ad5621"
      ],
      [
        "agentgateway — Allow budgets with no refresh window",
        "https://github.com/agentgateway/agentgateway/commit/681c3ad39027baad31befbea9e881db8f197af69"
      ],
      [
        "agentgateway — Honor MCP OpenAPI path configuration",
        "https://github.com/agentgateway/agentgateway/commit/d6ccf98f2ffb0f6453e6567e15bf007969384b7f"
      ],
      [
        "agentgateway releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "goose — Preserve user-visible message across context freeze",
        "https://github.com/aaif-goose/goose/commit/716bb92ce7726090fa46ee360c38f783897f1beb"
      ],
      [
        "goose — Do not present compaction countdowns to models",
        "https://github.com/aaif-goose/goose/commit/7f57d5693f19d798093e87203aec6401bc879c50"
      ],
      [
        "goose releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "A2A — Add CUGA to community integrations",
        "https://github.com/a2aproject/A2A/commit/6b66881f8d544363602fb146a4caf0f9940e6d53"
      ],
      [
        "A2A releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "MCP — Dependency update",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/86f6e0c675afea9a8f233e09b6faf566b126086c"
      ],
      [
        "AAIF — Maintainer roundtable at AGNTCon + MCPCon EU",
        "https://aaif.io/blog/maintainer-roundtable-at-agntcon-mcpdev-summit-eu-composability-identity-and-the-cost-of-agents"
      ]
    ]
  },
  {
    "date": "2026-10-15",
    "level": "HIGH",
    "tags": [
      "Security",
      "MCP",
      "Operations"
    ],
    "title": "Guardrailをfail closedへ、MCP session終了を全replicaで保証",
    "summary": "agentgatewayが未mask通過とMCP session残留を修正。gooseはsession単位のcacheとsubagent実行を整理した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>本日の重要差分は、policyが理解できないresponseを「通してよい」と解釈しないことと、終了要求を受けたsessionを確実にupstreamまで閉じることである。</strong>agentgateway mainではWebhook guardrailのresponseに想定外fieldが含まれると、mask対象のmessageを正しくdeserializeできず、未mask contentが通過し得た経路をfail closedへ変更した。</p><p>同時にMCP <code>DELETE /mcp</code>は、再起動後や別replicaで受けてもencoded session IDから接続先を再構築し、upstream sessionへDELETEをfan-outするようになった。複数replica構成で「local memoryにsessionがない＝終了済み」と誤認する範囲を縮小する。どちらも正式最新版v1.6.0には未収録である。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>Guardrailのfail-closed化：</strong>Webhook guardrailの<code>PassAction</code>へ未知fieldの拒否を追加した。修正前は、MaskAction相当のresponseへ追加message fieldが含まれる場合、schema解釈の失敗がpassとして扱われ、maskされていない本文をbackendまたはclientへ流す可能性があった。修正後は未知fieldを含むresponseをerrorとして拒否する。</p><p>安全側へ倒れる一方で、既存Webhookがpass responseへ独自metadataを追加している場合は動作が変わる。release前にschema validationを行い、<code>reason</code>以外のfieldを返していないか確認が必要である。</p><p><strong>MCP session cleanup：</strong>従来のDELETEはgatewayのin-memory mapだけを確認していたため、pod再起動や別replicaへのrouting後は<code>202 Accepted</code>を返しながらupstream sessionを閉じないことがあった。新実装はPOSTと同じsession resume経路を使う。ただしupstream close失敗は引き続きbest effortで、idle timeoutまで残る可能性がある。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>agentgateway — HIGH：</strong>Webhook guardrailの未知fieldを拒否し、未mask contentのsilent passを防止。MCP DELETEではsession IDからtargetを再構築し、再起動後・別replica・再試行でもupstream closeを試みる。Anthropicの1時間cache writeを5分cacheとは別単価で計測する変更も入り、cost／budget精度を改善した。正式最新版はv1.6.0で、すべてmain上の差分。</li><li><strong>goose — MEDIUM：</strong>repository内versionを1.55.0へ更新したが、公式ReleasesのLatestはv1.54.0のままであり、正式releaseとは扱わない。OpenAI Responses requestへsession IDを<code>prompt_cache_key</code>として渡し、同一session内でのprovider-side prompt cache affinityを改善。foreground subagent実行もGDK側へ統合した。</li><li><strong>Agent Router — LOW：</strong>MCP data-plane benchmarkのflaky testを修正。caseごとにMCP client sessionを閉じ、前caseのbackground streamが次のproxyへ再接続する混線を防いだ。production data planeの仕様変更ではなく、test reliabilityの改善。正式最新版はv1.2.0。</li><li><strong>MCP：</strong>dependency更新のみ。新しい仕様、SEP Final、security advisory、正式releaseなし。正式仕様は<code>2026-07-28</code>。</li><li><strong>A2A：</strong>新規commit・releaseなし。正式最新版はv1.0.1。</li><li><strong>AGENTS.md：</strong>新規commitなし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIF Technical Committee、project proposal、加入・卒業project、認定制度に関する新しい正式決定は確認できなかった。10月14日にはAgentic CommerceやObservability &amp; TraceabilityなどのWG会合が公式calendarへ掲載されているが、会合開催を仕様採択や成果物公開とは区別する。</p><p>AAIF公式blogでは、複数coding agentを長時間動かすsoftware factoryの実践例「Glass Town」が公開された。永続sandbox、session保存、細かなcheckpointによるpaper trailを重視する設計であり、規範的標準ではないが、Agentic Opsで再現性と事後説明を確保する実装例として参考になる。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>本日の共通テーマは<strong>distributed lifecycle ownership</strong>である。request、session、policy evaluationが複数podやsubagentへ跨ると、local processのmemoryだけでは「誰が作成し、誰が終了し、どのpolicyが適用されたか」を判断できない。</p><p>Session IDは単なる相関IDではなく、target再構築とcleanupのためのcontrol-plane handleになる。一方、cache affinityへ同じIDを使う場合は、tenant間で共有されない十分なentropyとscopeが必要である。Guardrail responseも「parseできない＝許可」ではなく、schema version、action、reason、transformation結果を明示し、不明な状態を拒否する必要がある。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ol><li>Webhook guardrailへ未知field、欠損field、型違い、巨大payloadを返し、すべてfail closedになることをnegative testする。</li><li>MaskAction testでは、secretや個人情報を埋めた本文がbackend log、trace、client responseのどこにも残らないことを確認する。</li><li>MCP sessionを作成したpodを停止し、別replicaへDELETEを送り、全upstreamでsession／stream／resourceが解放されるか確認する。</li><li>DELETEの202だけを成功条件にせず、upstream active session数、open stream数、idle reaper件数を観測する。</li><li>upstream close失敗はbest effortのため、idle timeoutを無制限にせず、session leak用SLOとalertを設ける。</li><li><code>prompt_cache_key</code>にはraw user IDやcredentialを使わず、tenant内で安定しtenant間で衝突しないopaque session IDを用いる。</li><li>Anthropic cacheでは5分／1時間のwrite tokenを別metricで保存し、budget policyとchargebackが実請求に一致するか比較する。</li><li>Agent Routerのbenchmark同様、test終了時にsession、stream、port、child processを明示的に閉じ、次caseへの状態持越しを検査する。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Webhook guardrail fail-closed修正を含むagentgateway v1.6.x</li><li>独自metadataを返す既存guardrail webhookの互換性issue</li><li>MCP DELETEのupstream close失敗を可視化するmetric／trace</li><li>idle reaperがupstream DELETEを送らない設計の改善</li><li>goose v1.55.0の正式tag、release note、artifact digest</li><li>session IDをprompt cache keyへ使う際のtenant分離とcache hit率</li><li>5分／1時間cache write別のcost・quota整合性</li><li>MCP、A2A、AGENTS.md、AAIF TC／WGの正式artifact</li></ul>"
      }
    ],
    "sources": [
      [
        "agentgateway — Fail closed on unknown Webhook guardrail fields",
        "https://github.com/agentgateway/agentgateway/commit/af24457c63fa4c907b05c7a33a6c88abd395aecf"
      ],
      [
        "agentgateway — Resume MCP sessions on DELETE",
        "https://github.com/agentgateway/agentgateway/commit/f27afc68669f1feb6f5123f9134cc0c714fbfafa"
      ],
      [
        "agentgateway — Price one-hour cache writes separately",
        "https://github.com/agentgateway/agentgateway/commit/09ebfb8d0823103636203b60306fead6f555d32a"
      ],
      [
        "agentgateway releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "goose — Bump repository version to 1.55.0",
        "https://github.com/aaif-goose/goose/commit/9686d674000a5fbb8139214863289e4820714771"
      ],
      [
        "goose — Use session ID as OpenAI Responses prompt_cache_key",
        "https://github.com/aaif-goose/goose/commit/39c540b05bd9cde57f2dec232b3deeae5168c8d2"
      ],
      [
        "goose — Run foreground subagents in GDK",
        "https://github.com/aaif-goose/goose/commit/2116fed07a2a0e963e0aa2ff09b0f17e6fd23da0"
      ],
      [
        "goose releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "Agent Router — Stabilize MCP data-plane benchmark lifecycle",
        "https://github.com/theagentrouter/agent-router/commit/5a9c6ef6354eeb77354f19b1a93a623d5ff50008"
      ],
      [
        "Agent Router releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "A2A releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "AAIF — Welcome to Glass Town",
        "https://aaif.io/blog/welcome-to-glass-town-building-a-software-factory-with-a-paper-trail"
      ],
      [
        "AAIF Working Groups calendar",
        "https://aaif.io/working-groups/calendar"
      ]
    ]
  },
  {
    "date": "2026-10-14",
    "level": "MEDIUM",
    "tags": [
      "MCP",
      "Operations",
      "Security"
    ],
    "title": "Progressive Disclosure WG発足、子Agentの権限境界を継承",
    "summary": "MCPのTool群整理が正式WGへ。gooseとgateway群では権限・routing・request追跡の境界を補強した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>本日の中心は、Agentが扱う選択肢を段階的に絞り込み、実行時の権限と経路を曖昧にしない設計である。</strong>MCPではPrimitive Grouping Interest Groupが<strong>Progressive Disclosure Working Group</strong>へ移行した。flatなTool／Resource／Prompt／Task一覧が長大化する問題を、単なるUI改善ではなく、相互運用可能な整理・開示方式として検討する正式なWorking Groupになった。</p><p>実装面では、gooseがsubagentへ親sessionのhooks、mode、approval方針を引き継ぐよう変更した。agentgatewayではOIDC permissive modeとmodel wildcardの優先順位修正が入り、複数の認証・routing規則を組み合わせる際の境界を明確にしている。いずれもmain上の差分であり、正式releaseへの収録は未確認である。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>MCP Progressive Disclosure WG：</strong>旧Primitive Grouping IGは、長大なprimitive一覧をどう整理し、必要なものだけを段階的に提示するかを調査してきた。今回のcharter更新ではWGへ昇格し、技術設計はWG consensus、additiveな仕様変更はCore Maintainer承認、breaking changeはさらに広いreviewを必要とするdecision rightsが明記された。WG自身が仕様変更を単独承認するわけではなく、最終的な規範変更はSEP processを通る。</p><p>重要なのは、Tool searchを単なる文字列検索として扱わず、grouping、namespace、metadata、権限、利用文脈を使って「最初にmodelへ見せる面積」を減らす方向が正式な検討対象になったことだ。Tool数が増えるほどprompt token、selection error、cache invalidation、権限過剰提示が増えるため、progressive disclosureは性能とsecurityの双方に関係する。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP — MEDIUM：</strong>Primitive Grouping IGをProgressive Disclosure WGへ改称・昇格。週次meeting、leadership、decision rights、success metricsをcharterへ追加した。正式仕様は引き続き<code>2026-07-28</code>で、wire protocolの変更ではない。</li><li><strong>goose — MEDIUM：</strong>subagentを親Agentのhooks、Goose mode、Tool approvalへbindする変更をmerge。子Agentだけが監査hookを外れたり、親より緩い実行modeになる構成を避ける。Anthropicの<code>request-id</code>とOpenAI互換の<code>x-request-id</code>もresponse／error／trace属性へ記録し、provider問い合わせと内部traceを関連付けられるようにした。正式最新版はv1.54.0で、変更は未収録。</li><li><strong>agentgateway — MEDIUM：</strong>OIDCに<code>permissive</code> modeを追加。browser navigationはloginへ誘導しつつ、non-browser requestや認識できないcredentialは後続の認証policyへ渡せる。ただし単独利用は認証bypassになり得るため、公式commentも別のauthorization enforcementとの併用を警告している。model routingでは<code>openai/*</code>のようなwildcardが<code>openai/gpt-5.5</code>のようなexact ruleを上書きしないよう、specificity順へ統一した。正式最新版はv1.6.0。</li><li><strong>Agent Router — MEDIUM：</strong>Go toolchainを1.27.1から1.27.2へ更新し、標準libraryの複数CVE修正を取り込む準備を行った。これはmainのbuild基準線変更で、v1.2.0 artifactが自動的に更新されたことを意味しない。未使用の<code>GCPWorkloadIdentityProvider</code>型も削除されたが、CRD schemaには元から含まれず利用者向けAPI変更ではない。</li><li><strong>A2A：</strong>新しいcommit・releaseなし。正式最新版はv1.0.1。</li><li><strong>AGENTS.md：</strong>新規commitなし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>Progressive Disclosure WGの発足はMCP governance上の正式な組織変更だが、特定のgrouping方式が標準化されたわけではない。charterは複数方式を実験し、Python／TypeScriptのend-to-end reference、導入手順、deployment feedbackを揃えたうえで、conventionかprotocol extensionかをSEPへ提案する方針を示す。</p><p>AAIF Technical Committee、新規project proposal、加入・卒業project、認定制度については、新たな正式決定を確認できなかった。AAIF公式calendarではAccuracy &amp; ReliabilityおよびSecurity &amp; Privacyの会合が10月13日に掲載されているが、会合予定そのものを採択済み成果物とは扱わない。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>共通テーマは<strong>least disclosureとinherited policy</strong>である。親Agentが許可されたToolだけを選び、そのsubsetを子Agentへ渡し、子Agentは親のapproval・hook・modeを引き継ぐ。Gatewayはexact routeをwildcardより優先し、複数認証方式を使う場合も「誰が最終的に拒否するか」を明示する。</p><p>progressive disclosureを導入すると、Tool catalogの取得回数や選択latencyは増える可能性がある。その代わり、modelへ渡すschema tokenと誤選択を減らせる。評価では単純なtoken削減だけでなく、選択精度、権限外Toolの露出率、catalog cacheの更新遅延、選択から実行までのpolicy driftを同時に測る必要がある。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ol><li>親sessionとsubagentで、effective Tool set、approval mode、hook set、policy hashを記録し、子が親より広い権限を持たないことを検証する。</li><li>subagent作成後に親policyを変更し、既存の子へ即時反映するのかsnapshotを維持するのかを仕様として固定する。</li><li>provider request IDはtraceへ保存するが、利用者へ返すerror messageやlogでtenantをまたいで露出しないようscopeとretentionを定める。</li><li>agentgatewayのOIDC permissive modeは、後続のJWT、MCP auth、ext-authzなどが必ず最終判定する構成に限定する。認証policyを一つずつ削除するnegative testでfail openにならないことを確認する。</li><li>exact model rule、prefix wildcard、global wildcardを同時に設定し、期待するbackend、credential、rate limit、cost policyが選ばれるか回帰試験する。</li><li>Agent RouterのbuildではGo versionだけでなく、container digest、SBOM、stdlib CVEの消込結果を保存し、正式patch releaseまでmain buildをproduction基準線と混同しない。</li><li>Progressive Disclosure PoCでは、全Tool一覧と段階開示を同一task setで比較し、prompt token、選択成功率、p95 latency、権限外候補数を測る。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Progressive Disclosure WGのapproaches、reference extensions、最初のSEP</li><li>grouping metadataとMCP Server Card／Registry／Skills extensionの役割分担</li><li>gooseのsubagent policy継承とprovider request IDを含む次期release</li><li>親・子Agent間でのapproval、hook、modeのdriftと権限昇格issue</li><li>agentgateway OIDC permissive modeの安全なconfiguration例と正式release収録</li><li>model wildcard precedence修正を含むv1.6.x</li><li>Agent RouterのGo 1.27.2 buildを含むv1.2.xとsecurity note</li><li>A2A、AGENTS.md、AAIF TC／WGの正式artifact</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP — Promote Primitive Grouping IG to Progressive Disclosure WG",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/5ea996028df322ce97d1c906731cf8c05a6e268e"
      ],
      [
        "MCP — Progressive Disclosure meeting notes",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/discussions/3375"
      ],
      [
        "goose — Bind subagents to parent hooks, mode and approvals",
        "https://github.com/aaif-goose/goose/commit/6ead9cb60161cb5d436b6d8463e8266681166e7b"
      ],
      [
        "goose — Surface provider request IDs",
        "https://github.com/aaif-goose/goose/commit/4376f40526be2b113826dcc4b21f9402be9923c0"
      ],
      [
        "goose releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "agentgateway — OIDC permissive mode",
        "https://github.com/agentgateway/agentgateway/commit/f02845731ab0c037781e11358824e51d9e5c34f0"
      ],
      [
        "agentgateway — Correct AgentgatewayModel wildcard precedence",
        "https://github.com/agentgateway/agentgateway/commit/3b37c922a9664a956ea5668e6f4e098b024bdf6c"
      ],
      [
        "agentgateway releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "Agent Router — Upgrade to Go 1.27.2",
        "https://github.com/theagentrouter/agent-router/commit/85c2d242670b2bdfb83828fa8532188fdd745e7b"
      ],
      [
        "Agent Router releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "A2A releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "AAIF Working Groups calendar",
        "https://aaif.io/working-groups/calendar"
      ]
    ]
  },
  {
    "date": "2026-10-13",
    "level": "HIGH",
    "tags": [
      "Security",
      "Operations",
      "MCP",
      "A2A"
    ],
    "title": "Agent実行をtraceし、秘密・memory・quotaを境界内に戻す",
    "summary": "gooseがACPからMCPまでtraceを接続。Gateway群ではsecret、buffer、quota会計の境界を修正した。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>本日の差分は、Agent実行を「追えること」と、失敗時の影響を「境界内へ閉じ込めること」が同時に進んだ点にある。</strong>goose mainではACP promptで受けたW3C <code>traceparent</code>／<code>tracestate</code>をMCP Tool callまで伝播する変更が入り、利用者要求から推論、Tool実行までを一つのdistributed traceとして関連付けられるようになった。</p><p>一方、agentgatewayではdatabase URLのlog出力を全面redactし、stream中のreasoningやTool arguments、namespace展開、guardrail記録へbuffer上限を適用した。Agent Routerではtoken quotaのrequest-time checkが既定値の1 tokenを余分に消費していた問題を修正した。いずれもmainへmergeされた実装差分であり、正式releaseへの収録は未確認である。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>gooseのend-to-end trace：</strong>ACP promptから取り込んだW3C trace contextを、goose内部のspanだけでなくMCP request metadataへ渡す。これによりACP client、goose、MCP Serverが同じtrace treeへ接続できる。Prometheus／Alertmanager MCPのPoCでは、alert受信からTool call、結果の要約までを同一trace IDで追跡し、どの段階で遅延・失敗・再試行が発生したかを分離できる。</p><p><strong>agentgatewayのcredential保護：</strong>request-log databaseの接続URLがinfo levelのconfig logへそのままserializeされ、userinfoやquery parameterに含まれるpasswordが露出し得た。修正はURL全体をredactする。過去logからsecretが消えるわけではないため、該当構成ではlog保管先、転送先、backupを確認し、必要ならcredential rotationまで行う必要がある。</p><p><strong>resource exhaustion対策：</strong>streaming Tool argumentsの不要な全量保持、Bedrock redacted reasoningの無制限buffer、namespace Tool説明の展開増幅、realtime guardrail eventごとのlog entry蓄積が抑制された。単一の巨大requestだけでなく、小さな入力が変換処理で大きく膨らむ経路も対象である。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>goose — HIGH：</strong>ACPからMCP Tool callへW3C trace contextを伝播。別修正で、Tool approval待ちのturnに追加推論やsteeringを走らせないようにした。未承認Toolが残る間にconversationが進み、承認対象と実行contextがずれる競合を防ぐ。正式最新版はv1.54.0で、両修正はrelease未収録。</li><li><strong>agentgateway — HIGH：</strong>database URLをconfig serialization時にredact。複数のstream／conversion経路へbuffer limitを適用し、namespace説明はrequestあたり8 MiB超で<code>RequestTooLarge</code>にする。token推定も改善され、全model平均errorを36%から10%へ縮小したと報告されている。UIにはkey rotation時の新key自動生成も追加。正式最新版はv1.6.0。</li><li><strong>Agent Router — HIGH：</strong>QuotaPolicyのrequest-time checkへ<code>hits_addend=0</code>を明示。従来は省略時の既定値1とresponse完了時の実token数が両方加算され、28 tokenのrequestが29 tokenとして控除されていた。正式最新版v1.2.0には未収録。</li><li><strong>MCP — MEDIUM：</strong>TypeScript quickstartを<code>serveStdio(createServer)</code>へ変更。従来例は2025-era initializeだけを処理し、2026-07-28 clientとのversion negotiationに失敗し得た。仕様変更ではなく、公式sampleを現行仕様へ合わせる修正。正式仕様は2026-07-28。</li><li><strong>A2A — LOW：</strong>署名前canonicalization例を、有効なAgent Cardへ修正。required field不足や空のrequired arrayを解消したが、canonicalization rule本文は変更していない。正式最新版はv1.0.1。</li><li><strong>AGENTS.md：</strong>新規commitなし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>MCP、A2Aともに本日の変更は、規範的なversion更新ではなく、公式documentation／exampleを既存仕様と一致させる修正である。sample codeやcanonicalization例は実装者がコピーするため、非規範的であってもinteroperabilityへ直接影響する。ただしexample修正を新しいprotocol要件として扱ってはいけない。</p><p>AAIF Technical Committee、Working Groups、新規project proposal、加入・卒業project、認定制度に関する新しい正式決定は確認できなかった。昨日扱ったMCP Governance WG charterの最終承認日も引き続きTBDである。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>共通する設計原則は、<strong>context propagationとbounded execution</strong>である。Trace contextはservice境界を越えて保持する一方、credential、memory、quota、approval stateは境界を越えて無制限に広げない。</p><p>Observabilityを追加するだけでは不十分で、traceやconfig log自体がsecretを漏らさないことが必要になる。またtoken推定の誤差は単なるdashboard品質ではなく、quota enforcement、chargeback、model routingの判断を変える。推定値、provider実測値、最終請求値を別metricとして保存し、混同しない構成が望ましい。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ol><li>ACP clientから<code>traceparent</code>を付与し、goose spanとMCP Server側spanが同じtraceへ接続されることを確認する。</li><li>Traceにはsession ID、Tool名、approval result、retry count、error classを載せるが、prompt本文、credential、Tool resultの機密値は既定で載せない。</li><li>agentgatewayのconfig log、集中log、backupからdatabase URL露出を検索し、passwordを含んでいた場合はrotationとaccess reviewを実施する。</li><li>巨大Tool arguments、reasoning stream、namespace Tool群を使った負荷試験で、上限超過が明示errorとなりmemoryが継続増加しないことを確認する。</li><li>QuotaPolicy testでは<code>request-time=0</code>、<code>stream-done=actual tokens</code>をtraceまたはRLS metadataで確認し、1 requestあたりの差分を集計する。</li><li>Tool approval待ちにsteeringや追加promptを送り、承認完了前に次の推論・Tool dispatchが始まらないことを回帰試験する。</li><li>MCP quickstart由来Serverをlegacy／modern双方のInspectorで接続し、version negotiationとTool一覧を確認する。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>gooseのtrace propagationとapproval競合修正を含む次期release</li><li>Trace contextにtenant／session境界を越える情報が混入しないか</li><li>agentgatewayのsecret redaction、buffer limit、token推定改善を含むv1.6.x</li><li>過去logへdatabase credentialが記録された環境向けadvisoryの有無</li><li>Agent Router v1.2.xへのquota二重消費修正収録</li><li>Token推定値とprovider実測値を使うquota／chargebackの整合性</li><li>MCP sample、A2A canonicalization exampleをSDK test／conformanceへ反映する動き</li><li>AGENTS.md、AAIF TC／WG、新規projectの正式更新</li></ul>"
      }
    ],
    "sources": [
      [
        "goose — Propagate W3C trace context from ACP prompts to MCP tool calls",
        "https://github.com/aaif-goose/goose/commit/1c3ac1ba1980426a2aad610aa01a9fe9a4e19aed"
      ],
      [
        "goose — Do not infer or steer while Tool approval is pending",
        "https://github.com/aaif-goose/goose/commit/29a1f73cdd974bd9d435c64d4c21eb9d7beaaf3f"
      ],
      [
        "agentgateway — Redact database URL in config logs",
        "https://github.com/agentgateway/agentgateway/commit/fec2a0cef0ac86e92bceaa55aca6db9f4c17d393"
      ],
      [
        "agentgateway — Respect buffer limits on LLM paths",
        "https://github.com/agentgateway/agentgateway/commit/781efcb0ed9915deb11673e089b614f0bc6e5d46"
      ],
      [
        "agentgateway — Better token counting",
        "https://github.com/agentgateway/agentgateway/commit/c5206d3899dea06a3432b17c782510cf0af1a998"
      ],
      [
        "agentgateway — Auto-generate key on replacement",
        "https://github.com/agentgateway/agentgateway/commit/461e4f9712b8d914043044bf1d68a98b60aa4578"
      ],
      [
        "Agent Router — Avoid charging request-time quota hit",
        "https://github.com/theagentrouter/agent-router/commit/81c3ccc41ada54fc8700b0f39ae864618abd47eb"
      ],
      [
        "MCP — Serve TypeScript quickstart with serveStdio",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/3778656b2e0ba6725035e816fe3085374cbaa736"
      ],
      [
        "A2A — Fix canonicalization example Agent Card",
        "https://github.com/a2aproject/A2A/commit/7c861a597b93208de3c19357cc0d66b9f6250e9b"
      ],
      [
        "goose releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "agentgateway releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "Agent Router releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "MCP specification releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ],
      [
        "A2A releases",
        "https://github.com/a2aproject/A2A/releases"
      ]
    ]
  },
  {
    "date": "2026-10-12",
    "level": "MEDIUM",
    "tags": [
      "MCP",
      "Operations",
      "Security"
    ],
    "title": "MCP Governance WGを公開、gooseにAIgateway接続",
    "summary": "MCPの意思決定記録を担うWG charterがmainへ統合。gooseには外部model gateway接続が追加された。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>本日の主要差分は、protocol機能ではなく「誰が、何を、どの手続きで決めたか」を残すためのgovernance基盤である。</strong>MCP repositoryのmainへGovernance Working Group charterが統合され、governance文書、decision record、Code of Conduct本文、community values、contributor cultureを継続的に扱う窓口が明文化された。</p><p>同時にgoose mainへ、外部のOpenAI互換model gatewayであるAIgatewayを宣言的providerとして選択する定義が追加された。これはAAIFの<strong>agentgateway</strong>や<strong>Agent Router</strong>とは別サービスであり、名前が似ていても同一componentとして扱ってはいけない。MCPの新仕様、security advisory、主要projectの新しい正式releaseは確認されていない。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>MCP Governance Working Group charter：</strong>WGの対象は、<code>docs/community/</code>配下のgovernance文書、意思決定の定義・批准者・記録場所、Code of Conduct本文、community values、contributor ladderを支える文化である。軽微なeditorial変更はWG側で扱える一方、意味を変える変更、新しいgovernance policy、Code of Conduct本文、contributor ladderの構造変更にはWG consensusとCore Maintainer approvalが必要とされる。</p><p>重要な境界も明記された。protocol specificationの作成、maintainer選任、個別のCode of Conduct事件処理、SDK固有governance、対人紛争の解決は対象外である。つまりこのWGはprotocolを直接決める組織ではなく、<strong>決定手続きと記録の品質を整える組織</strong>である。</p><p><strong>確認上の留保：</strong>charterはmainの公式docsへmergeされ、WG一覧にも追加された。ただし文書末尾のchangelogは「charter approved by Core Maintainers」をTBDのまま残している。したがって、本稿では「charterが公開・統合された」と確認し、最終批准日が確定したとは断定しない。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>MCP — MEDIUM：</strong>Governance WG charterをmainへ統合。月次60分のworking session、3回連続で参加者・agendaがない場合のcadence見直し、decision-recording conventionなどのdeliverableが示された。別commitでClaude DesktopのLinux対応を各versionの接続・debug文書へ反映したが、wire protocolやsecurity要件の変更ではない。正式仕様は引き続き<code>2026-07-28</code>。</li><li><strong>goose — MEDIUM：</strong><code>aigateway</code> declarative providerをmainへ追加。OpenAI engine、<code>AIGATEWAY_API_KEY</code>、<code>https://api.aigateway.sh/v1/chat/completions</code>、dynamic model catalog、streaming対応を定義する。正式最新版はv1.54.0で、このprovider追加はまだrelease未収録。</li><li><strong>agentgateway：</strong>前回確認したOSS scanner用Dockerfile以後の新規commitなし。正式最新版はv1.6.0。</li><li><strong>Agent Router：</strong>新規commit・patch releaseなし。正式最新版はv1.2.0。QuotaPolicy live-update、InferencePool filter重複などの修正はmain上に留まる。</li><li><strong>A2A：</strong>新規commit・releaseなし。正式最新版はv1.0.1。</li><li><strong>AGENTS.md：</strong>新規commitなし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>Governance WGの設計は、会議を増やすことより、<strong>decision provenance</strong>を揃える点に価値がある。何がproject decisionで、誰がratifyし、meeting notes・GitHub Discussions・SEPのどこへ残すかを標準化すれば、実装者はblogや会議発言を正式仕様と誤認しにくくなる。</p><p>計画上のdeliverableにはdecision-recording convention、community values、Code of Conduct reporting path、onboarding／mentorship文書が含まれる。ただしtargetは将来日付であり、現時点で成果物が完成したことを意味しない。AAIF全体のTechnical Committee、新規project proposal、加入・卒業project、認定制度については新しい正式決定を確認できなかった。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>本日の二つの差分は、control planeの<strong>identityとprovenance</strong>へ収束する。governanceでは「誰が承認した文書か」を、model routingでは「どのgateway、catalog、model、credentialを使ったか」を識別する必要がある。</p><p><code>AIgateway</code>、<code>agentgateway</code>、<code>Agent Router</code>のように名称が近いcomponentを、表示名だけでdashboardやrunbookへ集約すると誤配線を招く。運用inventoryでは少なくともproject ID、repository、endpoint owner、artifact version、credential issuerを別fieldで保持し、human-readable labelから分離する。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ol><li>governance判断を取り込む際は、source URL、status、ratifier、approval date、対象version、supersedesを記録する。merge済み文書でもTBD fieldがあれば未確定として扱う。</li><li>gooseのAIgateway providerを試す場合、AAIF agentgateway／Agent Routerとは別のexternal upstreamとしてasset inventoryへ登録する。</li><li><code>AIGATEWAY_API_KEY</code>をgoose process全体の共通環境変数として配布せず、workspace・tenant・sessionの境界に合わせて最小scope化する。</li><li>dynamic model catalogの取得結果、model ID、価格metadata、context limitを実行時snapshotとして保存し、catalog更新によるdriftを検出する。</li><li>provider切替試験では同一promptを固定し、latency、TTFT、token、error分類、Tool-call互換性、data residencyを比較する。</li><li>正式tagとmainを別laneに保ち、AIgateway providerの検証結果をv1.54.0へ誤って帰属させない。</li><li>MCP governance文書はprotocol conformance testと別のchange-control対象にし、批准済み決定だけをpolicyへ反映する。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Governance WG charterのCore Maintainer approval日とchangelog更新</li><li>decision-recording convention、meeting notes、GitHub Discussions categoryの公開</li><li>gooseのAIgateway providerを含む次期正式releaseとcredential／catalog運用issue</li><li>類似名称のgateway間でのtelemetry・inventory識別方法</li><li>MCP次期仕様、SEP Final、SDK／conformance更新</li><li>Agent Router v1.2.x、agentgateway v1.6.xへのmain修正収録</li><li>A2A、AGENTS.md、AAIF Technical Committee／Working Groupsの正式artifact</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP — Governance Working Group charter commit",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/1e837b3efc1ebba4b60881759ea6b2fb644bcaca"
      ],
      [
        "MCP — Merge Governance Working Group charter",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/4a04acdb151b8d3c6963fa566d9435cdfdc7bd43"
      ],
      [
        "MCP — Linux support documentation update",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/1f520964b295d58494d944f2aea8a5ab51c79f77"
      ],
      [
        "MCP specification releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ],
      [
        "goose — Add AIgateway declarative provider",
        "https://github.com/aaif-goose/goose/commit/a7010404b10896880dfb16c4dc10c1c48498428a"
      ],
      [
        "goose releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "agentgateway releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "Agent Router releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "A2A releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "AAIF official site",
        "https://aaif.io/"
      ]
    ]
  },
  {
    "date": "2026-10-11",
    "level": "LOW",
    "tags": [
      "Operations",
      "Security"
    ],
    "title": "大きな変更なし、正式版とmainの境界を固定する",
    "summary": "runtime変更は確認されず。release基準線と未収録修正を分けて記録する。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>前回レポート以降、AAIFと主要6 projectに、正式仕様、runtime、security advisory、project加入・卒業へ該当する新しい重要変更は確認できなかった。</strong>週末の観測窓で確認できた新規commitは、agentgatewayへOSS scanner用Dockerfileを追加するbuild／security tooling差分だけである。scannerがCIやrelease gateへ組み込まれたこと、検出結果が公開されたこと、production data planeが変わったことは確認できない。</p><p>変更が少ない日は、main branchのcommit数をニュースとして膨らませず、productionで採用可能な正式artifactと、次期release候補の修正を分けて記録する。現在の正式基準線はMCP <code>2026-07-28</code>、A2A v1.0.1、goose v1.54.0、agentgateway v1.6.0、Agent Router v1.2.0である。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>本日は重要ニュースなし。</strong>MCPの新しいspecification release／SEP Final、A2A protocol release、gooseのv1.54.0後のrelease、agentgateway v1.6.x、Agent Router v1.2.xは確認できなかった。AAIF Technical CommitteeまたはWorking Groupによる採択済みartifactも新たに確認できていない。</p><p>昨日までに確認したAgent RouterのInferencePool filter重複修正とQuotaPolicy live-update修正、agentgatewayのcredential非転送・MCPInfo cache・xDS ordering修正は、依然として正式最新版より後のmain差分である。修正commitが存在しても、tagged imageやHelm chartへ含まれるまではproduction upgradeの根拠にしない。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>agentgateway：</strong>Anthropicの<code>oss-scanner</code>をbuildするDockerfileが追加された。現時点で確認できるのはscanner imageを作るための資材追加までで、CI必須化、scan policy、結果の公開、v1.6.0 artifactへの反映ではない。正式最新版はv1.6.0。</li><li><strong>Agent Router：</strong>新規commit・patch releaseなし。正式最新版はv1.2.0。QuotaPolicy変更のlive反映、InferencePool filter deduplication、Gemini 3 Proのreasoning修正などはmain上に留まる。</li><li><strong>goose：</strong>新規commit・releaseなし。正式最新版はv1.54.0。release後のsession lease、lazy extension start、225k token compaction上限は次期release候補として分離して追跡する。</li><li><strong>MCP：</strong>新規commit・releaseなし。正式仕様は2026-07-28。Inspector security文書とServer Cards SEP-2127 Final以後の新しい規範的変更は確認できなかった。</li><li><strong>A2A：</strong>新規commit・releaseなし。正式最新版はv1.0.1。</li><li><strong>AGENTS.md：</strong>新規commitなし。Technical Charter追加以後の実質的な変更は確認できなかった。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIFのproject一覧はMCP、AGENTS.md、goose、agentgateway、A2A、Agent Routerの6件を維持している。Technical Committee、Working Groups、project proposal、新規加入・卒業、認定制度に関する新しい正式決定は確認できなかった。</p><p><strong>事実と推論の分離：</strong>repositoryへsecurity scanner用Dockerfileが入ったことは事実だが、foundation全体のsecurity policy変更や、SBOM／provenance要件の標準化を意味しない。今後workflow、branch protection、release attestation、公開scan reportまで揃った場合に、初めてsupply-chain governanceの変更として評価する。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>本日の差分が小さいこと自体より、<strong>release planeとdevelopment planeを別のinventoryとして管理する</strong>ことが重要である。mainには運用上重要な修正が複数存在する一方、正式artifactは一日前と変わっていない。脆弱性対応や障害回避でmain commitを先行利用する場合も、任意の最新mainではなく検証済みcommit SHA、build provenance、rollback先を固定する必要がある。</p><p>security scannerについても、導入の有無より、対象artifact、rule version、severity threshold、false-positive処理、例外期限、releaseを止める条件を観測できることが重要になる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ol><li>PoC compatibility matrixをMCP <code>2026-07-28</code>、A2A v1.0.1、goose v1.54.0、agentgateway v1.6.0、Agent Router v1.2.0へ固定する。</li><li>正式tagとmainを別test laneにし、main側はcommit SHAとcontainer digestを必ず保存する。</li><li>Agent Router mainでは、1 requestあたりのEPP call数とQuotaPolicy変更後のdata-plane反映を継続試験する。</li><li>agentgateway mainでは、playground credential非転送、MCPInfo更新、xDS generation安定性をnegative／idempotency testへ追加する。</li><li>goose v1.54.0では、承認時とdispatch時のTool集合、lease ID、schema hashをbaselineとして採取する。</li><li>scannerをrelease gateへ導入する場合、image内tool version、rule set digest、scan対象、例外、結果保存期間を明示する。</li><li>変更がない日も正常系trace、p95、Tool error率、policy decision数を保存し、次のupgrade比較点にする。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>agentgatewayのOSS scannerがCI／release gateへ接続されるか、scan結果やpolicyが公開されるか</li><li>Agent Router v1.2.xへInferencePool、QuotaPolicy、ReferenceGrant関連修正が収録されるか</li><li>agentgateway v1.6.xへcredential非転送、MCPInfo cache、xDS ordering修正が収録されるか</li><li>goose v1.54.0の初期issueと次期release</li><li>MCP次期仕様、SDK、conformance、Server Card実装</li><li>A2A、AGENTS.md、AAIF TC／WGの正式artifact</li></ul>"
      }
    ],
    "sources": [
      [
        "agentgateway — Add dockerfile for oss-scanner",
        "https://github.com/agentgateway/agentgateway/commit/f112c57e16980a1f09b51039e1c4731db3942963"
      ],
      [
        "agentgateway releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "Agent Router releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "goose releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "MCP specification releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ],
      [
        "A2A releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "AAIF official site",
        "https://aaif.io/"
      ]
    ]
  },
  {
    "date": "2026-10-10",
    "level": "HIGH",
    "tags": [
      "Operations",
      "Security",
      "MCP"
    ],
    "title": "goose v1.54.0、Tool選択とpolicy反映を固定する",
    "summary": "実行対象をleaseで固定し、QuotaPolicyの変更を再起動なしでdata planeへ収束させる。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>「設定を受理した」と「その設定で実行された」は別の状態である。</strong>goose v1.54.0が正式公開され、clientが選んだextension集合をsessionの正確な集合として扱い、extension操作をlease経由へ統一する変更がreleaseされた。一方Agent Routerのmainでは、QuotaPolicyを更新してもcontrollerとEnvoyを再起動するまで新しい制限がdata planeへ反映されない不具合が修正された。</p><p>共通する問題は、control planeで選択・更新した内容と、実際の推論・Tool実行・request処理で使われるsnapshotの不一致である。gooseは実行中にTool集合がずれないよう固定し、Agent Routerはpolicy変更をEnvoy Gatewayの再変換へ確実に伝える。Agentic OpsではAPIの更新成功だけでなく、<strong>どのversionのTool／policyが各requestへ適用されたか</strong>を確認する必要がある。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>goose v1.54.0：</strong>10月8日に正式releaseされた。主な運用上の変更は、client extension selectionをsessionの完全な集合として扱うこと、すべてのextension操作をlease経由へ通すこと、推論ごとにextensionを解決して固定すること、subagentをstate machine loopのforegroundで扱うことである。これによりprompt生成時に提示したTool、承認対象、実際のdispatch先が処理途中で食い違う範囲を小さくする。</p><p>releaseにはClaude Sonnet／Haiku 5.5のadaptive thinking、HTML session export、GitHub Copilot tokenの一度だけのrefresh、Bedrock cache token集計、initializeでの実装protocol version明示も含まれる。昨日までmain差分として追跡していたlease関連変更が正式artifactになったため、PoCの検証対象をmainではなくv1.54.0へ固定できる。</p><p><strong>Agent Router：</strong>QuotaPolicyはrate-limit service設定とEnvoy filter／route設定の二つのconfig planeへ影響する。しかし従来はpolicy更新後に再生成されるHTTPRouteが同一内容となり、Envoy Gatewayの再変換が起きなかった。修正は適用対象QuotaPolicy specのhashを生成HTTPRouteのannotationへ記録し、作成・更新・削除でrouteを確実に変化させる。これにより再起動なしで新しいquotaを反映する。削除時のcross-namespace通知と、削除中policyをhash対象から外す処理も含まれる。</p><p>この修正はv1.2.0後のmain差分であり、v1.2.0正式artifactには未収録である。quota引き上げが反映されない可用性問題だけでなく、quota引き下げ・policy削除が反映されないsecurity／cost control問題として扱う必要がある。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>goose — HIGH：</strong>v1.54.0を正式公開。extension selection、per-inference lease、state machineへのsubagent統合が中心。release後のmainでは、session選択をleaseし、extensionを初回利用時に起動する変更、auto-compactionを既定225k tokenで上限化する変更が続いている。</li><li><strong>Agent Router — HIGH：</strong>QuotaPolicyのlive update／deleteをHTTPRouteのpolicy hashでdata planeへ伝播。週・月・年のquota windowも追加されたが、<code>1w</code>、<code>1mo</code>、<code>1y</code>はEnvoy Rate Limit Serviceの固定unitであり、請求月のcalendar境界を表すものではない。Gemini 3 Proで<code>reasoning_effort: high</code>を受理する修正も入った。正式最新版はv1.2.0のまま。</li><li><strong>agentgateway — HIGH：</strong>MCP／LLM playgroundへlogin sessionのcookieやBasic認証情報を暗黙転送しないよう修正。変換後に更新されたMCPInfoへ古いcacheを使わない修正、OIDCでdirect bearer tokenを利用する経路、refresh token flowをcacheしない指示も追加された。controller statusの並び順とxDS policy順を安定させ、内容が同じなのにresourceVersionやconfig generationが変化して不要な再接続を招く挙動も抑制した。正式最新版はv1.6.0。</li><li><strong>MCP：</strong>前回のInspector security／<code>mcpdo</code>文書以降、新しいcore specification、SEP Final、正式releaseは確認できなかった。正式仕様は2026-07-28。</li><li><strong>A2A：</strong>新規commit・releaseなし。正式最新版はv1.0.1。</li><li><strong>AGENTS.md：</strong>新規commitなし。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIF Technical Committee、Working Groups、project proposal、新規加入・卒業projectについて、新しい公開決定は確認できなかった。公式project構成もMCP、AGENTS.md、goose、agentgateway、A2A、Agent Routerの6件から変わっていない。</p><p>goose v1.54.0はAAIF移管後のrepositoryから配布された正式releaseである。一方、Agent Routerとagentgatewayの本日扱う修正はmainへmergeされた実装差分であり、release済み仕様とは区別する。Working Groupの会合、blog、main commit、tagged releaseを同じ成熟度として扱わず、production採用条件にはtag、artifact digest、release note、rollback手順を要求する。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>注目点は<strong>configuration convergenceとexecution snapshot</strong>である。宣言型systemでは、desired stateを保存できてもdata planeが同じstateへ収束したとは限らない。逆に動的なTool catalogでは、最新状態を常に参照するとprompt、承認、dispatchの間で対象が変わる。</p><p>必要なのは、変更前後の役割を分けることだ。policyは更新後に全対象へ収束させ、個々の実行は開始時点のsnapshotへ固定する。各requestへ<code>policy hash</code>、<code>tool set hash</code>、<code>lease ID</code>、<code>config generation</code>を付ければ、「新設定が届いていない」のか「実行途中で設定が変わった」のかをtraceから区別できる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ol><li>QuotaPolicyの値を変更し、controller／Envoyを再起動せずにrate-limit挙動とxDS configが変わることを確認する。Kubernetes API上のgenerationだけで合格にしない。</li><li>quotaの作成・引き下げ・引き上げ・削除を別testにし、cross-namespace routeでもpolicy削除後に制限が残留しないことを確認する。</li><li>HTTPRouteの<code>quota-policy-hash</code>、Envoy config generation、実requestへ適用されたlimitを同じ時系列へ記録する。</li><li>goose v1.54.0でsession開始後にextension設定を変更し、既存sessionのTool集合がleaseどおり固定され、新sessionだけが新しい集合を使うか検証する。</li><li>Tool承認画面に表示したname／schemaのhashとdispatch時のhashを比較し、TOCTOUを検出する。</li><li>agentgateway playgroundからMCP／LLM backendへcookie、Authorization、Basic認証が暗黙転送されないことをnegative testする。</li><li>同一policyを繰り返しreconcileしてもxDS generationとconnection churnが増えないことを監視する。</li><li>月次quotaを費用管理へ使う場合、<code>1mo</code>のwindow開始点とreset semanticsを確認し、calendar請求月と同一だと仮定しない。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Agent RouterのQuotaPolicy live-update修正と昨日のInferencePool filter重複修正を含むv1.2.x patch release</li><li>policy hashをstatus、metric、traceへ公開する仕組み</li><li>goose v1.54.0のextension lease、subagent state machine、session exportに関するupgrade issue</li><li>goose mainの225k token compaction上限とlazy extension startを含む次期release</li><li>agentgatewayのcredential非転送、MCPInfo cache、stable xDS orderingを含むv1.6.x</li><li>MCP、A2A、AGENTS.md、AAIF TC／WGの新しい正式artifact</li></ul>"
      }
    ],
    "sources": [
      [
        "goose v1.54.0 release",
        "https://github.com/aaif-goose/goose/releases/tag/v1.54.0"
      ],
      [
        "goose — session selection lease and lazy extension start",
        "https://github.com/aaif-goose/goose/commit/903743ee066bc4d38892f6d617e18015805b0f9f"
      ],
      [
        "goose — cap auto-compaction at 225k tokens",
        "https://github.com/aaif-goose/goose/commit/cd1da62ac539451948cb38d9e4f245ddd03a3a50"
      ],
      [
        "Agent Router — apply QuotaPolicy changes without restart",
        "https://github.com/theagentrouter/agent-router/commit/ffdb12eade70a84d5839b5b2e13ff76c8782140c"
      ],
      [
        "Agent Router — weekly, monthly and yearly quota windows",
        "https://github.com/theagentrouter/agent-router/commit/0569b7e733fcbb601c9eaa84e115957329a3933a"
      ],
      [
        "agentgateway — avoid implicit credentials in playground",
        "https://github.com/agentgateway/agentgateway/commit/b4bb0e8925fe763349303adeb2eb5148a4ba4c5d"
      ],
      [
        "agentgateway — avoid stale cached MCPInfo",
        "https://github.com/agentgateway/agentgateway/commit/e60d2230a43a197930e4836aaf75102a14efc9ee"
      ],
      [
        "agentgateway — stable controller status ordering",
        "https://github.com/agentgateway/agentgateway/commit/31c124b3af7c7065966cc19cacd14dda03c2272a"
      ],
      [
        "agentgateway — stable xDS policy ordering",
        "https://github.com/agentgateway/agentgateway/commit/bc5b1ce74edb631fc169baebcbc5a76c0fee8394"
      ]
    ]
  },
  {
    "date": "2026-10-09",
    "level": "HIGH",
    "tags": [
      "Operations",
      "Security",
      "MCP"
    ],
    "title": "1 requestが16回scheduleされた、InferencePool filter重複",
    "summary": "Agent RouterのEPP負荷増幅とscheduler状態破壊を修正。route matchと実行filterを分離する。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>設定上のroute match数が、実行時のpolicy・scheduler呼び出し回数へ漏れ出してはいけない。</strong>Agent Routerでは、同じInferencePoolを参照するroute matchごとに同名のexternal processing filterを追加し、1件のclient requestに対してEPP（Endpoint Picker）を繰り返し呼ぶ不具合が修正された。報告された再現環境では、2個のInferencePoolに各16個のmatchを設定すると、listener chainへ32個のfilterが入り、1 requestが同じEPPを16回通過した。</p><p>これは単なるCPUやlatencyの増加ではない。各passがscheduler状態を更新するため、no-hit LRUのようなstateful pluginでは1 requestを16件の需要として数え、cold requestの分散やprefix-cache affinityの会計まで崩れる。修正は2026年10月8日のmain branchに入り、10月7日公開のv1.2.0 tagより後である。したがって、現時点では<strong>修正済みmainと正式releaseを区別し、v1.2.0利用者は自環境で再現テストを行い、patch releaseの包含を確認する</strong>のが安全である。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>事実：</strong>原因は、生成済みlistener filterとの重複だけを確認し、同じ変換処理の途中で追加予定になったfilterを局所的に記録していなかったことにある。複数のHTTPRoute matchが同一InferencePoolを指すと、namespace/nameが同じpoolでもfilterが積み重なった。修正はpoolのnamespace/name単位でdeduplicateし、1 listener・1 poolにつきexternal processing filterを1個だけ生成する。</p><p>修正PRの検証では、EPPへの呼び出しが16回から1回へ減り、cold promptのendpoint分散が回復しつつ、cache affinityも維持された。運用上の重要点は「最終応答が200なら正常」と判定できないことだ。重複passがすべて成功すれば外形監視は通る一方、内部ではlatency、EPP load、scheduler stateが悪化する。release upgrade testには、status codeだけでなく<strong>1 client requestあたりのEPP stream数、policy評価回数、scheduler mutation回数</strong>を含める必要がある。</p><p><strong>分析：</strong>route ruleを宣言面、ext_procを実行面と捉えると、今回の教訓は「宣言の多重度を実行の多重度へ暗黙に写像しない」である。Gateway APIを生成するcontrollerでは、xDS出力の構造テストと実際のcall-count testを対にするべきだ。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<ul><li><strong>Agent Router：</strong>InferencePool filter重複を修正。v1.2.0後のmain差分であり、正式なv1.2.x patch releaseへの収録は未確認。影響判定は、同じpoolを複数matchから参照するroute構成で行う。</li><li><strong>agentgateway：</strong>SubstrateのResumeActorにoutbound gRPC spanと<code>traceparent</code>伝播を追加した。さらにext_procのlocal接続失敗・timeout・有効backendなしを<code>UNKNOWN</code>ではなく<code>UNAVAILABLE</code>として扱い、誤った403/500ではなく503、park中のretry枯渇では504へ写像する修正が入った。Detect/Passthrough providerで<code>/v1/v1/...</code>となるpath joinも修正された。いずれもv1.6.0後のmain差分で、次のrelease包含は未確認。</li><li><strong>MCP：</strong>core specificationの新版は確認できず、現行は2026-07-28。Inspector文書にsecurity pageと実験的な<code>mcpdo</code> clientが追加された。OAuth token、client secret、stdioの環境変数はOS keychainを優先するが、headless Linux、SSH、container等でkeychainが使えない場合は<code>~/.mcp-inspector/secrets.json</code>へfallbackし、鍵を指定しなければ平文になる。この実装条件をdeployment checklistへ明記すべきである。</li><li><strong>goose：</strong>legacy agent loopを削除し、state machineを唯一のloopへ移すmain差分が入った。空応答retryやfallback markerの処理も同じ経路へ集約される。Claude Sonnet/Haiku 5.5向けadaptive thinkingも追加されたが、最新の正式releaseは引き続きv1.53.0である。</li><li><strong>A2A：</strong>v1.0.1以降の新release・重要仕様変更は確認できなかった。</li><li><strong>AGENTS.md：</strong>前回以降の実質的な更新は確認できなかった。</li></ul>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIFは10月8日付で「The Agent Gets a Body」を公開した。physical agentでは「tool callが200を返した」だけでは不十分で、どのdeviceへ、commandが届いたか、実世界で何が起きたかまで確かめる必要があると論じる。Device Connectによるcapability advertisementとnetwork RPC、browser・CLI・MCPから同じprimitiveを扱うPorthole、offline edgeでのidentityとobservabilityが紹介された。</p><p><strong>事実と位置づけ：</strong>これはAAIFの公式blogで示された設計論であり、MCP/A2Aの規範的仕様変更やTechnical Committeeの採択決定ではない。10月8日にはObservability/Tracing、Identity/Trust関連の会合日程もあるが、公開された採択文書を確認できないため、meeting開催を標準化決定として扱わない。新規project加入・卒業、project proposalの承認、既存6 projectの構成変更も確認できなかった。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>今日の差分は、agentic systemの信頼性が「成功応答」から<strong>実行回数と状態遷移の整合性</strong>へ移っていることを示す。Agent Routerの重複scheduler pass、agentgatewayのtrace伝播とgRPC status修正、AAIFのphysical-agent論は同じ方向を指す。intention、dispatch、policy/schedule、deviceまたはtoolでのexecution、確認されたoutcomeを別々に観測し、1 requestから何回の副作用が生じたかを追跡する必要がある。</p><p>特にretry、fail-open、park/resume、route fan-outが共存する環境では、at-least-once deliveryと意図しない重複実行を区別できなければならない。request IDだけでなく、attempt ID、policy evaluation ID、scheduler decision ID、tool/device operation IDをtrace上で関係づける設計が重要になる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<ol><li>同一InferencePoolを複数path/header matchから参照するHTTPRouteをfixture化し、生成listener内のext_proc filterがpoolごとに1個であることをassertする。</li><li><code>EPP calls / external client requests</code>をrateまたはtrace metricで可視化し、通常経路で1を超えたらalertする。retryが正当な場合はattempt属性で分離する。</li><li>cold promptのendpoint分散、prefix-cache hit、LRU state更新数をupgrade前後で比較する。p95 latencyだけではscheduler stateの破壊を見逃す。</li><li>xDS config dumpを保存し、同名filterや同一clusterへの重複calloutをrelease差分として検査する。</li><li>agentgatewayではconnection failureを503、park中retry枯渇を504としてSLOとretry policyへ反映し、ResumeActorを跨いでtraceが連続するかを確認する。</li><li>MCP Inspectorをheadless/containerで使う場合、keychain利用可否を起動時に検査し、memory-only、暗号化済みfile、短命credentialのいずれかを選ぶ。fallback fileの権限だけでsecret-at-restを満たしたと誤認しない。</li></ol>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Agent Router v1.2.x patchにInferencePool deduplication修正が含まれるか、release noteとtag commitを照合する。</li><li>複数route match・複数pool・複数listenerを組み合わせたconformance/load testが追加されるか。</li><li>agentgateway次期releaseにResumeActor trace、ext_proc status、provider path join修正が収録されるか。</li><li>MCP Inspectorがheadless環境のsecret fallbackをUIや起動logで明示し、memory-only/encryption設定を安定化するか。</li><li>goose v1.54系releaseでstate machine一本化後のempty response、tool retry、resume挙動がどう記載されるか。</li><li>AAIFのphysical agent議論がObservability/TraceabilityまたはIdentity/Trust WGの公開artifactへ発展するか。</li></ul>"
      }
    ],
    "sources": [
      [
        "Agent Router — fix: add one InferencePool ext proc filter per pool, not per route match",
        "https://github.com/theagentrouter/agent-router/commit/31ee356f6dc02a83a2630e774064f31284fef509"
      ],
      [
        "agentgateway — Fix Substrate resume trace propagation",
        "https://github.com/agentgateway/agentgateway/commit/73b52e38244eda5dd10edd71f49b048caa6a978e"
      ],
      [
        "agentgateway — ext_proc local gRPC errors preserve gRPC status",
        "https://github.com/agentgateway/agentgateway/commit/0c62b5a3afb8a8a50aad5b33b8485d8427b5651d"
      ],
      [
        "agentgateway — Fix Detect/Passthrough provider path joining",
        "https://github.com/agentgateway/agentgateway/commit/2eaccafc467abb32d4b5a13f271de8e73cada71e"
      ],
      [
        "MCP — Inspector security documentation and mcpdo client",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/c518f7a927cff918bce35d3522fcdb046d264d7c"
      ],
      [
        "goose — Delete legacy agent loop",
        "https://github.com/block/goose/commit/3b094d7afe681f78db63f3ce0b95d5124fc3341c"
      ],
      [
        "goose — Adaptive thinking for Claude Sonnet/Haiku 5.5",
        "https://github.com/block/goose/commit/a4189ec8c7c09a66ce300c8aca528385bdc13ff0"
      ],
      [
        "AAIF — The Agent Gets a Body",
        "https://aaif.io/blog/the-agent-gets-a-body"
      ],
      [
        "AAIF — Stateless MCP changes your security model",
        "https://aaif.io/blog/stateless-mcp-changes-your-security-model-how-to-harden-your-mcp-servers"
      ]
    ]
  },
  {
    "date": "2026-10-08",
    "level": "HIGH",
    "tags": [
      "MCP",
      "Security",
      "Operations"
    ],
    "title": "Agent Router v1.2.0、MCP認証境界を強化",
    "summary": "正式releaseのbreaking changeを、session・issuer・policy・cross-namespaceの観点で整理する。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>Agent Router v1.2.0が正式公開された。</strong>旧称Envoy AI Gatewayから改称後、初の正式releaseである。project名とrepositoryは変わったが、<code>aigateway.envoyproxy.io</code> API group、CRD、Helm chart、container image、<code>aigw</code> CLIは維持されるため、rename自体によるmanifest移行は不要である。</p><p>一方で、MCPの認証とsession境界にはupgrade時の挙動変更がある。既知の固定session暗号化seedを廃止し、installごとのrandom seedをSecretへ保存する。OAuth tokenの<code>iss</code>は設定したissuerと完全一致が必要になり、JWT claimをCELで参照するrouteには検証済みJWTを作る<code>securityPolicy.oauth</code>が必須になった。新機能よりも、これらのbreaking changeを事前検証することが本日の重要signalである。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>Agent Router v1.2.0 — 10月7日正式公開</strong><br>MCP Gatewayには、Tool／Prompt名のprefixを外す<code>prefixMode: Never</code>、利用者が渡したupstream credentialを優先する<code>injectionPolicy: IfNotPresent</code>、Gateway／Listener policyをMCPRoute側へmergeする<code>mergeType</code>、独自pathのOAuth metadata URLが追加された。</p><p><strong>安全側の制約：</strong><code>prefixMode: Never</code>では公開Toolを<code>toolSelector.include</code>へ明示し、複数backendで同名Toolが衝突するとrouteを<code>NotAccepted</code>にする。JWT claim参照はOAuth検証なしでは拒否され、ReferenceGrantは対象object名まで照合する。機能を柔軟にする一方、曖昧な名前・未検証claim・広すぎるnamespace許可を許さない構成である。</p><p><strong>upgrade影響：</strong>新しいrandom session seedへ切り替えると既存MCP sessionは終了し、clientは再初期化が必要になる。旧seedをfallbackに残せば移行中のsessionを維持できるが、公開済みの<code>default-insecure-seed</code>を長期間残すべきではない。GitOpsで<code>helm template</code>を使う場合は、renderごとにseedが変わらないよう<code>existingSecret</code>または明示seedを用意する。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<p><strong>Agent Router — HIGH</strong><br>v1.2.0を正式公開した。MCP initializeではclientとbackendのprotocol versionをnegotiationし、merged list responseへ<code>ttlMs</code>と<code>cacheScope</code>を付ける。ただしstatelessなMCP <code>2026-07-28</code>対応は進行中で、v1.2.0ではまだ有効化されていない。per-backendの<code>gen_ai.*</code> metric、controller cache同期後のReady、AWSOpenAI／TypeSafe backend schemaも追加された。</p><p><strong>agentgateway — HIGH</strong><br>mainで、OAuth Token Exchange／Cross App Accessの設定変換に失敗した場合、壊れた設定を部分的に適用せずdata planeでrequestを拒否するfail-closed修正が入った。またharness由来のsession IDをheuristicで検出し、logとCEL contextへ記録する変更、HTTP/1 connectionをgraceful drainする修正、standalone Helmでsession keyを明示設定する変更もmergeされた。いずれも最新正式版v1.6.0より後のmain上の差分である。</p><p><strong>goose — MEDIUM</strong><br>正式最新版は10月2日公開のv1.53.0である。mainでは、max turnsへ到達しても未完了Toolを先に完了させる修正、session providerをProviderManager経由へ統一する変更が入った。一方、background subagentとorchestratorを削除しDoctorをsession内限定にする変更もmergeされており、v1.54系での機能境界を確認する必要がある。</p><p><strong>MCP — WATCH</strong><br>SEP-2127 Final以後、新しいcore specification releaseはなく、正式版は<code>2026-07-28</code>のままである。</p><p><strong>A2A / AGENTS.md — WATCH</strong><br>A2Aは古いtutorial API名の修正、community PHP SDKとpartner一覧の追加で、protocol変更ではない。AGENTS.mdに新規commitは確認できなかった。</p>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>Agent Router v1.2.0は、AAIF projectとしての新名称で公開された最初のreleaseである。名称とgovernance上の所属を変えながら、既存API groupやartifact名を維持することで、community移管と利用者の互換性を分離している。</p><p>MCP protocol version negotiationとcache hintは実装されたが、MCP <code>2026-07-28</code>完全対応とは明記されていない。release noteも「support is in progress and not yet enabled」としており、version番号や一部fieldの存在だけでconformance済みと判断してはならない。</p><p>AAIF Technical Committee、Working Groups、project proposal、新規加入・卒業projectについて、本日追加の正式決定は確認できなかった。公式project一覧はMCP、goose、AGENTS.md、agentgateway、A2A、Agent Routerの6projectを維持している。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>本日の更新は、<strong>control planeで設定を受理できることと、data planeで安全に実行できることを分けない</strong>方向を示す。Agent Routerは未検証JWT claim、Tool名衝突、未許可cross-namespace参照を設定段階で拒否する。agentgatewayはOAuth設定のtranslation errorをdata planeまで運び、そのrouteのrequestをfail closedにする。</p><p>長寿命sessionでは、identityだけでなく鍵のlifecycleも運用対象になる。固定seedは再接続を減らすが全install共通の攻撃面を作り、無計画なrandom化は全sessionを切断する。安全な既定値、Secretの永続化、rotation window、再初期化手順を一つの設計として扱う必要がある。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>Prometheus／Alertmanager MCPをAgent Router配下へ置くPoCでは、v1.1.0からv1.2.0のcanary upgradeに次を追加する。</p><ul><li>upgrade直後に既存MCP sessionが終了し、clientが再初期化して復旧できることを確認する</li><li>GitOps renderを複数回行ってもsession seed Secretが意図せず変わらない構成にする</li><li>移行用fallback seedには撤去期限を設定し、利用中session数を監視する</li><li>OAuth issuerの末尾slashを含む完全一致、欠損<code>iss</code>、別issuer tokenをnegative testする</li><li><code>auth.jwt</code>を参照するCEL routeがOAuth未設定ならapply時に拒否されることを確認する</li><li>bare Tool名の衝突を作り、routeが<code>NotAccepted</code>となって誤配送しないことを確認する</li><li>Gateway-levelのrate limit／ext-authがMCPRoute policy merge後も維持されるか比較する</li><li>ReferenceGrant削除後、cross-namespace Secretとbackendがdata plane設定から消えることを確認する</li><li>backend別のlatency、TTFT、token metricへ<code>gen_ai_backend</code>が付き、同一modelのprovider比較ができることを確認する</li><li>invalid OAuth設定を投入し、credentialなしでupstreamへ通過せずrequestが拒否されることを確認する</li></ul><div class=\"insight\"><span class=\"dialog-kicker\">OPERATOR NOTE</span><p>v1.2.0はrename releaseではない。session鍵、issuer、JWT policy、ReferenceGrantの境界が変わるsecurity releaseとして、再接続とrollbackを含めて検証する。</p></div>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Agent Router v1.2.0のupgrade issueとpatch release</li><li>MCP <code>2026-07-28</code> stateless対応の正式有効化とconformance結果</li><li>session seed fallbackを安全に撤去するmigration guidance</li><li>bare Tool名と複数backend fan-outのcollision／audit behavior</li><li>agentgatewayのOAuth fail-closed修正を含むv1.6.x release</li><li>agentgatewayのsession ID検出が各harnessで誤結合を起こさないか</li><li>goose v1.54.0の正式releaseとbackground subagent削除のmigration note</li><li>A2A、AGENTS.md、AAIF TC／WGの新しい正式artifact</li></ul>"
      }
    ],
    "sources": [
      [
        "Agent Router v1.2.0 release",
        "https://github.com/theagentrouter/agent-router/releases/tag/v1.2.0"
      ],
      [
        "Agent Router v1.2 release notes",
        "https://theagentrouter.ai/release-notes/v1.2"
      ],
      [
        "agentgateway: fail closed on invalid OAuth xDS configuration",
        "https://github.com/agentgateway/agentgateway/commit/cf61ae8f80caef4f00b4aa16975cedb76abce82e"
      ],
      [
        "agentgateway: detect and report session identifiers",
        "https://github.com/agentgateway/agentgateway/commit/63f23ae53b21dd3f5b116e1e47dae3e92dac2fb8"
      ],
      [
        "agentgateway: gracefully drain HTTP/1 connections",
        "https://github.com/agentgateway/agentgateway/commit/196b269af28b4e3d83b22589f1ecd043e38a0772"
      ],
      [
        "agentgateway: configure standalone session key",
        "https://github.com/agentgateway/agentgateway/commit/a19ed941c4c9c883193c8e87c59b77461e38db5f"
      ],
      [
        "goose v1.53.0 release",
        "https://github.com/aaif-goose/goose/releases/tag/v1.53.0"
      ],
      [
        "goose: finish pending tools before max turns",
        "https://github.com/aaif-goose/goose/commit/968dc4bdb223e65c32670a251c0187576b4e0ae7"
      ],
      [
        "goose: route session providers through ProviderManager",
        "https://github.com/aaif-goose/goose/commit/723a825fb9ff1f744dbed49d4516319e2b4e1c15"
      ],
      [
        "goose: remove background subagents and orchestrator",
        "https://github.com/aaif-goose/goose/commit/8f72d2d3055ba3818b88c259830995004653e39d"
      ],
      [
        "A2A: update streaming tutorial APIs",
        "https://github.com/a2aproject/A2A/commit/12e9d2fbb9badfe98f8ab4f660697870eeb1940b"
      ],
      [
        "MCP official releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ],
      [
        "AAIF official project list",
        "https://aaif.io/projects"
      ],
      [
        "AAIF Technical Committee",
        "https://aaif.io/tc"
      ],
      [
        "AAIF Working Groups",
        "https://aaif.io/working-groups"
      ]
    ]
  },
  {
    "date": "2026-10-07",
    "level": "HIGH",
    "tags": [
      "MCP",
      "Security",
      "Operations"
    ],
    "title": "MCP Server CardsがFinal、接続前Discoveryを標準化",
    "summary": "remote MCP Serverの所在と接続条件を事前発見。静的metadataとruntime権限を分離する。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>MCP Server Cardsを定義するSEP-2127がFinalになり、remote MCP Serverを接続前に発見するための標準的な枠組みが成立した。</strong>Server Cardはserverのidentity、endpoint、transport、対応protocol versionなどを公開する静的metadataである。domain単位では<code>/.well-known/ai-catalog.json</code>からCardをlinkまたはembedでき、Card自体は任意のURIまたは推奨位置<code>&lt;streamable-http-url&gt;/server-card</code>で提供できる。</p><p>重要なのは、Server CardがTool一覧やpermissionを保証するmanifestではない点である。tools、resources、prompts、negotiated capabilitiesは利用者、session、設定、deployment状態で変わるためCardから意図的に除外され、接続後のruntime listingとnegotiationが正とされた。静的な発見面と、認証後の実行・権限面を分離する設計が本日の中心signalである。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>SEP-2127 — MCP Server Cards / Status: Final</strong><br>Extensions Trackとしてextension identifier <code>io.modelcontextprotocol/server-card</code>を確定した。既存MCP Serverへの実装はoptionalで、core protocol messageや接続flowを変更しないため後方互換である。Server CardがないServerも従来どおり接続できる。</p><p><strong>何が変わったか：</strong>従来はclientが接続先URLを事前設定するか、接続後の<code>server/discover</code>に頼る必要があった。今後はdomainや公開catalogから、接続前にendpointと対応versionを機械的に取得できる。<strong>ただし信頼境界は変わらない。</strong>Cardとliveな<code>server/discover</code>が矛盾する場合、clientはlive値を優先するべきとされる。Cardは公開・read-onlyの案内情報であり、credential、内部network topology、user固有情報を含めてはならない。</p><p><strong>分析：</strong>これはMCPを手作業の接続設定からservice discoveryへ進める変更だが、Cardをallowlistやauthorizationの代替にすると危険である。発見できること、接続できること、Toolを実行してよいことは別の判定として実装する必要がある。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<p><strong>MCP — HIGH</strong><br>SEP-2127がFinalとなった。normativeなwire formatはextension repositoryのTypeScript schemaをsource of truthとし、互換性を保ちながら独立して更新できる。breaking changeには新しいextension identifierが必要である。Python SDKとGo SDKにはexperimentalなreference implementationがあり、正式SDK releaseへの収録は今後確認する。</p><p><strong>Agent Router — HIGH</strong><br>Kubernetes ReferenceGrantの<code>to.name</code>を正しく評価する修正が入った。従来は特定nameへの許可が、同じnamespace内の同group／kind全体を許可し得たが、今後は指定されたobjectだけを許可する。Grant削除時のreconcileも追加され、許可取消をdata planeへ反映する。mainにはv1.2 release noteも追加されたが、公式Releasesの最新版は観測時点でv1.1.0であり、v1.2はまだ正式releaseとして扱わない。</p><p><strong>agentgateway — HIGH</strong><br>MCP request／responseへlocal CEL guardrailを適用し、Tool名による拒否やresponse textのmaskを行うprocessorが追加された。reasoning／thinking blockもprompt guardの検査対象となり、FIPS buildではJWT algorithmをRSA／ECDSAへ制限し、EdDSAやHMACをfail closedで拒否する変更も入った。いずれもmain上の変更で、正式releaseへの収録は未確認である。</p><p><strong>goose — MEDIUM</strong><br>extension操作をlease経由へ統一し、ACP clientがsessionごとに選択したextension集合を厳密に使う変更が続いた。mainのversionは1.54.0へ更新されたが、tagged releaseの公開とは分けて扱う。推論途中でTool集合が変わるraceを減らす方向は前日のper-inference leaseを補強する。</p><p><strong>A2A / AGENTS.md — WATCH</strong><br>A2AはAgent readinessに関するdocumentation改善、AGENTS.mdは新規commitなし。protocol、format、security advisoryとしての実質差分は確認できなかった。</p>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>SEP-2127はServer Card Working GroupによるExtensions Trackの成果である。MCP coreへ巨大な静的schemaを固定するのではなく、extension repositoryをnormative sourceとして独立進化させ、protocol本体はextension identifierと互換性規則を管理する。</p><p>Server CardはMCP Registryの<code>server.json</code>とも役割が異なる。Registryはlocal install packageやruntime設定を含む配布情報、Server Cardはremote接続情報を表す。重なるidentityやendpointは互換的に扱えるが、片方をもう片方の完全な代替にはしない。</p><p>AAIF Technical Committee、Working Groups、project proposal、新規加入・卒業projectについて、本日これ以外の新しい正式決定は確認できなかった。Summit発表ではなく、Final SEP、merged commit、tagged releaseを導入判断の根拠とする。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>Agentic infrastructureでは、<strong>discovery planeとexecution planeの分離</strong>が明確になっている。AI Catalogはdomain上のartifactを見つけ、Server CardはMCP endpointと対応versionを伝え、MCP runtimeは認証済み利用者に見えるTool／Resource／Promptを返す。Gateway policyはその実行を許可・監査する。</p><p>この分離によりcatalogをcache・crawlできる一方、静的metadataのstale化や偽装をruntimeで検出できる。Agent RouterのReferenceGrant name制約とagentgatewayのCEL guardrailも同じ方向で、発見されたrouteやToolをそのまま信頼せず、実行直前のidentity、object、request、responseへpolicyを適用する。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>社内MCP catalogとGatewayを構築するPoCには、次を追加する。</p><ul><li>domainごとに<code>/.well-known/ai-catalog.json</code>を公開し、Card owner、更新時刻、expiry、検証結果をinventoryへ保存する</li><li>Card取得はHTTPS、redirect上限、size上限、timeout、cache／ETag、rate limitを設定する</li><li>Cardへcredential、private hostname、cluster内部address、user固有metadataを載せない</li><li>Cardのendpointとprotocol versionを接続後の<code>server/discover</code>およびinitialization結果と照合し、不一致をalertする</li><li>CardにTool一覧を独自追加してもauthorization根拠にせず、runtimeの<code>tools/list</code>とGateway policyを正とする</li><li>MCP Registry entry、Server Card、Gateway routeを同一service IDで関連付け、install情報とremote接続情報を混同しない</li><li>ReferenceGrantは<code>to.name</code>を明示し、Grant削除後にroute／Secret accessが確実に失効することをtestする</li><li>CEL guardrailは拒否・mask・error時のfail modeを回帰testし、reasoning blockと通常contentの両方を検査する</li><li>FIPS環境では許可JWT algorithmとkey typeのmatrixをCIで固定する</li></ul><div class=\"insight\"><span class=\"dialog-kicker\">OPERATOR NOTE</span><p>Server Cardは名刺であって入館証ではない。Cardで所在を知り、TLSと認証で相手を確認し、runtime listingとpolicyで実行可能な操作を決める。</p></div>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>extension repositoryの<code>experimental-ext-server-card</code>から<code>ext-server-card</code>へのgraduation</li><li>Python／Go／TypeScript SDKでのServer Card正式releaseと相互運用test</li><li>AI CatalogとMCP Registryを横断するidentity、署名、provenanceの扱い</li><li>Cardと<code>server/discover</code>の不一致を検出するconformance test</li><li>Agent Router v1.2の正式tagとsecurity／breaking change migration note</li><li>agentgatewayのMCP CEL guardrail・reasoning scan・FIPS JWT変更を含む正式release</li><li>goose v1.54.0の正式releaseとlease設計のstability</li><li>A2A・AGENTS.md・AAIF TC／WGの新しい正式artifact</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP: merge SEP-2127 Server Cards as Final",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/0a11bf68c7ec4473526ec15589f592afcd12d1e8"
      ],
      [
        "SEP-2127: MCP Server Cards",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/seps/2127-mcp-server-cards.md"
      ],
      [
        "MCP Server Card extension repository",
        "https://github.com/modelcontextprotocol/ext-server-card"
      ],
      [
        "Agent Router: enforce ReferenceGrant to.name and reconcile revocation",
        "https://github.com/theagentrouter/agent-router/commit/f9766f2574a64f230f8ad03935dcfa68ac3991e1"
      ],
      [
        "Agent Router: prepare v1.2 release notes",
        "https://github.com/theagentrouter/agent-router/commit/757aa0803a068394bef681cbb84484ae49685035"
      ],
      [
        "Agent Router official releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "agentgateway: add MCP CEL guardrail processor",
        "https://github.com/agentgateway/agentgateway/commit/276f10dc68430762674d6d64f3baecead963ac78"
      ],
      [
        "agentgateway: scan reasoning blocks in prompt guards",
        "https://github.com/agentgateway/agentgateway/commit/dc0a4053126f334560d9b54c03e7fe95fcb6aa4b"
      ],
      [
        "agentgateway: enforce FIPS JWT algorithm policy",
        "https://github.com/agentgateway/agentgateway/commit/cf1e2ab16ceff62ac3463253e7d752483ce5ab42"
      ],
      [
        "goose: route extension operations through leases",
        "https://github.com/aaif-goose/goose/commit/d26a422c240a09755c394b141ce022b5ced975c8"
      ],
      [
        "goose: use exact ACP session extension set",
        "https://github.com/aaif-goose/goose/commit/540df77c30e3c1f3b51915cb18ae081931c96851"
      ],
      [
        "A2A: improve agent-readiness documentation",
        "https://github.com/a2aproject/A2A/commit/84c1e394482a279c089a50b7fc18caf991c857b4"
      ],
      [
        "AAIF Technical Committee",
        "https://aaif.io/tc"
      ],
      [
        "AAIF Working Groups",
        "https://aaif.io/working-groups"
      ]
    ]
  },
  {
    "date": "2026-10-06",
    "level": "HIGH",
    "tags": [
      "Security",
      "MCP",
      "Operations"
    ],
    "title": "Local MCP Serverは、信頼済みプラグインではない",
    "summary": "MCP公式security guideと、鍵・Secret・Tool状態を守る実装更新を運用目線で整理する。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>MCP公式documentationにLocal Server Security guideが追加され、local MCP Serverを「protocolがsandbox化するplugin」ではなく、利用者権限で動く通常の未信頼processとして扱う原則が明文化された。</strong>stdioで起動したServerはenvironment variable、SSH／cloud credential、browser profile、filesystem、outbound networkへ、OS権限の範囲で到達できる。MCP transport自体はclientとlocal Serverの間にsecurity boundaryを作らない。</p><p>同じ観測期間に、agentgatewayではMCP session鍵の競合上書きを防ぐ修正、Agent Routerではcross-namespace SecretのReferenceGrant強制、gooseでは一回の推論中に利用するextension／tool集合をleaseとして固定する変更が入った。共通点は、Agent実行中に変化するcredential・Tool・workspaceを暗黙に信頼しないことである。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>MCP Local Server Security guide — 公式documentation</strong><br>guideは、不要なlocal実行を避けてremote Streamable HTTPを優先する、publisherとpackage名を確認する、versionやcontainer digestを固定する、Tool descriptionを未信頼入力として読む、container／VM／別userで隔離する、SecretをServerごとに分離する、filesystemとnetwork egressを最小化する、という実務的なdefaultを示した。</p><p><strong>事実：</strong>これはprotocol schemaの変更ではなく、正式版<code>2026-07-28</code>とdraftの両方へ追加されたsecurity運用guideである。<strong>分析：</strong>PrometheusやAlertmanagerのlocal MCP Serverを同じoperator accountで直接起動すると、監視用tokenだけでなく、そのaccountが読めるSSH keyやcloud credentialまで障害半径に入る。Toolのallowlistだけでは悪意あるprocessを止められず、OS／container側の強制境界が必要になる。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<p><strong>MCP — HIGH</strong><br>Local Server Security guideを追加した。特に、top-level packageのversion pinはtransitive dependencyまで固定しない一方、container imageのdigest pinはdependency tree全体を固定できるという違いを明記している。Tool definitionのpoisoningや後日変更されるrug pullも対象で、MCP InspectorによるTool一覧確認と、definition変更時に再承認するclientが推奨される。</p><p><strong>agentgateway — HIGH</strong><br>deployerがsession key Secretをreconcileごとにapplyせず、初回だけ作成して既存鍵を再利用するようになった。stale cacheを持つreconcileが鍵を上書きし、既存MCP sessionを無効化するraceを防ぐ。鍵変更後にdecodeできないsession IDは400ではなく404を返し、clientが新sessionを開始できるようにした。別々の<code>Accept</code> header行で<code>application/json</code>と<code>text/event-stream</code>を送るclientが誤って406になる問題も修正した。</p><p><strong>Agent Router — HIGH</strong><br>APIKey、Azure API key、Anthropic API key、AWS credentials fileのstatic credentialで、<code>secretRef.namespace</code>を正しく解決し、別namespaceのSecretを読む前にReferenceGrantを必須化した。従来はnamespace指定を無視し、policy側namespaceの同名Secretを誤って使う可能性があった。未許可時はpolicyを<code>NotAccepted</code>とし、credentialをfilter configへ公開しない。</p><p><strong>goose — MEDIUM</strong><br>extensionとTool catalogを推論単位のleaseへ解決する大規模な内部変更をmergeした。一回のprovider callでpromptに提示したTool、承認対象、実際のdispatch先を同じsnapshotへ結び付け、途中の<code>tools/list_changed</code>、workspace移動、extension追加・削除による食い違いを減らす。正式releaseへの収録は未確認である。</p><p><strong>A2A / AGENTS.md — WATCH</strong><br>A2Aはdaily link checker修正のみ、AGENTS.mdには新規commitがない。protocol・instruction format・security advisoryの実質差分は確認できなかった。</p>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>MCP Dev Summit Torontoは2日目を迎え、公式scheduleにはproduction運用、registryとgateway、authorization、Tool filtering、human approval、MCP Serverをinsider threatとして扱うsessionが並ぶ。ただしsession説明は採択済み標準ではない。本日の正式なartifactはrepositoryへmergeされたLocal Server Security guideと各実装commitである。</p><p>AAIF Technical Committee、Working Groups、project proposal、新規加入・卒業projectに新しい正式決定は確認できなかった。Summit終了後はslidesやrecordingだけでなく、SEP、meeting notes、repository merge、conformance要件へ変換された内容を追跡する。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>本日の更新は<strong>time-of-checkとtime-of-useを一致させる</strong>流れとして読める。Local Serverはinstall時の承認後もTool definitionやdependencyが変わる。gooseは推論開始時のTool集合をleaseへ固定し、Agent RouterはSecretを読む直前にReferenceGrantを検査し、agentgatewayはreconcileのたびにsession鍵を再生成しない。</p><p>Agentic infrastructureでは、permissionを設定した事実だけでなく、「どのartifact、Tool catalog、workspace、identity、key versionを評価し、その同じ対象を実行したか」をtraceできる必要がある。これは一般的なTOCTOU対策を、AgentのTool選択と長寿命sessionへ拡張する考え方である。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>ホスティング運用でPrometheus MCPやAlertmanager MCPを導入するPoCには、次を追加する。</p><ul><li>local Serverをoperatorのlogin shellから直接起動せず、専用userまたはrootless containerへ隔離する</li><li>home、<code>~/.ssh</code>、cloud credentialをmountせず、必要な設定とsocketだけをread-onlyで渡す</li><li>Serverごとに最小scopeの短期credentialを発行し、environment全体を継承させない</li><li>network不要のServerはegressを禁止し、必要なServerは宛先allowlistと通信logを持つ</li><li>package versionだけでなくimage digest、SBOM、署名、取得元をinventoryへ保存する</li><li>Tool descriptionとschemaの初回snapshotを保存し、変更時に差分reviewを要求する</li><li>session key SecretのresourceVersionとhashを監視し、意図しないrotationを検出する</li><li>ReferenceGrant削除後、cross-namespace credentialがdata plane設定から消えることを試験する</li><li>Tool承認待ち中にworkspaceやextensionを変更し、承認したToolと実行対象がずれないことを確認する</li></ul><div class=\"insight\"><span class=\"dialog-kicker\">OPERATOR NOTE</span><p>MCP Serverの設定画面で許可した範囲は、悪意あるprocessへの強制境界ではない。実際の境界はOS権限、mount、network policy、Secret scopeで作る。</p></div>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Local Server Security guideをclient／registryの必須要件へ反映するSEP</li><li>Tool definition変更時の再承認・署名・差分監査</li><li>local MCP Server artifactのSBOM、provenance、digest検証</li><li>agentgateway session key修正を含むv1.6.x patch release</li><li>Agent RouterのReferenceGrant修正を含む正式releaseとmigration note</li><li>gooseのper-inference leaseを含む正式releaseとtool-list raceの検証</li><li>Summitのsecurity／authorization／human approval sessionから生まれる正式proposal</li><li>A2A・AGENTS.mdの仕様またはgovernance更新</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP: add Local Server Security guide",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/8e12bf3c8f01f374146acfa19b8ece0018bfc86c"
      ],
      [
        "agentgateway: create session key Secrets once",
        "https://github.com/agentgateway/agentgateway/commit/33d1259902df8433a92d4b82734cfcf9a6617960"
      ],
      [
        "agentgateway: accept separate Accept header fields",
        "https://github.com/agentgateway/agentgateway/commit/289b04170b5c142b4c50f0c5affdb73fb9bfd677"
      ],
      [
        "agentgateway: preserve upstream JSON-RPC error codes",
        "https://github.com/agentgateway/agentgateway/commit/ca03525dc6cdc30a148833ebcea813b93dd37837"
      ],
      [
        "Agent Router: enforce ReferenceGrant for static credentials",
        "https://github.com/theagentrouter/agent-router/commit/01142d5739fd599b5a7d273cef9efe105d2adbdb"
      ],
      [
        "goose: resolve extensions into a per-inference lease",
        "https://github.com/aaif-goose/goose/pull/12161"
      ],
      [
        "MCP Dev Summit Toronto",
        "https://events.linuxfoundation.org/mcp-dev-summit-toronto/"
      ],
      [
        "MCP Dev Summit Toronto official schedule",
        "https://events.linuxfoundation.org/mcp-dev-summit-toronto/program/schedule/"
      ],
      [
        "MCP official releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ],
      [
        "A2A official releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "agentgateway official releases",
        "https://github.com/agentgateway/agentgateway/releases"
      ],
      [
        "Agent Router official releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "goose official releases",
        "https://github.com/aaif-goose/goose/releases"
      ]
    ]
  },
  {
    "date": "2026-10-05",
    "level": "LOW",
    "tags": [
      "MCP",
      "Operations",
      "Security"
    ],
    "title": "MCP Dev Summit開幕、発表を検証可能な変更へ落とす",
    "summary": "正式仕様・releaseの差分はなし。Summit発表を運用判断へ変える証拠の段階を整理する。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>MCP Dev Summit Torontoが本日開幕する一方、観測時点ではMCP、A2A、goose、agentgateway、Agent Router、AGENTS.mdに前回記事後の新規commit、正式release、security advisoryは確認できなかった。</strong>AAIF Technical CommitteeやWorking Groupsからも、新しい採択事項、project proposal、加入・卒業projectの正式発表はない。</p><p>今日は「eventが始まった」という事実と「仕様・実装が変わった」という事実を分ける日である。sessionの主張は重要な先行signalだが、productionの互換性やsecurity境界を変える根拠になるのは、公開資料、SEP status、merged commit、tagged release、conformance testなど検証可能なartifactである。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>MCP Dev Summit Toronto — 10月5〜6日開催</strong><br>Linux Foundation公式scheduleでは、Torontoで2日間開催され、初日は9時30分EDTのopening remarksから始まる。40以上のsessionが予定され、MCP protocol、SDKと拡張、security・identity・trust、enterprise adoptionなどが議題である。</p><p><strong>事実：</strong>event開催とagendaは公式に確認できるが、開幕時点で新しいMCP仕様releaseやAAIF governance決定は公開されていない。<strong>分析：</strong>登壇内容をそのまま「標準化済み」として実装へ持ち込むのではなく、どのrepository、proposal、versionへ結び付くかを確認してから評価する必要がある。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<p><strong>MCP — WATCH</strong><br>前回観測後の新規commitと正式releaseは確認できない。最新正式仕様は引き続き<code>2026-07-28</code>である。Summitで示される可能性のある方向性と、現在の互換性baselineを混同しない。</p><p><strong>A2A — WATCH</strong><br>新規commit・releaseはなく、最新specification releaseはv1.0.1のままである。MCPとの役割分担や相互運用に関する発表があっても、A2A version、SDK、TCK／ITKへの反映を別途確認する。</p><p><strong>agentgateway — WATCH</strong><br>v1.6.0以後の追加commitは観測期間内にない。routing、OIDC／JWT、cost tracking、MCP compatibility、graceful drainingはv1.6.0を評価基準とする。</p><p><strong>Agent Router — WATCH</strong><br>新規commit・releaseはなく、正式版はv1.1.0。main上のJSON Schema 5万node budgetなどが次のreleaseへ収録されるか継続確認する。</p><p><strong>goose — WATCH</strong><br>新規commitと正式releaseはなく、正式版はv1.52.0。AAIF公式project pageには10月2日付のGoose紹介が掲載されているが、release artifactの変更ではない。</p><p><strong>AGENTS.md — WATCH</strong><br>新規commitは確認できない。instruction formatやgovernanceの変更もない。</p>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>Summitの情報を標準化の証拠として扱う際は、次の段階を区別する。<strong>①sessionでの問題提起、②公開proposal／SEP、③maintainer reviewとstatus変更、④specificationへのmerge、⑤tagged releaseとSDK反映、⑥conformance testとmigration guidance</strong>である。前半は方向性、後半は導入判断の根拠になる。</p><p>AAIFのWorking Groupsは共同作業の場だが、meeting予定や登壇者の見解だけでは採択済みpolicyにならない。議事録、charter、deliverable、Technical Committeeの正式決定へ到達した時点で、governance差分として記事へ反映する。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>注目点は、Agent protocolの議論が「接続できる」から<strong>trust、security、interoperability、observabilityを証明できる</strong>へ移っていることである。protocol proposalだけでなく、SDKのversion、Gatewayのpolicy、trace属性、conformance suiteが同じ変更を表現できなければ、本番運用では採用しにくい。</p><p>event起点の情報収集では、発表数を追うより、発表からartifactまでのtraceabilityを持つ方が価値が高い。各signalへsource、status、target version、reference implementation、test、security impactを付ければ、将来のrelease時に「何が正式化されたか」を機械的に照合できる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>Summit後のPoC更新は、発表内容を直接production設定へ反映せず、change intakeを通す。</p><ul><li>発表ごとに公式資料、repository、issue／SEP、ownerを記録する</li><li>採択状況とtarget protocol／SDK versionを確認する</li><li>MCP client、server、gatewayのcompatibility matrixへ影響範囲を追加する</li><li>認証・委譲・tool permission・schema validationへのsecurity影響をnegative testへ変換する</li><li>latency、token、tool error、policy decision、delegation hopに必要なtrace項目を定義する</li><li>reference implementationとconformance testが揃うまでexperimental laneで評価する</li><li>upgrade、rollback、旧version併存の手順をcanaryで検証する</li></ul><div class=\"insight\"><span class=\"dialog-kicker\">OPERATOR NOTE</span><p>conferenceの価値は発表の多さではなく、翌日の設計・試験・監視へ変換できるかで決まる。正式artifactへ結び付かない情報は「仮説」として保持する。</p></div>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>10月5〜6日の公式slides、session recording、発表資料</li><li>MCP Steering Committeeやmaintainerが示す次期specification timeline</li><li>新しいSEP、extension、SDK release、conformance要件</li><li>security・identity・trust sessionから生まれる正式proposal</li><li>MCPとA2Aの相互運用に関するreference implementation</li><li>agentgateway／Agent Routerへのprotocol変更の実装時期</li><li>AAIF Working Groupsの議事録、deliverable、Technical Committee決定</li><li>goose v1.53.0とAgent Router次期releaseの正式公開</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP Dev Summit Toronto",
        "https://events.linuxfoundation.org/mcp-dev-summit-toronto/"
      ],
      [
        "MCP Dev Summit Toronto official schedule",
        "https://events.linuxfoundation.org/mcp-dev-summit-toronto/program/schedule/"
      ],
      [
        "MCP Dev Summit Toronto call for proposals and topic tracks",
        "https://events.linuxfoundation.org/mcp-dev-summit-toronto/program/cfp/"
      ],
      [
        "AAIF official site and events",
        "https://aaif.io/"
      ],
      [
        "AAIF Working Groups",
        "https://aaif.io/working-groups"
      ],
      [
        "AAIF Goose project page",
        "https://aaif.io/projects/goose"
      ],
      [
        "MCP official releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ],
      [
        "A2A official releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "agentgateway v1.6.0 release",
        "https://github.com/agentgateway/agentgateway/releases/tag/v1.6.0"
      ],
      [
        "Agent Router official releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "goose official releases",
        "https://github.com/aaif-goose/goose/releases"
      ]
    ]
  },
  {
    "date": "2026-10-04",
    "level": "LOW",
    "tags": [
      "Operations",
      "MCP",
      "A2A"
    ],
    "title": "大きな変更なし、Summit前の基準線を固定する",
    "summary": "仕様・release・securityの実質差分はなし。次の発表を正しく比較するため現状を記録する。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>前回レポート以降、AAIFと主要監視対象にruntime、正式仕様、governance、security advisoryとして報告すべき大きな変更は確認できなかった。</strong>変更があったのはMCP repositoryの開発dependency更新と、agentgatewayのCI／build cache周辺であり、production behaviorの変更とは扱わない。</p><p>ニュースが少ない日は、既知の最新版と未release変更を混ぜずに基準線を固定することが重要である。10月5〜6日のMCP Dev Summit Torontoを前に、現在の正式仕様・release・main上の差分を分けて記録しておけば、event後の発表を「新しい決定」「継続議論」「実装だけの先行変更」に分類できる。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>本日は重大ニュースなし。</strong>AAIF Technical Committeeの決定、新規project proposal、加入・卒業project、MCP／A2Aの新仕様release、追跡対象の新しいsecurity advisoryは確認できなかった。変更が少ないことを推測で補わず、前日のagentgateway v1.6.0とAgent RouterのJSON Schema node budgetを最新の重要差分として維持する。</p><p><strong>事実：</strong>MCPの最新正式仕様は<code>2026-07-28</code>、A2A specificationはv1.0.1、Agent Routerはv1.1.0、gooseはv1.52.0、agentgatewayはv1.6.0である。<strong>分析：</strong>週末に新規commitがないことは成熟度や停滞を意味しない。正式なartifactが変わっていない、という範囲に限定して判断する。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<p><strong>MCP — LOW</strong><br>repositoryでは開発dependency groupとして<code>brace-expansion</code>と<code>markdown-it</code>が更新された。specification本文、schema、SEP process、conformance要件の変更ではないため、利用者向けprotocol updateには数えない。</p><p><strong>agentgateway — LOW</strong><br>Go dependencyの調整、CIでcache済みimageを強制利用する変更、GitHub Actions標準Go cacheを無効にして<code>GOCACHEPROG</code>へ寄せる変更が入った。いずれもbuild／CI効率に関する差分で、v1.6.0のrouting、authentication、MCP、rate limit、draining semanticsを変えるものではない。</p><p><strong>goose — WATCH</strong><br>前回レポート以降の新規commitは確認できなかった。repository mainでは1.53.0へ向けた変更が進んでいるが、最新正式GitHub Releaseは引き続きv1.52.0である。mainのversion表記だけを正式releaseとして扱わない。</p><p><strong>A2A — WATCH</strong><br>新規commitとreleaseは確認できず、最新正式specification releaseはv1.0.1のままである。前日のA2A CLI公式導線追加はdocumentation updateであり、protocol versionの更新ではない。</p><p><strong>Agent Router — WATCH</strong><br>新規commit・releaseは確認できなかった。前日確認したJSON Schema 5万node budgetはmain上の変更で、最新正式release v1.1.0への収録は未確認である。</p><p><strong>AGENTS.md — WATCH</strong><br>新規commitは確認できなかった。</p>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIFのWorking Groups calendarには継続的なmeetingが掲載されているが、meeting予定と採択済みの標準・policyは区別する。本日の確認では、公開された議事録や正式決定として記事へ追加すべき差分はなかった。</p><p>MCP Dev Summit Torontoは10月5〜6日に開催予定である。eventのsessionや登壇者の発言を、そのまま仕様変更とみなしてはいけない。記事へ反映する基準は、公式release、SEP status、maintainer meeting notes、repositoryへのmerge、AAIF／Linux Foundationの正式発表である。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>本日の技術的な示唆は、<strong>変更量と重要度を分離すること</strong>である。dependencyやCI cacheのcommit数が多くてもdata planeの挙動は変わらない。一方、前日のschema node budgetのような一つの小さなcommitがresource exhaustionへの防御境界を変えることがある。</p><p>Agentic Opsのwatchでは、commit数をactivity scoreとして扱わず、変更を「protocol」「control plane」「data plane」「security」「observability」「build／docs」に分類し、productionへの影響範囲を評価する必要がある。この分類を自動化すれば、ニュースの多さではなく運用判断に必要な差分へ集中できる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>大きな更新がない日を、PoCのbaseline取得に使う。</p><ul><li>agentgateway v1.6.0のimage digest、Helm chart version、CRD、既定値を保存する</li><li>Agent Router v1.1.0とmainを分け、JSON Schema負荷試験の結果を比較する</li><li>MCP <code>2026-07-28</code>とA2A v1.0.1を現在のcompatibility matrixへ固定する</li><li>gooseは正式v1.52.0とmain上の1.53系変更を別test laneにする</li><li>Prometheus／Alertmanager MCPの正常系trace、p95、token、tool error率を取得する</li><li>Summit後に同じtestを再実行し、protocol／SDK／Gatewayのどの層で差が出たか比較する</li><li>commitをruntime影響とbuild／docs変更へ自動分類し、後者だけの日はalert severityを下げる</li></ul><div class=\"insight\"><span class=\"dialog-kicker\">OPERATOR NOTE</span><p>「変更なし」は空欄ではなく、比較可能なbaselineである。event前後で同じ試験を行える状態を作る。</p></div>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>MCP Dev Summit Torontoで公開されるslides、meeting notes、SEP、release</li><li>MCP次期specificationの正式timelineとconformance要件</li><li>agentgateway v1.6.0の初期upgrade issueとpatch release</li><li>Agent RouterのJSON Schema budget修正を含む正式release</li><li>goose v1.53.0の正式releaseと収録change一覧</li><li>A2A CLIからSDK native実装へ移る公式adoption pattern</li><li>AAIF Working Groupsの公開議事録と採択済みdeliverable</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP: update development dependencies",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/75db1e987cbbba6d170315dc99d0dfc440754aef"
      ],
      [
        "agentgateway: adjust Go dependency for CI cache",
        "https://github.com/agentgateway/agentgateway/commit/61dd06b4cdece2f73c056c85076a38f36e4d14c9"
      ],
      [
        "agentgateway: force cached images in CI",
        "https://github.com/agentgateway/agentgateway/commit/3f13ff3e6fa30f544e565e0817e70fd654f23aad"
      ],
      [
        "agentgateway: use GOCACHEPROG instead of GHA Go cache",
        "https://github.com/agentgateway/agentgateway/commit/a4a3ebb014fa27cf0309331b4bc45e4d1c9c5663"
      ],
      [
        "MCP official releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ],
      [
        "A2A official releases",
        "https://github.com/a2aproject/A2A/releases"
      ],
      [
        "Agent Router official releases",
        "https://github.com/theagentrouter/agent-router/releases"
      ],
      [
        "goose official releases",
        "https://github.com/aaif-goose/goose/releases"
      ],
      [
        "agentgateway v1.6.0 release",
        "https://github.com/agentgateway/agentgateway/releases/tag/v1.6.0"
      ],
      [
        "MCP Dev Summit Toronto",
        "https://events.linuxfoundation.org/mcp-dev-summit-toronto/"
      ]
    ]
  },
  {
    "date": "2026-10-03",
    "level": "HIGH",
    "tags": [
      "Operations",
      "Security",
      "MCP",
      "A2A"
    ],
    "title": "agentgateway v1.6.0、AI Gatewayを本番運用の部品へ",
    "summary": "正式版のrouting・認証・cost・drainingと、JSON Schema展開制限を運用目線で整理する。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>agentgateway v1.6.0が正式公開され、AI Gatewayの評価軸が「modelへ接続できるか」から「障害・認証・費用・更新を継続運用できるか」へ広がった。</strong>今回のreleaseはresilientなLLM routing、Kubernetesの<code>AgentgatewayModel</code> API既定有効化、主要modelのcost tracking、OIDC／JWT改善、MCP互換性、session affinity、API key単位のlocal rate limit、graceful draining、OpenTelemetry強化をまとめている。</p><p>同時にAgent Routerは、tool schemaの<code>$ref</code>を指数的に展開させる入力へ総node数の上限を追加した。Agentが生成するschemaも未信頼入力であり、深さ制限だけではCPUとmemoryの消費を抑えられないことが実装上明確になった。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>agentgateway v1.6.0 — 正式release</strong><br>2026年10月2日にDocker image、controller image、Helm chart、standalone chart、binaryが公開された。RCで予告されていた機能が正式版になったため、昨日までの「収録確認待ち」からupgrade評価へ段階が進んだ。</p><p>upgrade時にはbehavior changeへ注意する。Anthropic Messages requestはOpenAI Chat CompletionsではなくResponses形式を優先し、pathを含まないprovider base URLは<code>/</code>を使う。routingの変換先やupstream URLを固定的に想定したtest、cache hit率、tool call semantics、WAF ruleは再検証が必要である。</p><p><strong>事実：</strong>release noteはauthentication、MCP compatibility、cost tracking、draining、telemetryを正式機能として列挙している。<strong>分析：</strong>本番導入の判断はfeature有無ではなく、既存trafficをshadow／canaryで流し、認証継続、usage、cache、drain時の未完了taskを比較して行うべきである。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<p><strong>agentgateway — HIGH</strong><br>正式版公開後もmainでは、Geminiのreasoning tokenをoutputと整合する形で計上する修正、Bedrock Converseで途中のsystem messageをcache prefixを壊さずuser reminderへ変換する修正、未知のcache-control blockを捨てない変更が入った。Helmには<code>rbac.create=false</code>が追加され、既存RBACを組織側で管理するclusterにも導入しやすくなった。これらrelease後のcommitは、v1.6.0へ含まれるとは限らない。</p><p><strong>Agent Router — HIGH</strong><br>JSON Schema変換には従来100階層のdepth limitがあったが、同じ定義への兄弟<code>$ref</code>は浅いschemaでも指数的に展開できた。修正ではdereferenceの二つの処理を通算して5万nodeのbudgetを共有し、超過時は500ではなくinvalid requestの422を返す。tool schemaはAgentや外部MCP Serverから到来し得るため、Gatewayのresource exhaustion防御として重要である。</p><p><strong>goose — MEDIUM</strong><br>Bedrockのcache input tokenをusageへ畳み込む際、serviceが返したtotalを保持する修正が入った。GitHub Copilot tokenが失効している場合、model一覧取得とAPI requestで一度だけrefreshする修正も行われた。AAIF公式ブログはGoose内蔵OpenTelemetryをJaegerへ送り、ClickHouseで永続化する手順を公開している。</p><p><strong>A2A — MEDIUM</strong><br>A2A CLIを公式siteの導入blogとhome pageから案内する変更が入った。A2A非対応AgentからCLIをtoolとして呼び出すbridge用途が公式導線になった。また<code>llms.txt</code>を再構成し、diagramのtext代替と詳細referenceを追加した。protocol仕様変更ではない。</p><p><strong>MCP / AGENTS.md — WATCH</strong><br>MCP coreは開発dependencyの更新のみで、正式仕様・governance・securityに新しい実質差分は確認できなかった。AGENTS.mdにも変更はない。</p>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIF Technical Committee、project proposal、新規加入・卒業projectに新しい正式決定は確認できなかった。AAIF公式blogでは、shared service accountだけでは利用者のauthorization contextが失われるため、各hopのprincipal、delegationのscope、end-to-end auditを分けて考えるidentity modelが解説された。</p><p>これは採択済み標準ではなく、MCPを使う実装へ向けた設計指針である。Agent AからAgent B、MCP Server、GitHubや監視基盤へ処理が移るたびに、元の利用者、現在のactor、委譲された権限、判断したpolicyをtraceへ残せるかが論点になる。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>本日の差分には、Agentic infrastructureをproductionへ移す三つの方向がある。第一は<strong>control plane化</strong>で、model catalog、routing、rate limit、session affinityを宣言的に管理する。第二は<strong>resource budget化</strong>で、request bodyやdepthだけでなく、schema展開node、token、connection、drain時間へ上限を持たせる。第三は<strong>end-to-end observability</strong>で、Agent内部のmodel callとtool callをGateway、downstream serviceまで同じtraceへ結ぶ。</p><p>AAIFのGoose例では、単に応答が遅いという事象をmodel、network、Agent処理へ分解し、traceを再起動後も残す。ホスティング運用では、Alertmanager通知からAgent判断、MCP tool、対象serverへの照会までを同じtrace IDで追える構成が実用上の目標になる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>Prometheus MCP、Alertmanager MCP、運用AgentをGateway配下へ置くPoCでは次を確認する。</p><ul><li>v1.5系とv1.6.0へ同じrequestをshadow送信し、provider選択、tool call、usage、error変換の差を比較する</li><li>pod終了時に新規requestを止め、streaming応答と長時間taskを規定時間内にdrainできる</li><li>session affinityが必要なtrafficとstateless trafficを分離し、replica障害時の再接続を確認する</li><li>Anthropic MessagesからResponsesへの変換後もcache hit率、reasoning token、原価がprovider請求と一致する</li><li>指数展開する<code>$ref</code>、巨大な兄弟properties、深いschemaを送り、422で終了しCPU・memoryが収束する</li><li>各delegation hopでuser、actor Agent、scope、policy decision、trace IDを記録する</li><li>Goose、Gateway、MCP Server、監視backendのspanをJaeger等で一本のtraceとして検索する</li><li><code>rbac.create=false</code>利用時、必要権限を事前定義し、chart upgradeで権限が暗黙追加されないことを検査する</li></ul><div class=\"insight\"><span class=\"dialog-kicker\">OPERATOR NOTE</span><p>v1.6.0は正式版だが、無条件に置き換える合図ではない。behavior changeを含むため、protocol変換・cost・drainingを観測できるcanaryを先に作る。</p></div>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>agentgateway v1.6.0のupgrade issue、patch release、既知のbreaking behavior</li><li>RC後／release後commitがv1.6.1へ収録される範囲</li><li><code>AgentgatewayModel</code> APIのproduction事例とmodel catalog更新運用</li><li>JSON Schema 5万node上限を含むAgent Router正式release</li><li>schema budgetの設定可能化とMCP tool schemaへの適用範囲</li><li>AAIF Identity &amp; Trust WGでのdelegation token・principal表現の具体化</li><li>GooseのOpenTelemetry semantic conventionsとcross-system trace correlation</li><li>10月5〜6日のMCP Dev Summit Torontoで公開される正式資料</li></ul>"
      }
    ],
    "sources": [
      [
        "agentgateway v1.6.0 release",
        "https://github.com/agentgateway/agentgateway/releases/tag/v1.6.0"
      ],
      [
        "Agent Router: limit JSON Schema nodes processed",
        "https://github.com/theagentrouter/agent-router/commit/06dd32cbf100c6bfa40aaa515db8f9eb9a10c314"
      ],
      [
        "agentgateway: count Gemini reasoning tokens",
        "https://github.com/agentgateway/agentgateway/commit/30623ac39f0694a10acd5fee3e572096da9139f7"
      ],
      [
        "agentgateway: preserve mid-stream system messages for Bedrock",
        "https://github.com/agentgateway/agentgateway/commit/4b90e79a3c488908e861aacb655787c346eec516"
      ],
      [
        "agentgateway: allow Helm installs without chart-created RBAC",
        "https://github.com/agentgateway/agentgateway/commit/fcc4fe921ee45ebf319efb4e773a133f03927672"
      ],
      [
        "goose: preserve Bedrock service total for cache input tokens",
        "https://github.com/aaif-goose/goose/commit/aa294302fe501b5c2bf6a196288530c3384f6b26"
      ],
      [
        "goose: refresh revoked Copilot token",
        "https://github.com/aaif-goose/goose/commit/b9db895a771dbed15d854b241c4cf77e6f89a538"
      ],
      [
        "AAIF: Trace and analyze Goose sessions with OpenTelemetry, Jaeger and ClickHouse",
        "https://aaif.io/blog/trace-and-analyze-goose-sessions-with-opentelemetry-jaeger-and-clickhouse"
      ],
      [
        "AAIF: Agent identity and delegated access in MCP systems",
        "https://aaif.io/blog/agent-identity-and-delegated-access-in-mcp-systems"
      ],
      [
        "A2A: introduce the A2A CLI on the official site",
        "https://github.com/a2aproject/A2A/commit/27860f6444aea9b27961fdf51a00a567ea59068f"
      ],
      [
        "A2A: improve llms.txt and text alternatives",
        "https://github.com/a2aproject/A2A/commit/65dadbd9b900fe2d970e05416eb432a91347cd2a"
      ]
    ]
  },
  {
    "date": "2026-10-02",
    "level": "HIGH",
    "tags": [
      "Security",
      "Operations",
      "MCP"
    ],
    "title": "長寿命Agent接続で、Identityを古くしない",
    "summary": "agentgateway v1.6 RCのOIDC更新、policy rotation、guardrail監査を運用視点で読む。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>Agentの接続が長く生きるほど、接続開始時の認証・policy・certificateを固定したままにしない設計が重要になる。</strong>agentgatewayは<code>v1.6.0-rc.1</code>を公開し、その直後のmainではOIDC refresh token、長寿命tunnel中のpolicy/certificate再読込、MCP guardrail判定のaccess log出力が進んだ。</p><p>これは単なるlogin UXの改善ではない。数時間から数日動くAgentで、失効済みidentityや古いegress policyを使い続ける時間を短くし、どのguardrailが通信を許可したかを事後検証できるようにする変更である。ただし現時点はRCとmain上の変更を含むため、production導入では正式版への収録を確認する。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>agentgateway v1.6.0-rc.1 — 最終RC</strong><br>公式releaseはv1.6系列の最後のpre-releaseとされ、Docker image、Helm chart、binaryが公開された。release noteでは翌日のv1.6.0を予定しているが、予定と公開済みreleaseは区別する。観測時点で正式v1.6.0は確認できない。</p><p><strong>OIDC sessionの自動更新</strong><br>browser sessionとは別に暗号化したrefresh cookieを保存し、同じpolicyとsubjectへ結び付けてaccess／ID tokenを更新する。並行requestによるrefreshはreplica内でまとめ、成功結果を30秒再利用する。複数replicaでrefresh tokenをrotationする場合、identity provider側にreuse grace periodがないと、遅いrequestが新しいcookieまで消す競合が起こり得る。<code>offline_access</code> scopeや、更新応答に新しい<code>id_token</code>が含まれることも前提になる。</p><p><strong>事実：</strong>token debug出力はID／refresh tokenをredactする。<strong>分析：</strong>HA環境では「refreshできる」だけでなく、rotation競合、logout、cookie鍵rotationまで障害試験へ含める必要がある。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<p><strong>agentgateway — HIGH</strong><br>長寿命のsubstrate egress tunnelは、接続確立時に捕捉したfrontend policyを使い続けず、requestごとに最新policyを読むようになった。certificateやauthorization policyをrotationしてもtunnel再接続を待たず反映でき、policy／credential gRPC callへtrace contextも伝播する。</p><p>MCP guardrailが生成したdynamic metadataはaccess-log CELから参照できるようになり、たとえば<code>decision: allow</code>を監査logへ残せる。LLM usageはOpenAI／Anthropicなど呼出元APIの意味へ変換して返す一方、内部の正規化値とcost計算を維持する。OpenAPI backendが画像を返した場合はUTF-8文字列化せずMCP image contentとして返す修正も入った。</p><p><strong>Agent Router — HIGH</strong><br>高速JSON parserが返すmodel名は元のrequest／response bufferを参照するsubstringだった。metric attributeがその文字列を保持すると、大きなcontext本文全体が累積histogramに残り得るため、model名だけをcloneする修正が入った。さらに未対応endpointとbackend schemaの組合せは500ではなく422を返す。client設定不一致をserver障害SLOから分離できる一方、5xxだけをfallback条件にする構成は再確認が必要である。</p><p><strong>goose — MEDIUM</strong><br>ACP initialize応答へ実装済みprotocol versionを正しく記録する修正と、sessionを対話型HTML viewerへexportするCLI機能が入った。前者はclientとの互換性判定、後者は実行履歴の共有・reviewに効く。</p><p><strong>MCP — MEDIUM</strong><br>conformance repositoryのmaintainerが公式<code>MAINTAINERS.md</code>へ追加された。protocol wire changeではないが、SEPのobservable behaviorにconformance scenarioを要求する運用を担う責任主体が明確になった。</p><p><strong>A2A — LOW / AGENTS.md — WATCH</strong><br>A2Aはdocumentationのendpoint例を現在のAgent Card interfaceとmessage endpoint名へ合わせた。protocol変更や新releaseではない。AGENTS.mdには前回以降の実質的な変更を確認できなかった。</p>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIF Technical Committee、Working Groups、project proposal、新規加入・卒業projectに新しい正式決定は確認できなかった。MCPではconformance maintainerの明文化が本日のガバナンス差分である。</p><p>既存のSEP guidelineでは、observableなprotocol behaviorを追加・変更するStandards Track SEPがFinalになる前に、SEP番号付きscenario、規範要件とcheckを対応付けるtraceability file、reference implementationでの合格が必要とされる。maintainer追加は、この制度を継続運用するreview ownershipの整備として読むべきで、仕様そのものの変更と混同しない。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>Agent infrastructureの状態管理は、短命HTTP request中心から<strong>継続的な再検証</strong>へ移っている。identityはrefreshし、policyとcertificateは長寿命connection中にも読み直し、guardrail decisionは監査可能なmetadataとして残す。usage metricもprovider固有のcache token semanticsを吸収しつつ、利用者向け表示と内部原価を分ける。</p><p>同時に、observability自身の資源消費が問題になる。model labelのような小さな値が巨大bufferを参照したままmetricへ保持されると、context長の拡大がGateway memoryへ直結する。trace・log・metricは可視化機能であると同時に、memory、機密情報、cardinalityを管理するdata planeである。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>MCP Gatewayと運用AgentのPoCでは、次を受け入れ条件へ加える。</p><ul><li>ID token expiryを短く設定し、sessionを切らずにrefreshできることと、subject／policy不一致を拒否すること</li><li>複数replicaへ同時requestを送り、refresh token rotationとreuse grace periodの競合を再現すること</li><li>長寿命HTTP/2 tunnelを維持したままcertificateとegress policyをrotationし、新しいrequestへ反映されること</li><li>MCP guardrailのallow／deny、rule名、trace IDをaccess logで相関できること</li><li>OpenAI／Anthropic形式のusage表示とprovider請求、内部cost metricを照合すること</li><li>最大context requestを連続送信し、metric labelが本文bufferを保持せずmemoryが収束すること</li><li>未対応backend schemaの422をclient error budgetへ分類し、必要なら明示的fallback ruleを設定すること</li></ul><div class=\"insight\"><span class=\"dialog-kicker\">OPERATOR NOTE</span><p>長寿命接続の健全性は接続成立時だけでは判定できない。identity・policy・certificateが運用中に更新され、監査証跡へ残るところまでをSLOにする。</p></div>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>agentgateway v1.6.0正式releaseとRC後の変更収録範囲</li><li>複数replicaでのrefresh token reuse grace period推奨値とlogout semantics</li><li>refresh cookie暗号鍵のrotation、旧鍵猶予、incident時の一括失効</li><li>long-lived tunnelでpolicy／certificate変更が反映される最大遅延</li><li>MCP guardrail metadataの標準field、機密情報redaction、SIEM連携</li><li>Agent Routerのmodel文字列clone修正を含む正式releaseと大規模context時のmemory profile</li><li>MCP conformance maintainer体制下でのscenario coverageとSEP traceability</li></ul>"
      }
    ],
    "sources": [
      [
        "agentgateway v1.6.0-rc.1 release",
        "https://github.com/agentgateway/agentgateway/releases/tag/v1.6.0-rc.1"
      ],
      [
        "agentgateway: add initial OIDC refresh flow",
        "https://github.com/agentgateway/agentgateway/commit/e951d942e638326bef679fd0132884fb4169820e"
      ],
      [
        "agentgateway: rotate egress policy and certificate on long-lived tunnels",
        "https://github.com/agentgateway/agentgateway/commit/5bc6301f737848c206f9f50e6a47386b44f04e90"
      ],
      [
        "agentgateway: expose MCP guardrail metadata to access logs",
        "https://github.com/agentgateway/agentgateway/commit/82d1fdfb85e183b758e83316825de4cfa7c84d35"
      ],
      [
        "agentgateway: translate token usage to caller API semantics",
        "https://github.com/agentgateway/agentgateway/commit/978ec2ca17b315eee2f54f16ae474d371655fe49"
      ],
      [
        "agentgateway: return OpenAPI image responses as MCP image content",
        "https://github.com/agentgateway/agentgateway/commit/910c29fe8a1d650cf0b02707c30796a09f93bccf"
      ],
      [
        "Agent Router: clone model names retained by metrics",
        "https://github.com/theagentrouter/agent-router/commit/b363db01624e2398e7979677d4afd02582c7a241"
      ],
      [
        "Agent Router: return 422 for unsupported endpoint and backend schema",
        "https://github.com/theagentrouter/agent-router/commit/97f56090bdbb5a57e40374a5d78099005cb78ab9"
      ],
      [
        "goose: report implemented ACP protocol version",
        "https://github.com/aaif-goose/goose/commit/920313e4ee26418258b07de124f23d10d9368b2a"
      ],
      [
        "goose: export sessions as interactive HTML",
        "https://github.com/aaif-goose/goose/commit/9012eac3b54d049d5065a3279579f39ec6c69a42"
      ],
      [
        "MCP: add conformance maintainers",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/81d3cb7353658591a4997a4eeadabb051ed322b0"
      ],
      [
        "MCP SEP guidelines: conformance test requirement",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/community/sep-guidelines.mdx"
      ],
      [
        "A2A: update endpoint examples to current interface",
        "https://github.com/a2aproject/A2A/commit/8d5f578fff525fbb57c50a1b53d7642a2c3b0c30"
      ]
    ]
  },
  {
    "date": "2026-10-01",
    "level": "HIGH",
    "tags": [
      "Security",
      "Operations",
      "MCP"
    ],
    "title": "AI Gatewayの予算制御は、既定では止めない",
    "summary": "ReferenceGrant失効時のcredential除去と、quota fail-open・原価計測の実装差分を追う。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>AI Gatewayの制御は、設定resourceが存在するだけでは成立しない。</strong>Agent Routerではcross-namespace backendへのReferenceGrantが失効しても、共有filter-config Secretに古いbackend・credential情報が残り得た経路が修正された。一方、QuotaPolicyは専用rate-limit serviceが到達不能な場合、既定ではfail-openとなりrequestを継続することが公式文書に明記された。</p><p>本日の焦点は新しいprotocol機能ではなく、認可変更をdata planeへ確実に伝播することと、予算制御が故障した際に通信を止めるか継続するかを運用者が明示的に選ぶことである。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>Agent Router — cross-namespace認可の伝播を修正</strong><br>GatewayControllerは従来、別namespaceの<code>AIServiceBackend</code>または<code>InferencePool</code>と、その<code>BackendSecurityPolicy</code> credentialを共有extproc filter-config Secretへ解決する際、ReferenceGrantを確認していなかった。HTTPRoute生成側には検査があったため、control plane内で認可判定が不一致だった。</p><p>修正後は両backend種別を同じReferenceGrant検査へ通す。grantを削除した場合は、AIGatewayRouteを<code>NotAccepted</code>にするだけでなく、HTTPRouteから未認可backendを除去し、Gatewayを再同期してfilter-config Secretから古いcredentialを落とす。別namespace Secretを参照するBackendSecurityPolicyもgrant変更時に再reconcileされる。</p><p><strong>事実：</strong>これはmain上の修正で、新しいsecurity advisoryや正式releaseは確認できない。<strong>分析：</strong>認可の安全性は作成時検査だけでなく、grant失効後にdata planeから権限情報が消えるまでの時間で評価すべきである。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<p><strong>Agent Router — HIGH</strong><br>QuotaPolicyとusage-based rate limitingの役割が整理された。QuotaPolicyはbackend・model単位のplatform予算を全route・consumer横断で守る。usage-based rate limitingはroute上のclient allowanceを管理し、input/output別costや月・年windowも利用できる。QuotaPolicyにはRedisと専用AI Gateway rate-limit serviceが必要で、Helm chartは現時点で専用serviceを自動deployしない。<code>controller.quotaRateLimitFailureModeDeny</code>の既定値はfalseで、service障害時はquota enforcementを迂回してrequestを継続する。</p><p><strong>agentgateway — MEDIUM</strong><br>GCP Vertex AIのGemini model名は<code>google/</code>、<code>models/</code>、<code>publishers/google/models/</code>などのprefixを含むことがある一方、cost catalogはbare IDを使う。この差で価格を引けなかった問題を修正し、Vertexの場合だけprefixを除いて再検索する。正確なmodel名正規化は、token metricがあっても金額換算できない観測欠損を防ぐ。</p><p><strong>goose — MEDIUM</strong><br>Responses APIのusageからcache write tokenを読み取り、cache readと分けて記録する修正が入った。Ollamaでは<code>/api/show</code>からvision対応を検出し、非対応modelへ画像を誤送信しない。coreからNostr session共有機能と関連dependencyも削除された。repository上では1.53.0へのversion bumpがあるが、観測時点で正式GitHub Releaseは公開されていないため、いずれもmain上の変更として扱う。</p><p><strong>MCP / A2A / AGENTS.md — WATCH</strong><br>正式仕様、重大release、security advisoryに相当する新規差分は確認できなかった。MCPの最新正式仕様は引き続き2026-07-28である。</p>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIF Technical Committee、project proposal、新規加入・卒業projectに新しい正式決定は確認できなかった。AAIFでは10月1日にIdentity &amp; Trust、Workflows &amp; Process Integration、Governance/Risk/Regulatory Alignment、Observability &amp; Tracing関連の会合が予定されているが、会合予定と採択済み決定は区別する。</p><p>10月5〜6日にはMCP Dev Summit Torontoが予定されている。仕様発表を先取りせず、meeting notes、SEP、正式releaseとして公開された変更だけを次回以降の記事へ反映する。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>本日の差分は、Agentic Opsに必要な三つの会計を示す。第一は<strong>authorization accounting</strong>で、誰がどのnamespace resourceを参照できるかと、失効がdata planeへ反映されたかを追う。第二は<strong>budget accounting</strong>で、provider全体の予算とclient別allowanceを分離する。第三は<strong>token accounting</strong>で、input/outputだけでなくcache read/writeとmodel別単価を記録する。</p><p>この三つが分断されると、権限を失ったbackendが残る、quota service停止中に費用が増える、model名の差で原価がゼロに見える、といった運用事故になる。policy resource、enforcement service、metric pipelineを一つの制御系として検証する必要がある。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>Prometheus MCP、Alertmanager MCP、LLM backendをGateway配下へ置くPoCでは次を確認する。</p><ul><li>ReferenceGrantを削除後、HTTPRouteとfilter-config Secretから対象backend・credentialが規定時間内に消える</li><li>grant変更でBackendSecurityPolicyが自動再評価され、別のresource更新を待たない</li><li>quota専用serviceとRedisを停止し、fail-open／fail-closedの両方を意図どおり観測できる</li><li>予算保護を優先する経路では<code>quotaRateLimitFailureModeDeny=true</code>を検討し、可用性とのtrade-offをrunbook化する</li><li>provider予算とtenant allowanceを別dashboard・別alertとして管理する</li><li>Vertex model名のprefix違いでも単価が解決され、未知modelはゼロ円ではなく観測不能としてalertする</li><li>cache read/write tokenを分離し、cache導入前後の実原価を比較する</li></ul><div class=\"insight\"><span class=\"dialog-kicker\">OPERATOR NOTE</span><p>quota objectがAcceptedでも予算が守られているとは限らない。enforcement service停止試験と、課金metricの照合までを受け入れ条件にする。</p></div>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>cross-namespace ReferenceGrant修正を含むAgent Router正式release</li><li>grant失効からfilter-config更新までのlatencyと監査event</li><li>QuotaPolicy専用serviceのHelm統合、HA構成、Redis障害時の挙動</li><li>fail-openからfail-closedへ変更する際の既存traffic影響</li><li>Gemini以外のproviderでもmodel alias・prefixを跨いで正しく原価計算できるか</li><li>goose 1.53.0の正式releaseとcache write token計測の収録</li><li>10月5〜6日のMCP Dev Summit後に公開されるmeeting notes・SEP・release</li></ul>"
      }
    ],
    "sources": [
      [
        "Agent Router: require ReferenceGrant for cross-namespace backends in filter config",
        "https://github.com/theagentrouter/agent-router/commit/f8d9eec3318434e669f246e681c5496364bf6eda"
      ],
      [
        "Agent Router: clarify QuotaPolicy and token-based rate limiting",
        "https://github.com/theagentrouter/agent-router/commit/442b2ebd9fcf71956655e281f5086afa6a86b5e8"
      ],
      [
        "agentgateway: fix Gemini cost catalog lookup",
        "https://github.com/agentgateway/agentgateway/commit/dd7a4b32d352eed90a20f8719b4b3f0696513070"
      ],
      [
        "goose: read cache write tokens from Responses API usage",
        "https://github.com/aaif-goose/goose/commit/ff24a5e5f8addee526494d35c25665f4a09505c1"
      ],
      [
        "goose: detect Ollama vision support",
        "https://github.com/aaif-goose/goose/commit/ac15f938151bb8c0efd93ed9c2c1cf61298934bf"
      ],
      [
        "goose: remove Nostr session sharing from core",
        "https://github.com/aaif-goose/goose/commit/c2eb854c66b7d2f62677dde3284d0c6defadbfb4"
      ],
      [
        "goose: bump version to 1.53.0 on main",
        "https://github.com/aaif-goose/goose/commit/82b4398605d6c04d0011112e1e720ab16fcc8a63"
      ],
      [
        "AAIF Working Groups calendar",
        "https://aaif.io/working-groups/calendar"
      ],
      [
        "AAIF Events: MCP Dev Summit Toronto",
        "https://aaif.io/events"
      ],
      [
        "MCP official releases",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/releases"
      ]
    ]
  },
  {
    "date": "2026-09-30",
    "level": "HIGH",
    "tags": [
      "Security",
      "MCP",
      "Operations"
    ],
    "title": "MCP Gatewayの「安全な版」が判定できないとき",
    "summary": "新たなDoS advisoryの版情報矛盾と、無人Agentで顕在化した入力・秘密管理の境界を整理する。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>Agent Routerで、存在しないbackendや未初期化sessionを狙うMCP requestがExtProcをpanicさせる新しいsecurity advisoryが公開された。</strong>severityはMEDIUM、CVSS 5.3だが、認証不要・低難度で共有processを停止でき、同時接続をまとめて切断し得る。</p><p>さらに重要なのは、advisoryが影響範囲を<code>&lt;= 1.1.0</code>、修正版も<code>1.1.0</code>と記載している点である。両者は論理的に両立しない。最新releaseを使っているという事実だけで安全と判断せず、upstreamによるversion情報の訂正または修正commitの特定まで、入口側の緩和策を維持する必要がある。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>GHSA-76mr-h444-pcqq — MEDIUM / CVSS 5.3</strong><br><code>getCompositeSessionEntry</code>などのsession lookupが、未登録・削除済み・設定不備のbackendに対して<code>nil</code>を返す。二つのMCP handlerは戻り値を確認せずfieldへアクセスするため、Go runtimeのnil pointer panicが発生し、ExtProc service processが終了する。advisoryのPoCは、active sessionから存在しないbackendまたはrouteを指定するJSON-RPC requestを送る手順を示している。</p><p><strong>事実：</strong>2026年9月30日朝の確認時点でCVEは未割り当てで、advisory metadataのaffected rangeとpatched versionが矛盾している。また、前回以降にAgent Routerの正式releaseは確認できない。<strong>判断：</strong>v1.1.0を修正済みとも脆弱とも断定せず、MCP endpointの到達制御、未知backend名の早期拒否、ExtProcの再起動・分離を暫定対策とする。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<p><strong>Agent Router — HIGH</strong><br>上記advisoryに加え、OpenAI streaming requestへ<code>stream_options.include_usage=true</code>を注入する処理が、重複した<code>stream_options</code> keyを残さないよう修正された。JSON parserごとに最初・最後のどちらのkeyを採用するかが異なる曖昧性をなくし、最後のobjectにある追加fieldを維持しながら一つのkeyへ正規化する。これは課金・usage観測の欠落や、解析結果とupstreamへ送るbodyの不一致を防ぐ変更である。</p><p><strong>goose — MEDIUM</strong><br>MCP elicitationはstdinがterminalでない場合に明示的に拒否し、pipeに待機している次の会話入力をform回答として誤消費しないようになった。ACPの無人実行では、macOS Keychainのauthorization promptが応答者不在で無期限blockし得ることも文書化され、<code>GOOSE_DISABLE_KEYRING=1</code>と環境変数credentialの利用が案内された。</p><p>Bedrock streamingでは<code>max_tokens</code>でtool call JSONが途中切断された場合、未完了tool blockを失敗requestとしてflushし、output token limit到達をmetadataとusageへ残す。黙って不完全なtool callを進めるのではなく、Agentが再試行・task分割・上限変更を判断できる。CIでは主要GitHub Actionsのtag指定がcommit SHA固定へ置き換えられた。</p><p><strong>agentgateway — MEDIUM</strong><br>JWKSを直接URLで指定する構成では<code>BackendRef</code>がnilになり得るが、ReferenceGrant確認が無条件に参照してpanicしていた。nil checkとpolicy/backend双方の回帰testが追加された。</p><p><strong>MCP / A2A / AGENTS.md — WATCH</strong><br>MCPとAGENTS.mdに正式仕様変更はなく、A2Aはlink checker修正のみでprotocol変更ではない。新規releaseやsecurity advisoryも確認できなかった。</p>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIF Technical Committee、Working Groups、project proposal、新規加入・卒業projectに、新しい正式決定は確認できなかった。AAIFの公式project一覧もMCP、goose、AGENTS.mdの構成を維持している。</p><p><strong>分析：</strong>今回のadvisory metadataの矛盾は、security情報そのものをmachine-readableな運用入力として扱う難しさを示す。SBOM scannerやpolicy engineがaffected rangeだけを読む場合とpatched versionだけを読む場合で判定が分かれる。標準化ではprotocol conformanceだけでなく、advisory schemaの整合性検査、訂正履歴、修正commitとのtraceabilityも供給網の要件になる。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>本日の変更は、<strong>境界で曖昧さを残さない</strong>という同じ方向を向いている。MCP session lookupのnil、JSONの重複key、pipeと対話入力の混在、未完了tool call、URL指定時のnil BackendRefはいずれも、正常系では隠れる曖昧な状態である。</p><p>Agentic systemはLLM出力、protocol変換、terminal、credential store、Kubernetes resourceを連結するため、一層の曖昧さが別層の命令や秘密情報として解釈されやすい。入口で型・存在・入力channelを確定し、失敗をrequest単位の構造化errorとして返し、process全体へ拡大させない設計が重要になる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>運用AgentやMCP GatewayのPoCでは、次を受け入れ条件へ加える。</p><ul><li>未知・削除済みbackend、期限切れsession、初期化途中sessionを送り、4xxまたはJSON-RPC errorで終わること</li><li>handler panicをprocess境界で回復し、tenantまたはrouteごとに障害半径を分離すること</li><li>advisoryのaffected rangeとpatched versionを自動比較し、矛盾時は安全側に倒して人手確認へ送ること</li><li>重複JSON keyを拒否または正規化し、policy評価bodyとupstream送信bodyを一致させること</li><li>非TTY実行でelicitationを開始せず、queued stdinを次の会話turnとして保持すること</li><li>無人ACPではKeychain promptを使わず、短命credentialまたは専用secret注入を使うこと</li><li>tool call切断を成功扱いせず、finish reasonと失敗tool requestをtraceへ残すこと</li><li>JWKS URL、BackendRef、ReferenceGrantの全組合せをcontroller testへ含めること</li></ul><div class=\"insight\"><span class=\"dialog-kicker\">OPERATOR NOTE</span><p>version scannerの緑表示より一次advisoryの整合性を優先する。安全版が一意に決まらない間は、到達制御とprocess分離を解除しない。</p></div>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>GHSA-76mr-h444-pcqqのversion range訂正、CVE割り当て、修正commitの公開</li><li>Agent Router次期releaseへのMCP nil checkと重複JSON key修正の収録</li><li>ExtProcのpanic recoveryとmulti-tenant障害分離</li><li>gooseの非TTY elicitation errorをACP clientがどう表示・回復するか</li><li>Keychainを使わない無人Agent向けcredential brokerの整備</li><li>Bedrock以外のproviderでも途中切断tool callを同じsemanticsで扱えるか</li><li>AAIF Security／Identity &amp; Trust WGでのadvisory整合性・credential運用指針</li></ul>"
      }
    ],
    "sources": [
      [
        "GHSA-76mr-h444-pcqq: nil session entry checks missing in MCP handlers",
        "https://github.com/theagentrouter/agent-router/security/advisories/GHSA-76mr-h444-pcqq"
      ],
      [
        "Agent Router: de-duplicate stream_options.include_usage",
        "https://github.com/theagentrouter/agent-router/commit/abe39a35f4b66a866eace751f644f9842beceff5"
      ],
      [
        "goose: require a terminal for elicitation input",
        "https://github.com/aaif-goose/goose/commit/a1097dc6a2f4223f2d5f5100ea0777a1180b99c1"
      ],
      [
        "goose: warn about keyring hang in unattended ACP environments",
        "https://github.com/aaif-goose/goose/commit/7b72e902a3a58014270af91165fef5f4dfa17c2c"
      ],
      [
        "goose: report Bedrock max_tokens truncation and flush tool calls",
        "https://github.com/aaif-goose/goose/commit/9d57bad41c1e49ce7852da0f266a1821f2cb075e"
      ],
      [
        "goose: pin remaining GitHub Actions to commit SHAs",
        "https://github.com/aaif-goose/goose/commit/8171db0c9dae3f846c3aab866519e8ce19f514a4"
      ],
      [
        "agentgateway: fix JWKS direct URI nil pointer",
        "https://github.com/agentgateway/agentgateway/commit/a99934fd313f1ba2162a2e48c2c98c78da827244"
      ],
      [
        "AAIF official project list",
        "https://aaif.io/projects"
      ]
    ]
  },
  {
    "date": "2026-09-29",
    "level": "HIGH",
    "tags": [
      "Security",
      "MCP",
      "Operations"
    ],
    "title": "MCP sessionを暗号化するだけでは、利用者境界は守れない",
    "summary": "subject bindingとランダムseed、未信頼repository対策から、Agent実行基盤のidentity境界を考える。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>MCP session tokenを暗号化していても、全環境が同じ公開seedを使えば利用者境界は成立しない。</strong>Agent Routerではsession再開時にrequest subjectを必ず照合する修正に加え、Helm chartが使っていた<code>default-insecure-seed</code>を廃止し、installごとに64文字のランダムseedを生成する修正がmainへ入った。</p><p>公開seedを知る者は、観測した<code>Mcp-Session-Id</code>を復号し、subjectを差し替えて再暗号化できるため、subject checkだけを追加しても迂回できる。identityをtokenへ結び付ける処理と、tokenを保護する鍵管理は一体で設計する必要がある。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>Agent Router — MCP sessionのsubject binding</strong><br>session再開時に、保存されたsessionのsubjectと現在のrequest subjectを照合するよう変更された。session IDを知っているだけで別利用者がsessionを再開する経路を閉じるための修正である。</p><p><strong>Helm chart — session encryption seedの安全化</strong><br>seed未指定時はinstall時にランダム値を生成し、専用Kubernetes Secretへ保存する。upgradeでは<code>lookup</code>により同じSecretを再利用し、controllerへはDeployment引数ではなく環境変数で渡す。GitOpsの<code>helm template</code>ではlookupが使えないため、利用者管理Secretを指定する<code>existingSecret</code>も追加された。</p><p>旧chartの既定seedから更新すると既存MCP sessionは一度失効する。可用性のために公開seedをfallbackへ残すことは可能だが、security上は短い移行期間に限定すべきである。これらはmain上の変更であり、次期正式releaseへの収録を確認する必要がある。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<p><strong>goose — HIGH</strong><br>review機能がrepository設定の<code>diff.external</code>を実行しないよう、すべての<code>git diff</code>へ<code>--no-ext-diff</code>を追加した。未信頼repositoryをreviewしただけで外部commandが起動する経路を閉じるsecurity修正で、commitはGHSA-6mg9-3cvh-9939への対応と明記している。advisory本文は現時点で公開一覧から確認できないため、影響version・severityは未確認として扱う。</p><p>model metadataはmodels.devからlive取得し、失敗時はbundled catalogへfallbackする方式へ進んだ。15秒timeout、32 MiB上限、ETag、atomic cache、空catalog・重複ID検証を備える。GDK Provider APIにもmodel discoveryが追加された。</p><p><strong>MCP — MEDIUM</strong><br>Ruby SDKがTier 2からTier 1へ昇格した。2025-11-25と2026-07-28の要件セットに対しserver 67/67、client 50/50のconformance、issue triage、policy整備などが根拠として示されている。</p><p><strong>agentgateway — LOW</strong><br>CELによるbody変換結果がnullの場合、upstream bodyを消去せず元のbodyを維持する修正が入った。backend CEL contextからservice workload endpointを除外する整理も行われた。</p><p><strong>A2A / AGENTS.md — WATCH</strong><br>前回観測後、正式仕様・重大release・security advisoryに相当する新しい差分は確認できなかった。</p>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p><strong>MCPのSEP提出プロセスが変更された。</strong>SEP pull requestを開く前に、関連WGまたはIGのDiscord、meeting notes、GitHub Discussionで提案を議論し、そのlinkをPRへ記載することが必須になった。事前議論のないSEPは受理されない。またrepositoryがSEP PRを受け付けるのはcollaboratorのみであることも明記された。</p><p>これは仕様案をPRへ直接持ち込む方式から、WG・IGで問題設定と支持を確認してからformal processへ進む方式への変更である。レビュー負荷と重複提案を減らす一方、外部提案者は適切なgroupとcollaboratorへ到達する導線が必要になる。</p><p>AAIF全体のTechnical Committee、新規project proposal、加入・卒業projectについて、これ以外の正式変更は確認できなかった。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>本日の差分には二つのtrust boundaryがある。一つはnetwork sessionで、token暗号化、鍵のentropy、subject binding、rotationが揃って初めてidentity境界になる。もう一つはlocal repositoryで、Agentが読むcodeだけでなく<code>.git/config</code>やhook、external diffもuntrusted inputとして扱う必要がある。</p><p>またmodel catalogのlive更新により、binaryを更新せず新model・価格・能力へ追随できる一方、remote metadataがAgentのmodel選択やcost計算へ影響する。size limit、schema validation、cache、bundled fallbackを備えた段階的な外部データ取り込みが標準パターンになりつつある。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>ホスティング運用のMCP Gateway・運用Agent PoCでは、次を確認する。</p><ul><li>異なる利用者のtokenで同一MCP sessionを再開できない</li><li>session seedを環境ごとに生成し、Secret managerまたはKubernetes Secretで管理する</li><li>seed rotation時のsession失効、rollback、監査手順をrunbook化する</li><li>GitOps renderごとにseedが変わらないよう既存Secretを明示する</li><li>未信頼repositoryでgit hook、fsmonitor、diff.external、textconvが実行されない</li><li>remote model catalogが取得不能・巨大・破損・空でもbundled dataで安全に継続する</li><li>model metadataの取得元、ETag、更新時刻を監査ログへ残す</li></ul><div class=\"insight\"><span class=\"dialog-kicker\">OPERATOR NOTE</span><p>暗号化済みtokenという表示だけで安全と判断しない。誰が鍵を知り、どのidentityへ再利用でき、rotation時に何が止まるかまで確認する。</p></div>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Agent Routerのsession修正を含む正式releaseとsecurity advisory</li><li>公開既定seedを拒否して起動失敗にするhardening</li><li>goose GHSA-6mg9-3cvh-9939の公開advisoryと影響version</li><li>models.dev live catalogの署名・provenance・rollback方法</li><li>MCP SEP事前議論ルールによるproposal throughputの変化</li><li>Ruby SDK Tier 1のrelease追随速度とproduction事例</li></ul>"
      }
    ],
    "sources": [
      [
        "Agent Router: bind resumed MCP sessions to request subject",
        "https://github.com/theagentrouter/agent-router/commit/0d1e73037076d72251342d0ea578a36ffb7002c7"
      ],
      [
        "Agent Router: generate random session encryption seed in Helm",
        "https://github.com/theagentrouter/agent-router/commit/994579660ae2a9f2feef3cb77766e155746858b4"
      ],
      [
        "goose: remediate external git diff security issue",
        "https://github.com/aaif-goose/goose/commit/3fbea00fd44f6496ee4afe2b8b2897c3c95d63e9"
      ],
      [
        "goose: live models.dev metadata with bundled fallback",
        "https://github.com/aaif-goose/goose/commit/4dea9b483efbd2541d43500b8ed3c044c65e6d2f"
      ],
      [
        "goose GDK: add model discovery to Provider API",
        "https://github.com/aaif-goose/goose/commit/c30c6d160e900e126d587a06875d764b99d0e377"
      ],
      [
        "MCP: require WG or IG discussion before SEP submission",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/b3e2cc7a137f9c7d4335399300ad576cc4a66b68"
      ],
      [
        "MCP: promote Ruby SDK to Tier 1",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/commit/70480219e37e33ac0f7ec286779e24c4b58e1950"
      ],
      [
        "agentgateway: preserve upstream body on null CEL result",
        "https://github.com/agentgateway/agentgateway/commit/c9573ed1a2664b2415d6b60994e7fe0b966bdd76"
      ]
    ]
  },
  {
    "date": "2026-09-28",
    "level": "HIGH",
    "tags": [
      "Security",
      "MCP",
      "Operations"
    ],
    "title": "MCP GatewayでSecretをSecretのまま扱う",
    "summary": "HTTPRouteへのAPI key露出とToolCall起因の共有プロセス停止から、Agent Gatewayの秘密管理と障害分離を考える。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>Agent Gatewayの安全性は、Secretを受け取れるかではなく、受け取ったSecretを非機密resourceやログへ展開しないかで決まる。</strong>前回観測後、Agent Routerからさらに2件のsecurity advisoryが公開された。MCP backend用API keyを生成HTTPRouteへ平文で埋め込む問題と、tool call IDの欠損により共有extproc processをpanicさせられる問題である。</p><p>いずれも旧称Envoy AI Gatewayの0.4.0〜0.7.0が対象で、advisory上の修正版は1.0.0。最新正式release v1.1.0は修正済みの範囲だが、0.x imageが残る検証環境、manifest、private registryの棚卸しは引き続き必要である。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>GHSA-3x83-9r4x-q3px — MEDIUM / CVSS 6.5</strong><br><code>MCPRoute</code>がbackend API keyをSecret参照で受け取っても、controllerが値を解決し、生成する<code>HTTPRoute</code>のheader modifierまたはquery parameterへ平文で埋め込んでいた。HTTPRouteのread権限はSecretより広く付与されやすく、etcd暗号化の対象にも通常含まれない。query parameter方式ではEnvoyや中間proxyのaccess logにも残り得る。つまりSecret RBACを迂回してcredentialを参照できる経路が生まれる。</p><p><strong>GHSA-5gx6-2mh3-32v4 — HIGH / CVSS 7.5</strong><br>OpenAI形式のtool callにIDがないrequestをAnthropic、Bedrock-Anthropic、Gemini backendへ変換すると、pointerの未検証dereferenceでpanicする。gRPC recovery interceptorやprocess-level recoverがないため、攻撃対象requestだけでなくpod上の全tenantが利用するextproc processが停止する。境界入力の一項目欠損が共有data plane障害へ拡大する問題である。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<p><strong>Agent Router — HIGH</strong><br>上記2件のadvisoryを確認した。前日に公開された4件と合わせ、0.x系について入力上限、SSE解析、credential配置、ログredaction、Kubernetes namespace境界、panic recoveryを一括で見直す必要がある。今回の観測期間に新しい正式releaseはなく、最新版はv1.1.0のままである。</p><p><strong>agentgateway — MEDIUM</strong><br>管理UIでvirtual API keyを作成する際、raw keyではなくSHA-256 hashを保存する方式が標準になった。raw keyは作成直後に一度だけ表示され、以後はhintのみを表示する。HTTPSまたはlocalhostでWeb Crypto APIが利用できない場合はraw保存へfallbackするため、UIを安全なoriginで提供することも要件になる。</p><p><strong>MCP / A2A / goose / AGENTS.md — WATCH</strong><br>前回観測後、正式仕様、重大release、security advisoryとして報告すべき追加差分は確認できなかった。agentgatewayではIstio依存関係の更新も行われたが、利用者向けの機能変更としては扱わない。</p>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIF Technical Committee、Working Groups、project proposal、新規加入・卒業projectについて、新しい正式決定は確認できなかった。今回の問題はMCP protocolではなく、Gateway controllerがcredentialを別resourceへ変換する実装と、protocol translationの入力検証に属する。</p><p><strong>分析：</strong>MCPやA2Aの標準適合試験に加えて、SecretがどのKubernetes object、xDS config、log、metricへ複製されるかを追跡するcredential lineageが必要である。仕様上正しい通信でも、control plane内で秘密情報が広いread権限へ変換されれば安全とは言えない。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>二つの更新は、credentialの扱いに対照的な方向を示す。Agent Routerの旧実装はSecretを取得後にHTTPRouteへ平文展開した一方、agentgatewayは照合に必要なhashだけを保存し、raw keyを再表示できない設計へ進んだ。</p><p>理想は、Gateway controllerがcredential本体をresource specへ書かず、Secret参照、専用credential provider、短命token、workload identityをdata planeへ安全に解決させる構成である。またprotocol translatorは外部入力を完全とは仮定せず、required field validationとpanic recoveryを二重に持つ必要がある。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>ホスティング運用でMCP GatewayをPoCする場合、次の検査を追加する。</p><ul><li><code>kubectl get httproute -A -o yaml</code>等の生成resourceにtokenやAPI keyが含まれない</li><li>etcd backup、GitOps diff、Kubernetes audit event、proxy access logへcredentialが複製されない</li><li>API keyはhash保存または外部Secret store参照とし、作成時以外はraw値を表示しない</li><li>tool callのID、name、argumentsを欠損・null・異常型にしてもrequest単位の4xxで終了する</li><li>translator panicをprocess境界でrecoverし、一つのtenant入力が他tenantへ波及しない</li><li>旧0.x imageをregistry、Helm values、検証cluster、開発端末まで含めて検索する</li></ul><div class=\"insight\"><span class=\"dialog-kicker\">OPERATOR NOTE</span><p>SecretをSecret objectへ置くだけでは不十分。controllerが生成する全resourceとlogを含め、平文credentialの到達先を実測する。</p></div>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>追加2件へのCVE割り当てと詳細なupgrade guidance</li><li>Agent Routerのpanic recovery、required field validationの回帰試験</li><li>MCP backend credentialをHTTPRouteへ埋め込まない現行実装の設計</li><li>agentgatewayのhashed key管理がAPI・CLIでも一貫するか</li><li>短命credential、SPIFFE、workload identityによるstatic key削減</li><li>AAIFでのcredential lineageとmulti-tenant isolationの共通指針</li></ul>"
      }
    ],
    "sources": [
      [
        "GHSA-3x83-9r4x-q3px: MCP backend API key in HTTPRoute spec",
        "https://github.com/theagentrouter/agent-router/security/advisories/GHSA-3x83-9r4x-q3px"
      ],
      [
        "GHSA-5gx6-2mh3-32v4: ToolCall ID nil dereference DoS",
        "https://github.com/theagentrouter/agent-router/security/advisories/GHSA-5gx6-2mh3-32v4"
      ],
      [
        "agentgateway: support and default to hashed keys",
        "https://github.com/agentgateway/agentgateway/commit/7e47ceb576aa9d3300cb0d2c7c35848fb0af048f"
      ],
      [
        "agentgateway: bump Istio dependency",
        "https://github.com/agentgateway/agentgateway/commit/e10197ad4884a2971807ccc97763d46f813ea907"
      ]
    ]
  },
  {
    "date": "2026-09-27",
    "level": "HIGH",
    "tags": [
      "Security",
      "MCP",
      "Operations"
    ],
    "title": "Agent Routerの4件の脆弱性が示す、MCP Gatewayの防御境界",
    "summary": "MCPの巨大POST、Secret書き込み、SSE解析、APIキーログ露出から、Gateway運用で必要な多層防御を整理する。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>Agent Routerから4件のsecurity advisoryが2026年9月27日（日本時間）に公開された。</strong>対象は旧称Envoy AI Gatewayの0.3.0〜0.7.0で、修正版は1.0.0とされている。現在の最新正式releaseはv1.1.0のため、1.xへ更新済みなら各advisory上は修正済みだが、旧版を残す検証環境や固定imageは直ちに棚卸しが必要である。</p><p>内容はMCP POST bodyによるmemory exhaustion、Kubernetesのlabelを悪用したAPI-key Secretの別namespaceへの書き込み、Anthropic SSE indexによる巨大allocation、<code>aigw run</code>のログへの平文API key出力である。単一の実装不備ではなく、入力・identity・stream・secretというGatewayの四つの境界にまたがる。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>GHSA-43xg-mvg9-qwpq — HIGH / CVSS 7.5</strong><br>MCP proxyがPOST bodyを上限なしで<code>io.ReadAll</code>していた。ネットワークから到達できる攻撃者は巨大bodyでextproc sidecarをOOM killし、同じpodを共有するAI Gateway全体を停止させられる。認証前にbodyを読む経路であり、securityPolicy未設定のMCPRouteでは未認証攻撃が可能と説明されている。</p><p><strong>中程度の3件</strong><br>ラベルを偽装したPod・Deployment・DaemonSetのnamespaceがfilter-config Secretの書き込み先として使われ、API keyを含むSecretが攻撃者側namespaceへ生成され得る問題、悪意あるAnthropic互換upstreamがSSEの<code>index</code>を巨大値・負値にしてOOMまたはpanicを起こす問題、<code>aigw run</code>が平文API keyを含む全configをInfo logへ出す問題が公開された。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<p><strong>Agent Router — HIGH</strong><br>正式advisoryとは別にmainではMCP認可が強化された。CEL式の評価エラーをrule不一致として後続Allowへ通すのではなく、対象source・targetが一致する場合はdenyするfail-closedへ変更された。また、CELで<code>request.auth.jwt</code>を参照するauthorization・backend selectionにはOAuthを必須とし、未検証JWTのclaimで認可や接続先を操作できないようにした。BackendSecurityPolicyが別namespaceのSecretを参照する場合にはReferenceGrantも必須化され、release noteでbreaking changeとして告知すべき変更と明記されている。</p><p>observabilityではGenAI metricsへ<code>gen_ai.backend</code>が追加された。同じOpenAI互換schemaを持つ複数backendでも、error rate・latency・token usageを<code>namespace/name</code>単位で区別できる。</p><p><strong>agentgateway — LOW</strong><br>Substrateのactor identity変更後に壊れていたegress認可とcredential injectionを、新しいSPIFFE URIへ追随させる修正を確認した。model catalogの自動更新も行われた。</p><p><strong>MCP / A2A / goose / AGENTS.md — WATCH</strong><br>前回記事以降、正式仕様・重大release・新規security advisoryとして扱う追加変更は確認できなかった。</p>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIF Technical Committee、Working Groups、project proposal、新規加入・卒業projectについて、新しい正式決定は確認できなかった。今回のadvisoryはAgent Router実装のsecurity情報であり、MCP仕様そのものの脆弱性とは区別する。</p><p><strong>分析：</strong>一方で、MCP Gatewayを共通基盤として運用する際に必要な実装要件は明確になった。protocol準拠だけでは不十分で、HTTP body上限、stream fieldの範囲検証、JWT検証済み状態の伝播、Kubernetesのnamespace境界、secret redactionまでconformanceの外側で確認する必要がある。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>Agent Gatewayでは「認証を付けたから安全」では足りない。今回の事例を防御層へ対応させると、入口のrequest size・timeout、認可式のfail-closed、upstream responseをuntrustedとするparser制限、Kubernetes ReferenceGrantとnamespace-scoped RBAC、ログのsecret redactionが必要になる。</p><p>また、<code>gen_ai.provider.name</code>だけではOpenAI互換backendを識別できないため、実backendを示すmetric attributeが追加された。マルチbackend構成では、セキュリティイベントとSLOを同じbackend identityで追跡できることが重要になる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>Prometheus MCPやAlertmanager MCPをGateway経由で公開するPoCでは、次を受け入れ条件へ追加する。</p><ul><li>MCP POST body上限とrequest timeoutをGateway・sidecarの両方へ設定する</li><li>欠損fieldや型不一致でCEL評価を失敗させ、必ずdenyになることを試験する</li><li>JWT claimを使うrouteでは署名・issuer・audience検証なしに設定を受理しない</li><li>巨大・負のSSE index、途中切断、CRLF framingを含むhostile upstream試験を行う</li><li>controllerのListとSecret書き込みをnamespaceで制限し、cross-namespace参照にはReferenceGrantを要求する</li><li>CI artifact、support bundle、Info logにAPI keyが残らないことを自動検査する</li></ul><div class=\"insight\"><span class=\"dialog-kicker\">OPERATOR NOTE</span><p>最初に確認すべきは、稼働・検証・手元環境を含め0.x imageが残っていないかである。1.x移行後も、同種の回帰を検出するnegative testを継続する。</p></div>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>4件のadvisoryにCVEが割り当てられるか</li><li>main上のCEL・JWT・ReferenceGrant修正を含む次期正式release</li><li>MCP request body上限値とupgrade guidanceの公式文書化</li><li><code>gen_ai.backend</code>のOpenTelemetry semantic conventionsへの扱い</li><li>agentgateway v1.6.0の正式releaseとidentity・catalog互換性</li><li>AAIF SecurityまたはIdentity & Trust WGでの共通ガイドライン化</li></ul>"
      }
    ],
    "sources": [
      [
        "GHSA-43xg-mvg9-qwpq: Unbounded MCP POST Body Memory Exhaustion",
        "https://github.com/theagentrouter/agent-router/security/advisories/GHSA-43xg-mvg9-qwpq"
      ],
      [
        "GHSA-4mj2-4v82-3m96: Cross-namespace API-key Secret write",
        "https://github.com/theagentrouter/agent-router/security/advisories/GHSA-4mj2-4v82-3m96"
      ],
      [
        "GHSA-vgp6-h389-r473: Unbounded SSE index allocation",
        "https://github.com/theagentrouter/agent-router/security/advisories/GHSA-vgp6-h389-r473"
      ],
      [
        "GHSA-qv6v-2357-v3gm: API keys exposed in logs",
        "https://github.com/theagentrouter/agent-router/security/advisories/GHSA-qv6v-2357-v3gm"
      ],
      [
        "Agent Router: CEL evaluation errors fail closed",
        "https://github.com/theagentrouter/agent-router/commit/ec0f9817114f4927331a1e3b2e4af2c2c1627495"
      ],
      [
        "Agent Router: require OAuth for JWT-dependent CEL",
        "https://github.com/theagentrouter/agent-router/commit/32add09382ed7e6cbdd0c20b278b1a1c128a578a"
      ],
      [
        "Agent Router: require ReferenceGrant for cross-namespace Secrets",
        "https://github.com/theagentrouter/agent-router/commit/780fcf46b2a39a42b2c4cf67c987b318a86b77b6"
      ],
      [
        "Agent Router: add gen_ai.backend metric attribute",
        "https://github.com/theagentrouter/agent-router/commit/00883b5859dbcca374d7561a3bff117fca18563f"
      ],
      [
        "agentgateway: fix Substrate egress identity handling",
        "https://github.com/agentgateway/agentgateway/commit/9e78d1da3286dbca730b33e243cd8e153c773751"
      ]
    ]
  },
  {
    "date": "2026-09-26",
    "level": "HIGH",
    "tags": [
      "Operations",
      "Security",
      "MCP"
    ],
    "title": "Agent Routerで露呈した、AI Gatewayの障害半径",
    "summary": "異種リスナー混在時の制御面障害とストリーム処理のメモリ改善から、Agent Gatewayの本番運用設計を考える。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>AI Gatewayの成熟度は、対応モデル数よりも「一つの異常を制御面全体へ波及させないか」で測る段階に入った。</strong>Agent Routerでは、HTTP Connection Managerを持たないTCP・UDP用filter chainを正常な構成として読み飛ばさず、変換エラーとして扱っていた問題が修正された。</p><p>HTTP推論GatewayとTCP・UDP Gatewayを同じcontrol planeで扱う構成では、この問題によりxDS変換全体が失敗し、すべてのGatewayが<code>Programmed=False</code>となり、dataplaneが不正な設定を拒否して再起動を繰り返す可能性があった。修正後はHTTP filterを挿入できないchainだけをskipし、HTTP chainへの処理を継続する。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p><strong>Agent Router — 制御面の障害分離</strong><br>修正は、HCMが存在しないことを示すsentinelだけをskip条件とし、将来発生し得る本物のエラーは握りつぶさない。TCP proxy chainとHCM chainが混在するlistenerを使った回帰テストも追加された。単なるnil-checkではなく、正常な異種構成と異常を区別する変更である。</p><p><strong>Anthropic streaming — メモリ使用量の改善</strong><br>stream chunkをfoldする処理が、増え続けるtext・thinking・tool argumentsを毎回連結し、長い応答で二次的にallocationを増やしていた。<code>strings.Builder</code>を使う修正では、1 MiB・8,192 deltaの計測で累積allocationが約4.33 GB/opから約8.05 MB/opへ減少したと報告されている。これはmaintainerの限定的なbenchmarkであり一般性能を保証しないが、長時間streamをtraceするgatewayには重要な改善である。</p><p>同時に、Anthropicのusage情報を参照共有したまま更新し、元chunkや先に返したresponseのtoken数まで変えてしまう問題も修正された。observabilityと課金・quota判断の基礎データを守るcorrectness修正として重要である。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<p><strong>Agent Router — HIGH</strong><br>異種listenerによるcontrol plane障害、Anthropic streamの二次allocation、usageのmutationを修正した。GCP/Gemini経路では、vLLM v0.12.0の新しい<code>structured_outputs</code>形式への対応も追加され、OpenRouterを実providerとして試験するdata-plane coverageも入った。最新正式releaseはv1.1.0のため、これらのmain上の修正がどのreleaseへ含まれるかは今後の確認が必要である。</p><p><strong>goose — MEDIUM</strong><br>modelごとのvision対応可否をprovider別の分岐ではなくcanonical catalogから解決する修正が入った。複数providerを切り替えるAgentでは、能力判定の一元化が誤った画像入力やprovider依存挙動を減らす。</p><p><strong>agentgateway — MEDIUM</strong><br>古いbinaryがmain上の新しいmodel catalogを取得した際、未知fieldでrefreshが壊れないようdeserializationを寛容にする修正が入った。v1.6.0で先に互換処理を配布し、その後にcatalog fieldを追加する方針がcommitに明記されている。</p><p><strong>A2A — LOW</strong><br>x402支払いendpointをAgentが発見・検証するdirectoryがpartners一覧へ追加された。ただしdocumentation上のecosystem追加であり、A2A protocol自体の変更ではない。</p><p><strong>MCP / AGENTS.md — WATCH</strong><br>前回観測後に、記事の中心に据える新しい正式仕様、重大release、Technical Charter変更は確認できなかった。</p>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIF Technical Committee、Working Groups、project proposal、新規加入・卒業projectについて、この観測期間に新しい正式決定は確認できなかった。Agent Routerは2026年9月9日にAAIFへ加入済みであり、本日の変更はその後の通常開発である。</p><p><strong>分析：</strong>foundationの価値は名称やproject数だけでなく、異なるprovider・protocol・runtimeを跨ぐ不具合が公開され、回帰テストとrelease lifecycleへ取り込まれることにある。個別commitと正式な標準変更は分けて記録する必要がある。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>今回の差分は、Agentic infrastructureで重要になる三つの境界を示す。</p><ul><li><strong>障害境界</strong>：一つの非HTTP chainがcontrol plane全体を止めない</li><li><strong>資源境界</strong>：長いstreamやtool argumentsがmemoryを二次的に消費しない</li><li><strong>schema境界</strong>：新しいcatalog fieldを古いbinaryが安全に無視できる</li></ul><p>ModelやToolを増やすほど、gatewayは単なる中継器ではなく、互換性と障害半径を管理するcontrol planeになる。MCP・A2A・LLM APIを一つのgatewayへ集約するなら、protocol別の機能試験に加え、共存時のfailure isolationを確認しなければならない。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>ホスティング運用のPoCで、Incident Agent、Prometheus MCP、Alertmanager MCP、将来のA2A Agentを同一gateway配下へ置く場合、次を受け入れ条件へ加える。</p><ul><li>HTTP、TCP、UDP listenerを混在させても、無関係なrouteの設定反映が止まらない</li><li><code>Programmed</code> condition、xDS rejection、dataplane再起動回数を監視する</li><li>1 MiB級のstream、数千delta、長いthinking・tool argumentsでheapとGCを測る</li><li>token usageが途中集計やtrace処理で書き換わらないことを検証する</li><li>catalog更新をcanary環境で先行取得し、旧binaryのforward compatibilityを確認する</li></ul><p><strong>分析：</strong>Agentの回答品質試験だけでは、今回の障害は見つからない。control plane、data plane、protocol adapter、Agent業務E2Eを分離して試験し、どの層の失敗かを判定できるtraceを残す必要がある。</p><div class=\"insight\"><span class=\"dialog-kicker\">OPERATOR NOTE</span><p>「一つの壊れた設定が、無関係なAgentやToolの通信を止めない」をgateway PoCの最重要SLOとして扱う。</p></div>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>Agent Routerの各修正を含む次期正式releaseとupgrade guidance</li><li>Anthropic stream改善の実環境memory・latency検証</li><li>Agent RouterでのMCP・LLM・TCP/UDP混在構成の回帰試験</li><li>agentgateway v1.6.0の正式releaseとcatalog互換性</li><li>gooseのcanonical model catalogを使った能力判定</li><li>A2Aとx402を組み合わせる場合のidentity、支払い承認、監査</li></ul>"
      }
    ],
    "sources": [
      [
        "Agent Router: skip non-HCM filter chains",
        "https://github.com/theagentrouter/agent-router/commit/2b59b939bc12d1b21d51fbdb80d8d3d529da54cb"
      ],
      [
        "Agent Router: avoid quadratic stream folding allocation",
        "https://github.com/theagentrouter/agent-router/commit/0a62cda2de54563ffab18e8a3c15a83088078096"
      ],
      [
        "Agent Router: avoid mutating stream chunk usage",
        "https://github.com/theagentrouter/agent-router/commit/e04c86ae6a8d87a51febff8b69198700c74563cf"
      ],
      [
        "goose: canonical catalog for vision support",
        "https://github.com/aaif-goose/goose/commit/04ed836c8cde23e540cc77d256992e00be99298b"
      ],
      [
        "agentgateway: tolerate unknown catalog fields",
        "https://github.com/agentgateway/agentgateway/commit/dc376ec75483292f45a1fa4ec58405319845561e"
      ],
      [
        "A2A: add x402-list partner",
        "https://github.com/a2aproject/A2A/commit/72b3761bd84c59291da694dcd97cdfc2c010df39"
      ]
    ]
  },
  {
    "date": "2026-09-25",
    "level": "HIGH",
    "tags": [
      "A2A",
      "MCP",
      "Operations"
    ],
    "title": "A2AとMCPで始まる、プロトコルのバージョン運用",
    "summary": "A2A JavaScript SDK v1.2.1の修正とMCP Skills拡張から、Agentic AI基盤に必要になる互換性管理と能力配布を考える。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p><strong>A2Aでも、プロトコルのバージョンを本番環境で正しく扱うことが主要課題になってきた。</strong>JavaScript SDK v1.2.1は新しい仕様を追加するリリースではなく、<code>A2A-Version</code>を使った振り分けとレスポンス検証を修正するリリースだった。</p><p>MCPで進むprotocol negotiationと並べると、Agentic AI基盤は仕様を決める段階から、複数の仕様・SDKバージョンを安全に共存させる段階へ進み始めている。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p>A2A JavaScript SDK <strong>v1.2.1（2026年9月24日）</strong>では、JSON-RPCエラーをHTTP 200で返す修正、<code>A2A-Version</code>に基づくJSON-RPC dispatch、JSON-RPCレスポンスのバージョン検証が入った。</p><p>ほかにも、task status・artifact eventのmetadata伝播、RESTでpush notification設定を作る際のtask ID、Agentの<code>defaultInputModes</code>に対するmedia type検証が修正されている。個々には小さな修正だが、異なる実装間で通信するプロトコルでは、この種のcorrectnessが相互運用性を左右する。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<p><strong>A2A — HIGH</strong><br>公式プロジェクトには複数言語のSDK、CLI、Inspector、TCK、Integration Testing Kitが揃いつつある。SDKの修正とテスト基盤を組み合わせ、仕様から実装互換性まで確認する構造が見えてきた。</p><p><strong>MCP — MEDIUM</strong><br><code>ext-skills</code>は、MCP primitivesを使ってSkillsを発見・配布する公式拡張を管理している。SEP-2640を基礎とし、2026-07-28のbase protocolに対して定義されている。MCPがtools・resources・promptsに加え、Agentが利用する能力の配布にも広がる可能性がある。</p><p><strong>Agent Router / agentgateway / goose / AGENTS.md — WATCH</strong><br>この日の確認範囲では、記事の中心に据える大型リリースは確認できなかった。既存のgateway、identity、policy、observabilityの実装動向を継続して追う。</p>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIFのHosted ProjectsとWorking Groupsについて、この日はfoundation全体の構造を変える正式発表を確認していない。個別リポジトリの更新だけを新しい標準やガバナンス変更とは扱わない。</p><p>Skills over MCPは公式拡張として文書化が進む一方、配布されるSkillの信頼性、必要権限、依存関係、ホスト側の検証は運用上の論点として残る。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>MCPとA2Aは別の役割を持つが、運用面では同じ課題へ到達している。</p><ul><li>MCP：AgentとToolの間でprotocol versionを扱う</li><li>A2A：Agent間通信で<code>A2A-Version</code>を扱う</li><li>各SDK：仕様を実装し、旧版との互換性を管理する</li><li>TCK / ITK / Conformance：実装間の差異を検出する</li></ul><p>ここから、<strong>Protocol Version Lifecycle Management</strong>が独立した運用領域になる。Kubernetes APIやTLSと同様に、対応版の一覧、段階的な更新、廃止時期、互換性試験が必要になる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>Incident AgentがA2AでDiagnostic Agentを呼び、Diagnostic AgentがMCP経由でPrometheusやAlertmanagerへ接続する構成では、<strong>A2A version × A2A SDK version × MCP version × MCP SDK version</strong>の組み合わせが生まれる。</p><p>PoCの試験は次の3層に分けると、失敗の場所を特定しやすい。</p><ul><li><strong>A2A TCK / ITK</strong>：Agent間通信とSDK相互運用性</li><li><strong>MCP Conformance</strong>：Tool接続とprotocol correctness</li><li><strong>業務E2Eテスト</strong>：障害調査の正しさ、権限、timeout、監査ログ</li></ul><p><code>ext-skills</code>が成熟すると、運用AgentがSkill registryから必要な手順を取得し、MCP Toolを通じてインフラを調査する構造も考えられる。ただし、外部から得たSkillを実行可能な指示として扱うため、署名、許可された権限、配布元の信頼性を同時に設計する必要がある。</p><div class=\"insight\"><span class=\"dialog-kicker\">OPERATOR NOTE</span><p>PoCの段階から利用バージョンを記録し、更新時には同じ障害シナリオを再実行する。互換性試験をAgentの回答評価と分けて管理する。</p></div>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>A2A v1.xの次期変更と各SDKへの反映</li><li>A2A TCK / ITKによる実装間テスト</li><li>MCP 2026-07-28の各言語SDKとconformance</li><li>MCP Skills拡張のtrust modelと実装事例</li><li>Agent Routerとagentgatewayの責務境界</li><li>Identity & Trust、Observability & Traceabilityの各WG</li></ul>"
      }
    ],
    "sources": [
      [
        "A2A JavaScript SDK v1.2.1 release",
        "https://github.com/a2aproject/a2a-js/releases/tag/v1.2.1"
      ],
      [
        "A2A Integration Testing Kit",
        "https://github.com/a2aproject/a2a-itk"
      ],
      [
        "MCP Skills extension",
        "https://github.com/modelcontextprotocol/ext-skills"
      ]
    ]
  },
  {
    "date": "2026-09-24",
    "level": "MEDIUM",
    "tags": [
      "A2A",
      "Operations"
    ],
    "title": "A2A CLIが作る、既存Agentから標準プロトコルへの移行路",
    "summary": "既存の運用Agentを全面改修せず、CLIを橋渡しとしてA2A Agentへ仕事を委譲する段階的な導入方法を考える。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p>A2A CLIの役割は、人間がAgentを試すためのコマンドだけではない。<strong>A2A layerを持たないmodel、Agent、coding harnessからA2A Agentへ仕事を渡すbridge</strong>として設計されている。</p><p>既存のAgent runtimeをすぐにA2A SDKへ移行しなくても、shellやtool callを使えるAgentならA2A ecosystemへ接続できる。導入時の改修範囲を小さくできる点が実務上の価値になる。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p>公式A2A CLIはAgent Cardの取得、message送信、streaming、protocol-nativeなJSON出力、予測可能なexit codeを提供する。A2Aに対応していないAgentからも、CLIをtoolとして呼び出すことでremote A2A Agentへtaskを渡せる。</p><p>この日のA2A関連リポジトリでは複数SDKとCLIの更新が続いた。一方、正式仕様の最新版とリポジトリの更新日時は区別する必要がある。SDKの更新だけを新しいprotocol releaseとは扱わない。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<p><strong>A2A — MEDIUM</strong><br>Go SDKはclient/serverとgRPC、REST、JSON-RPCの各transportを提供する。CLIを含む周辺ツールの整備により、仕様を読むだけでなく、Agentを発見・接続・検証する導線が形成されている。</p><p><strong>MCP — WATCH</strong><br>A2Aで呼ばれたremote AgentがMCP Toolを利用する構成が自然になる。A2AとMCPのどちらか一方だけを評価しても、実際の運用経路全体は確認できない。</p><p><strong>Agent Router / agentgateway — WATCH</strong><br>Agent間・Tool間の通信が増えるほど、identity、policy、routing、quota、traceを集約するgateway層の役割が大きくなる。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>現実的な導入経路は、すべてのAgentを最初からA2A nativeにする方法だけではない。</p><ol><li>既存AgentにA2A CLIをtoolとして与える</li><li>remote Agentとの相互運用性と業務価値を確認する</li><li>常時利用する経路だけSDKによるnative実装へ移す</li></ol><p>これはREST APIをまず<code>curl</code>で試し、安定した利用箇所をclient libraryへ移す流れに近い。CLIは移行期のadapterと、障害時の診断ツールを兼ねられる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>ホスティング運用であれば、既存のIncident AgentからA2A CLIを呼び、Diagnostic Agentへ調査を委譲する小さなPoCを組める。Diagnostic AgentはMCP経由でPrometheusやAlertmanagerを読み取る。</p><p>評価項目には回答精度だけでなく、Agent Cardの発見、認証情報の受け渡し、stream切断、timeout、exit code、JSON schema、trace IDの引き継ぎを含める。CLIを使うことで、運用チームが既に持つshell・scriptの知識を活用できる。</p><div class=\"insight\"><span class=\"dialog-kicker\">ADOPTION PATH</span><p>Phase 1: CLI bridge → Phase 2: A2A interoperability → Phase 3: 必要な経路だけnative A2A化。</p></div>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>A2A CLIの認証、streaming、JSON出力の成熟</li><li>CLIをcoding harnessへ組み込む公式パターン</li><li>A2A SDK間の互換性とIntegration Testing Kit</li><li>A2AからMCP Toolへ至るend-to-end trace</li></ul>"
      }
    ],
    "sources": [
      [
        "A2A CLI repository",
        "https://github.com/a2aproject/a2a-cli"
      ],
      [
        "A2A Go SDK",
        "https://github.com/a2aproject/a2a-go"
      ],
      [
        "A2A project",
        "https://github.com/a2aproject/A2A"
      ]
    ]
  },
  {
    "date": "2026-09-23",
    "level": "MEDIUM",
    "tags": [
      "A2A",
      "Operations"
    ],
    "title": "A2Aは仕様書から、検証可能な実装ecosystemへ",
    "summary": "Specification、複数言語SDK、CLI、Inspector、TCK・ITKが揃うことで、Agent間通信をCIで確認できる段階へ進んでいる。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p>A2Aの価値を判断する材料が、protocol specificationだけではなくなってきた。複数言語のSDK、CLI、Inspector、TCK、Integration Testing Kitが揃い、<strong>実装して接続し、互換性を試験する一連の道具</strong>が形成されている。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p>A2A projectではSpecificationと複数SDK、CLI、テスト関連リポジトリが活発に更新された。個々のcommitを正式な仕様変更とみなすことはできないが、protocolと実装・検証ツールが並行して整備されていることは確認できる。</p><p>Integration Testing Kitは、異なるSDK実装とversionをまたいだ互換性を確認することを目的としている。JSON-RPC、gRPC、HTTP+JSON/REST、streamingを含む経路を対象にしており、異種Agentの接続試験に使える。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<p><strong>A2A — HIGH</strong><br>Specification → SDK → CLI / Inspector → TCK / ITKという開発・検証チェーンが見えてきた。A2Aを単なる通信仕様ではなく、実装ecosystemとして評価できる材料が増えている。</p><p><strong>MCP — MEDIUM</strong><br>A2AがAgent間の接続を扱い、MCPがAgentとToolの接続を扱う構成では、それぞれのconformanceを別に確認する必要がある。</p><p><strong>agentgateway / Agent Router — WATCH</strong><br>A2AとMCPの通信をgatewayへ集約する場合、protocolごとの認証・policy・traceをどう統一するかが次の論点になる。</p>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>AAIFのHosted ProjectsやWorking Groupsについて、この日の観測では新規加入や卒業に相当する正式変更を確認していない。Technical Committeeやproject proposalsの正式な更新と、個別repositoryの活動は分けて記録する。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>A2A ecosystemをKubernetesにたとえるなら、APIだけでなくclient libraries、操作用CLI、inspection、conformanceが揃う過程にある。成熟度は異なるが、productionで相互運用性を維持するには同じ種類の道具が必要になる。</p><p>Agent systemの品質は、LLMの回答だけでは決まらない。通信が仕様に適合し、異なるSDKでも同じtaskやeventを扱い、失敗時の状態が一貫していることが前提になる。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>Incident Agent → Diagnostic Agent → MCP Gateway → Infrastructureという構成なら、テストを次の3層へ分ける。</p><ul><li><strong>A2A protocol test</strong>：Agent Card、task、message、streaming、error model</li><li><strong>MCP protocol test</strong>：tool discovery、tool call、authorization、result</li><li><strong>業務E2E test</strong>：実際のアラートから正しい調査結果へ到達できるか</li></ul><p>この分割により、protocol不整合とAgentの推論ミスを混同しにくくなる。CIではTCK・ITKとconformanceを回し、定期的な業務シナリオでend-to-endを確認する構成が現実的だ。</p><div class=\"insight\"><span class=\"dialog-kicker\">OPERATOR NOTE</span><p>「回答が合っていた」だけでPoCを完了させず、異なるSDK、timeout、再接続、途中失敗も試験対象にする。</p></div>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>A2Aの次期正式仕様とrelease notes</li><li>各SDKが同じ仕様へ追随するまでの時間差</li><li>TCKとITKのcoverage、CIへの組み込み例</li><li>MCP Conformanceとの組み合わせ</li><li>Identity & Trust、Observability & Traceabilityの設計</li></ul>"
      }
    ],
    "sources": [
      [
        "A2A specification",
        "https://github.com/a2aproject/A2A"
      ],
      [
        "A2A Integration Testing Kit",
        "https://github.com/a2aproject/a2a-itk"
      ],
      [
        "A2A CLI",
        "https://github.com/a2aproject/a2a-cli"
      ]
    ]
  },
  {
    "date": "2026-09-22",
    "level": "HIGH",
    "tags": [
      "MCP",
      "Security",
      "Operations"
    ],
    "title": "MCPは「接続する技術」から「壊さず運用する基盤」へ",
    "summary": "Go SDKのresource exhaustion対策とprotocol version制御から、多数のMCP Serverを安全に運用するControl Planeを考える。",
    "sections": [
      {
        "heading": "今日のシグナル",
        "html": "<p>MCP Go SDKの更新は、新機能の追加よりも<strong>大量接続されたMCPを壊さず、安全に運用するためのhardening</strong>が中心になった。MCPの開発重心がprotocol designだけでなくproduction engineeringへ移っている。</p>"
      },
      {
        "heading": "重要ニュース",
        "html": "<p>Go SDKではsession leak、deadlock、teardown時のhang、resource exhaustionに関する修正が進んだ。JSONのnesting、SSE event、stdio JSON-RPC frame、OAuth dynamic client registration responseに上限を設け、異常または巨大な入力がserver resourceを使い切るリスクを抑えている。</p><p><code>ServerOptions.SupportedProtocolVersions</code>により、serverがadvertise・negotiationするMCP versionを明示的に制限できる。最新版を一斉に有効化せず、stagingとproductionで対応versionを変える段階的なrolloutに利用できる。</p>"
      },
      {
        "heading": "OSS別アップデート",
        "html": "<p><strong>MCP — HIGH</strong><br>2026-07-28がSDKの最新対応revisionとして維持され、その運用安定化が進んでいる。Conformance suiteをclient/server双方へ適用する動きも、実装差異を検出するうえで重要になる。</p><p><strong>A2A — MEDIUM</strong><br>Specificationと複数SDK、Integration Testing Kitの更新が続いている。MCPと同様に、protocolだけでなく実装とconformanceへ投資する流れが見える。</p><p><strong>Agent Router / agentgateway — WATCH</strong><br>数十から数百のMCP Serverを扱う場合、個別接続ではなくgatewayやrouterでversion、identity、authorization、quota、observabilityを管理する必要が出てくる。</p>"
      },
      {
        "heading": "ガバナンスと標準化",
        "html": "<p>この日の確認範囲では、AAIFへの新しいHosted Project追加やfoundation全体の正式なガバナンス変更、重大なsecurity advisoryを確認していない。大型発表がない日でも、SDKのhardeningは実運用への成熟を示すため追跡対象になる。</p>"
      },
      {
        "heading": "技術トレンド",
        "html": "<p>Agentic infrastructureの通信経路は、Agent → MCP Server → Toolという単純な形から、次のようなControl Planeを含む形へ進む。</p><ul><li>Gateway / Routerによる接続先の管理</li><li>Protocol version negotiation</li><li>Identityとauthorization</li><li>入力上限、timeout、quota</li><li>Conformanceと互換性試験</li><li>OpenTelemetryによるtraceと監査</li></ul><p>MCPのversion lifecycleはKubernetes APIやTLS versionと同様に、対応版の明示、canary、廃止計画を必要とする。</p>"
      },
      {
        "heading": "Agentic Opsへの示唆",
        "html": "<p>Prometheus、Alertmanager、CMDB、SSH automationなどをMCP化すると、将来的には多数のMCP Serverが存在する。Agentが生成するJSONやSSEを信頼済みの内部通信とみなすと、誤動作がMCP ServerのOOMやControl Plane障害へ波及する可能性がある。</p><p>したがって、<strong>Agentが生成するtrafficもuntrusted inputとして制限・検証する</strong>。Productionでは安定版だけ、Stagingでは安定版と次期版を許可するなど、version制御をcanary rolloutに利用できる。</p><div class=\"insight\"><span class=\"dialog-kicker\">POC CHECKLIST</span><p>巨大JSON、深いnesting、長大なSSE、切断、session終了、timeout、旧versionとの接続を再現し、MCP Serverとgatewayのresource使用量を確認する。</p></div>"
      },
      {
        "heading": "要ウォッチ項目",
        "html": "<ul><li>MCP Go SDKのhardeningが他言語SDKへ波及するか</li><li>2026-07-28対応とconformanceの進捗</li><li>Server側のprotocol version制御事例</li><li>Agent RouterのMCP backendとauthorization</li><li>agentgatewayとの責務境界</li><li>Identity & Trust、Observability & Traceabilityの各WG</li></ul>"
      }
    ],
    "sources": [
      [
        "MCP Go SDK releases",
        "https://github.com/modelcontextprotocol/go-sdk/releases"
      ],
      [
        "MCP specification 2026-07-28",
        "https://modelcontextprotocol.io/specification/2026-07-28"
      ],
      [
        "A2A project",
        "https://github.com/a2aproject/A2A"
      ],
      [
        "A2A Integration Testing Kit",
        "https://github.com/a2aproject/a2a-itk"
      ]
    ]
  }
];
