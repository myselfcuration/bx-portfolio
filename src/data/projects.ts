export type Project = {
  id: string;
  title: string;
  category: string;
  overview?: string;
  role?: string;
  problem?: string;
  type?: string;
  direction?: string;
};

export const sierraProject = {
  id: 'sierra-designs',
  title: '시에라아웃도어 리브랜딩',
  category: 'Brand Rebranding',
  type: '개인 프로젝트',
  direction: '도시와 자연을 잇는 관점으로 시에라아웃도어의 헤리티지를 해석하고, 자사몰과 앱에 이어가는 방향을 제안했습니다.',
  role: '시장·경쟁사 리서치, 디자인 시스템, 타이포그래피, 키비주얼 및 영상 디자인',
  problem: '아웃도어 브랜드의 헤리티지를 유지하면서, 달라진 디지털 이용 환경을 어떻게 반영할 수 있을까?',
} satisfies Project;

export const projects: Project[] = [
  sierraProject,
  {
    id: 'san-san-gear',
    title: '산산기어 UX/UI 리뉴얼',
    category: 'UX/UI Renewal',
    type: 'UX/UI 리뉴얼',
    direction: '디지털 화면에서 산산기어를 경험하는 방식을 살펴보고 UX/UI 리뉴얼을 제안했습니다.',
  },
  {
    id: 'myself-curation',
    title: '마이셀프큐레이션 신규 브랜드 런칭',
    category: 'Brand Launch',
    type: '브랜드 런칭',
    direction: '마이셀프큐레이션의 첫인상을 만들고, 새로운 브랜드를 소개하는 방식을 제안했습니다.',
  },
];
