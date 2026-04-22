export interface Topic {
  id: string;
  title: {
    en: string;
    jp: string;
  };
  overview: {
    en: string;
    jp: string;
  };
  details: {
    en: string;
    jp: string;
  };
  tcodes: string[];
  tables: string[];
  example: {
    en: string;
    jp: string;
  };
  questions: Question[];
}

export interface Question {
  id: string;
  text: {
    en: string;
    jp: string;
  };
  options: {
    en: string[];
    jp: string[];
  };
  correctIndices: number[];
  explanation: {
    en: string;
    jp: string;
  };
}

export const SD_TOPICS: Topic[] = [
  {
    id: "enterprise-structure",
    title: {
      en: "Enterprise Structure",
      jp: "企業構造 (Enterprise Structure)"
    },
    overview: {
      en: "Definition of organizational units in SAP SD like Sales Org, Dist. Channel, and Division.",
      jp: "販売組織、流通チャネル、製品部門などの SAP SD における組織単位の定義。"
    },
    details: {
      en: "The Enterprise Structure is the backbone of SAP. It defines how a company is mapped in the system. \n\nKey units: \n- Sales Organization: Top level unit responsible for distributing goods.\n- Distribution Channel: Method of sales (Wholesale, Retail).\n- Division: Product grouping.\n- Sales Area: Combination of the above three.",
      jp: "企業構造は SAP の基盤です。企業がシステム内でどのようにマッピングされるかを定義します。\n\n主な単位:\n- 販売組織: 商品の流通を担当する最上位の単位。\n- 流通チャネル: 販売方法（卸売、小売）。\n- 製品部門: 製品のグループ化。\n- 販売エリア: 上記 3 つの組み合わせ。"
    },
    tcodes: ["OX02", "OVX5", "OVXG", "SPRO"],
    tables: ["TVKO", "TVTW", "TSPA", "TVTA"],
    example: {
      en: "Himanshu is setting up the Sales Area for Gupta Company (Indian entity). He defines the Sales Org 2000 to represent their domestic sales operations.",
      jp: "Himanshu は Gupta Company (インド法人) の販売エリアを設定しています。彼は国内販売業務を表すために販売組織 2000 を定義します。"
    },
    questions: [
      {
        id: "q-es-1",
        text: {
          en: "Which units combine to form a Sales Area?",
          jp: "販売エリアを構成する単位はどれですか？"
        },
        options: {
          en: ["Sales Organization", "Distribution Channel", "Division", "Plant"],
          jp: ["販売組織", "流通チャネル", "製品部門", "プラント"]
        },
        correctIndices: [0, 1, 2],
        explanation: {
          en: "A Sales Area is a unique combination of Sales Org + Dist. Channel + Division. Plant is an assignment but not part of the 'Sales Area' definition itself.",
          jp: "販売エリアは、販売組織 + 流通チャネル + 製品部門の独自の組み合わせです。プラントは割り当てられますが、「販売エリア」の定義自体の一部ではありません。"
        }
      }
    ]
  },
  {
    id: "master-data",
    title: {
      en: "Master Data (S/4HANA BP)",
      jp: "マスタデータ (S/4HANA BP)"
    },
    overview: {
      en: "Configuration of Business Partners (BP) and Material Master in S/4HANA.",
      jp: "S/4HANA におけるビジネスパートナー (BP) と品目マスタの設定。"
    },
    details: {
      en: "In S/4HANA, the classic Customer Master is replaced by the Business Partner (BP) approach. \n\nKey Concepts:\n- BP Role: FLCU00 (FI Customer), FLCU01 (Sales Customer).\n- Material Master: Extended to Sales Org and Plant.\n- CMIR: Maps customer material numbers to internal numbers.",
      jp: "S/4HANA では、従来の得意先マスタはビジネスパートナー (BP) アプローチに置き換えられています。\n\n主なコンセプト:\n- BP ロール: FLCU00 (FI 得意先)、FLCU01 (販売得意先)。\n- 品目マスタ: 販売組織およびプラントに拡張されます。\n- CMIR: 得意先の品目番号を内部番号にマッピングします。"
    },
    tcodes: ["BP", "MM01", "VD51"],
    tables: ["BUT000", "KNA1", "MARA", "KNVV"],
    example: {
      en: "Rita creates a new Business Partner for Raju Music Company's international distributors. She ensures the BP has the role FLCU01 for their Global Sales Area.",
      jp: "Rita は、Raju Music Company の国際的なディストリビューター向けに新しいビジネスパートナーを作成します。彼女は、BP がグローバル販売エリアに対してロール FLCU01 を持っていることを確認します。"
    },
    questions: [
      {
        id: "q-md-1",
        text: {
          en: "Which BP Role is required for Sales Area data in S/4HANA?",
          jp: "S/4HANA で販売エリアデータに必要な BP ロールはどれですか？"
        },
        options: {
          en: ["FLCU00", "FLCU01", "BUP001", "FLVN01"],
          jp: ["FLCU00", "FLCU01", "BUP001", "FLVN01"]
        },
        correctIndices: [1],
        explanation: {
          en: "FLCU01 is the standard role for Sales Area (SD) data. FLCU00 is for Company Code (FI) data.",
          jp: "FLCU01 は販売エリア (SD) データの標準ロールです。FLCU00 は会社コード (FI) データ用です。"
        }
      }
    ]
  },
  {
    id: "pricing",
    title: {
      en: "Pricing (Condition Technique)",
      jp: "価格決定 (価格決定手法)"
    },
    overview: {
      en: "Configuring Pricing Procedures using Condition Tables, Access Sequences, and Condition Types.",
      jp: "条件テーブル、検索順序、および条件タイプを使用した価格決定手続の設定。"
    },
    details: {
      en: "Pricing in SD uses the Condition Technique. \n\nComponents:\n- Condition Table: Fields for searching records.\n- Access Sequence: Search priority.\n- Condition Type: e.g., PR00 (Price), K007 (Discount).\n- Pricing Procedure: The sequence of conditions.",
      jp: "SD の価格決定は価格決定手法を使用します。\n\nコンポーネント:\n- 条件テーブル: レコードを検索するためのフィールド。\n- 検索順序: 検索の優先順位。\n- 条件タイプ: 例: PR00 (価格)、K007 (割引)。\n- 価格決定手続: 条件の順序。"
    },
    tcodes: ["V/08", "V/06", "V/07", "VK11"],
    tables: ["KONH", "KONP", "KONV"],
    example: {
      en: "Rajan is configuring a multi-currency pricing procedure for a US Company. He sets up the condition PR00 to fetch prices in USD for North American customers.",
      jp: "Rajan は、米国企業向けに多通貨価格決定手続を設定しています。彼は、北米の得意先向けに米ドルで価格を取得するように条件 PR00 を設定します。"
    },
    questions: [
      {
        id: "q-pr-1",
        text: {
          en: "Which three parameters determine the Pricing Procedure?",
          jp: "価格決定手続を決定する 3 つのパラメータはどれですか？"
        },
        options: {
          en: ["Sales Area", "Document Pricing Procedure", "Customer Pricing Procedure", "Material Group"],
          jp: ["販売エリア", "伝票価格決定手続", "得意先価格決定手続", "品目グループ"]
        },
        correctIndices: [0, 1, 2],
        explanation: {
          en: "Pricing Procedure is determined by: Sales Area (Sales Org + Dist Ch + Div) + Doc Pricing Proc + Cust Pricing Proc (from Customer Master).",
          jp: "価格決定手続は、販売エリア (販売組織 + 流通チャネル + 製品部門) + 伝票価格決定手続 + 得意先価格決定手続 (得意先マスタより) によって決定されます。"
        }
      }
    ]
  },
  {
    id: "copy-control",
    title: {
      en: "Copy Control",
      jp: "コピー管理 (Copy Control)"
    },
    overview: {
      en: "Automation of data transfer from one document to another (Order to Delivery).",
      jp: "ドキュメントからドキュメントへのデータ転送の自動化 (受注から出荷)。"
    },
    details: {
      en: "Copy Control ensures that data (Header, Item, Schedule Line) flows correctly between documents. \n\nLevels:\n- Header: VBRK to VBAK, etc.\n- Item: Copying quantities and pricing.\n- Routines: VOFM routines can be used to control logic.",
      jp: "コピー管理により、データ (ヘッダ、明細、納入日程行) がドキュメント間で正しく流れるようになります。\n\nレベル:\n- ヘッダ: VBRK から VBAK など。\n- 明細: 数量と価格のコピー。\n- ルーチン: VOFM ルーチンを使用してロジックを制御できます。"
    },
    tcodes: ["VTAA", "VTLA", "VTFL"],
    tables: ["TVCPA", "TVCPF"],
    example: {
      en: "Vivek implements Copy Control for an Indian Logistics company to automate the flow from Sales Orders to Outbound Deliveries, ensuring that Riya's shipping notes are preserved.",
      jp: "Vivek はインドの物流会社向けにコピー管理を導入し、受注から出荷伝票へのフローを自動化し、Riya の出荷ノートが保持されるようにします。"
    },
    questions: [
      {
        id: "q-cc-1",
        text: {
          en: "Which T-code is used for Copy Control from Sales Order to Delivery?",
          jp: "受注から出荷へのコピー管理に使用されるトランザクションコードはどれですか？"
        },
        options: {
          en: ["VTAA", "VTLA", "VTFL", "VTAF"],
          jp: ["VTAA", "VTLA", "VTFL", "VTAF"]
        },
        correctIndices: [1],
        explanation: {
          en: "VTLA is used for Order (V) to Delivery (L) copy control.",
          jp: "VTLA は受注 (V) から出荷 (L) へのコピー管理に使用されます。"
        }
      }
    ]
  },
  {
    id: "shipping-delivery",
    title: {
      en: "Shipping & Delivery",
      jp: "出荷および配送 (Shipping & Delivery)"
    },
    overview: {
      en: "The logistics part of SD: Picking, Packing, and Post Goods Issue (PGI).",
      jp: "SD のロジスティクス部分：ピッキング、梱包、および出庫確認 (PGI)。"
    },
    details: {
      en: "Shipping involves creating a Delivery document. \n\nSteps:\n1. Shipping Point Determination\n2. Picking (WM/EWM integration)\n3. Packing\n4. Post Goods Issue (PGI) - this updates the inventory.",
      jp: "配送には、出荷伝票の作成が含まれます。\n\nステップ:\n1. 出荷ポイントの決定\n2. ピッキング (WM/EWM 統合)\n3. 梱包\n4. 出庫確認 (PGI) - これにより在庫が更新されます。"
    },
    tcodes: ["VL01N", "VL02N", "VLPOD"],
    tables: ["LIKP", "LIPS", "VEKP"],
    example: {
      en: "Pankaj manages the shipping operations at Raju Music Company. He uses VL01N to create deliveries for the latest music gear being sent to customers in Mumbai.",
      jp: "Pankaj は Raju Music Company の出荷業務を管理しています。彼は VL01N を使用して、ムンバイの得意先に送信される最新の楽器の出荷伝票を作成します。"
    },
    questions: [
      {
        id: "q-sh-1",
        text: {
          en: "What three things determine the Shipping Point?",
          jp: "出荷ポイントを決定する 3 つの要素は何ですか？"
        },
        options: {
          en: ["Shipping Condition", "Loading Group", "Plant", "Sales Org"],
          jp: ["出荷条件", "積載グループ", "プラント", "販売組織"]
        },
        correctIndices: [0, 1, 2],
        explanation: {
          en: "Shipping Point is determined by: Shipping Condition (Customer) + Loading Group (Material) + Delivering Plant.",
          jp: "出荷ポイントは、出荷条件 (得意先) + 積載グループ (品目) + 納入プラントによって決定されます。"
        }
      }
    ]
  },
  {
    id: "billing",
    title: {
      en: "Billing & Invoicing",
      jp: "請求および請求書作成 (Billing & Invoicing)"
    },
    overview: {
      en: "Creation of Invoices and integration with FI for revenue recognition.",
      jp: "請求書の作成と収益認識のための FI との統合。"
    },
    details: {
      en: "Billing is the final step in the SD cycle. It creates the Accounting Document. \n\nKey Concepts:\n- Billing Type: F2 (Invoice), G2 (Credit Memo).\n- Revenue Account Determination: Linking SD to FI via T-Code VKOA.",
      jp: "請求は SD サイクルの最終ステップです。会計伝票を作成します。\n\n主なコンセプト:\n- 請求タイプ: F2 (請求書)、G2 (クレジットメモ)。\n- 収益勘定決定: トランザクションコード VKOA を介して SD を FI にリンクします。"
    },
    tcodes: ["VF01", "VF04", "VKOA"],
    tables: ["VBRK", "VBRP"],
    example: {
      en: "Dheeraj works at a major US Company where he configures VF01 to automate billing. He ensures the revenue flows correctly to the US Finance ledger.",
      jp: "Dheeraj は米国の主要企業で働いており、請求を自動化するために VF01 を設定しています。彼は、収益が米国の財務元帳に正しく流れるようにします。"
    },
    questions: [
      {
        id: "q-bl-1",
        text: {
          en: "Which table stores Billing Header data?",
          jp: "請求ヘッダデータが保存されているテーブルはどれですか？"
        },
        options: {
          en: ["VBRP", "VBRK", "VBAK", "LIKP"],
          jp: ["VBRP", "VBRK", "VBAK", "LIKP"]
        },
        correctIndices: [1],
        explanation: {
          en: "VBRK stores Billing Header data, while VBRP stores Item data.",
          jp: "VBRK は請求ヘッダデータを保存し、VBRP は明細データを保存します。"
        }
      }
    ]
  },
  {
    id: "output-determination",
    title: {
      en: "Output Determination",
      jp: "出力決定 (Output Determination)"
    },
    overview: {
      en: "Logic for printing or emailing documents (Invoices, Order Confirmations).",
      jp: "ドキュメント (請求書、受注確認書) の印刷またはメール送信のロジック。"
    },
    details: {
      en: "Output Determination uses the Condition Technique to decide which document to send to the customer. \n\nComponents:\n- Output Type: BA00 (受注)、RD00 (請求書)。\n- Transmission Medium: Print, Email, EDI/IDoc.",
      jp: "出力決定は、価格決定手法を使用して得意先に送信するドキュメントを決定します。\n\nコンポーネント:\n- 出力タイプ: BA00 (受注)、RD00 (請求書)。\n- 送信媒体: 印刷、メール、EDI/IDoc。"
    },
    tcodes: ["NACE", "VV11", "VV31"],
    tables: ["NAST"],
    example: {
      en: "Riya at Gupta Company sets up the output for domestic clients in India. She configures T-Code NACE so that order confirmations are automatically emailed to customers like Raju.",
      jp: "Gupta Company の Riya は、インド国内のクライアント向けに出力を設定しています。彼女はトランザクションコード NACE を設定して、Raju のような得意先に受注確認が自動的にメールで送信されるようにします。"
    },
    questions: [
      {
        id: "q-od-1",
        text: {
          en: "Which T-Code is the central place for Output configuration?",
          jp: "出力設定の中央の場所となるトランザクションコードはどれですか？"
        },
        options: {
          en: ["V/08", "NACE", "VKOA", "SPRO"],
          jp: ["V/08", "NACE", "VKOA", "SPRO"]
        },
        correctIndices: [1],
        explanation: {
          en: "NACE is the central transaction for Output Determination configuration in SAP ECC and S/4HANA (classic).",
          jp: "NACE は、SAP ECC および S/4HANA (クラシック) における出力決定設定のセントラルトランザクションです。"
        }
      }
    ]
  },
  {
    id: "idoc",
    title: {
      en: "IDoc (Electronic Data Interchange)",
      jp: "IDoc (電子データ交換)"
    },
    overview: {
      en: "Integration of SAP with external systems for automated order processing.",
      jp: "自動受注処理のための SAP と外部システムの統合。"
    },
    details: {
      en: "IDoc (Intermediate Document) is used for EDI. \n\nKey Concepts:\n- Message Type: ORDERS, INVOIC.\n- Partner Profile: Defining who receives/sends IDocs.\n- Monitoring: Checking IDoc status.",
      jp: "IDoc (Intermediate Document) は EDI に使用されます。\n\n主なコンセプト:\n- メッセージタイプ: ORDERS、INVOIC。\n- パートナープロファイル: IDoc の受信者/送信者の定義。\n- モニタリング: IDoc ステータスの確認。"
    },
    tcodes: ["WE20", "WE02", "WE05", "BD87"],
    tables: ["EDIDC", "EDID4"],
    example: {
      en: "Himanshu monitors the IDoc flow between an Indian supplier and a US Company. He uses WE02 to troubleshoot any ORDERS IDoc failures.",
      jp: "Himanshu は、インドのサプライヤーと米国企業の間の IDoc フローを監視しています。彼は WE02 を使用して ORDERS IDoc の失敗をトラブルシューティングします。"
    },
    questions: [
      {
        id: "q-id-1",
        text: {
          en: "Which transaction is used to define Partner Profiles for IDocs?",
          jp: "IDoc のパートナープロファイルを定義するために使用されるトランザクションはどれですか？"
        },
        options: {
          en: ["WE21", "WE20", "WE02", "BD64"],
          jp: ["WE21", "WE20", "WE02", "BD64"]
        },
        correctIndices: [1],
        explanation: {
          en: "WE20 is used to maintain Partner Profiles for both inbound and outbound IDocs.",
          jp: "WE20 は、受信および送信両方の IDoc のパートナープロファイルを更新するために使用されます。"
        }
      }
    ]
  },
  {
    id: "aatp",
    title: {
      en: "Advanced ATP (aATP)",
      jp: "拡張利用可能在庫確認 (aATP)"
    },
    overview: {
      en: "S/4HANA Innovation for better availability checks and product allocation.",
      jp: "在庫確認と製品割当を改善するための S/4HANA の革新。"
    },
    details: {
      en: "aATP is one of the biggest changes in S/4HANA Sales. \n\nKey Features:\n- Product Allocation (PAL)\n- Back-Order Processing (BOP)\n- Release for Delivery (RefD)\n- Alternative-Based Confirmation (ABC)",
      jp: "aATP は S/4HANA Sales における最大の変更点の 1 つです。\n\n主な機能:\n- 製品割当 (PAL)\n- バックオーダー処理 (BOP)\n- 出荷承認 (RefD)\n- 代替基準確認 (ABC)"
    },
    tcodes: ["BOP", "PAL"],
    tables: ["ATP_CHECK_RESULT"],
    example: {
      en: "Rajan at an Indian Tech Giant configures Product Allocation (PAL) to ensure that Himanshu and Rita's priority orders are confirmed before the stock runs out.",
      jp: "インドのテック大手の Rajan は、在庫がなくなる前に Himanshu と Rita の優先注文が確認されるように、製品割当 (PAL) を設定します。"
    },
    questions: [
      {
        id: "q-aa-1",
        text: {
          en: "What are the core features of S/4HANA aATP?",
          jp: "S/4HANA aATP の主な機能は何ですか？"
        },
        options: {
          en: ["Product Allocation", "Back-Order Processing", "Material Ledger", "Alternative-Based Confirmation"],
          jp: ["製品割当", "バックオーダー処理", "品目元帳", "代替基準確認"]
        },
        correctIndices: [0, 1, 3],
        explanation: {
          en: "aATP includes PAL, BOP, and ABC. Material Ledger is a finance/MM feature, not part of aATP.",
          jp: "aATP には PAL、BOP、ABC が含まれます。品目元帳は財務/MM の機能であり、aATP の一部ではありません。"
        }
      }
    ]
  }
];
