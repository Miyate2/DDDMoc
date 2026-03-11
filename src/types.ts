export interface IFCElement {
  id: number | string;
  type: string;
  name: string;
  storey: string;
  space?: string;
  hasFireRating: boolean;
  position: [number, number, number];
  scale: [number, number, number];
  rotation?: [number, number, number];
  environment?: '地中' | '屋内隠蔽' | '屋内露出' | '屋外';
  systemType?: string;
  material?: string;
  jointType?: string;
}

export interface CheckResultItem extends IFCElement {
  ok: boolean;
  reason: string;
}

export interface CheckResult {
  total: number;
  ok: number;
  ng: number;
  items: CheckResultItem[];
  isExploreMode: boolean;
}
