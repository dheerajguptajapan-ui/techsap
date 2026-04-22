import { Topic } from './sd_content';

export const FICO_TOPICS: Topic[] = [
  {
    id: "fico-org-structure",
    title: {
      en: "FI Org Structure",
      jp: "FI 組織構造 (FI Org Structure)"
    },
    overview: {
      en: "The financial backbone: Company Code, Fiscal Year, and Variants.",
      jp: "財務の基盤：会社コード、会計年度、およびバリアント。"
    },
    details: {
      en: "The FI Org Structure is critical for legal reporting. \n\nKey Units:\n- Company Code: The smallest unit for which legal accounts can be drawn.\n- Chart of Accounts: List of G/L accounts.\n- Fiscal Year Variant: Defines the financial year (e.g., April to March).\n- Posting Period Variant: Controls which periods are open for posting.",
      jp: "FI 組織構造は法定報告に不可欠です。\n\n主な単位:\n- 会社コード: 法定会計を作成できる最小の単位。\n- 勘定科目表: 総勘定元帳勘定のリスト。\n- 会計年度バリアント: 会計年度を定義します (例: 4 月から 3 月)。\n- 転記期間バリアント: 転記可能な期間を制御します。"
    },
    tcodes: ["OX02", "OB13", "OB29", "OB52"],
    tables: ["T001", "T004", "T009"],
    example: {
      en: "Dheeraj configures the Fiscal Year Variant for a US Company. He ensures it follows the January-December calendar year required for US GAAP reporting.",
      jp: "Dheeraj は米国企業の会計年度バリアントを設定します。彼は、米国 GAAP 報告に必要な 1 月から 12 月の暦年に従っていることを確認します。"
    },
    questions: [
      {
        id: "q-fi-os-1",
        text: {
          en: "What is the smallest unit for which independent financial statements can be created?",
          jp: "独立した財務諸表を作成できる最小の単位は何ですか？"
        },
        options: {
          en: ["Plant", "Company Code", "Sales Organization", "Business Area"],
          jp: ["プラント", "会社コード", "販売組織", "事業領域"]
        },
        correctIndices: [1],
        explanation: {
          en: "The Company Code is the primary organizational unit for creating legal financial statements (Balance Sheet/P&L).",
          jp: "会社コードは、法定財務諸表 (貸借対照表/損益計算書) を作成するための主要な組織単位です。"
        }
      }
    ]
  },
  {
    id: "general-ledger",
    title: {
      en: "General Ledger (G/L)",
      jp: "総勘定元帳 (G/L)"
    },
    overview: {
      en: "Management of G/L Accounts and financial postings.",
      jp: "総勘定元帳勘定と財務転記の管理。"
    },
    details: {
      en: "General Ledger is the central repository for all financial data. \n\nKey Concepts:\n- G/L Master Data: P&L or Balance Sheet accounts.\n- Document Splitting: S/4HANA feature for real-time reporting by segment.\n- Document Entry: Every entry must have a Debit and Credit.",
      jp: "総勘定元帳は、すべての財務データの中央リポジトリです。\n\n主なコンセプト:\n- G/L マスタデータ: 損益または貸借対照表勘定。\n- 伝票分割: セグメントごとのリアルタイムレポートのための S/4HANA の機能。\n- 伝票入力: すべての入力には借方と貸方が必要です。"
    },
    tcodes: ["FS00", "FB01", "FAGLB03"],
    tables: ["SKA1", "SKB1", "ACDOCA"],
    example: {
      en: "Himanshu at Gupta Company creates a new Balance Sheet account using FS00. He uses the ACDOCA table to verify the real-time document postings.",
      jp: "Gupta Company の Himanshu は、FS00 を使用して新しい貸借対照表勘定を作成します。彼は ACDOCA テーブルを使用して、リアルタイムの伝票転記を確認します。"
    },
    questions: [
      {
        id: "q-fi-gl-1",
        text: {
          en: "In S/4HANA, which table is the 'Universal Journal' that stores all finance entries?",
          jp: "S/4HANA において、すべての財務仕訳を保存する「ユニバーサルジャーナル」となるテーブルはどれですか？"
        },
        options: {
          en: ["BSEG", "BKPF", "ACDOCA", "COEP"],
          jp: ["BSEG", "BKPF", "ACDOCA", "COEP"]
        },
        correctIndices: [2],
        explanation: {
          en: "ACDOCA is the Universal Journal in S/4HANA, combining FI, CO, AA, and ML into one single line-item table.",
          jp: "ACDOCA は S/4HANA のユニバーサルジャーナルであり、FI、CO、AA、および ML を 1 つの明細テーブルに統合します。"
        }
      }
    ]
  },
  {
    id: "accounts-payable",
    title: {
      en: "Accounts Payable (A/P)",
      jp: "買掛金 (A/P)"
    },
    overview: {
      en: "Managing vendor invoices and automated payments.",
      jp: "仕入先請求書と自動支払の管理。"
    },
    details: {
      en: "Accounts Payable tracks what the company owes to vendors. \n\nKey Steps:\n1. Vendor Invoice Entry\n2. Automatic Payment Program (APP)\n3. Vendor Reconciliation Accounts.",
      jp: "買掛金は、会社が仕入先に支払うべき金額を追跡します。\n\n主なステップ:\n1. 仕入先請求書の入力\n2. 自動支払プログラム (APP)\n3. 仕入先統制勘定。"
    },
    tcodes: ["FB60", "F110", "FBL1N"],
    tables: ["BSIK", "BSAK"],
    example: {
      en: "Rita at Raju Music Company processes payment for their instrument suppliers using F110. She ensures that Indian banking protocols are followed for the outgoing payment.",
      jp: "Raju Music Company の Rita は、F110 を使用して楽器サプライヤーへの支払を処理します。彼女は、支払にあたってインドの銀行プロトコルが遵守されていることを確認します。"
    },
    questions: [
      {
        id: "q-fi-ap-1",
        text: {
          en: "Which T-code is used for the Automatic Payment Program?",
          jp: "自動支払プログラムに使用されるトランザクションコードはどれですか？"
        },
        options: {
          en: ["F110", "FB60", "VF01", "MIRO"],
          jp: ["F110", "FB60", "VF01", "MIRO"]
        },
        correctIndices: [0],
        explanation: {
          en: "F110 is the central transaction for running the automated payment process for vendors and customers.",
          jp: "F110 は、仕入先および得意先向けの自動支払プロセスを実行するための中央トランザクションです。"
        }
      }
    ]
  }
];
