import { GuideDetails, OPENCAD_GUIDE_DETAILS } from './opencad-guide-details';
import { CAD_FORMAT_GUIDE } from './cad-format-data';
import { CASE_STUDIES } from './portfolio-data';

export interface SiteArticle {
  path: string;
  category: 'OpenCAD 사용 안내' | '제조 소프트웨어 개발 노트';
  title: string;
  description: string;
  lead: string;
  image: string;
  imageAlt: string;
  viewer?: { url: string; label: string; sampleUrl?: string };
  actions?: { path: string; label: string }[];
  figure: { src: string; srcset?: string; alt: string; caption: string; width: number; height: number };
  sections: { id: string; title: string; paragraphs: string[]; steps?: string[]; points?: string[]; table?: { caption: string; columns: string[]; rows: string[][] } }[];
  related: { path: string; label: string }[];
  sources?: { url: string; label: string }[];
  guide?: GuideDetails;
}

// Instructions follow the published OpenCAD commands. Development notes interpret
// the existing public cases; they do not introduce new experiments or customer data.
export const SITE_ARTICLES: SiteArticle[] = [
  {
    path: '/opencad/guides/open-dwg-dxf', category: 'OpenCAD 사용 안내',
    title: '무료 웹캐드로 DWG·DXF 도면 열기·편집·저장',
    description: '설치 없는 무료 웹캐드 OpenCAD로 Mac·Windows에서 DWG·DXF 도면을 열고, 새 도면을 그려 편집·저장하는 방법입니다. 지원 버전, 도면층·글꼴 확인과 PDF 출력도 안내합니다.',
    lead: '도면을 확인하거나 새로 그려야 한다면 브라우저에서 OpenCAD를 엽니다. 설치·회원가입 없이 DWG·DXF 파일을 열고 편집·저장할 수 있습니다. 예제 도면으로 조작을 익힌 뒤 내 파일을 여세요.',
    image: 'assets/og/opencad.jpg', imageAlt: 'OpenCAD 무료 DWG·DXF 2D 캐드 사용 안내.',
    viewer: { url: 'https://gyutae-kim.github.io/opencad-dwgdxf/', label: '무료 DWG·DXF 캐드 열기', sampleUrl: 'https://gyutae-kim.github.io/opencad-dwgdxf/?sample' },
    figure: { src: 'assets/opencad/viewer-2d-1440.webp', srcset: 'assets/opencad/viewer-2d-720.webp 720w, assets/opencad/viewer-2d-1440.webp 1440w', alt: 'OpenCAD에서 치수가 표시된 브래킷 예제 도면을 연 실제 화면.', caption: '예제 도면을 연 화면. 위쪽 리본과 아래쪽 명령행에서 기능을 실행합니다.', width: 1440, height: 900 },
    sections: [
      {
        id: 'free-web-cad', title: '도면이 없을 때 무료 웹캐드로 새 도면 만들기',
        paragraphs: ['도면을 보기만 하는 뷰어가 아니라 새 도면을 그리고 2D 편집도 하는 무료캐드입니다. Windows와 macOS의 브라우저에서 쓰고, 편집한 파일은 이 기기에 저장합니다.'],
        steps: ['OpenCAD 시작 화면에서 「새 도면」을 누릅니다. 받은 도면을 고치려면 「파일 열기」에서 DWG·DXF를 선택합니다.', 'LINE으로 선을, CIRCLE로 원을 그립니다. 길이와 좌표의 기준이 되는 도면 단위를 먼저 확인하고, 명령은 Esc로 종료합니다.', '도면층과 치수를 정리하고 필요한 부분을 수정합니다. 원본 파일을 고칠 때는 다른 이름으로 저장해 원본을 보존하세요.', 'DWG 또는 DXF로 저장해 편집 가능한 도면 파일을 내려받습니다. 확인용 문서는 PLOT에서 PDF로 출력합니다.'],
      },
      {
        id: 'mac-windows', title: 'Mac에서 DWG를 열거나 AutoCAD 없이 도면을 보려면',
        paragraphs: [
          'OpenCAD는 별도 CAD 설치나 회원가입 없이 최신 브라우저에서 DWG·DXF 도면을 엽니다. Windows와 macOS에서 JavaScript와 WebGL2를 지원하는 브라우저로 예제를 먼저 확인하세요. 파일 크기와 복잡도에 따라 기기의 메모리와 처리 시간이 달라집니다.',
          'Autodesk DWG TrueView는 Windows용입니다. Mac에서 브라우저 뷰어를 쓸 때는 보기만 하면 되는지, 편집이나 변환까지 필요한지, 파일이 서버에 올라가는지부터 확인하세요.',
        ],
      },
      { id: 'formats', title: '파일 형식과 지원 버전', paragraphs: ['DWG는 CAD 도면을 저장하는 형식이고, DXF는 도면 데이터를 다른 프로그램과 주고받을 때 쓰는 형식입니다. 확장자만 바꿔서는 서로 변환되지 않습니다.', 'OpenCAD는 DWG R13~R2018과 DXF R12~R2018의 ASCII·이진 파일을 읽습니다. 지원 버전이어도 일부 객체, 외부 참조나 글꼴은 원본 프로그램과 다르게 보일 수 있습니다.'] },
      { id: 'open', title: '파일을 열고 화면을 맞추는 순서', paragraphs: ['최신 Chrome, Edge, Firefox, Safari 등 JavaScript와 WebGL2를 지원하는 브라우저를 사용하세요.'], steps: ['아래의 「무료 DWG·DXF 캐드 열기」를 누릅니다. 파일이 없으면 시작 화면의 「예제 도면 열기」로 먼저 둘러봅니다.', '「파일 열기」에서 .dwg 또는 .dxf 파일을 고르거나, 파일을 뷰어 화면에 끌어다 놓습니다.', '도면이 열리면 휠로 확대·축소하고 가운데 버튼을 누른 채 이동합니다. 전체 보기로 도면의 위치를 먼저 확인하세요.', '모형·배치 탭을 바꾸고 도면층의 켜짐·동결 상태를 확인합니다. 객체를 선택하면 특성에 길이·면적 같은 값이 나옵니다.'] },
      { id: 'missing', title: '화면이 비거나 문자와 외부 참조가 빠졌을 때', paragraphs: ['도면 일부가 안 보인다면 전체 보기와 도면층 상태부터 확인하세요. 원본 도면이 별도 DWG·DXF, 이미지, PDF를 참조한다면 그 파일도 필요합니다. 외부 참조 창(XR)에서 폴더나 파일을 골라 연결합니다.', 'SHX 글꼴 때문에 문자가 다르게 보이면 SHXFONTS로 이 컴퓨터의 글꼴 폴더를 고릅니다. 한글 대체 글꼴은 원본 SHX 글꼴과 모양이 조금 다를 수 있습니다.', '계속 열리지 않으면 파일 확장자와 저장 버전, 오류 문구를 확인해 GitHub 이슈에 알려 주세요. 공개 이슈에는 고객 도면이나 기밀 파일 대신 같은 문제가 생기는 작은 예제를 올립니다.'] },
      { id: 'privacy', title: '파일 처리와 사용 범위', paragraphs: ['고른 도면은 이 컴퓨터의 브라우저에서 열고 저장하며, 서버로 올리지 않습니다. 앱과 표시용 글꼴 같은 정적 파일은 웹에서 내려받습니다.', 'OpenCAD는 MIT 라이선스로 공개한 개인 오픈소스 프로젝트입니다. 납품이나 가공에 쓸 도면은 원본 프로그램에서 작업 기준대로 다시 확인하세요.'] },
    ],
    related: [{ path: '/opencad/guides/measure-export', label: '도면 거리·면적 측정과 PDF 출력 방법' }, { path: '/opencad', label: 'OpenCAD 지원 기능과 개발자 소개' }],
    sources: [{ url: 'https://github.com/GyuTae-Kim/opencad-dwgdxf#readme', label: 'OpenCAD 공개 사용 안내와 지원 범위' }, { url: 'https://www.autodesk.com/viewers', label: 'Autodesk 공식 뷰어·운영체제 안내' }],
  },
  {
    path: '/opencad/guides/measure-export', category: 'OpenCAD 사용 안내',
    title: 'DWG·DXF를 PDF로 출력하고 도면 치수 재기',
    description: 'OpenCAD에서 DWG·DXF 도면의 거리와 면적을 측정하고 PDF로 출력하는 방법입니다. DIST·AREA 명령과 객체 스냅으로 재는 법, 단위와 플롯 축척을 확인하는 순서를 설명합니다.',
    lead: '도면의 치수 문자와 실제 형상 크기는 다를 수 있습니다. 객체의 좌표를 기준으로 재고, 도면 단위를 확인한 뒤 출력 축척을 정하는 순서로 작업합니다.',
    image: 'assets/og/opencad.jpg', imageAlt: 'OpenCAD 캐드 도면 측정과 PDF 출력 사용 안내.',
    viewer: { url: 'https://gyutae-kim.github.io/opencad-dwgdxf/', label: '무료 DWG·DXF 캐드 열기', sampleUrl: 'https://gyutae-kim.github.io/opencad-dwgdxf/?sample' },
    figure: { src: 'assets/opencad/viewer-2d-1440.webp', srcset: 'assets/opencad/viewer-2d-720.webp 720w, assets/opencad/viewer-2d-1440.webp 1440w', alt: '치수와 단면이 있는 브래킷 예제 도면을 OpenCAD에서 확인하는 화면.', caption: 'OpenCAD 예제 도면으로 측정과 출력을 먼저 연습합니다.', width: 1440, height: 900 },
    sections: [
      { id: 'units', title: '측정 전에 도면 단위 확인하기', paragraphs: ['DWG·DXF 좌표의 1이 언제나 1 mm를 뜻하지는 않습니다. 길이를 알고 있는 부분을 재어 원본 도면의 단위 설정과 맞는지 보세요. 단위 정보가 없거나 잘못된 파일은 측정값만으로 실제 크기를 확정할 수 없습니다.', '치수 문자를 직접 고쳐 적은 도면도 있습니다. 표시 문자만 읽지 말고 실제 형상을 재고, 필요하면 치수 목록에서 표시 문자와 측정값을 나란히 확인하세요.'] },
      { id: 'distance', title: '두 점 사이 거리 재기', paragraphs: ['명령행에 DIST 또는 별칭 DI를 입력하고 Enter를 누르면 두 점의 거리를 잽니다. MEASUREGEOM(별칭 MEA)에서는 거리·반지름·각도·면적 중 하나를 골라 잽니다.'], steps: ['뷰어에서 도면을 열고 측정할 부분을 충분히 확대합니다.', '객체 스냅을 켭니다(F3). 끝점·중간점·중심 등 목적에 맞는 스냅으로 정확한 점을 지정하세요.', 'DIST를 실행하고 첫 번째 점과 두 번째 점을 차례로 선택합니다.', '명령행에 나온 측정값을 읽고 도면 단위와 기준 길이에 맞는지 확인합니다. 진행 중인 명령은 Esc로 끝냅니다.'] },
      { id: 'area', title: '면적과 객체 특성 확인하기', paragraphs: ['AREA 또는 AA를 실행해 명령행 안내에 따라 경계점을 지정하거나 지원되는 객체를 선택합니다. 면적 단위는 도면 단위의 제곱입니다. 좌표 단위가 mm라면 면적은 mm²입니다. 여러 경계를 더하거나 빼려면 추가(A)와 빼기(S)를 쓰고, 도심과 관성 모멘트는 MASSPROP으로 확인합니다.', '닫힌 경계를 재는지, 구멍이나 제외할 영역이 있는지 확인하세요. 열린 선이나 잘못 연결된 경계를 눈대중으로 합쳐 계산하면 원하는 면적과 달라질 수 있습니다. 객체 특성에 표시되는 길이·면적과도 비교합니다.'] },
      { id: 'pdf', title: 'PDF로 출력하고 축척 확인하기', paragraphs: ['PLOT(별칭 PRINT·EXPORTPDF)은 플롯 설정을 열어 PDF로 출력합니다. PDF로 출력해도 편집용 DWG·DXF 파일이 저장되는 것은 아닙니다.'], steps: ['모형 또는 출력할 배치 탭을 선택하고 PLOT을 실행합니다.', '용지 크기, 출력 영역과 축척을 정합니다. 흑백·회색조와 선가중치도 필요한 기준에 맞춥니다.', '미리보기에서 잘린 부분, 문자, 선 두께를 확인한 뒤 PDF를 저장합니다.', '실제 크기로 출력해야 하면 길이를 아는 부분과 용지 크기를 다시 확인합니다. 종이에 인쇄할 때는 PDF 인쇄 창의 「페이지에 맞춤」 설정도 확인하세요.'], points: ['모든 배치를 한 PDF로 묶어 출력할 수도 있습니다.', '수정한 도면을 다른 이름의 DWG·DXF로 저장하면 원본과 비교할 수 있습니다.', '측정값과 PDF만으로 가공 품질이나 장비 투입 안전성을 확인할 수는 없습니다.'] },
    ],
    related: [{ path: '/opencad/guides/open-dwg-dxf', label: 'DWG·DXF 파일 열기와 표시 문제 점검' }, { path: '/opencad', label: 'OpenCAD 지원 기능 전체 보기' }],
    sources: [{ url: 'https://github.com/GyuTae-Kim/opencad-dwgdxf/blob/main/src/app/commands.ts', label: '공개 측정 명령 구현' }, { url: 'https://github.com/GyuTae-Kim/opencad-dwgdxf/blob/main/src/app/plot.ts', label: '공개 플롯·PDF 출력 구현' }],
  },
  {
    path: '/opencad/guides/open-step-stp', category: 'OpenCAD 사용 안내',
    title: '무료 온라인 뷰어로 STEP·STP 파일 열고 치수 재기',
    description: '설치 없이 STEP·STP 3D 파일을 열어 치수와 단면을 보는 방법입니다. 무료 OpenCAD로 조립 구조와 저장된 PMI를 보고 거리를 재며, 화면이 비거나 형상이 빠졌을 때 확인할 것을 설명합니다.',
    lead: 'STEP 파일이 열리지 않거나 화면이 비어 보인다면 파일 형식이 맞는지, 모델이 화면 밖에 있는지, 부품이 숨겨졌는지, 해석에 실패했는지를 하나씩 확인하세요. 먼저 공개 예제를 열어 브라우저에서 3D가 표시되는지 봅니다.',
    image: 'assets/og/opencad.jpg', imageAlt: 'OpenCAD STEP·STP 뷰어의 파일 열기와 표시 문제 점검 안내.',
    viewer: { url: 'https://gyutae-kim.github.io/opencad-step/', label: '무료 STEP·STP 뷰어 열기', sampleUrl: 'https://gyutae-kim.github.io/opencad-step/?sample' },
    figure: { src: 'assets/opencad/viewer-step-1440.webp', srcset: 'assets/opencad/viewer-step-720.webp 720w, assets/opencad/viewer-step-1440.webp 1440w', alt: 'OpenCAD STEP 뷰어에서 받침판·블록·핀·고리로 만든 예제 조립 모델과 모델 트리를 확인하는 화면.', caption: '공개 예제 조립 모델을 연 화면입니다.', width: 1440, height: 900 },
    sections: [
      {
        id: 'measure', title: 'STP와 STEP 차이, 치수 측정과 단면 확인',
        paragraphs: [
          'STP와 STEP은 같은 STEP 형식에 쓰는 확장자입니다. 이름을 바꾸는 대신 원본 CAD의 내보내기 설정과 단위를 확인하세요. 부품을 고른 뒤 거리와 지름을 재고, 단면을 켜서 확인할 곳을 살펴봅니다.',
          '파일에 저장된 PMI 치수와 뷰어에서 형상을 잰 값은 서로 다릅니다. 부피와 질량은 B-rep 곡면을 적분해 구하지만, B-스플라인 면과의 거리와 간섭 검사는 화면용 삼각형으로 계산한 근삿값입니다.',
        ],
      },
      { id: 'formats', title: '확장자와 압축 형식', paragraphs: ['OpenCAD는 STEP Part 21 형식의 .stp·.step·.p21 파일을 읽습니다. AP203·AP214·AP242의 B-rep 형상, 조립, 색과 단위를 다루지만 일부 개체는 원본과 다르게 보일 수 있습니다.', 'gzip(.stp.gz·.stpZ)과 STEP 파일이 들어 있는 ZIP도 지원합니다. STEP-XML(.stpx)은 지원하지 않습니다. 파일 이름의 확장자만 바꿔도 내부 형식이 변환되지는 않습니다.'] },
      { id: 'open', title: '예제 모델과 내 파일 열기', paragraphs: ['최신 브라우저에서 JavaScript와 WebGL2가 동작해야 합니다. 「예제로 먼저 보기」를 누르면 브라우저에서 만든 작은 조립 모델이 열리므로, 내 파일을 고르지 않아도 됩니다.'], steps: ['예제 모델에서 마우스 회전과 확대가 동작하는지 확인합니다.', '「열기」를 누르거나 STEP 파일을 창 안으로 끌어다 놓습니다. 압축 파일이면 압축 해제와 해석이 끝날 때까지 기다립니다.', '오른쪽 모델 트리와 정보 패널에서 부품 수, 단위와 경고를 확인합니다.', '다른 모델을 열면 앞서 연 모델은 닫힙니다. 큰 파일을 읽다가 멈추려면 「취소」나 Esc를 누릅니다.'] },
      { id: 'blank', title: '파일은 열렸는데 화면이 비어 보일 때', paragraphs: ['먼저 「전체 보기」 또는 F를 눌러 모델이 화면 안에 들어오는지 확인하세요. 모델 트리에서 부품을 골라 「고른 부품 보기」로 확인하고, 숨긴 부품과 레이어가 있는지도 살펴봅니다.', '단면을 켰다면 끄고 비교하세요. 와이어프레임 등으로 보기 모드를 바꾸어 선만 있는 형상인지, 면이 있는 모델인지도 확인합니다.', '정보 패널의 경고를 원본 CAD 화면과 비교해 보세요. 예제는 잘 보이는데 특정 파일에서만 형상이 빠진다면 그 파일의 형상이나 개체를 읽지 못했을 수 있습니다.'] },
      { id: 'report', title: '계속 열리지 않을 때 알릴 내용', paragraphs: ['제보할 때 파일 형식, 브라우저, 오류·경고 문구와 원본 프로그램에서는 같은 모델이 잘 보이는지를 적어 주세요. 공개 이슈에는 고객 모델 대신 직접 만든 단순 형상처럼 공유해도 되는 작은 예제를 올립니다.', '파일은 이 브라우저에서 읽고 그립니다. 형상을 보고 거리를 재는 뷰어라서 STEP 파일을 고치거나 다시 저장할 수는 없습니다.'] },
    ],
    related: [{ path: '/opencad/projects/step-viewer', label: 'STEP 뷰어의 지원 범위와 기능' }, { path: '/opencad/guides/open-skp', label: 'SketchUp SKP 파일 열기와 버전 확인' }, { path: '/opencad', label: '파일 형식별 OpenCAD 도구 선택' }],
    sources: [{ url: 'https://github.com/GyuTae-Kim/opencad-step#readme', label: '공개 STEP 뷰어 사용법과 지원 형식' }, { url: 'https://github.com/GyuTae-Kim/opencad-step/blob/main/src/archive.ts', label: '압축 STEP과 STEP-XML 판별 구현' }],
  },
  {
    path: '/opencad/guides/open-skp', category: 'OpenCAD 사용 안내',
    title: '스케치업 설치 없이 SKP 파일 열기',
    description: '스케치업 설치 없이 받은 SKP 파일을 브라우저에서 여는 방법입니다. 예제 집에서 장면과 단면을 바꿔 보고, 내 파일의 저장 버전·단위·치수를 확인하세요.',
    lead: '메일이나 메신저로 받은 .skp 파일에서 모형과 치수만 확인해야 할 때가 있습니다. OpenCAD에서 파일을 열거나, 예제 집의 식탁 장면과 단면부터 확인해 보세요.',
    image: 'assets/og/opencad.jpg', imageAlt: 'OpenCAD SketchUp SKP 뷰어의 파일 열기와 지원 버전 안내.',
    viewer: { url: 'https://gyutae-kim.github.io/opencad-skp/', label: '무료 SKP 뷰어 열기', sampleUrl: 'https://gyutae-kim.github.io/opencad-skp/?sample' },
    figure: { src: 'assets/opencad/viewer-skp-1440.webp', srcset: 'assets/opencad/viewer-skp-720.webp 720w, assets/opencad/viewer-skp-1440.webp 1440w', alt: 'OpenCAD SketchUp 뷰어에서 빨간 지붕의 예제 집과 나무, 태그·재질 목록을 확인하는 화면.', caption: '브라우저에서 만든 예제 집 모형을 연 화면입니다.', width: 1440, height: 900 },
    sections: [
      { id: 'open', title: '예제와 내 모델을 여는 순서', paragraphs: ['「예제로 먼저 보기」를 누르면 예제 집 모형이 열립니다. 장면 탭에서 식탁과 단면을 차례로 열어 보세요. 정보 패널에서는 저장 버전과 단위를 확인할 수 있습니다.'], steps: ['「열기」에서 .skp 파일을 선택하거나 창 안에 끌어다 놓습니다.', '모델이 열리면 「전체 보기」 또는 F로 화면에 맞춥니다.', '태그·재질 패널에서 표시 상태를, 구성 패널에서 그룹·컴포넌트 관계를 확인합니다.', '정보 패널에서 저장 버전, 단위, 해석 경고와 일부만 읽혔다는 안내가 있는지 확인합니다.'] },
      {
        id: 'viewer-options', title: 'SketchUp Viewer 다운로드가 중단된 뒤 쓸 방법',
        paragraphs: [
          'SketchUp 공식 안내에 따르면 2025년 4월 22일부터 데스크톱 뷰어의 신규 다운로드가 중단됐습니다. SketchUp이 안내하는 공유 방법과 로컬 파일 뷰어 중 작업에 맞는 쪽을 고르세요.',
        ],
        points: [
          '로컬 SKP 파일 보기: OpenCAD에서 파일을 선택해 태그·장면·치수를 확인합니다. 모델 파일을 서버에 업로드하지 않습니다.',
          '링크로 모델 공유: SketchUp 공식 Trimble Connect·Link Sharing 안내를 확인합니다.',
          '가구 모델 편집: SketchUp 같은 모델링 도구가 필요합니다. OpenCAD SKP 뷰어는 보기 전용입니다.',
        ],
      },
      { id: 'version', title: 'SketchUp 저장 버전 확인', paragraphs: ['OpenCAD는 SketchUp 3~8과 2013~2027에서 저장한 .skp 파일을 엽니다. 2027 형식은 공개 프로젝트에서 표본으로 확인했습니다. 확장자를 .skp로 바꿔도 파일 형식은 그대로입니다.', 'SketchUp 1·2에서 저장한 파일은 지원하지 않습니다. 해당 버전이라면 보낸 사람에게 SketchUp 3 이상에서 저장한 사본을 요청하세요.'] },
      { id: 'objects', title: '일부 객체나 재질이 안 보일 때', paragraphs: ['태그와 구성 항목이 꺼져 있는지 먼저 확인하세요. 「숨긴 형상 보기」 설정과 단면 설정도 살펴보고, 선택한 그룹을 확대해 전체 모델과 비교합니다.', '재질은 파일에 든 텍스처 이미지를 읽어 표시하지만, 일부 재질과 객체는 원본과 다르게 보일 수 있으니 원본 프로그램의 같은 장면과 비교해 보세요. 장면 탭을 누르면 그 장면에 저장된 카메라, 숨긴 태그, 단면과 스타일로 바뀝니다.'] },
      { id: 'partial', title: '일부만 읽혔다는 경고가 나온다면', paragraphs: ['끝이 잘렸거나 내부 데이터 길이가 깨진 파일은 읽을 수 있는 부분만 표시합니다. 큰 모델도 처리 한도에 도달하면 안내가 나옵니다. 형상이 보여도 모델 전체를 읽었다는 뜻은 아닙니다.', '새 파일을 열지 못하면 이전 모델이 남아 있을 수 있으니 화면의 문서 이름과 경고를 확인합니다. 원본이 SketchUp에서 제대로 열리는지 파일을 보낸 사람에게 확인하고, 오류를 알릴 때는 저장 버전과 브라우저, 경고 문구, 공유할 수 있는 작은 예제를 보내 주세요.', '모델은 이 기기의 브라우저에서 처리합니다. 공개 이슈에 고객 모델이나 기밀 파일을 첨부하지 마세요.'] },
    ],
    related: [{ path: '/opencad/projects/skp-viewer', label: 'SKP 뷰어 지원 범위와 제한' }, { path: '/opencad/guides/open-step-stp', label: 'STEP·STP 교환 파일 열기와 표시 점검' }, { path: '/opencad', label: '다른 OpenCAD 뷰어 보기' }],
    sources: [{ url: 'https://github.com/GyuTae-Kim/opencad-skp#readme', label: '공개 SKP 뷰어 사용법과 버전·복구 제한' }, { url: 'https://help.sketchup.com/en/accounts-and-administration/end-support-viewer-desktop', label: 'SketchUp 공식 데스크톱 뷰어 지원 종료·공유 대안 안내' }],
  },
  {
    path: '/opencad/guides/check-nc-toolpath', category: 'OpenCAD 사용 안내',
    title: '무료 NC·G-code 뷰어로 공구 경로와 단위 확인하기',
    description: '무료 OpenCAD NC 뷰어에서 G-code와 Heidenhain, 판재 가공 파일(MPR, PGI, XML)의 공구 경로를 확인하는 방법입니다. 예제를 재생하는 법, 코드 줄과 경로를 맞춰 보는 법, G-code 형식과 단위, 해석 경고를 확인하는 순서를 설명합니다.',
    lead: 'NC 파일을 열면 경로 모양과 G-code 형식(제어기별 문법), 단위, 해석 경고를 확인하세요. OpenCAD 예제를 먼저 재생해 보면 코드 줄을 골랐을 때 어떤 이동이 표시되는지 알 수 있습니다.',
    image: 'assets/og/opencad.jpg', imageAlt: 'OpenCAD NC·G-code 뷰어의 공구 경로와 해석 결과 점검 안내.',
    viewer: { url: 'https://gyutae-kim.github.io/opencad-nc/', label: '무료 NC·G-code 뷰어 열기', sampleUrl: 'https://gyutae-kim.github.io/opencad-nc/?sample' },
    figure: { src: 'assets/opencad/viewer-nc-1440.webp', srcset: 'assets/opencad/viewer-nc-720.webp 720w, assets/opencad/viewer-nc-1440.webp 1440w', alt: 'OpenCAD NC 뷰어에서 예제 G-code의 윤곽·포켓·드릴 경로와 코드 줄, 재생 막대를 보는 화면.', caption: '공개 예제 G-code를 연 화면입니다.', width: 1440, height: 900 },
    sections: [
      { id: 'formats', title: '지원 파일과 G-code 형식', paragraphs: ['G-code, Heidenhain 대화식(.h)과 DIN/ISO(.i), woodWOP MPR(.mpr), WangShi PGI(.pgi), KDT XML(.xml)을 읽어 경로를 표시합니다. G-code는 ISO, Fanuc, Haas, Siemens, LinuxCNC, GRBL, Mach3 계열을 읽지만, 장비마다 다른 명령과 매크로까지 똑같이 해석하지는 못합니다.', 'PGI와 XML은 KDT 같은 판재 가공 장비의 프로그램입니다. MPR과 같은 방식으로 판 크기와 변수, 모든 면의 구멍, 톱 홈, 포켓, 라우팅 경로를 판 위에 그립니다. .xml 파일은 KDT 판재 가공 형식일 때만 엽니다. 다른 XML은 열지 않고 알려 주며, woodWOP MPRX는 MPR로 저장해 열도록 안내합니다.', '확장자만으로는 원본 장비와 G-code 형식을 알 수 없습니다. 파일을 연 뒤 정보 패널의 G-code 형식과 단위, 해석 경고를 원본 프로그램의 설정과 비교하세요. 뷰어가 Haas나 Siemens 같은 G-code 형식, 선반 프로그램으로 판단하면 화면 위쪽 배너로 알려 줍니다. 판단이 틀렸으면 배너나 정보 패널에서 다른 G-code 형식을 고르면 그 G-code 형식으로 다시 읽습니다.'] },
      { id: 'open', title: '예제로 재생과 코드 줄 연결 익히기', paragraphs: ['「예제로 먼저 보기」를 누르면 이 브라우저에서 만든 예제 G-code가 열립니다. 내 NC 파일을 고르지 않고도 화면 조작을 익힐 수 있습니다.'], steps: ['예제에서 「전체 보기」 또는 F를 눌러 경로를 화면에 맞춥니다.', '코드 줄을 고르면 3D 경로에서 그 이동이, 경로를 고르면 해당 코드 줄이 표시됩니다.', '재생 막대에서 재생·멈춤과 속도를 바꾸고 공구별 경로를 살펴봅니다.', '내 파일을 열고 정보 패널의 단위·G-code 형식·경고와 이송·급속 이동 길이를 확인합니다.'] },
      { id: 'unexpected', title: '경로 크기나 모양이 예상과 다를 때', paragraphs: ['먼저 단위와 G-code 형식이 원본 설정과 맞는지 봅니다. 전체 보기와 공구별 표시 상태를 확인하고, 이상한 코드 줄을 골라 그 이동이 어디인지 찾아보세요.', '반경 보정 경로, 선반 모드, 회전축 감기는 선택 기능입니다. 프로그램 의도에 맞게 켰는지 확인하세요. 모든 이동에 한꺼번에 적용하므로 원본 동작과 다를 수 있습니다.', '판재 가공 파일에서 빠진 작업이 있다면 꺼진 가공인지, 지원하지 않는 매크로나 요소인지 정보·가공 패널에서 확인합니다. 지원하지 않는 매크로나 요소는 위치만 점으로 표시할 수 있습니다. PGI와 XML에서 값을 읽지 못한 작업은 가공 목록에 「해석 실패」로 남습니다.'] },
      { id: 'limits', title: '경로 화면과 장비 검증의 차이', paragraphs: ['공구 경로 화면과 예상 시간만으로는 충돌, 제어기 동작, 가공 품질을 알 수 없습니다. 장비에 넣기 전에는 원본 CAM과 제어기, 현장 조건으로 따로 검증해야 합니다.', '오류를 알릴 때는 G-code 형식, 단위, 문제가 된 줄과 기대한 이동을 적고, 기밀 NC 대신 직접 만든 작은 예제를 보내 주세요. 파일은 이 브라우저에서만 처리하며 이슈에 자동으로 올라가지 않습니다.'] },
    ],
    related: [{ path: '/opencad/projects/nc-viewer', label: 'NC 뷰어 기능과 지원 범위' }, { path: '/opencad/guides/open-step-stp', label: 'STEP 모델을 별도 뷰어에서 확인하기' }, { path: '/notes/cad-cam-feature-recognition', label: 'CAD 형상 인식과 CAM 공정 생성의 개발 경험' }],
    sources: [{ url: 'https://github.com/GyuTae-Kim/opencad-nc#readme', label: '공개 NC 뷰어 사용법·G-code 형식·선택 기능' }, { url: 'https://github.com/GyuTae-Kim/opencad-nc/blob/main/src/view/sample.ts', label: '공개 G-code 예제' }],
  },
  {
    path: '/notes/cad-cam-feature-recognition', category: '제조 소프트웨어 개발 노트',
    title: '3D 가공 특징 인식으로 Fusion CAM 공정을 만들며 확인한 것',
    description: '3D CAD 형상 인식에서 Fusion CAM 공정 생성까지 개발하며 확인한 것을 적은 노트입니다. 면 단위 AI 점수와 부품 단위 오류를 함께 본 이유, 가공 전략 설계와 시뮬레이션 결과 확인을 다룹니다.',
    lead: '가공 특징 인식 AI의 평균 점수가 올라도 CAM 공정이 제대로 만들어진다는 보장은 없습니다. 형상을 인식하고, 공정을 만들고, 결과를 검증하는 단계마다 무엇을 확인했는지 적었습니다.',
    image: 'assets/og/cad-feature-recognition.jpg', imageAlt: '3D 가공 특징 인식과 Fusion CAM 자동화 개발 노트.',
    figure: { src: 'assets/cases/feature-cam/step2.webp', alt: '합성 부품 네 개의 면을 포켓·구멍·필렛·챔퍼 등 가공 특징에 따라 색칠한 연구 렌더.', caption: '연구 렌더: 합성 부품의 면을 가공 특징별 색으로 칠했습니다.', width: 900, height: 675 },
    sections: [
      { id: 'geometry', title: 'CAD의 면과 연결 관계를 AI 입력으로 만들기', paragraphs: ['STEP 모델에서 면·엣지와 곡면 종류를 읽고 맞닿은 면의 볼록·오목 관계를 그래프로 표현했습니다. 포켓이나 구멍처럼 여러 면이 모여 만드는 특징은 면 하나의 모양만으로는 알 수 없고, 면끼리 어떻게 붙어 있는지도 알아야 합니다.', '면 하나만 보고는 닫힌 포켓과 열린 포켓을 가르기 어려워, 닫힌 포켓 10개 중 4개를 놓쳤습니다. 면 입력을 5열에서 43열로 늘려 주변 경계와 단면이 열렸는지까지 보게 했고, 닫힌 포켓을 모두 찾았습니다.', 'AI의 기본 면 분류와 형상 조합 분석으로 스톡·블라인드홀·쓰루홀·오픈포켓·클로즈포켓·챔퍼·필렛·카운터보어·카운터싱크의 9종을 식별합니다. 프로젝트 페이지에는 학습에 사용한 실제 STEP 모델 6개의 라벨과 가공 특징별 Fusion 가공 경로가 있습니다.', '직접 맡은 범위는 형상 분석, 학습용 라벨링 프로그램, 가공 특징 인식 AI, 가공 전략 설계와 Fusion 적용입니다. 디지털 트윈(MDT)에서는 협력 기관이 수행한 시뮬레이션의 결과 시각화만 담당했습니다.'] },
      { id: 'evaluation', title: '평균 점수와 부품 단위 오류 함께 보기', paragraphs: ['면 몇 개만 잘못 분류해도 가공 특징의 묶음이 달라집니다. 면 단위 지표와 함께 모든 면을 맞힌 부품 수, 클래스별 오류와 부품 계열별 결과를 확인했습니다. 평균이 좋아졌어도 특정 계열의 오류가 늘어난 후보는 채택하지 않았습니다.', '라벨을 수정해 좋아진 결과와 학습 변경으로 좋아진 결과도 분리했습니다. 입력·증강·라벨을 한꺼번에 바꾸면 어떤 변경이 효과가 있었는지 설명하기 어렵기 때문입니다.', '독립 테스트셋 25부품·1,346면에서 면 정확도 99.33%, Macro F1 99.58%를 확인했습니다.'], points: ['형상 계열을 기준으로 데이터 분할과 평가 범위를 확인합니다.', '학습 때 만든 입력과 추론 입력이 같은 기준인지 확인합니다.', 'STEP을 저장했다 다시 읽어도 라벨이 유지되는지 확인합니다.'] },
      { id: 'cam', title: '인식 결과로 Fusion CAM 작업 만들기', paragraphs: ['인식 결과만으로는 가공 공정이 완성되지 않습니다. 가공 방향, 클램핑, 공정 순서, 공구와 절삭 조건을 정한 뒤 이를 Fusion의 셋업과 공구, 작업으로 만들었습니다.', '앞면 셋업(+Z)에서 외곽 소재 황삭, 홀 드릴링, 내부 다단 포켓 황삭 같은 작업을 만들고, 부품을 뒤집는 두 번째 셋업(−Z)에서 뒷면 상면 황삭, 외곽 황삭, 윤곽 정삭을 이어갑니다. 조도 목표는 경로 공차와 이송으로 맞춥니다.', '공구만 바꾸면 되는 경우와 작업을 새로 만들어야 하는 경우를 나눴고, 적용과 공구 변경, 오류 복구를 자동 회귀 테스트로 확인했습니다. 한 번 만들어지는지만 보지 않고, 바꾼 뒤에도 같은 결과가 나오는지 봤습니다.'] },
      { id: 'validation', title: '협력 기관의 시뮬레이션 결과로 공정 고치기', paragraphs: ['결과 뷰어에서는 절삭력과 칩 두께를 공정·NC 구간별로 보고, 3D로 설계 모델과 가공 결과를 비교합니다. 공개 예시의 공차 기준은 설계 대비 ±0.15 mm입니다. 가공면 파상도와 형상 오차 맵은 해당 출력이 있는 분석에서만 표시합니다.', 'MDT 결과에서 공구가 올라가는 순간 공구부하가 튀었습니다(칩 두께 1.67 mm). 공구를 안전 높이까지 이송으로 올린 뒤 급속 이동하게 바꿔, 단차 황삭의 공구부하를 8,191 N에서 251 N으로 줄였습니다.', '소재 시뮬레이션과 기준 STEP 비교까지 확인했습니다. 실제 주문 부품으로 한 현장 평가, 조도 실측, 도면 공차 읽기, 실제 CNC 가공 품질 승인은 하지 않았습니다.'] },
    ],
    related: [{ path: '/portfolio/cad-feature-recognition', label: '맡은 역할과 연구 화면, 검증한 내용을 담은 프로젝트 페이지' }, { path: '/notes/furniture-manufacturing-data', label: '가구 설계를 제조 데이터로 바꾸는 개발 노트' }, { path: '/contact', label: 'AI·CAD/CAM 개발자 채용·기술 협업 연락처' }],
  },
  {
    path: '/notes/furniture-manufacturing-data', category: '제조 소프트웨어 개발 노트',
    title: '가구 설계를 공장의 제조 데이터로 바꾸며 부딪힌 문제',
    description: 'SketchUp으로 설계한 가구에서 제조 데이터를 만드는 소프트웨어를 개발하며 부딪힌 문제를 적었습니다. 패널 인식과 크기 변경 규칙, BOM과 가공 데이터의 차이, 판재 회전·뒤집기와 현장 가공 노하우를 다룹니다.',
    lead: 'SketchUp 화면에서는 맞아 보이는 가구도, 판재를 기계에 넣는 방향에 따라 가공 위치가 달라집니다. 가구 패널 인식 연구와 Wedraw Pro 개발에서 설계를 바꿔도 제조 데이터가 맞게 따라오도록 하며 부딪힌 문제를 적었습니다.',
    image: 'assets/og/wedraw-pro.jpg', imageAlt: 'SketchUp 가구 설계와 제조 데이터 소프트웨어 개발 노트.',
    figure: { src: 'assets/cases/wedraw-pro/step4.webp', alt: '네스팅 뷰어의 도어 결맞춤 그룹 목록과 원장 위 부품 배치', caption: '원장 위 부품 배치와 도어 결맞춤 그룹을 생산 전에 확인하는 웹 뷰어입니다.', width: 900, height: 675 },
    sections: [
      { id: 'panels', title: '패널의 형상과 역할 나눠 보기', paragraphs: ['가구 패널 인식 연구에서는 패널과 접합면을 분석하고, AI로 측판·지판·천판 등 15종 패널을 인식해 크기 변경 규칙을 계산했습니다. 비슷한 직육면체여도 어느 방향으로 놓이고 다른 패널과 어떻게 맞닿는지에 따라 역할과 변경 규칙이 달라집니다.', '이 연구는 팀 프로젝트였습니다. 패널과 접합면 분석, AI 연구, 계수식 계산을 맡았고, 가구 규칙은 팀과 함께 정리했습니다.'] },
      { id: 'rules', title: '역할 인식과 치수 변경 규칙 따로 확인하기', paragraphs: ['너비나 높이를 바꾸면 어떤 패널을 늘리고 어떤 위치를 옮길지 계산해야 합니다. 형상에서 역할을 찾는 단계와 치수 변경에 따른 규칙을 계산하는 단계를 나누면, 잘못된 결과가 인식 문제인지 규칙 문제인지 구분됩니다.', '설계 파라미터는 너비·깊이·높이, 걸레받이, 찬넬, 코너장 멍판, 선반, 도어 여유 등 13개입니다. 패널마다 위치와 크기를 선형회귀 계수식으로 맞추고, 바뀌지 않아야 할 값은 계수를 0으로 고정했습니다. 브라우저에서는 이 계수식만 계산하므로 고객이 웹에서 치수를 바꾸고 그 사양으로 발주할 수 있습니다. 파라미터를 바꾼 뒤 하부 코너장 등에서 패널 위치가 맞는지는 회귀 테스트로 확인했습니다.'] },
      { id: 'bill-of-materials', title: 'BOM(부품표)과 CNC 가공 데이터의 차이', paragraphs: ['BOM(부품표)은 어떤 부품이 몇 개 필요한지 정리하는 목록입니다. 판재의 크기·수량·재료를 확인하는 일과 CNC 장비에 넣을 가공 위치·방향·코드를 만드는 일은 다릅니다.', 'Wedraw Pro에서는 같은 SketchUp 설계에서 BOM·라벨·가공 도면·가공 파일(MPR·PGI)을 함께 출력합니다. BOM만으로는 가공 위치와 판재 투입 방향을 알 수 없어, 판재의 회전·뒤집기·엣지밴드를 가공 파일과 라벨에도 반영했습니다.'] },
      { id: 'production', title: '현장 가공 노하우를 출력 규칙에 담기', paragraphs: ['Wedraw Pro는 SketchUp으로 설계한 가구를 도면과 발주, 제조 데이터, 생산 투입까지 이어 주는 제품으로, 팀과 함께 개발했습니다. 그중 제조 데이터 출력과 생산 투입을 리딩했고, 도면·발주는 초기 개발을 리딩했습니다.', '판재를 회전하거나 뒤집으면 가공 위치뿐 아니라 엣지밴드와 결 방향도 따라가야 합니다. 네스팅기 기준과 스키퍼 기준의 가공 파일을 나누고, 라벨에 뒤집기 표시와 투입 화살표를 넣어 작업자가 어느 방향으로 넣을지 알 수 있게 했습니다.', '도어 결맞춤을 하려면 한 가구의 도어를 한 원장에서 정면 순서대로 잘라야 하는데, 가공 파일만으로는 어떤 도어끼리 한 그룹인지 알 수 없습니다. 도어 결맞춤 그룹과 정면 위치(A-1, A-2…)를 가공 파일에 실었습니다. 원장보다 큰 그룹은 원장에 맞게 나눕니다.', '경첩 컵 구멍은 도어 뒷면에 내야 하는데 스키퍼의 도어컵 공구는 위쪽에만 있습니다. 그래서 도어 가공 전체를 좌우와 가공 면까지 뒤집고, 작업자는 라벨 표시대로 도어를 뒤집어 넣게 했습니다. 화면 안의 좌표 변환만 보면 놓치기 쉽고, 현장에서 판을 넣는 방향까지 따져야 보이는 문제입니다.', '측판 찬넬(손잡이 홈)을 한 번에 관통하면 공구가 빠져나가는 쪽 엣지밴드가 깨질 수 있습니다. 엣지밴드 파손이 가장 적은 시험 가공 방식을 가공 전략에 녹여냈습니다.'], points: ['BOM·라벨·가공 도면·MPR·PGI를 같은 설계에서 출력합니다.', '실제 설계 데이터(가구 5개, 판재 66장)로 출력 결과와 따로 계산한 회전 결과를 비교했습니다.', '출력 파일과 뒤집기 표시로 가공 위치를 되살리고 설계와 대조했습니다.', '도어 결맞춤 그룹 편집 8가지를 설계 데이터부터 가공 파일까지 따라가며 대조했습니다.', '생성한 가공 파일을 다시 읽어 도어컵과 찬넬의 가공 면, 깊이, 순서를 확인했습니다.'] },
      { id: 'operations', title: '운영 중 서버 상태와 업무 완료 함께 확인하기', paragraphs: ['설계·제조 서비스에서는 서버가 정상으로 응답해도 송장 전송 같은 업무가 실패할 수 있습니다. 감시를 켠 뒤, 주문 하나가 6주 동안 송장 전체 전송 때마다 실패하던 것을 찾아 고쳤습니다. 운영 감시 프로젝트에서는 서버 상태와 함께 업무 결과, API 오류, 사용자 PC 프로그램 오류를 모아 원인을 찾았습니다.', '이 글의 패널 인식 연구, Wedraw Pro 개발, 서비스 운영 감시는 서로 다른 프로젝트입니다.'] },
    ],
    related: [{ path: '/portfolio/panel-classification', label: '가구 패널 역할 인식과 파라메트릭 설계 연구' }, { path: '/portfolio/wedraw-pro', label: 'Wedraw Pro 개발 역할과 실제 화면' }, { path: '/portfolio/service-monitoring', label: '제조 소프트웨어 서비스 운영 감시 프로젝트' }, { path: '/contact', label: '제조 소프트웨어 개발·채용·협업 연락처' }],
  },
  {
    path: '/notes/ifc-quantities-properties', category: '제조 소프트웨어 개발 노트',
    title: 'IFC 수량과 속성을 브라우저에서 읽고 고쳐 저장하며 정한 것',
    description: 'OpenCAD IFC 뷰어에서 BIM 모델의 수량 세트(Qto)와 속성 세트를 다루는 방식을 적은 개발 노트입니다. 파일의 수량을 다시 계산하지 않는 이유, 형식에서 물려받은 값과 함께 쓰는 값을 고치는 규칙, 열자마자 보이는 진단과 고친 곳만 바꾸는 저장을 다룹니다.',
    lead: 'BIM 모델의 물량은 뷰어가 형상으로 다시 계산하기보다, 설계 프로그램이 파일에 남긴 값을 그대로 보여 주는 편이 맞을 때가 많습니다. 공개 예제 집 모형의 벽 하나를 따라가며 OpenCAD IFC 뷰어가 수량·속성·진단·저장을 어떻게 다루는지 적었습니다.',
    image: 'assets/og/opencad.jpg', imageAlt: 'OpenCAD IFC 뷰어의 BIM 수량·속성 개발 노트.',
    figure: { src: 'assets/opencad/viewer-ifc-1440.webp', srcset: 'assets/opencad/viewer-ifc-720.webp 720w, assets/opencad/viewer-ifc-1440.webp 1440w', alt: 'OpenCAD IFC 뷰어로 예제 2층 집을 연 화면. 가운데 3D 화면에서 1층 동쪽 외벽이 주황색으로 선택되어 있고, 왼쪽에 공간 트리, 오른쪽 패널에 그 벽의 기본 속성과 Pset_WallCommon, Qto_WallBaseQuantities 수량(길이 5600 mm, 높이 3000 mm), 재질 Concrete C30/37이 보입니다.', caption: '예제 2층 집에서 외벽을 고른 화면', width: 1440, height: 900 },
    sections: [
      { id: 'quantities', title: '수량은 다시 계산하지 않고 파일의 Qto 값을 보이기', paragraphs: ['IFC 파일의 길이·면적·체적은 이름이 Qto_로 시작하는 수량 세트(IfcElementQuantity)에 들어 있습니다. OpenCAD IFC 뷰어는 이 값을 형상에서 다시 계산하지 않고, 파일에 든 값을 단위와 함께 그대로 보입니다. 요소에 그 수량이 없으면 요소의 형식(IfcTypeObject)에 붙은 세트에서 찾습니다.', '공개 예제 집 모형의 「1F exterior wall S」는 Qto_WallBaseQuantities에 Length 10000 mm, Height 3000 mm, Width 200 mm, GrossVolume 6 m³, NetVolume 4.86 m³를 담고 있습니다. 이 벽에는 가로 1000 mm·높이 2100 mm 문 하나와 가로 1500 mm·높이 1200 mm 창 둘이 있어, 두께 200 mm를 곱한 개구부 부피 1.14 m³만큼 NetVolume이 작습니다.', '형상으로 부피를 다시 구하면 개구부와 겹친 부분을 어떻게 빼는지에 따라 설계 프로그램이 낸 값과 달라질 수 있습니다. 일람표와 CSV도 같은 원칙으로, 파일의 수량을 모형 단위로 바꿔 더하고 열 머리에 단위(예: m³)를 붙입니다.'] },
      { id: 'shared-values', title: '형식에서 물려받은 값과 여러 요소가 함께 쓰는 값', paragraphs: ['IFC에서는 같은 종류의 요소가 함께 쓰는 값을 형식(IfcWallType 등)에 두고, 요소마다 다른 값은 요소에 둡니다. 예제 벽은 요소의 Pset_WallCommon에 IsExternal·LoadBearing을, 형식 Exterior wall 200의 Pset_WallCommon에 FireRating REI 60과 ThermalTransmittance 0.28 W/(m²·K)를 둡니다.', '속성 패널은 두 세트를 따로 보이고, 형식의 세트에는 「형식에서」 표시와 함께 쓰는 요소 수(예제는 「8개가 함께 씀」)를 붙입니다. 형식의 값을 고치면 형식 자체가 바뀌어 그 형식을 쓰는 벽 8개에 모두 반영되므로, 고치기 전에 영향 범위를 화면에서 알 수 있게 했습니다.', '요소에 직접 붙은 세트도 IfcRelDefinesByProperties 하나로 여러 요소가 함께 쓰는 일이 흔합니다. 이때는 쓸 때 베끼기를 합니다. 세트를 쓰는 요소를 모두 골랐을 때만 세트를 제자리에서 고치고, 일부만 골랐다면 고른 요소만 새 세트와 새 관계로 옮겨 고칩니다. 고르지 않은 요소의 값은 그대로 남습니다.', '원본에서 온 속성 개체는 세트에서 빠져도 지우지 않습니다. 다른 개체가 가리키고 있을 수 있는데, 그 참조를 모두 알 수는 없기 때문입니다.'] },
      { id: 'hidden-classes', title: '실과 개구부는 처음부터 클래스째 숨기기', paragraphs: ['실(IfcSpace)은 방이 차지하는 부피를, 개구부(IfcOpeningElement)는 벽이나 슬래브에 낼 구멍의 부피를 형상으로 담습니다. 그대로 그리면 실 덩어리가 벽과 바닥을 덮어 모형이 잘 보이지 않으므로, 두 클래스는 파일을 열 때부터 클래스째 숨깁니다. 예제의 실 101과 201도 공간 트리에 흐리게 나옵니다.', '클래스째 숨긴 것은 「모두 보이기」로 켜지지 않습니다. 클래스 전체는 「클래스」 탭의 체크로 켭니다. 요소마다 숨기고 격리한 것을 푸는 일과 클래스를 끄고 켜는 일을 나눠, 숨김을 풀었을 때 실 덩어리가 갑자기 화면을 덮지 않게 했습니다.'] },
      { id: 'diagnostics', title: '파일을 열자마자 모델 상태 점검하기', paragraphs: ['받은 IFC 모델이 제출 기준을 채웠는지는 3D 화면만 봐서는 알기 어렵습니다. 조달청 시설사업처럼 BIM 성과품을 IFC로 내는 사업이라면, 제출 전에 빠진 수량이나 층에 담기지 않은 요소를 찾아 원본 프로그램에서 채워야 합니다.', '「진단」 탭은 파일을 열 때 스키마, 작성 프로그램, 길이 단위를 보이고 다음 항목을 바로 셉니다.'], points: ['IfcBuildingElementProxy(분류되지 않은 요소)의 비율. 10%를 넘으면 경고로 올립니다.', '공간 구조(대지·건물·층)에 담기지 않은 요소와 수량 세트(IfcElementQuantity)가 하나도 없는 요소', '원점에서 10 km 넘게 떨어진 요소와 같은 GlobalId를 쓰는 개체', '단위 정의가 없는 파일(SI 단위로 봄)과 끝까지 오지 않은 파일', '예제에서는 창 12개, 문 1개, 지붕 슬래브 1개가 수량 세트 없는 요소 14개로 잡힙니다.'] },
      { id: 'save', title: '고친 곳만 바꾸고 다시 읽어 확인하는 저장', paragraphs: ['이름·속성·분류를 고쳐 IFC로 저장할 때는 원본 바이트를 차례로 옮기며 고친 곳만 바꿉니다. 고친 개체는 바뀐 인자만 새로 쓰고 나머지 인자·빈칸·주석은 그대로 두며, 새 개체는 마지막 DATA 구역의 ENDSEC 바로 앞에 번호 차례로 넣습니다. 고친 것이 없거나 모두 되돌렸다면 저장한 파일은 원본과 바이트가 같습니다.', '저장한 바이트는 다시 읽어, 모든 #번호 참조가 있는 개체를 가리키는지, 고치거나 만든 개체의 인자 수가 스키마와 맞는지, 새 GlobalId가 겹치지 않는지 확인합니다. 문제가 있어도 저장을 막지 않고 화면에서 알려 사용자가 정하게 합니다.', '저장 전에는 바뀌는 요소·속성·분류 수를 요약해 보입니다. 수백 MB 파일도 다룰 수 있도록 결과를 문자열 하나로 잇지 않고 조각으로 만들어 내려받습니다.'] },
      { id: 'limits', title: '아직 하지 않는 것', paragraphs: ['요소를 옮기거나 추가·삭제하는 형상 편집, 면적과 각도 측정, IDS 검사와 버전 비교는 아직 하지 않습니다. 수량이 산출 기준에 맞는지는 원본 프로그램과 발주처 기준으로 다시 확인해야 합니다.'] },
    ],
    related: [{ path: '/opencad/projects/ifc-viewer', label: 'OpenCAD IFC 뷰어 기능과 지원 범위' }, { path: '/notes/furniture-manufacturing-data', label: '가구 설계를 제조 데이터로 바꾸는 개발 노트' }, { path: '/contact', label: '제조 소프트웨어 개발·채용·협업 연락처' }],
    sources: [{ url: 'https://github.com/GyuTae-Kim/opencad-ifc#readme', label: '공개 IFC 뷰어 사용법과 지원 범위' }, { url: 'https://github.com/GyuTae-Kim/opencad-ifc/blob/main/src/ifc/write/commands.ts', label: '함께 쓰는 속성 세트를 고치는 쓸 때 베끼기 구현' }, { url: 'https://github.com/GyuTae-Kim/opencad-ifc/blob/main/src/ifc/write/splice.ts', label: '고친 곳만 바꾸는 IFC 저장 구현' }, { url: 'https://github.com/GyuTae-Kim/opencad-ifc/blob/main/src/ifc/model/diagnostics.ts', label: '모델 진단 항목 구현' }],
  },
  {
    path: '/notes/sketchup-skp-parsing', category: '제조 소프트웨어 개발 노트',
    title: 'SketchUp 없이 브라우저에서 SKP 파일을 읽으며 정한 것',
    description: 'OpenCAD SketchUp 뷰어가 SketchUp 없이 SKP 파일을 읽는 방식을 적은 개발 노트입니다. 판마다 다른 파일 구조를 가리는 법, 그룹·컴포넌트를 펼치는 규칙, 재질 앞뒷면과 태그·장면, 큰 파일과 깨진 파일을 다루는 원칙과 실제 파일 1,493개로 확인한 결과를 다룹니다.',
    lead: 'SketchUp 파일(SKP)은 공개 명세가 없는 형식입니다. 가구 설계 소프트웨어를 만들며 SketchUp 모형을 다뤄 온 경험을 바탕으로, OpenCAD SketchUp 뷰어가 SketchUp 3부터 2027까지의 파일을 설치 없이 열기 위해 무엇을 정했고 어떻게 확인했는지 적었습니다.',
    image: 'assets/og/opencad.jpg', imageAlt: 'OpenCAD SketchUp 뷰어의 SKP 파일 해석 개발 노트.',
    figure: { src: 'assets/opencad/viewer-skp-1440.webp', srcset: 'assets/opencad/viewer-skp-720.webp 720w, assets/opencad/viewer-skp-1440.webp 1440w', alt: 'OpenCAD SketchUp 뷰어로 예제 집 모형을 연 화면. 가운데에 빨간 지붕의 집과 나무, 잔디 바닥이 3D로 보이고, 오른쪽 패널에 태그 6개와 재질 11개 목록이 있습니다.', caption: '예제 집 모형을 연 화면', width: 1440, height: 900 },
    sections: [
      { id: 'versions', title: '판마다 다른 두 가지 파일 구조 가리기', paragraphs: ['SKP 파일은 모든 판이 UTF-16으로 쓴 「SketchUp Model」과 판 번호로 시작하지만, 그 뒤의 구조는 크게 두 갈래입니다. SketchUp 2021부터는 머리 뒤에 VFF 블록과 ZIP 꾸러미가 오고, 꾸러미 안에 모형 본문(model.dat)과 재질·스타일 XML, 그림이 들어 있습니다. 2020 이하는 MFC 객체 직렬화로, 객체마다 길이 표시가 없고 압축도 하지 않습니다.', '그래서 판 번호가 아니라 머리 뒤의 VFF 표지로 구조를 가립니다. 2021 이후의 model.dat는 「꼬리표 2바이트, 길이 4바이트, 내용」을 잇는 꼴이라 모르는 꼬리표를 만나도 길이만큼 건너뛰고 이어 읽을 수 있습니다. 2020 이하는 길이가 없어 나오는 모든 클래스의 배치를 알아야 끝까지 읽습니다. 모르는 클래스를 만나면 그 앞까지 읽은 형상을 그리고 경고합니다.', '지금 읽는 판은 SketchUp 3~8과 2013~2027입니다. 판을 넓힐 때마다 SketchUp C API의 기대값을 적은 표준 파일과 같은 값을 읽는지 대조했습니다. 7·8·2013~2020은 34개, 6·5·4·3판은 판마다 28개입니다. 3~6판은 바로 다음 판과 다른 바이트 자리를 맞대어 찾아 같은 해석기로 읽습니다. 3판보다 옛 파일은 까닭을 적은 경고와 빈 화면을 보입니다.', '2027 판은 표본 하나(27.0.277, 4.3 MB)로 받아들였습니다. 파일을 직접 훑어 센 정점 36,868개, 모서리 58,375개, 면 23,686개, 배치 619개가 해석기가 읽은 수와 모두 같았고, 2026에 없던 기록은 모두 빈 꼴이었습니다. 아직 확인하지 않은 2028 이후 판은 경고를 낸 뒤 2021~2027 형식으로 읽어 봅니다.'] },
      { id: 'expand', title: '그룹과 컴포넌트를 펼쳐 화면용 장면 만들기', paragraphs: ['SketchUp 모형은 그룹과 컴포넌트가 겹겹이 들어간 나무입니다. 뷰어는 배치마다 변환 행렬을 곱해 세계 좌표로 펼치고, 면은 태그와 재질이 같은 것끼리 메시 하나로, 모서리는 태그마다 선 묶음 하나로 모읍니다. 변환은 실수 13개로, 앞 9개가 회전·크기, 다음 3개가 이동, 마지막이 나눔수입니다. 행 우선과 열 우선 가운데 어느 쪽으로 읽을지는 면에 붙인 컴포넌트의 z축이 면 법선과 맞는 경우를 세어 정했습니다(행 우선 19건, 열 우선 0건).', '깨진 파일에 대비한 한도도 두었습니다. 자기 자신을 품는 정의는 되풀이되는 자리에서, 64겹보다 깊은 배치는 64겹에서 끊습니다. 서로를 여러 번 품어 기하급수로 불어나는 파일을 막으려고 배치는 200만 번까지만 펼칩니다.', '같은 정의가 여러 번 놓여도 GPU 인스턴싱은 쓰지 않았습니다. 3D 코어에는 같은 메시를 한 번에 그리는 길이 있지만, 고르기·숨김·태그·트리가 지금의 메시 차례에 기대고 있습니다. 실제 파일에서 메시가 가장 많은 장면도 2,000개를 넘지 않아 얻을 것이 작았습니다.', '면은 첫 고리를 바깥 경계로 보고, 면 법선에서 가장 큰 축을 버린 평면에 투영해 삼각형으로 나눕니다. 고리가 여럿인 면에서 넓이가 가장 큰 것은 넓이 0인 면 4개를 빼면 언제나 첫 고리였고, 표본 6개의 고리 130,813개가 빈틈없이 이어지는 것을 확인했습니다.'] },
      { id: 'appearance', title: 'SketchUp에서 보던 모습과 맞추는 규칙', paragraphs: ['모서리에는 숨김·부드러움·매끄러움 표시가 있습니다. 부드럽거나 매끄러운 모서리는 선을 그리지 않고, 음영을 이어 칠하는 것은 매끄러움 표시가 있을 때뿐입니다. 숨긴 형상과 부드러운 모서리는 기본으로 그리지 않고, 보기 설정을 켜면 따로 묶어 보입니다.', '면은 앞면과 뒷면을 따로 칠합니다. 앞면은 면의 앞 재질, 감싼 그룹·컴포넌트의 재질, 스타일의 앞면 색 차례로 찾고, 뒷면은 면의 뒤 재질부터 같은 차례로 찾습니다. 거울처럼 뒤집어 놓은 배치는 삼각형 감는 방향을 바로잡아 뒷면이 뒷면 색으로 보이게 합니다.', '재질 파일의 trans 값은 불투명도가 아니라 투명도입니다. 한동안 거꾸로 읽어 유리의 진하기가 반대로 보였는데, C API 기대값(trans 0.65는 알파 0.35)과 대조해 바로잡았습니다.', '태그(옛 레이어)는 요소에 태그가 없거나 기본 태그면 감싼 그룹·컴포넌트의 태그를 따릅니다. 기본 태그는 태그 목록의 첫째이고, 저장할 때 활성이던 태그와는 다릅니다. 장면을 고르면 그 장면이 기억하도록 표시한 속성(카메라, 숨긴 태그, 숨긴 개체, 단면, 스타일, 축)만 바꾸고 나머지는 지금 상태를 둡니다.', '내부 좌표는 언제나 인치입니다. 모형의 표시 단위가 mm·cm면 25.4를 곱해 mm로, m면 0.0254를 곱해 m로 장면을 만들고, ft·yd는 인치 장면에 표시만 바꿉니다. 원점에서 100 m보다 먼 형상은 1 km 칸마다 묶음 원점을 두어, 측량 좌표에 놓인 모형도 화면이 떨리지 않게 했습니다.'] },
      { id: 'large-files', title: '큰 파일은 자르지 않고 필요한 자리만 읽기', paragraphs: ['파일은 서버로 보내지 않고 이 기기에서 처리하므로, 파일 크기만으로 거절하거나 일부를 잘라 그리지 않는다는 원칙을 정했습니다. 기기 메모리가 모자라면 그 사실을 알립니다. 이 원칙에 맞춰 모서리 선분 300만 개 한도를 없앴습니다. 실제 15 MB 모형에서 보통 모서리 5,187,814개 가운데 42%가 그 한도 때문에 빠지고 있었습니다. 무늬 그림의 장수와 크기 한도도 없애, 164.6 MB 모형의 21.9 MiB짜리 JPEG 무늬도 그립니다.', '대신 메모리를 줄였습니다. 중간 모형을 객체 대신 형식 배열 표로 바꾸고, 압축된 model.dat가 1 MiB를 넘으면 풀면서 정의를 하나씩 읽습니다. 파일은 통째로 읽지 않고 머리, 끝의 목록, 필요한 항목만 골라 읽습니다. 면 64만 개·모서리 106만 개인 165 MB 모형을 Node에서 열 때 가장 많이 쓰는 메모리는 단계마다 줄어 약 2.1 GB에서 580 MB가 되었고, 첫 단계에서 해석 시간도 5.7초에서 3.7초로 줄었습니다. 고칠 때마다 실제 파일 1,351~1,485개의 장면 출력이 바이트까지 같은지 확인했습니다.', '그래도 남겨 둔 한도는 펼친 면 정점 1,200만 개와 배치 200만 번입니다. 여기에 닿으면 일부만 그리고 그 사실을 알립니다.'] },
      { id: 'damaged', title: '깨진 파일도 읽을 수 있는 데까지', paragraphs: ['2021 이후 파일은 ZIP 목록이 잘렸으면 앞에서부터 항목 머리를 따라가 model.dat를 찾고, 압축이 깨졌으면 앞부분만 풀어 길이가 맞는 데까지 읽습니다. 2020 이하 파일에서 참조 번호가 깨졌으면 그 모서리와 그 모서리를 쓰는 면만 빼고 이어 읽습니다.', 'SKP 파일은 UTF-16 표지로 시작해서, 글 도구가 글 파일로 여기고 줄 끝 글자를 바꿔 다시 저장하는 일이 있습니다. 이렇게 깨진 2020 이하 파일은 바뀐 글자를 되돌려 읽습니다. 실제 2015 파일 하나(10.4 MB)는 83곳을 메우고 참조 247개를 되살려 정의 103개, 면 57,796개를 끝까지 읽었습니다.', '바이트를 무작위로 바꾼 입력 500개로 퍼징해 잡히지 않은 예외와 시간 초과가 없는지 확인했고, 배치 행렬에 −5.5e303 같은 값이 들어가 좌표가 NaN이 되는 경우를 막았습니다. 같은 모형을 2020 이하와 2021 이후 두 꼴로 써서 무작위 모형 1,200개와 실제 파일 짝 28개를 견주고, 두 꼴을 다르게 읽던 6가지를 고쳤습니다.'] },
      { id: 'verification', title: '실제 파일로 고치기 전과 뒤를 견주기', paragraphs: ['SKP 표본 파일은 저작권 때문에 저장소에 넣지 않습니다. 시험은 손으로 쓴 작은 바이트로 돌리고, 해석기를 고칠 때는 로컬에 있는 SketchUp 파일을 모두 열어 고치기 전과 뒤의 결과를 견줍니다. 같은 내용의 파일은 한 번만 열고, 파일마다 장면 출력 전체의 해시를 남겨 좌표 하나가 바뀐 것까지 찾습니다.', '가장 최근 훑기에서는 .skp 3,175개(같은 내용을 빼면 1,493개, SketchUp 3~8·2013~2021·2024~2027판)를 열었습니다. 정상 1,337개, 경고 7개, 빈 장면 143개, SketchUp 파일이 아닌 것 6개였고 예외는 0개였습니다. 경고 없는 빈 장면 130개는 모두 태그 하나뿐인 빈 모형이었고, 가장 느린 파일은 164.6 MB로 2.9초 걸렸습니다.', '앱의 예제 집도 저작권 문제가 없도록 브라우저에서 바이트를 직접 만듭니다. 태그 6개, 재질 11개, 장면 4개, 같은 컴포넌트를 돌려 놓은 의자 4개, 크기를 바꿔 놓은 나무 3그루가 있어 위 규칙을 한 파일에서 확인할 수 있습니다.'], points: ['2027 판은 표본 하나로만 확인했고, 해치 패턴이나 좌표 참조계 같은 새 기능은 아직 보지 못했습니다.', 'SketchUp 1·2 판은 표본이 없어 읽지 않습니다. 3~5판은 새 SketchUp이 내려 저장한 표준 파일로만 확인했습니다.', '동적 컴포넌트는 속성의 이름과 값만 보이고 식은 계산하지 않습니다.', '주변 가림, HDR 환경, 워터마크 같은 렌더링 설정은 읽지 않습니다.'] },
    ],
    related: [{ path: '/opencad/projects/skp-viewer', label: 'SKP 뷰어 지원 범위와 제한' }, { path: '/opencad/guides/open-skp', label: 'SketchUp SKP 파일 열기와 버전 확인' }, { path: '/notes/furniture-manufacturing-data', label: '가구 설계를 제조 데이터로 바꾸는 개발 노트' }, { path: '/contact', label: '제조 소프트웨어 개발·채용·협업 연락처' }],
    sources: [{ url: 'https://github.com/GyuTae-Kim/opencad-skp#readme', label: '공개 SketchUp 뷰어의 지원 범위와 개발 기록' }, { url: 'https://github.com/GyuTae-Kim/opencad-skp/blob/main/docs/formats/skp.md', label: 'SKP 파일 구조 조사 문서' }, { url: 'https://github.com/GyuTae-Kim/opencad-skp/blob/main/src/scene.ts', label: '그룹·컴포넌트를 장면으로 펼치는 구현' }],
  },
  {
    path: '/notes/step-brep-tessellation', category: '제조 소프트웨어 개발 노트',
    title: 'STEP 형상을 브라우저에서 삼각형으로 나누고 STL로 내보내며 정한 것',
    description: 'OpenCAD STEP 뷰어가 다른 CAD 커널 없이 STEP 파일을 해석하는 방식을 적은 개발 노트입니다. 곡면을 삼각형으로 나누는 허용 오차, 규격 원문으로 정한 해석, 조립과 PMI를 다루는 원칙, STL 내보내기와 실제 파일·퍼징으로 확인한 결과를 다룹니다.',
    lead: 'STEP 파일의 곡면은 수식으로 적혀 있어, 화면에 그리거나 STL로 내보내려면 삼각형으로 나눠야 합니다. OpenCAD STEP 뷰어는 다른 CAD 커널이나 STEP 라이브러리 없이 공개 명세만 보고 새로 썼습니다. 그 과정에서 정한 기준과 확인한 방법을 적었습니다.',
    image: 'assets/og/opencad.jpg', imageAlt: 'OpenCAD STEP 뷰어의 형상 삼각화와 STL 내보내기 개발 노트.',
    figure: { src: 'assets/opencad/viewer-step-1440.webp', srcset: 'assets/opencad/viewer-step-720.webp 720w, assets/opencad/viewer-step-1440.webp 1440w', alt: 'OpenCAD STEP 뷰어로 예제 조립 모델을 연 화면. 가운데에 받침판 위의 블록 두 개와 핀, 고리가 3D로 보이고, 오른쪽 패널에 모델 트리와 부품별 보이기 목록이 있습니다.', caption: '예제 조립 모델을 연 화면', width: 1440, height: 900 },
    sections: [
      { id: 'parse', title: '수백 MB 파일도 열 수 있게 한 번 훑어 색인만 만들기', paragraphs: ['해석기는 화면 코드와 떨어져 웹 워커에서 돌고, 결과를 3D 코어의 Scene3d 장면으로 넘깁니다. 실행에 쓰는 외부 코드는 다각형 삼각화 라이브러리 earcut과 직접 만든 3D 뷰어 코어뿐입니다.', 'Part 21 파일은 바이트를 한 번 훑어 인스턴스 위치와 개체 이름만 색인하고, 인자는 필요할 때 읽습니다. 읽은 개체를 담아 두는 캐시는 40만 개까지로 제한합니다. 문법이 틀린 문장은 건너뛰며 세고, 「END-ISO-10303-21」이 없거나 마지막 문장이 잘린 파일은 잘린 파일이라고 맨 앞에 알립니다.', '스키마는 FILE_SCHEMA 이름으로 가립니다. AUTOMOTIVE_DESIGN은 AP214, CONFIG_CONTROL_DESIGN은 AP203입니다. 확장자가 같아도 STEP-XML(.stpx)이나 IFC 파일이면 알기 쉬운 글로 거절합니다.'] },
      { id: 'tessellation', title: '곡면을 나누는 기준: 부품 크기에 비례하는 현 높이와 각도', paragraphs: ['면은 경계 고리를 곡면의 매개변수 (u, v)로 되짚어 평면에서 earcut으로 나누고, 현 높이나 법선 각이 기준을 넘는 안쪽 모서리만 반으로 나눈 뒤 Lawson 뒤집기로 다듬습니다. 경계 모서리는 나누지 않고 이웃 면과 같은 다각선을 쓰므로, 면과 면 사이에 틈이 생기지 않습니다.', '허용 오차는 두 가지입니다. 현 높이는 그 형상 상자의 대각선에 비율을 곱해 부품 크기에 비례하게 하고, 이웃 법선 사이의 최대 각을 따로 둡니다. 보통 품질은 대각선의 0.001과 20°, 세밀은 0.0003과 10°, 아주 세밀은 0.0001과 5°입니다.', '크기만 다른 같은 모형이 다르게 나뉘던 결함도 있었습니다. 같은 회전체를 1,000배 큰 단위로 적으면 원뿔 면 삼각형이 671개에서 17,735개로, 1만 배면 305,883개로 늘고 넓이의 10%가 거꾸로 감겼습니다. 면의 길쭉함 제한이 라디안과 길이를 그대로 견준 탓이라, 제한을 3D 걸음 길이로 바꿨습니다. 지금은 0.001배에서 10만 배까지 모두 같은 9,340개로 나뉩니다.', '큰 부품의 작은 곡면도 문제였습니다. 대각선 1,700 mm 부품이면 현 높이가 1.7 mm가 되어, 반지름 1 mm인 구석의 구 면이 기준보다 작아 삼각형이 엉켰습니다. 판정 거리를 현 높이와 현 길이의 절반 가운데 작은 쪽으로 바꾸자, 이런 파일 셋을 여는 시간이 8.6~11.8초에서 84~86 ms로 줄고 접힌 삼각형이 없어졌습니다.'] },
      { id: 'spec', title: '규격 원문과 실제 파일이 어긋날 때', paragraphs: ['모호한 곳은 규격 원문을 근거로 정했습니다. ISO 10303-42의 원뿔 면은 v의 범위가 무한이라 꼭짓점 건너편도 곡면입니다. 이를 반영하지 않아 그리지 못하던 면 168개를, 면마다 꼭짓점의 어느 쪽에 있는지 고르게 해 그렸습니다.', '반면 실제 파일의 경계 방향은 믿을 수 없었습니다. B-스플라인 면의 바깥 경계 2,908개 가운데 1,337개가 시계 방향이었습니다. 그래서 곡선 경계 곡면은 경계 방향 대신 가장 넓은 닫힌 고리를 바깥 경계로 봅니다. 이전에는 구 위의 반쪽 돔이 구 전체에서 그 영역을 뺀 나머지로 그려졌고, 파일 하나를 여는 데 65초가 걸렸습니다.', '단위도 크기로 짐작하지 않습니다. 파일이 미터 계열 단위를 적었으면 1 m 이상은 m, 그 밖은 mm로 보이고, 인치 계열이면 inch로 보입니다. 전에는 크기로 짐작해 3 dm 정육면체가 11.811 in로 보였지만, 지금은 300 mm로 보입니다.', '색, 레이어, 속성, PMI, 형상 항목 하나를 읽지 못해도 파일 전체를 멈추지 않습니다. 그 부분만 빼고 「읽지 못해 뺀 부분」의 수를 알립니다. 이 알림이 해석기 결함을 덮지 않도록 실제 파일 훑기에서 따로 세는데, 내용이 다른 로컬 표본 1,765개에서는 0곳이었습니다.'] },
      { id: 'assembly-pmi', title: '조립과 PMI: 계산하는 값과 그대로 보이는 값', paragraphs: ['조립은 NEXT_ASSEMBLY_USAGE_OCCURRENCE를 따라 부모에서 자식으로 읽고, 자식은 변환 행렬로 놓습니다. 같은 형상은 한 번만 삼각화하고 여러 자리에 행렬로 놓습니다. 표현마다 단위가 다르면 뿌리 표현의 단위로 바꿉니다. 깊이 20인 합성 조립에서 해석기 메모리가 2.5 GB를 넘었기 때문에, 자리는 25만 개까지만 펼칩니다.', 'PMI(치수·공차 주석)는 파일에 적힌 값을 그대로 보입니다. 공차 단위가 치수 단위와 다르면 환산하지 않고 한계마다 단위를 붙여 「25 mm +0.004 in/-0.002 in」처럼 보입니다. 전에는 「+0.004/-0.002」로만 보여 인치 공차가 mm처럼 읽혔습니다. 위아래가 뒤집힌 공차나 음수 기하 공차처럼 규격에 맞지 않는 값은 그 값만 빼고 알립니다.', '부피와 무게중심 같은 물리 속성은 화면의 삼각형이 아니라 B-rep 곡면을 직접 적분해 구합니다. 문서를 먼저 보인 뒤 따로 적분하므로, 표본 442개를 여는 시간의 합은 적분하지 않을 때 8.9초, 지금 9.1초였습니다. 열면서 함께 적분하면 11.9초였습니다. 저장된 PMI 값과 형상에서 잰 값은 출처가 다르므로 따로 확인해야 합니다.'] },
      { id: 'stl', title: 'STL로 내보낼 때 정한 것', paragraphs: ['STL은 이진 형식으로 저장하고, 80바이트 머리는 「OpenCAD STEP viewer」로 시작하게 해 ASCII STL로 잘못 읽히지 않게 했습니다. STL에는 단위 정보가 없어 장면 단위 그대로 쓰고 머리에 단위를 적습니다. 면 법선은 삼각형에서 다시 구하고, 거울처럼 뒤집어 놓은 부품은 삼각형 감는 방향을 뒤집어 법선이 바깥을 향하게 합니다. 보이는 부품은 조립된 자리 그대로 한 파일에 담고, 숨긴 레이어와 선·점은 넣지 않습니다.', '이진 STL은 좌표를 32비트로 적어, 원점에서 1e7 mm쯤 떨어진 2.3 mm 정육면체가 3 × 2.5 × 2.3 mm로 뭉개졌습니다. 그래서 모형 전체가 어느 축에서 원점과 1 km보다 멀면 그 축만 1 m 배수(인치 파일은 1,000 in 배수)로 옮겨 담고, 옮긴 거리를 알립니다. 알린 거리를 사람이 그대로 다시 더할 수 있게 하려는 것입니다.', '변환 결과에는 해석기 경고를 모두 적습니다. 일부만 읽힌 STL을 「완료」로만 알리지 않기 위해서입니다. 규격 부품 생성기가 만드는 STEP도 같은 해석 경로로 다시 열어, 경고가 없고 닫힌 입체이며 B-rep 부피가 계산식과 100만분의 1 안에서 맞는지 모든 선택지마다 확인합니다.'] },
      { id: 'verification', title: '실제 파일과 퍼징으로 확인한 것', paragraphs: ['해석기를 고칠 때마다 로컬에 있는 STEP 파일을 모두 열어 결과를 견줍니다. 내용이 다른 1,765개를 연 조사에서는 열지 못한 파일이 없었고, 면 엔터티 142,309개를 모두 그렸으며, 모르는 엔터티는 단위·날짜·승인 같은 형상 밖 정보뿐이었습니다. 공개 STEP 21개는 실패한 면 없이 읽고, NIST 시험 모형 9개는 모두 틈 없이 닫힙니다.', '퍼징은 파일 자르기, 번호 순환, 1E999 같은 수, 100만 개 목록, 10만 겹 괄호, 압축 머리 깨기 등 13가지로 바꾼 입력 16,588개를 썼습니다. 처음에는 잡히지 않은 예외 34건, 무한 좌표 33건, 20초 넘게 멈춘 경우 58건, 메모리 3 GB 초과 4건이 나왔고, 고친 뒤 모두 0건이 되었습니다. 0바이트를 3 GiB로 압축한 gzip 폭탄은 앞 64 KiB만 풀어 STEP이 아니면 멈추게 해, 2,275 MB를 쓰던 것을 156 MB로 줄였습니다.'], points: ['STEP-XML(.stpx)은 읽지 않습니다.', 'PMI는 합성 입력으로만 시험했습니다. 로컬 STEP 6,286개 가운데 PMI가 든 파일이 없었습니다.', 'STL은 화면 삼각형 근사라 색, 조립 구조, 이름, PMI가 빠지고, STL을 STEP으로 되돌려도 정밀 형상은 돌아오지 않습니다.', '현 처짐보다 좁은 원기둥 띠처럼, 허용 오차 안이지만 삼각형 넓이가 B-rep보다 조금 큰 면이 남아 있습니다.'] },
    ],
    related: [{ path: '/opencad/projects/step-viewer', label: 'STEP 뷰어의 지원 범위와 기능' }, { path: '/opencad/guides/open-step-stp', label: 'STEP·STP 교환 파일 열기와 표시 점검' }, { path: '/notes/cad-cam-feature-recognition', label: 'CAD 형상 인식과 CAM 공정 생성의 개발 경험' }, { path: '/contact', label: '제조 소프트웨어 개발·채용·협업 연락처' }],
    sources: [{ url: 'https://github.com/GyuTae-Kim/opencad-step#readme', label: '공개 STEP 뷰어의 지원 범위와 개발 기록' }, { url: 'https://github.com/GyuTae-Kim/opencad-step/blob/main/src/tessellate.ts', label: '곡면 삼각화 구현' }, { url: 'https://github.com/GyuTae-Kim/opencad-step/blob/main/src/app/export.ts', label: 'STL 내보내기 구현' }],
  },
  {
    path: '/notes/nc-gcode-simulation', category: '제조 소프트웨어 개발 노트',
    title: 'G-code를 브라우저에서 해석하고 소재 깎기를 보여 주며 정한 것',
    description: 'OpenCAD NC 뷰어가 G-code와 판재 가공 파일을 브라우저에서 해석하는 방식을 적은 개발 노트입니다. 모달 상태와 원호 규칙, 제어기 방언 판별, 모르는 코드를 그리지 않는 원칙, 가공 시간 계산과 높이 지도 소재 깎기, 실제 파일 9,660개로 확인한 결과를 다룹니다.',
    lead: 'NC 프로그램은 같은 G-code라도 제어기마다 읽는 법이 조금씩 다릅니다. OpenCAD NC 뷰어가 G-code와 Heidenhain, 판재 가공 파일을 설치 없이 열고 공구 경로와 소재 깎기를 보여 주기 위해 정한 규칙과, 그 규칙을 확인한 방법을 적었습니다.',
    image: 'assets/og/opencad.jpg', imageAlt: 'OpenCAD NC 뷰어의 G-code 해석과 소재 깎기 개발 노트.',
    figure: { src: 'assets/opencad/viewer-nc-1440.webp', srcset: 'assets/opencad/viewer-nc-720.webp 720w, assets/opencad/viewer-nc-1440.webp 1440w', alt: 'OpenCAD NC 뷰어로 예제 G-code를 연 화면. 가운데에 바깥 윤곽, 원형 포켓, 드릴 구멍의 공구 경로가 공구마다 다른 색으로 보이고, 오른쪽 패널에 재생 막대와 G-code 줄 목록이 있습니다.', caption: '예제 G-code를 연 화면', width: 1440, height: 900 },
    sections: [
      { id: 'parser', title: '이동마다 모달 상태를 함께 남기는 해석기', paragraphs: ['G-code는 앞에서 정한 상태(모달)가 뒤 블록에 그대로 이어지는 언어입니다. 해석기는 블록을 모달 상태 기계로 실행하고, 이동 하나마다 종류(급속·직선·원호·드릴), 공구, 이송 F, 주축 S, 작업 좌표계, 평면 G17/18/19, 절대·증분, 공구 보정 상태, 고정 사이클 번호를 함께 남깁니다. 그래서 어느 줄을 골라도 그 순간의 상태를 바로 보일 수 있습니다.', '흔한 줄은 바이트에서 바로 읽고, 변수·식·조건문이 든 줄만 글로 바꿔 읽습니다. 이동은 객체 대신 형식 배열에 담아, 웹 워커에서 만든 버퍼를 화면 쪽으로 복사 없이 넘깁니다. 100만 줄(30 MB) 프로그램을 약 0.5~0.6초에 읽습니다.', '단위는 앞 5,000줄에서 처음 나온 G20/G21로 정합니다. 도중에 단위가 바뀌면 블록마다 25.4 배율을 걸어 한 단위로 그리고, 단위 코드가 없으면 mm로 보고 알립니다.'] },
      { id: 'arcs', title: '원호는 원호로 남기고 애매한 값은 규칙으로 정하기', paragraphs: ['R로 지정한 원호는 시작점과 끝점이 같으면 온 원을 만들 수 없어 직선으로 그리고 알립니다. R이 두 점 거리의 절반보다 조금 작으면 반원으로 키우되, 그 차이가 허용 오차(0.002 mm)를 넘을 때만 경고합니다. 음수 R은 중심을 반대쪽에 둡니다.', 'I·J·K는 기본이 증분이고, G90.1이나 Siemens의 I=AC(…)이면 절대값입니다. 시작점과 끝점이 같으면 온 원으로 보고, 시작과 끝의 반지름 차이가 허용 오차와 반지름의 0.1% 가운데 큰 값을 넘으면 나선으로 이어 그리고 알립니다.', '원호는 중심·평면·중심각을 그대로 남겨 측정에서 중심과 접선을 구하는 데 쓰고, 화면에만 5° 조각으로 나눠 그립니다. 스플라인과 NURBS는 곡선과의 차이가 0.005 mm 안인 직선 조각으로 그리면서 곡선 정의도 함께 남깁니다. 제어기가 곡선을 나누는 방식까지 흉내 내지는 않습니다.'] },
      { id: 'dialects', title: '제어기 방언을 알아보고 다르게 읽기', paragraphs: ['파일 형식은 확장자보다 앞 64 KB의 내용을 먼저 봅니다. woodWOP MPR, WangShi PGI, KDT XML, Heidenhain의 표지를 찾고, 그다음 확장자를 보며, 그래도 모르면 G·M 낱말과 축 글자가 각각 3개 이상일 때 G-code로 엽니다.', '방언은 Heidenhain, Siemens, LinuxCNC, GRBL, Mach3, Haas, Fanuc의 표지를 정해진 차례로 봅니다. 선반인지는 네 자리 T 번호, G96, G7x의 P·Q 같은 표지에 점수를 매겨 정합니다. 판별 결과는 화면 위 띠로 알리고, 사용자가 바로 바꿀 수 있게 했습니다.', '고정 사이클은 방언에 따라 다르게 읽습니다. 다시 적지 않은 Z·R 값은 그 값을 적은 블록의 G90/G91로 정한 높이를 유지합니다(SINUMERIK 설명서의 G73~G89 절 근거). 원본 구현이 다르게 읽는 LinuxCNC와 Mach3만 그 방식을 따릅니다. 전에는 첫 구멍을 G90으로 뚫고 「G91 X10. K5」로 잇는 흔한 꼴에서 둘째 구멍부터 모두 공중에 그렸습니다.'] },
      { id: 'unknown', title: '모르는 것은 지어내지 않고 알리기', paragraphs: ['모르는 G 코드가 든 블록의 좌표는 이동으로 그리지 않습니다. 있지도 않은 급속 이동이 화면을 가로지르는 것을 막기 위해서입니다.', '작업 원점의 기계 위치를 모르면 G53·G28·G30 이동은 공구 축만 경로 최댓값보다 25 mm 위인 「안전 높이」로 그립니다. 이 이동은 주황 점선으로 따로 묶어 범위, 최저 Z, 화면 맞춤 계산에서 뺍니다. 근거 없는 추정이 측정값을 흔들지 않게 하려는 것입니다.', '소수점 없는 큰 좌표가 많으면 Fanuc 최소 입력 단위일 수 있다고 알리고, 공개 자료로 치수를 확인할 수 없는 사이클은 그리지 않고 경고만 합니다. 반경 보정은 프로그램 경로를 그대로 두고 공구 중심 경로를 따로 계산하며, 공구 반지름은 D 번호, 공구 표, G10, 주석에 적힌 지름 차례로 찾습니다. 부프로그램은 64겹, 이동은 800만 개까지 펼치고, 넘으면 그 줄에 알리고 앞부분만 둡니다.'] },
      { id: 'time-stock', title: '가공 시간과 소재 깎기의 절충', paragraphs: ['가공 시간은 이동마다 셉니다. 급속은 길이를 급속 속도로, 분당 이송(G94)은 길이를 F로, 회전당 이송(G95)은 길이를 F × S로 나누고, 휴지와 공구 교환 시간을 더합니다. 이 값을 예상 시간, 재생 시계, 공구별 시간에 함께 씁니다. 가감속은 넣지 않아 실제 기계보다 짧게 나올 수 있습니다. 나사 절삭의 F는 이송 속도가 아니라 리드인데, 분당 이송(G98) 아래에서 이를 이송 속도로 읽어 22 mm 나사를 880초로 세던 것을 리드 × 회전수로 바꿔 1.1초로 바로잡았습니다.', '소재 깎기는 소재 윗면 위 격자의 칸마다 남은 높이 하나만 두는 높이 지도로 했습니다. 공구가 쓸고 간 아래 껍질로 높이를 내리기만 하므로 같은 이동을 다시 내려도 결과가 같습니다. 그래서 앞으로 감으면 이어서 깎고, 되감으면 저장해 둔 높이 지도에서 다시 계산합니다. 대신 언더컷과 칸보다 작은 모양은 나타내지 못하고, 5축·선반·회전축 프로그램은 까닭을 알리고 깎지 않습니다.', '해상도는 긴 변 256~2048칸에서 고르고, 자동으로는 휴대폰 384칸, 넓은 화면 1024칸에서 시작해 기기 메모리와 계산량에 따라 줄입니다. 합성 30만 이동의 볼 엔드밀 3D 곡면은 자동(553칸)에서 2.5초, 1024칸에서 6.3초에 깎습니다. 바뀐 조각만 GPU에 올리게 바꾼 뒤, 100만 이동에서 한 번 올리는 시간이 최대 116 ms에서 1.0 ms로, 6초 동안 GPU로 보낸 양이 1,591 MB에서 192 MB로 줄었습니다.', '급속 이동이 소재를 0.01 mm보다 깊게 깎으면 그 줄을 알리고 깎인 자리를 빨갛게 그립니다. 공구 교환 뒤 길이 보정 없이 절삭하거나 주축이 멈춘 채 절삭하는 줄도 해석 단계에서 알립니다. 홀더와 자루의 충돌은 보지 않습니다.'] },
      { id: 'verification', title: '뜻이 같은 프로그램은 같은 경로여야 한다', paragraphs: ['해석기를 확인하는 기준 하나는 「뜻이 같은 프로그램은 같은 공구 경로여야 한다」입니다. 시험 파일 속 프로그램 1,039개를 줄 끝, BOM, 빈칸, 소문자, 앞자리 0, 낱말 차례처럼 제어기가 같게 읽는 변형 30여 가지로 15,285번 바꿔 결과를 견줬습니다. 절대·증분, I·J와 R, 인치·밀리, 부르기와 펼치기처럼 같은 길을 다른 명령으로 쓴 묶음 52개도 견줬습니다. 이 과정에서 빈칸 없이 붙여 쓴 선반 프로그램이 밀링으로 읽히던 결함 등을 고쳤습니다.', '로컬의 실제 파일 9,660개(woodWOP MPR 3,587, KDT XML 2,683, WangShi PGI 1,655, G-code 1,675, Heidenhain 17, 이 앱의 형식이 아닌 것 43)를 연 훑기에서는 경고 없음 7,741개, 경고 1,859개, 빈 그림 17개였습니다. 해석 시간은 가운데값 0.2 ms, 가장 느린 파일 151 ms였습니다. 가장 많은 경고는 단위 코드가 없는 판재 라우터 프로그램의 「단위 코드 없음」 1,638건이었습니다.', '앱의 예제는 실제 가공 작업이 아니라 뷰어가 만드는 합성 G-code로, 공구 3개(Ø10 엔드밀 바깥 윤곽, Ø6 엔드밀 나선 포켓, Ø8 드릴 G81 구멍)를 담았습니다. 주석에 적힌 소재 크기는 읽지 않습니다. 프로그램에 공작물 정의가 없으면 절삭 범위에 가장 큰 공구 반지름과 여유를 더해 소재를 정합니다.'], points: ['가감속을 넣지 않아 시간은 일정 속도로 셉니다.', '일부 선반 사이클과 Siemens 사이클은 실제 제어기와 견주어 보지 못했습니다.', '실제 표본이 판재 가공 파일에 치우쳐, 반경 보정이나 기울인 평면이 든 실제 G-code로는 충분히 확인하지 못했습니다.', '동시 5축, Heidenhain PLANE, CYCLE800 같은 기능은 경고만 하고 그리지 않습니다.'] },
    ],
    related: [{ path: '/opencad/projects/nc-viewer', label: 'NC 뷰어 기능과 지원 범위' }, { path: '/opencad/guides/check-nc-toolpath', label: '무료 NC·G-code 뷰어로 공구 경로와 단위 확인하기' }, { path: '/notes/cad-cam-feature-recognition', label: 'CAD 형상 인식과 CAM 공정 생성의 개발 경험' }, { path: '/contact', label: '제조 소프트웨어 개발·채용·협업 연락처' }],
    sources: [{ url: 'https://github.com/GyuTae-Kim/opencad-nc#readme', label: '공개 NC 뷰어의 지원 범위와 개발 기록' }, { url: 'https://github.com/GyuTae-Kim/opencad-nc/blob/main/src/gcode.ts', label: 'G-code 해석기 구현' }, { url: 'https://github.com/GyuTae-Kim/opencad-nc/blob/main/src/sim/grid.ts', label: '높이 지도 소재 깎기 구현' }],
  },
  CAD_FORMAT_GUIDE,
].map(article => ({
  ...article,
  guide: OPENCAD_GUIDE_DETAILS[article.path.split('/').pop()!],
  related: [
    ...article.related,
    ...(article.category === 'OpenCAD 사용 안내' && article.path !== CAD_FORMAT_GUIDE.path ? [{ path: CAD_FORMAT_GUIDE.path, label: CAD_FORMAT_GUIDE.title }] : []),
    ...(article.category === 'OpenCAD 사용 안내' ? [guideProject(article.path)] : []),
  ],
})) as SiteArticle[];

// Search visits mostly arrive on the OpenCAD guides, so each guide also links the developer's closest project page.
function guideProject(path: string): { path: string; label: string } {
  const project = CASE_STUDIES.find((item) => item.id === (path === '/opencad/guides/open-skp' ? 'wedraw-pro' : 'cad-feature-recognition'))!;
  return { path: `/portfolio/${project.id}`, label: project.title };
}
