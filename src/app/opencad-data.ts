// OpenCAD: a personal project of free viewers that open CAD files in the browser,
// without the program that made them, an install or a server.
// Published apps and their introduction pages share this catalog. The 3D core is
// a library, so its introduction links to source rather than an unpublished app.
export interface OpenCadTool {
  id: string;
  name: string;
  // What kind of file it opens, shown above the name.
  kind: string;
  extensions: string[];
  summary: string;
  // A planned viewer has no url yet; give it one (and a figure) when it is published.
  url?: string;
  source?: string;
  path?: string;
  features?: { label: string; text: string }[];
  // Drawn with the shared OpenCAD 3D core (opencad-viewer3d).
  sharedCore?: boolean;
  // Single-purpose tools inside the app, each a page of its own with five language pages
  // (opencad-site-kit tool pages, e.g. /opencad-dwgdxf/dwg-version-converter/). Listed in the
  // root sitemap and linked from the hub and the project page.
  // label: the row label on the hub card (default 「변환」 — a converter; 「사전」 for a dictionary).
  toolPages?: { name: string; summary: string; url: string; label?: string }[];
  figure?: {
    // Base path of <base>-720.webp and <base>-1440.webp (16:10 screenshots).
    base: string;
    alt: string;
    caption: string;
  };
}

export interface OpenCadProject extends OpenCadTool {
  path: string;
  searchTitle: string;
  introduction: string;
  steps: string[];
  limitations: string[];
}

