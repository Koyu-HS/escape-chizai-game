import { RoomId, ItemId } from "@/store/gameStore";

export interface RoomDef {
  id: RoomId;
  name: string;
  shortName: string;
  theme: string;
  description: string;
  requiredItems: ItemId[];
  awardItem: ItemId;
  unlocks: RoomId[];
  gridPos: { col: number; row: number };
}

export const ROOMS: Record<RoomId, RoomDef> = {
  entrance: {
    id: 'entrance',
    name: 'エントランス',
    shortName: 'エントランス',
    theme: 'チュートリアル',
    description: '館の入口。知的財産の基本を学ぶ場所。',
    requiredItems: [],
    awardItem: 'tablet',
    unlocks: ['sns', 'video', 'ai_lab'],
    gridPos: { col: 2, row: 3 },
  },
  sns: {
    id: 'sns',
    name: 'SNSの部屋',
    shortName: 'SNS室',
    theme: '著作権・転載',
    description: 'Instagram/TikTok風のSNS画面。無断転載の罠が潜む。',
    requiredItems: [],
    awardItem: 'citation_key',
    unlocks: ['library'],
    gridPos: { col: 1, row: 2 },
  },
  video: {
    id: 'video',
    name: '動画配信の部屋',
    shortName: '動画室',
    theme: '動画・音楽利用',
    description: 'YouTube風の編集画面。収益化できる動画を作れるか？',
    requiredItems: [],
    awardItem: 'broadcast_license',
    unlocks: ['library'],
    gridPos: { col: 3, row: 2 },
  },
  ai_lab: {
    id: 'ai_lab',
    name: 'AI研究室',
    shortName: 'AI研究室',
    theme: '生成AI',
    description: '最先端のAI研究施設。AI生成物の権利を見極めろ。',
    requiredItems: [],
    awardItem: 'ai_lens',
    unlocks: ['library'],
    gridPos: { col: 4, row: 2 },
  },
  library: {
    id: 'library',
    name: 'フリー素材図書館',
    shortName: '図書館',
    theme: 'ライセンス',
    description: 'デジタル図書館。正しいライセンスの素材のみ使用可能。',
    requiredItems: [],
    awardItem: 'material_cert',
    unlocks: ['patent', 'trademark'],
    gridPos: { col: 2, row: 2 },
  },
  patent: {
    id: 'patent',
    name: '特許工房',
    shortName: '特許工房',
    theme: '特許',
    description: '発明の工房。既存特許と重複しない新発明を作れ。',
    requiredItems: [],
    awardItem: 'patent_blueprint',
    unlocks: ['courtroom'],
    gridPos: { col: 1, row: 1 },
  },
  trademark: {
    id: 'trademark',
    name: '商標ギャラリー',
    shortName: '商標室',
    theme: '商標',
    description: 'ロゴの展示室。本物と偽物を見分けろ。',
    requiredItems: [],
    awardItem: 'trademark_stamp',
    unlocks: ['courtroom'],
    gridPos: { col: 3, row: 1 },
  },
  courtroom: {
    id: 'courtroom',
    name: '最終法廷',
    shortName: '最終法廷',
    theme: '総合問題',
    description: '館の管理人の違法行為を暴く最終決戦。全アイテムが必要。',
    requiredItems: ['tablet', 'citation_key', 'ai_lens', 'broadcast_license', 'material_cert', 'patent_blueprint', 'trademark_stamp'],
    awardItem: 'tablet',
    unlocks: [],
    gridPos: { col: 2, row: 0 },
  },
};

export const ROOM_ORDER: RoomId[] = ['entrance', 'sns', 'video', 'ai_lab', 'library', 'patent', 'trademark', 'courtroom'];
