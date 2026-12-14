export type Project = {
  id: string;
  title: string;
  category: string;
  overview?: string;
  role?: string;
  problem?: string;
};

export const projects: Project[] = [
  {
    id: 'sierra-designs',
    title: '시에라아웃도어 리브랜딩',
    category: 'Brand Rebranding',
    overview: '리브랜딩을 통해 브랜드의 헤리티지를 오늘의 자사몰과 앱에 이어가는 개인 프로젝트입니다.',
    role: '시장·경쟁사 리서치, 디자인 시스템, 타이포그래피, 키비주얼 및 영상 디자인',
    problem: '브랜드의 헤리티지를 유지하면서 달라진 디지털 이용 환경을 어떻게 반영할 수 있을까? 도시와 자연의 경계를 허무는 방향으로 자사몰과 앱에서 일관된 브랜드 경험을 제안했습니다.',
  },
  {
    id: 'san-san-gear',
    title: '산산기어 UX/UI 리뉴얼',
    category: 'UX/UI Renewal',
  },
  {
    id: 'myself-curation',
    title: '마이셀프큐레이션 신규 브랜드 런칭',
    category: 'Brand Launch',
  },
];
