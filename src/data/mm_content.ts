import { Topic } from './sd_content';

export const MM_TOPICS: Topic[] = [
  {
    id: "mm-org-structure",
    title: {
      en: "MM Org Structure",
      jp: "MM 組織構造 (MM Org Structure)"
    },
    overview: {
      en: "Defining Plants, Storage Locations, and Purchasing Organizations.",
      jp: "プラント、保管場所、および購買組織の定義。"
    },
    details: {
      en: "The MM Org Structure defines the physical and logical layout of materials management. \n\nKey Units:\n- Plant: Where materials are stored or produced.\n- Storage Location: Sub-unit of a plant.\n- Purchasing Organization: Negotiates terms with vendors.\n- Purchasing Group: Responsible for day-to-day buying.",
      jp: "MM 組織構造は、在庫管理の物理的および論理的なレイアウトを定義します。\n\n主な単位:\n- プラント: 品目が保管または製造される場所。\n- 保管場所: プラントのサブユニット。\n- 購買組織: 仕入先と条件を交渉します。\n- 購買グループ: 日々の購買業務を担当します。"
    },
    tcodes: ["OX10", "OX09", "OX08"],
    tables: ["T001W", "T001L", "T024E"],
    example: {
      en: "Vivek defines a new Plant for Gupta Company in Pune. He assigns it to the Company Code and sets up a central Purchasing Organization for their Indian operations.",
      jp: "Vivek はプネの Gupta Company 向けに新しいプラントを定義します。彼はそれを会社コードに割り当て、インド国内業務向けに中央購買組織を設定します。"
    },
    questions: [
      {
        id: "q-mm-os-1",
        text: {
          en: "Which unit is responsible for negotiating pricing with vendors?",
          jp: "仕入先と価格を交渉する責任がある単位はどれですか？"
        },
        options: {
          en: ["Purchasing Organization", "Purchasing Group", "Plant", "Storage Location"],
          jp: ["購買組織", "購買グループ", "プラント", "保管場所"]
        },
        correctIndices: [0],
        explanation: {
          en: "The Purchasing Organization is the legal entity that negotiates conditions with vendors.",
          jp: "購買組織は、仕入先と条件を交渉する法的な単位です。"
        }
      }
    ]
  },
  {
    id: "mm-master-data",
    title: {
      en: "MM Master Data",
      jp: "MM マスタデータ (MM Master Data)"
    },
    overview: {
      en: "Material Master and Business Partner (Vendor) configuration.",
      jp: "品目マスタとビジネスパートナー (仕入先) の設定。"
    },
    details: {
      en: "MM Master Data drives the procurement process. \n\nKey Concepts:\n- Material Master: Views like Basic, Purchasing, MRP, and Accounting.\n- Vendor (BP): In S/4HANA, vendors are managed via BP role FLVN00 (FI) and FLVN01 (Purchasing).\n- Info Record: Links material and vendor with pricing.",
      jp: "MM マスタデータは調達プロセスを推進します。\n\n主なコンセプト:\n- 品目マスタ: 基本データ、購買、MRP、会計などのビュー。\n- 仕入先 (BP): S/4HANA では、仕入先は BP ロール FLVN00 (FI) および FLVN01 (購買) を介して管理されます。\n- 情報レコード: 品目と仕入先を価格とともにリンクします。"
    },
    tcodes: ["MM01", "BP", "ME11"],
    tables: ["MARA", "MARC", "LFA1", "EINA"],
    example: {
      en: "Rita at Raju Music Company creates a Purchase Info Record (ME11) for high-quality guitar strings, linking the Indian supplier to their central plant.",
      jp: "Raju Music Company の Rita は、高品質のギターの弦の購買情報レコード (ME11) を作成し、インドのサプライヤーを中央プラントにリンクします。"
    },
    questions: [
      {
        id: "q-mm-md-1",
        text: {
          en: "Which BP Role is required for Purchasing data in S/4HANA?",
          jp: "S/4HANA で購買データに必要な BP ロールはどれですか？"
        },
        options: {
          en: ["FLVN00", "FLVN01", "FLCU01", "BUP001"],
          jp: ["FLVN00", "FLVN01", "FLCU01", "BUP001"]
        },
        correctIndices: [1],
        explanation: {
          en: "FLVN01 is used for Purchasing (MM) data, while FLVN00 is for FI (Vendor) data.",
          jp: "FLVN01 は購買 (MM) データに使用され、FLVN00 は FI (仕入先) データに使用されます。"
        }
      }
    ]
  },
  {
    id: "p2p-cycle",
    title: {
      en: "Procure-to-Pay (P2P)",
      jp: "調達から支払 (P2P)"
    },
    overview: {
      en: "The full purchasing cycle from Requisition to Invoice.",
      jp: "依頼から請求までの完全な購買サイクル。"
    },
    details: {
      en: "The P2P cycle covers:\n1. Purchase Requisition (PR)\n2. Purchase Order (PO)\n3. Goods Receipt (GR)\n4. Invoice Verification (MIRO)",
      jp: "P2P サイクルは以下をカバーします:\n1. 購買依頼 (PR)\n2. 購買発注 (PO)\n3. 入庫 (GR)\n4. 請求書照合 (MIRO)"
    },
    tcodes: ["ME21N", "MIGO", "MIRO", "ME51N"],
    tables: ["EKKO", "EKPO", "MSEG", "RBKP"],
    example: {
      en: "Pankaj at an Indian Manufacturing Co creates a PO for raw materials. Once the truck arrives, Dheeraj performs the Goods Receipt in MIGO to update stock.",
      jp: "インドの製造会社の Pankaj は、原材料の購買発注を作成します。トラックが到着すると、Dheeraj は MIGO で入庫を実行して在庫を更新します。"
    },
    questions: [
      {
        id: "q-mm-p2p-1",
        text: {
          en: "Which transaction is used for Goods Receipt (GR)?",
          jp: "入庫 (GR) に使用されるトランザクションはどれですか？"
        },
        options: {
          en: ["MIRO", "MIGO", "ME21N", "VL01N"],
          jp: ["MIRO", "MIGO", "ME21N", "VL01N"]
        },
        correctIndices: [1],
        explanation: {
          en: "MIGO is the unified transaction for all inventory movements, including Goods Receipt.",
          jp: "MIGO は、入庫を含むすべての在庫移動のための統一されたトランザクションです。"
        }
      }
    ]
  }
];
