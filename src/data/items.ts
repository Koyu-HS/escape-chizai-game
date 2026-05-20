import { ItemId } from "@/store/gameStore";

export interface ItemDef {
  id: ItemId;
  name: string;
  icon: string;
  description: string;
  effect: string;
  usableRooms: string[];
}

export const ITEMS: Record<ItemId, ItemDef> = {
  tablet: {
    id: 'tablet',
    name: '学習タブレット',
    icon: '📱',
    description: '知財の基礎知識が詰まったデジタルタブレット',
    effect: 'ヒントを表示できる（スコア-50）',
    usableRooms: ['sns', 'video', 'ai_lab', 'library', 'patent', 'trademark', 'courtroom'],
  },
  citation_key: {
    id: 'citation_key',
    name: '引用の鍵',
    icon: '🔑',
    description: '正しい引用の方法が刻まれた金色の鍵',
    effect: '引用に関する問題でヒントが表示される',
    usableRooms: ['library', 'courtroom'],
  },
  ai_lens: {
    id: 'ai_lens',
    name: 'AI解析レンズ',
    icon: '🔍',
    description: 'AI生成物の権利関係を見抜く特殊なレンズ',
    effect: 'AI画像の権利状態を分析できる',
    usableRooms: ['ai_lab', 'courtroom'],
  },
  broadcast_license: {
    id: 'broadcast_license',
    name: '配信者ライセンス',
    icon: '🎬',
    description: '適切な素材使用を証明するライセンス証',
    effect: '動画公開に必要な許可証',
    usableRooms: ['video', 'courtroom'],
  },
  material_cert: {
    id: 'material_cert',
    name: '素材利用証',
    icon: '📜',
    description: 'ライセンスを正しく理解した証明書',
    effect: 'ライセンス確認機能が使える',
    usableRooms: ['library', 'courtroom'],
  },
  patent_blueprint: {
    id: 'patent_blueprint',
    name: '特許設計図',
    icon: '📐',
    description: '新しい発明のオリジナリティを証明する設計図',
    effect: '機械の修理と特許申請ができる',
    usableRooms: ['patent', 'courtroom'],
  },
  trademark_stamp: {
    id: 'trademark_stamp',
    name: '商標スタンプ',
    icon: '🏷️',
    description: '本物と偽物のロゴを見分けるスタンプ',
    effect: '商標の真偽を判定できる',
    usableRooms: ['trademark', 'courtroom'],
  },
};
