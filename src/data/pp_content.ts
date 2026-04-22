import { Topic } from './sd_content';

export const PP_TOPICS: Topic[] = [
  {
    id: "pp-master-data",
    title: {
      en: "PP Master Data",
      jp: "PP マスタデータ (PP Master Data)"
    },
    overview: {
      en: "The building blocks: BOM, Routing, and Work Centers.",
      jp: "構築ブロック：BOM、作業手順、および作業区。"
    },
    details: {
      en: "PP Master Data defines how products are manufactured. \n\nKey Concepts:\n- BOM (Bill of Materials): List of components needed.\n- Routing: The sequence of operations (steps).\n- Work Center: Where the work happens (Machine/Person).",
      jp: "PP マスタデータは、製品がどのように製造されるかを定義します。\n\n主なコンセプト:\n- BOM (部品表): 必要なコンポーネントのリスト。\n- 作業手順: 作業の順序 (ステップ)。\n- 作業区: 作業が行われる場所 (機械/人)。"
    },
    tcodes: ["CS01", "CA01", "CR01"],
    tables: ["MAST", "STKO", "MAPL", "PLKO"],
    example: {
      en: "Himanshu at Raju Music Company creates a BOM for a high-end amplifier. He lists all the electronic components required to build it.",
      jp: "Raju Music Company の Himanshu は、ハイエンドアンプの BOM を作成します。彼は、それを構築するために必要なすべての電子部品をリストします。"
    },
    questions: [
      {
        id: "q-pp-md-1",
        text: {
          en: "Which master data defines the sequence of steps to manufacture a product?",
          jp: "製品を製造するためのステップの順序を定義するマスタデータはどれですか？"
        },
        options: {
          en: ["BOM", "Routing", "Work Center", "Material Master"],
          jp: ["BOM", "作業手順", "作業区", "品目マスタ"]
        },
        correctIndices: [1],
        explanation: {
          en: "Routing defines the sequence of operations, work centers, and times required for manufacturing.",
          jp: "作業手順は、製造に必要な作業の順序、作業区、および時間を定義します。"
        }
      }
    ]
  }
];
