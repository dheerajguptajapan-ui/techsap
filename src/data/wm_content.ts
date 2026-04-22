import { Topic } from './sd_content';

export const WM_TOPICS: Topic[] = [
  {
    id: "wm-org-structure",
    title: {
      en: "WM Org Structure",
      jp: "WM 組織構造 (WM Org Structure)"
    },
    overview: {
      en: "Warehouse Number, Storage Types, and Bins.",
      jp: "倉庫番号、保管域タイプ、および棚番。"
    },
    details: {
      en: "WM manages stock at the bin level. \n\nKey Units:\n- Warehouse Number: Highest level in WM.\n- Storage Type: Physical or logical area (e.g., High-rack, Shelf).\n- Storage Bin: The exact location where material is stored.",
      jp: "WM は棚番レベルで在庫を管理します。\n\n主な単位:\n- 倉庫番号: WM の最高レベル。\n- 保管域タイプ: 物理的または論理的なエリア (例: 高層ラック、棚)。\n- 棚番: 品目が保管されている正確な場所。"
    },
    tcodes: ["LS01N", "LX02", "LT03"],
    tables: ["LAGP", "LQUA"],
    example: {
      en: "Pankaj manages the Warehouse Number 100 for Raju Music Company. He uses LX02 to check the exact bin location of every guitar in the shelf storage type.",
      jp: "Pankaj は Raju Music Company の倉庫番号 100 を管理しています。彼は LX02 を使用して、棚保管域タイプにあるすべてのギターの正確な棚番の場所を確認します。"
    },
    questions: [
      {
        id: "q-wm-os-1",
        text: {
          en: "What is the smallest unit of space in a Warehouse?",
          jp: "倉庫内の最小のスペース単位は何ですか？"
        },
        options: {
          en: ["Storage Type", "Storage Section", "Storage Bin", "Warehouse Number"],
          jp: ["保管域タイプ", "保管セクション", "棚番", "倉庫番号"]
        },
        correctIndices: [2],
        explanation: {
          en: "The Storage Bin is the smallest addressable location in a warehouse where materials are kept.",
          jp: "棚番は、品目が保管される倉庫内の最小のアドレス指定可能な場所です。"
        }
      }
    ]
  }
];
