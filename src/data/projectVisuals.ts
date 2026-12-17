import sierraImage from '../assets/placeholders/sierra.jpg';
import sierraImageSmall from '../assets/placeholders/sierra-small.jpg';
import sansanImage from '../assets/placeholders/sansan.jpg';
import sansanImageSmall from '../assets/placeholders/sansan-small.jpg';
import myselfImage from '../assets/placeholders/myself.jpg';
import myselfImageSmall from '../assets/placeholders/myself-small.jpg';
import { sierraProject } from './projects';

type ProjectVisual = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
};

export const sierraVisual = {
  src: sierraImage,
  srcSet: `${sierraImageSmall} 640w, ${sierraImage} 1600w`,
  width: 1600,
  height: 900,
  alt: '구름이 낮게 걸린 산등성이에 자리한 주황색 텐트',
};

export const projectVisuals: Partial<Record<string, ProjectVisual>> = {
  [sierraProject.id]: sierraVisual,
  'san-san-gear': {
    src: sansanImage,
    srcSet: `${sansanImageSmall} 640w, ${sansanImage} 800w`,
    width: 800,
    height: 1000,
    alt: '회색 콘크리트 벽 앞 의자 위에 놓인 검은색 후드 재킷',
  },
  'myself-curation': {
    src: myselfImage,
    srcSet: `${myselfImageSmall} 640w, ${myselfImage} 800w`,
    width: 800,
    height: 1000,
    alt: '붉은 접시와 과일 옆에 놓인 파란색 표지의 책',
  },
};