// Support ranges follow the public apps and repository documentation, checked
// 2026-10-16 (the 2D CAD on 2026-10-21, opencad-dwgdxf 7131c1b; the NC viewer's
// PGI and XML on 2026-10-22, opencad-nc f2ae99f). Every app was checked again on
// 2026-10-22 after the round-4 releases (opencad-dwgdxf 800f61f, opencad-step d46bbbf,
// opencad-skp 133e05e, opencad-nc 34fd886), and again on 2026-10-27 for the round-5
// pull requests (offline NC and 2D CAD, SketchUp edge colours and walking, STEP
// snapping, multi-select and inertia, core v0.8.0). The round-6 to round-8 pull
// requests were checked on 2026-10-27 as well (opencad-nc c1fd44f, opencad-step
// d8f79bf, opencad-skp e5e6d7a, opencad-dwgdxf 1e89e01, opencad-viewer3d v0.9.1
// b1839ec). The round-9 to round-24 pull requests were checked on 2026-10-30 after
// they were merged (opencad-nc a4f8202, opencad-step 0a7c7ed, opencad-skp eeec5c6,
// opencad-dwgdxf b3916a6, opencad-viewer3d v0.23.0 2f0d1d7). The IFC viewer was
// checked on 2026-12-09 against the README lists of what it does and does not do
// yet and its viewing tools in src/app/app.ts (opencad-ifc main 616f7df). The 3D core's
// large-model, broken-input, keyboard and texture notes follow its README at v0.51.0
// (opencad-viewer3d 972d344), checked on 2026-12-21. A demo is not a claim that every
// file or machine is supported.
export const OPENCAD_PROJECTS: OpenCadProject[] = [
  {
    // The id stays the /opencad card anchor (#2d-viewer) that older links point to.
    id: '2d-viewer', path: '/opencad/projects/dwg-dxf',
    name: 'OpenCAD DWG·DXF', kind: '2D 도면',
    searchTitle: '무료 DWG·DXF 웹캐드 | 오픈캐드 2D 편집·저장',
    extensions: ['.dwg', '.dxf'],
    summary:
      '설치나 회원가입 없이 DWG·DXF 도면을 열고, 새로 그리거나 편집한 뒤 저장하는 무료 웹캐드입니다. 거리·각도·면적 측정과 PDF·PNG·SVG 출력도 지원합니다.',
    introduction: '전달받은 DWG·DXF 도면을 CAD 프로그램 없이 브라우저에서 열고, 필요하면 고쳐서 다시 저장하는 2D 캐드입니다. 화면 배치와 명령 이름, 단축키는 AutoCAD와 같게 만들었습니다. 파일 해석과 장면 준비는 웹 워커에서, 화면 표시는 WebGL2로 처리합니다.',
    url: 'https://gyutae-kim.github.io/opencad-dwgdxf/',
    source: 'https://github.com/GyuTae-Kim/opencad-dwgdxf',
    toolPages: [
      { name: 'DWG 버전 변환', summary: '새 버전 AutoCAD로 저장한 도면을 AutoCAD 2018·2013·2010·2004·2000 형식으로 낮춰 저장합니다. 여러 파일을 한 번에 바꿔 ZIP으로 받습니다.', url: 'https://gyutae-kim.github.io/opencad-dwgdxf/dwg-version-converter/' },
      { name: 'DWG PDF 변환', summary: 'DWG·DXF 도면을 PDF로 저장합니다. 배치마다 용지 크기대로 한 쪽씩 넣거나 모형 범위를 용지에 맞추고, 흑백으로도 만들 수 있습니다. 여러 파일을 한 번에 바꿔 ZIP으로 받습니다.', url: 'https://gyutae-kim.github.io/opencad-dwgdxf/dwg-pdf-converter/' },
      { name: 'AutoCAD 명령어 사전', label: '사전', summary: 'OpenCAD DWG·DXF가 지원하는 AutoCAD 명령 512개의 이름·단축키·하는 일을 갈래별로 찾아봅니다. 「써 보기」를 누르면 예제 도면에서 그 명령이 바로 시작됩니다.', url: 'https://gyutae-kim.github.io/opencad-dwgdxf/autocad-commands/' },
      { name: '위챗 파일 열기', label: '안내', summary: '위챗 대화로 받은 DWG·DXF 도면 같은 CAD 파일을 컴퓨터와 휴대폰 브라우저에서 여는 방법입니다. 위챗 안 브라우저에서 저장이 막힐 때 브라우저로 옮기는 방법도 담았습니다.', url: 'https://gyutae-kim.github.io/opencad-dwgdxf/wechat/' },
    ],
    features: [
      { label: '열기', text: 'DWG R13~R2018, DXF R12~R2018 파일과 빈 새 도면' },
      { label: '확인', text: '높이(Z)까지 포함한 거리와 여러 점을 이은 누적 거리, 각도, 면적과 질량 특성(MASSPROP) 측정, 도면층, 치수 목록, 문자 찾기' },
      { label: '편집', text: '그리기와 수정 명령, 오른쪽 버튼으로 끌어 이동이나 복사, 겹친 스냅을 Tab으로 바꿔 고르기, 타원과 스플라인에도 붙는 접점 스냅, 치수, 해치, 블록, 쓰지 않는 항목 정리(PURGE)' },
      { label: '저장', text: 'DWG, DXF로 저장하고, 저장 형식에서 빠지는 객체는 저장 전에 알림' },
      { label: '출력', text: 'PDF, PNG, SVG 출력, 여러 배치를 한 PDF로 묶기(PUBLISH), PDF 안 도면층 켜고 끄기와 문자 검색' },
      { label: '모바일', text: '편집 리본 대신 보기 모드로 열려 거리·반지름·각도·면적 재기, 객체 스냅 고르기, 점 좌표 확인, 문자 찾기, 누른 객체의 치수 정보 보기. 홈 화면에 추가하면 인터넷 없이도 열림' },
    ],
    figure: {
      base: 'assets/opencad/viewer-2d',
      alt: 'OpenCAD DWG·DXF로 예제 도면을 연 화면. 위쪽에 리본 메뉴가 있고, 가운데에 치수가 붙은 브래킷 판의 정면도와 단면도, 주기, 체결 부품이 보입니다.',
      caption: '예제 도면을 연 화면',
    },
    steps: [
      'DWG·DXF 캐드를 열고 시작 화면의 「예제 도면 열기」로 화면 조작을 먼저 익힙니다.',
      '「파일 열기」(Ctrl+O)로 .dwg·.dxf 파일을 고르거나 창에 끌어다 놓습니다. 빈 도면에서 시작하려면 「새 도면」(Ctrl+N)을 누릅니다.',
      '휠로 확대·축소하고 가운데 버튼으로 이동합니다. DI(거리), MEA(측정), LA(도면층)처럼 AutoCAD와 같은 명령을 명령행에 입력합니다.',
      '고친 도면은 DWG나 DXF로 저장합니다. 저장 형식에서 빠지는 객체가 있으면 저장하기 전에 알려 줍니다. 필요하면 PDF·PNG·SVG로 출력합니다.',
    ],
    limitations: [
      'DWG는 R13~R2018을 열고 R2000~R2018로 저장합니다. R2007 도면은 R2004 형식으로 저장됩니다.',
      '외부 참조, 이미지, PDF 언더레이와 SHX 글꼴은 해당 파일을 따로 골라야 원래대로 보입니다. SHX 큰 글꼴 자리의 한글은 Noto Sans KR로 대신 그려 원본과 다르게 보일 수 있습니다.',
      '영역과 3D 솔리드는 모서리 선으로만 그립니다. 영역을 새로 만들거나 합치고 빼는 명령, 동적 블록의 매개변수를 새로 만드는 명령은 대신 쓸 방법만 안내합니다.',
      '모바일 기기에서는 보기와 치수 확인 화면으로 엽니다. 그리기와 저장은 연필 버튼으로 편집 화면에 들어가거나 컴퓨터에서 하세요.',
      'Autodesk와 관계없는 개인 오픈소스 프로젝트입니다. 납품이나 가공에 쓸 도면은 원본 프로그램과 작업 기준으로 다시 확인하세요.',
    ],
  },
  {
    id: 'step-viewer', path: '/opencad/projects/step-viewer',
    name: 'OpenCAD STEP 뷰어', kind: '3D CAD 부품·조립 모델',
    searchTitle: 'OpenCAD STEP 뷰어 기능 | 측정·단면·조립',
    extensions: ['.step', '.stp', '.p21'],
    summary: 'STEP·STP 3D CAD 파일을 설치 없이 브라우저에서 여는 무료 뷰어입니다. 조립 구조와 부품 속성을 확인하고, 구멍 지름과 면 사이 거리를 재며, 단면과 분해 보기로 안쪽까지 살펴봅니다.',
    introduction: '협력사에서 받은 STEP 모델을 CAD 프로그램 설치 없이 열어 부품과 조립 구조를 살펴보는 뷰어입니다. 부품끼리 겹치는 곳을 찾고, 부피와 질량은 화면용 삼각형이 아니라 B-rep 곡면을 적분해 구합니다. 측정 점도 곡선 모서리와 곡면에서는 실제 형상 위에 찍습니다. STEP 해석은 웹 워커에서, 3D 표시는 공통 OpenCAD 뷰어 코어에서 처리합니다.',
    url: 'https://gyutae-kim.github.io/opencad-step/', source: 'https://github.com/GyuTae-Kim/opencad-step', sharedCore: true,
    toolPages: [
      { name: 'STEP STL 변환', summary: 'STEP·STP 3D 모델을 STL이나 OBJ로 저장합니다. 3D 프린팅 슬라이서나 다른 3D 프로그램에서 바로 열 수 있고, 여러 파일을 한 번에 바꿔 ZIP으로 받습니다.', url: 'https://gyutae-kim.github.io/opencad-step/step-stl-converter/' },
      { name: '규격 부품 CAD 생성기', label: '생성기', summary: 'ISO·KS 규격 볼트, 너트, 와셔, 깊은 홈 볼 베어링, 평행 키를 호칭 치수로 골라 3D STEP 모형과 2D DXF 도면으로 받습니다. 94가지 크기의 치수 표도 함께 있고, 만든 모형은 STEP 뷰어에서 바로 열어 볼 수 있습니다.', url: 'https://gyutae-kim.github.io/opencad-step/standard-parts/' },
    ],
    figure: {
      base: 'assets/opencad/viewer-step',
      alt: 'OpenCAD STEP 뷰어로 예제 조립 모델을 연 화면. 가운데에 받침판 위의 블록 두 개와 핀, 고리가 3D로 보이고, 오른쪽 패널에 모델 트리와 부품별 보이기 목록이 있습니다.',
      caption: '예제 조립 모델을 연 화면',
    },
    features: [
      { label: '형식', text: 'STEP AP203, AP214, AP242의 B-rep 형상, 조립, 색, 단위와 PMI 주석' },
      { label: '탐색', text: '부품이나 바디, 면 단위로 여러 개를 함께 골라 모델 트리와 오른쪽 클릭 메뉴에서 숨기기, 이것만 보기, 나머지 흐리게, 부품 속성 보기' },
      { label: '보기', text: '표준 뷰, 음영과 와이어프레임, 숨은선 제거, X-ray, 단면, 조립 단계별로 벌리는 분해 보기' },
      { label: '측정', text: '원 중심, 중간점, 교차점, 수직점에 붙는 두 점 거리와 Shift 방향 잠금, 모서리 길이와 구멍 지름, 면 사이 거리와 각도, 부피와 질량, 관성 모멘트, 안에 든 부품까지 찾는 간섭 검사' },
      { label: '내보내기', text: '고해상도 PNG와 투명 배경 이미지, STL·OBJ 파일, 측정 기록 CSV, 지금 화면을 담은 보기 링크' },
      { label: '모바일', text: '보기·측정 버튼만 한 줄에 두고, 측정 막대와 길게 눌러 쓰는 정밀 조준으로 거리와 면 치수를 확인. 손가락으로도 여러 부품을 함께 고름. 홈 화면에 추가하면 인터넷 없이도 열림' },
    ],
    steps: ['STEP 뷰어를 열고 「예제 열기」로 작은 조립 모델을 확인합니다.', '「열기」를 누르거나 .step·.stp 파일을 창에 끌어다 놓습니다.', '모델 트리에서 부품을 고르거나 숨기고, 마우스나 손가락으로 회전·이동·확대합니다.', '「측정」에서 두 점이나 면, 모서리를 눌러 거리와 지름을 재고, 「내보내기」로 그림이나 STL 파일을 저장하거나 보기 링크를 복사합니다.'],
    limitations: ['3D 모델을 확인하는 뷰어라 형상을 고치거나 STEP으로 다시 저장하지는 않습니다. STL·OBJ 내보내기는 화면에 그린 삼각형 메시를 그대로 씁니다.', '간섭 검사와 B-스플라인 면과의 최소 거리는 화면용 삼각형으로 계산한 근삿값입니다. 부피와 질량, 관성 모멘트는 B-rep 곡면을 적분해 구하지만, 모서리 곡선이 곡면에서 조금 떨어진 일부 입체는 근삿값이라 속성 탭에 오차 범위를 함께 표시합니다.', '지원 AP 형식이어도 일부 형상은 읽지 못할 수 있습니다. 정보 패널의 경고를 원본 CAD 화면과 비교해 보세요.'],
  },
  {
    id: 'skp-viewer', path: '/opencad/projects/skp-viewer',
    name: 'OpenCAD SketchUp 뷰어', kind: 'SketchUp 3D 모델',
    searchTitle: 'OpenCAD SKP 뷰어 기능 | 버전·태그·장면',
    extensions: ['.skp'],
    summary: 'SketchUp 3~2027에서 저장한 SKP 파일을 브라우저에서 여는 무료 뷰어입니다. 태그·재질과 그룹·컴포넌트를 살펴보고, 장면 재생과 걷기로 공간을 둘러보며 거리와 각도를 잽니다.',
    introduction: '가구·인테리어 설계의 SketchUp 모델을 전달받았을 때 브라우저에서 형태와 구성을 확인하는 도구입니다. 파일에 저장된 스타일과 장면, 그림자 설정을 따라 SketchUp에서 보던 모습에 가깝게 엽니다. 로컬 파일을 웹 워커에서 읽고 OpenCAD 3D 코어로 표시합니다.',
    url: 'https://gyutae-kim.github.io/opencad-skp/', source: 'https://github.com/GyuTae-Kim/opencad-skp', sharedCore: true,
    toolPages: [
      { name: 'SKP STL 변환', summary: '스케치업 SKP 모델을 mm 단위 STL이나 OBJ로 저장합니다. 3D 프린팅 슬라이서나 다른 3D 프로그램에서 바로 열 수 있고, 여러 파일을 한 번에 바꿔 ZIP으로 받습니다.', url: 'https://gyutae-kim.github.io/opencad-skp/skp-stl-converter/' },
    ],
    figure: {
      base: 'assets/opencad/viewer-skp',
      alt: 'OpenCAD SketchUp 뷰어로 예제 집 모형을 연 화면. 가운데에 빨간 지붕의 집과 나무, 잔디 바닥이 3D로 보이고, 오른쪽 패널에 태그 6개와 재질 11개 목록이 있습니다.',
      caption: '예제 집 모형을 연 화면',
    },
    features: [
      { label: '형식', text: 'SketchUp 3~8과 2013~2027에서 저장한 .skp 파일' },
      { label: '탐색', text: '태그 켜고 끄기, 재질 확인, 이름으로 그룹과 컴포넌트 찾기, 면이나 모서리 하나만 골라 넓이와 길이 보기' },
      { label: '보기', text: '배경과 모서리 색(재질별 색 포함)까지 파일 스타일대로 열기, 일곱 가지 표시 방식, 그림자와 안개, 여러 단면과 단면 채우기' },
      { label: '장면', text: '장면 탭과 장면 재생, 벽에 막히고 바닥을 따라가는 걷기, 시야각 조절, 2점 투시' },
      { label: '측정', text: '줄자와 각도기(끝점, 중간점, 원 중심, 수직점, 교차점에 붙고 Shift로 방향 잠금), 안내점과 안내선 두기와 되돌리기(같은 파일을 다시 열면 그대로), 최근 측정 10개 복사, 그림 저장과 인쇄' },
      { label: '모바일', text: '보기·측정 버튼만 한 줄에 두고 줄자·각도기는 길게 눌러 정밀 조준, 걷기는 조이스틱으로. 홈 화면에 추가하면 인터넷 없이도 열림' },
    ],
    steps: ['SKP 뷰어를 열고 「예제 열기」로 브라우저에서 만든 집 모형을 확인합니다.', '「열기」로 .skp 파일을 선택하거나 창 안으로 끌어다 놓습니다.', '태그·재질·구성 패널과 3D 화면에서 모델을 확인합니다. 장면이 있으면 장면 탭을 누르거나 ▶로 차례로 재생합니다.', '줄자(T)와 각도기로 거리와 각도를 재고, 「그림 저장」에서 PNG로 저장하거나 인쇄합니다.'],
    limitations: ['SketchUp 1·2에서 저장한 파일은 지원하지 않습니다. 해당 버전이라면 보낸 사람에게 SketchUp 3 이상에서 저장한 사본을 요청하세요.', 'SketchUp 공식 제품이 아니며, 모델을 고치거나 SKP로 다시 저장할 수는 없습니다. 일부 재질과 객체는 원본과 다르게 보일 수 있습니다.'],
  },
  {
    id: 'nc-viewer', path: '/opencad/projects/nc-viewer',
    name: 'OpenCAD NC 뷰어', kind: 'G-code·Heidenhain·MPR·PGI·XML',
    searchTitle: 'OpenCAD NC 뷰어 기능 | G-code·MPR 지원',
    extensions: ['.nc', '.gcode', '.ngc', '.h', '.mpr', '.pgi', '.xml'],
    summary: 'G-code와 Heidenhain(대화식, DIN/ISO), 판재 가공 파일(woodWOP MPR, WangShi PGI, KDT XML)의 3D 공구 경로를 확인하는 무료 NC 뷰어입니다. 코드 줄과 이동을 맞춰 보고, 가공 순서를 재생하며 소재가 깎이는 모습도 보여 줍니다. 장비에 넣기 전에 확인할 줄은 경고로 알려 줍니다.',
    introduction: 'CNC 프로그램의 이동 순서와 공구 경로를 살펴보는 도구입니다. G-code의 직선·원호·나선 이동과 Heidenhain 프로그램을 해석하고, 코드 줄을 고르면 3D 경로에서 그 이동을, 경로를 고르면 해당 코드 줄을 보여 줍니다. Haas, Siemens처럼 제어기마다 다른 문법(G-code 형식)과 선반 프로그램은 파일 내용으로 알아보고 화면 위쪽 배너로 알려 줍니다. 주 프로그램과 부프로그램 파일을 함께 열면 한 작업으로 이어 읽습니다. 판재 가공 파일(MPR, PGI, XML)은 구멍과 홈, 포켓(자유 형상 포함), 윤곽 가공, 엣지밴딩을 판 위에 그리고, 가공 목록과 변수도 보여 줍니다. 재생한 자리까지 소재가 깎인 모습은 3축 높이맵으로 시뮬레이션하고, 급속 이동이 소재를 지나는 줄은 따로 알려 줍니다.',
    url: 'https://gyutae-kim.github.io/opencad-nc/', source: 'https://github.com/GyuTae-Kim/opencad-nc', sharedCore: true,
    toolPages: [
      { name: 'G코드·M코드 사전', label: '사전', summary: 'OpenCAD NC 뷰어가 읽는 G코드·M코드 173개를 ISO·Fanuc 계열, Heidenhain, Siemens 제어기별·갈래별 표로 찾아봅니다. 「재생」을 누르면 예제 프로그램의 공구 경로가 NC 뷰어에서 바로 재생됩니다.', url: 'https://gyutae-kim.github.io/opencad-nc/gcode-dictionary/' },
    ],
    figure: {
      base: 'assets/opencad/viewer-nc',
      alt: 'OpenCAD NC 뷰어로 예제 G-code를 연 화면. 가운데에 바깥 윤곽, 원형 포켓, 드릴 구멍의 공구 경로가 공구마다 다른 색으로 보이고, 오른쪽 패널에 재생 막대와 G-code 줄 목록이 있습니다.',
      caption: '예제 G-code를 연 화면',
    },
    features: [
      { label: '형식', text: 'ISO, Fanuc, Haas, Siemens, LinuxCNC, GRBL, Mach3 계열 G-code, Heidenhain 대화식(Klartext)과 DIN/ISO, woodWOP MPR, WangShi PGI, KDT XML' },
      { label: '경로', text: '3D 공구 경로와 코드 줄 연결, 공구별 표시, 가공 순서 재생, 한 이동씩 넘기기, 코드 찾기, 재생한 자리까지 소재를 깎아 보는 3축 시뮬레이션' },
      { label: '정보', text: '이송·급속 이동 길이, 예상 시간, 절삭 범위와 가장 깊은 Z, 고른 줄의 이송·주축·보정 상태, 판재 가공 파일의 작업과 변수' },
      { label: '경고', text: '공구 번호와 다른 H·D 번호, 주축이 멈춘 채 절삭, 가장 깊은 절삭보다 낮은 급속 같은 줄을 경고하고, 누르면 그 줄로 이동' },
      { label: '보기', text: '회전·확대, 표준 뷰, 단면, 원호 중심, 중간점, 교차점, 수직점에 붙는 두 점 측정, Shift 방향 잠금(원호와 스플라인은 접선 방향), PNG 저장' },
      { label: '모바일', text: '보기·측정·재생 버튼만 한 줄에 두고, 측정 막대와 길게 눌러 쓰는 정밀 조준으로 공구 경로 위 두 점 거리를 확인. 홈 화면에 추가하면 인터넷 없이도 열림' },
    ],
    steps: ['NC 뷰어를 열고 「예제 열기」로 예제 G-code를 확인합니다.', 'NC 파일(G-code, Heidenhain, MPR, PGI, XML)을 열거나 창 안으로 끌어다 놓습니다. 부프로그램이 다른 파일에 있으면 함께 고릅니다.', '코드 줄이나 3D 경로를 선택해 해당 이동을 확인합니다.', '공구별 표시와 재생 막대로 가공 순서를 살펴봅니다. 정보 패널의 경고를 누르면 해당 코드 줄로 갑니다.'],
    limitations: ['장비마다 매크로·사이클·좌표계를 다르게 해석할 수 있습니다. 지원하는 G-code 형식이어도 모든 명령을 똑같이 재현하지는 못합니다.', 'Okuma OSP 프로그램은 알아보고 좌표계(G15 H)만 읽습니다. CALL, VC 변수 같은 Okuma 고유 문법은 그리지 않고 경고로 알립니다.', 'G53, G28처럼 기계 좌표로 가는 이동은 작업 원점의 기계 위치를 설정에 넣기 전까지 안전 높이로 추정해 점선으로 그립니다.', '공구 경로 화면과 소재 깎기 시뮬레이션만으로는 충돌이나 가공 품질을 알 수 없습니다. 시뮬레이션은 3축 높이맵으로 구한 근삿값이라 공구 홀더와 언더컷은 나타내지 못하고, 선반과 다축 프로그램은 깎아 보지 않습니다. 장비에 넣기 전에 원본 CAM과 장비 조건으로 따로 검증하세요.'],
  },
  {
    id: 'ifc-viewer', path: '/opencad/projects/ifc-viewer',
    name: 'OpenCAD IFC 뷰어', kind: '건축 BIM 모델',
    searchTitle: 'OpenCAD IFC 뷰어 기능 | BIM 속성·일람표·편집',
    extensions: ['.ifc', '.ifczip'],
    summary: 'IFC 건축 BIM 모델을 설치 없이 브라우저에서 여는 무료 뷰어입니다. 공간 구조와 요소의 속성, 수량, 재질을 확인하고, 속성 값별로 색을 칠하거나 일람표를 CSV로 내보내며, 이름과 속성을 고쳐 IFC로 다시 저장합니다.',
    introduction: '설계사나 협력사에서 받은 IFC 모델을 BIM 프로그램 없이 열어 층별 구성과 요소 정보를 확인하고, 필요하면 이름과 속성을 고쳐 다시 저장하는 도구입니다. 파서와 형상 처리, 저장 기능은 다른 IFC 라이브러리를 쓰지 않고 buildingSMART 공개 명세를 보고 새로 작성했습니다. 편집하지 않고 저장하면 원본과 바이트까지 같은 파일이 나오고, 편집하면 고친 개체만 바뀝니다. IFC 해석은 웹 워커에서, 3D 표시는 공통 OpenCAD 뷰어 코어에서 처리합니다.',
    url: 'https://gyutae-kim.github.io/opencad-ifc/', source: 'https://github.com/GyuTae-Kim/opencad-ifc', sharedCore: true,
    toolPages: [
      { name: 'IFC CSV 변환', summary: 'IFC(BIM) 모델의 요소 목록과 수량·속성을 Excel에서 바로 열리는 CSV 일람표로 저장합니다. 클래스·층·형식·재질별로 묶어 개수와 수량 합계를 내고, 여러 파일을 한 번에 변환합니다.', url: 'https://gyutae-kim.github.io/opencad-ifc/ifc-csv-converter/' },
    ],
    figure: {
      base: 'assets/opencad/viewer-ifc',
      alt: 'OpenCAD IFC 뷰어로 예제 2층 집을 연 화면. 가운데 3D 화면에서 1층 동쪽 외벽이 주황색으로 선택되어 있고, 왼쪽에 공간 트리, 오른쪽 패널에 그 벽의 기본 속성과 Pset_WallCommon, Qto_WallBaseQuantities 수량(길이 5600 mm, 높이 3000 mm), 재질 Concrete C30/37이 보입니다.',
      caption: '예제 2층 집에서 외벽을 고른 화면',
    },
    features: [
      { label: '형식', text: 'IFC2X3 TC1, IFC4 ADD2 TC1, IFC4X3 ADD2 스키마의 .ifc와 .ifczip 파일, 열기 진행 표시와 취소. 원점에서 1 km 넘게 떨어진 모델도 떨리지 않게 그림' },
      { label: '탐색', text: '대지, 건물, 층, 실, 요소로 이어지는 공간 트리와 클래스별, 타입별, 층별 트리, 숨기기와 격리, X-ray, 3D 화면과 트리 양쪽에 함께 표시되는 선택' },
      { label: '보기', text: '표준 뷰, X·Y·Z 단면, 고른 요소(없으면 보이는 요소 전체) 둘레의 섹션 박스, 그 층만 남기고 바닥에서 1.2 m 위를 잘라 위에서 평행 투영으로 보는 층 평면, 두 점 거리 측정(M), 화면 그림 PNG 저장' },
      { label: '속성', text: '기본 속성, Pset, 단위가 붙은 Qto 수량, 타입에서 물려받은 속성, 재질과 재질 층, 분류, GUID 복사' },
      { label: '검색', text: '클래스와 이름, 속성 조건으로 요소 찾기, 속성 값별 색칠과 범례' },
      { label: '일람표', text: '클래스별, 층별로 묶은 개수와 수량 합계를 CSV로 저장' },
      { label: '진단', text: '스키마, 작성 프로그램, 단위, 프록시 요소 비율, 층에 들지 않은 요소, 빠진 수량(Qto), 원점에서 떨어진 거리' },
      { label: '편집', text: '이름, 속성, 분류 고치기와 되돌리기, 다시 하기. 새 GUID는 IFC 22자 형식으로 만들고, 저장 전에 결과 파일을 다시 읽어 확인' },
    ],
    steps: ['IFC 뷰어를 열고 「예제 열기」로 2층 집 예제를 확인합니다.', '「파일 열기」(Ctrl+O)로 .ifc·.ifczip 파일을 고르거나 창에 끌어다 놓습니다.', '공간 트리나 3D 화면에서 요소를 고르고, 오른쪽 패널에서 속성과 수량, 재질을 확인합니다.', '「속성별 색칠」로 속성 값에 따라 색을 칠하고, 「일람표」에서 수량을 CSV로 저장합니다. 이름이나 속성을 고쳤다면 「저장」(Ctrl+S)으로 IFC 파일을 다시 저장합니다.'],
    limitations: ['이름, 속성, 분류만 고칩니다. 요소를 옮기거나 추가, 삭제하는 형상 편집은 아직 하지 않습니다.', '면적과 각도는 재지 못하고 두 점 거리만 잽니다. 섹션 박스는 손잡이로 크기를 조절할 수 없습니다. BCF 이슈, 여러 모델 겹쳐 보기, IDS 검사, 버전 비교, DXF 평면 출력도 아직 지원하지 않습니다.', '개구부를 뚫지 못한 요소는 자르지 않은 형상 그대로 그립니다. 아주 큰 모델을 위해 형상 처리를 여러 워커로 나누는 기능은 아직 없고, 지금은 웹 워커 하나가 색인과 형상을 함께 맡습니다.', 'buildingSMART 공식 제품이 아닌 개인 오픈소스 프로젝트입니다. 납품이나 검토에 쓰는 모델은 원본 BIM 프로그램과 발주처 기준으로 다시 확인하세요.'],
  },
  {
    id: 'viewer3d', path: '/opencad/projects/viewer3d',
    name: 'OpenCAD 3D 뷰어 코어', kind: '개발자를 위한 WebGL2 라이브러리',
    searchTitle: 'WebGL2 3D 뷰어 코어 | OpenCAD 오픈소스 라이브러리',
    extensions: [], source: 'https://github.com/GyuTae-Kim/opencad-viewer3d',
    summary: 'NC·STEP·SKP·IFC 뷰어가 함께 쓰는 WebGL2 3D 뷰어 라이브러리입니다. 파서가 넘긴 장면을 화면에 그리고, 선택과 측정을 맡습니다.',
    introduction: '파일을 해석하는 코드와 화면을 그리는 코드를 나눈 OpenCAD의 공통 라이브러리입니다. 삼각형 메시·선분·점으로 이루어진 Scene3d 장면을 받아 그리므로, 형식별 뷰어가 같은 조작과 측정 기능을 씁니다. 다른 3D 엔진이나 그래픽 라이브러리 없이 WebGL2로 직접 작성했습니다. Scene3d는 여러 해석기가 함께 쓰는 약속이라, 판을 올릴 때 기존 필드의 뜻은 바꾸지 않고 선택 필드만 더합니다.',
    features: [
      { label: '표시', text: 'WebGL2, 음영·모서리·와이어프레임·X-ray, 그림자와 안개, 선분·점 그리기' },
      { label: '조작', text: '회전·이동·확대, 터치 조작, 뷰 큐브와 표준 뷰, 바닥을 따라가는 걷기' },
      { label: '선택', text: 'BVH 기반 선택, 스냅 점이 수십만 개여도 빠르게 찾는 색인, 그룹별 표시와 외곽선 색, 고해상도 이미지 저장' },
      { label: '측정', text: '끝점, 중간점, 원 중심, 교차점, 수직점, 축 방향에 붙는 두 점 측정, Shift 방향 잠금과 다른 점에서 끌어온 축, 면 사이 최소 거리' },
      { label: '단면', text: '여러 단면 평면과 잘린 면 채우기, 큰 좌표에서도 떨리지 않는 그룹별 원점' },
      { label: '연결', text: 'NC·STEP·SKP·IFC 파서와 공유하는 Scene3d 장면 형식, 스냅한 점을 앱이 실제 곡선과 곡면 위로 옮기는 보정 함수(refine), 메시 하나만 바꾸는 갱신(NC 소재 깎기용)' },
      { label: '큰 모형', text: '같은 부품을 여러 자리에 놓은 조립은 같은 메시끼리 한 번에 그립니다(정의 12개 × 자리 3,000개에서 그리기 호출 6,004회 → 28회). 확대해 화면 밖에 있는 메시는 그리지 않고, 아주 큰 배열은 프레임마다 나눠 GPU에 올립니다. 실제 GPU에서 선분 300만 개·삼각형 100만 개를 끊김 없이 돌립니다.' },
      { label: '깨진 입력', text: '해석기가 깨진 파일에서 만든 NaN·무한대 좌표, 정점 수를 넘는 색인, 길이가 맞지 않는 배열이 와도 예외나 빈 화면 없이 깨진 부분만 빼고 그린 뒤, 무엇을 고쳤는지 앱에 알립니다.' },
      { label: '키보드·터치', text: '키보드 화살표로 화면 위 커서를 옮기고 Tab으로 붙잡을 점을 차례로 바꾼 뒤 Enter로 찍습니다(AutoCAD 객체 스냅의 Tab 돌리기와 같은 방식). 터치는 10화소 넘게 움직여야 회전하고, 고르기 허용 거리는 14화소입니다.' },
      { label: '무늬', text: 'PNG·JPEG·GIF·WebP·BMP 무늬 그림과 무늬 좌표, 법선·거칠기·금속성 그림. 한 장의 긴 변은 2048화소, 전체 GPU 메모리는 약 256 MB까지 쓰고, 넘으면 모든 무늬를 같은 비율로 줄입니다.' },
    ],
    steps: ['GitHub에서 설치·사용 예제와 Scene3d 타입을 확인합니다.', 'Viewer3d를 화면 요소에 연결하고 해석한 장면을 setScene으로 전달합니다.', '완성된 사용 예시는 NC·STEP·SKP·IFC 뷰어에서 예제를 열면 나옵니다.'],
    limitations: ['개발용 라이브러리라 따로 여는 사이트는 없습니다. 파일은 형식에 맞는 뷰어에서 여세요.', '파일 해석 기능은 이 코어에 없고, NC·STEP·SKP·IFC 저장소가 각각 맡습니다.', '거칠기·금속성 그림은 받지만, 조명 계산에는 반사광 퍼짐(거칠기)과 금속성만 넣습니다.'],
  },
];

// Every published app; the 2D CAD comes first, as the first OpenCAD tool.
export const OPENCAD_TOOLS: OpenCadTool[] = OPENCAD_PROJECTS.filter((project) => project.url);
