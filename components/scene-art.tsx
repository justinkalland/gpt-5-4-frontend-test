import { useId } from "react";
import type { ReactNode } from "react";

import type { SceneKey } from "@/data/content";
import { cn } from "@/lib/cn";

type SceneArtProps = {
  scene: SceneKey;
  className?: string;
};

type Palette = {
  skyTop: string;
  skyMid: string;
  skyBottom: string;
  glow: string;
  glowOpacity?: number;
  waterTop?: string;
  waterBottom?: string;
  vignette?: string;
};

function ScenicShell({
  uid,
  palette,
  children,
}: {
  uid: string;
  palette: Palette;
  children: ReactNode;
}) {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={palette.skyTop} />
          <stop offset="54%" stopColor={palette.skyMid} />
          <stop offset="100%" stopColor={palette.skyBottom} />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="75%" cy="20%" r="48%">
          <stop
            offset="0%"
            stopColor={palette.glow}
            stopOpacity={palette.glowOpacity ?? 0.9}
          />
          <stop offset="72%" stopColor={palette.glow} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-water`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={palette.waterTop ?? "#254149"} />
          <stop offset="100%" stopColor={palette.waterBottom ?? "#0d1618"} />
        </linearGradient>
        <radialGradient id={`${uid}-vignette`} cx="50%" cy="54%" r="75%">
          <stop offset="45%" stopColor="#000000" stopOpacity="0" />
          <stop
            offset="100%"
            stopColor={palette.vignette ?? "#000000"}
            stopOpacity="0.52"
          />
        </radialGradient>
        <pattern
          id={`${uid}-grain`}
          width="160"
          height="160"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="18" cy="26" r="1.4" fill="#ffffff" opacity="0.18" />
          <circle cx="72" cy="42" r="1" fill="#ffffff" opacity="0.12" />
          <circle cx="138" cy="22" r="1.1" fill="#ffffff" opacity="0.14" />
          <circle cx="52" cy="96" r="0.9" fill="#ffffff" opacity="0.1" />
          <circle cx="112" cy="118" r="1.3" fill="#ffffff" opacity="0.12" />
          <circle cx="18" cy="136" r="1" fill="#ffffff" opacity="0.12" />
          <circle cx="148" cy="98" r="1" fill="#ffffff" opacity="0.08" />
        </pattern>
      </defs>

      <rect width="1600" height="1100" fill={`url(#${uid}-sky)`} />
      <rect width="1600" height="1100" fill={`url(#${uid}-glow)`} />
      {children}
      <rect width="1600" height="1100" fill={`url(#${uid}-vignette)`} />
      <rect width="1600" height="1100" fill={`url(#${uid}-grain)`} opacity="0.2" />
    </>
  );
}

function AmalfiScene({ uid }: { uid: string }) {
  return (
    <ScenicShell
      uid={uid}
      palette={{
        skyTop: "#15110d",
        skyMid: "#6f5a43",
        skyBottom: "#c89f72",
        glow: "#f8ddb0",
        waterTop: "#355662",
        waterBottom: "#18252c",
      }}
    >
      <circle cx="1260" cy="210" r="150" fill="#f5d5a5" opacity="0.22" />
      <path
        d="M0 560C128 488 242 454 344 472c108 19 196 70 288 148v480H0Z"
        fill="#2a2019"
      />
      <path
        d="M218 482c55-58 116-66 182-24 58 36 108 98 150 188H152c6-62 28-116 66-164Z"
        fill="#8e6e50"
      />
      <path
        d="M294 484h126v80H294Zm-42 74h112v64H252Zm168 26h88v54h-88Zm-68 72h150v62H352Zm76 76h118v78H428Z"
        fill="#d4b48b"
      />
      <path
        d="M312 504h18v228h-18Zm54 0h16v228h-16Zm86 80h14v148h-14Zm-128 74h234v16H324Z"
        fill="#f6ead7"
        opacity="0.45"
      />
      <path
        d="M620 690c136-40 310-42 520-4 152 28 306 88 460 180v234H620Z"
        fill={`url(#${uid}-water)`}
      />
      <path
        d="M0 744c116-26 268-38 456-34 164 4 408 26 732 66 163 21 301 53 412 96v228H0Z"
        fill="#0f171c"
        opacity="0.32"
      />
      <path
        d="M1200 690c52-38 84-44 118-18 32 25 48 55 48 88h-188c0-22 8-46 22-70Z"
        fill="#0e1213"
      />
      <path d="M1240 700 1296 650 1344 706Z" fill="#f5e6ce" opacity="0.85" />
      <path d="M1300 704h18v54h-18Z" fill="#f5e6ce" opacity="0.9" />
      <path
        d="M560 646c72 8 142 12 210 12 92 0 180-6 264-20 30 8 38 28 22 56-110 28-207 42-292 42-94 0-188-14-284-42-16-29-8-45 24-48Z"
        fill="#edf4f4"
        opacity="0.08"
      />
    </ScenicShell>
  );
}

function KyotoScene({ uid }: { uid: string }) {
  return (
    <ScenicShell
      uid={uid}
      palette={{
        skyTop: "#17130f",
        skyMid: "#70614d",
        skyBottom: "#d6bc9a",
        glow: "#f2ddbf",
        waterTop: "#485256",
        waterBottom: "#202629",
      }}
    >
      <circle cx="1186" cy="232" r="126" fill="#f4e7d2" opacity="0.24" />
      <path
        d="M0 520c146-102 294-132 446-94 108 26 210 70 308 132 118 74 272 120 462 138 124 12 252 6 384-20v424H0Z"
        fill="#2b2621"
      />
      <path
        d="M0 620c132 32 286 48 462 48 300 0 680-46 1138-138v570H0Z"
        fill={`url(#${uid}-water)`}
        opacity="0.48"
      />
      <path d="M246 588h506v220H246Z" fill="#211a16" />
      <path d="M208 588h582v20H208Zm48-74h486l70 74H186Z" fill="#3d2d24" />
      <path d="M302 514h396l62 66H240Z" fill="#705339" />
      <path d="M334 476h334l58 62H276Z" fill="#2b201a" />
      <path d="M454 410h90v90h-90Z" fill="#3d2d24" />
      <path
        d="M326 662h76v110h-76Zm122 0h76v110h-76Zm122 0h76v110h-76Z"
        fill="#d6b98d"
      />
      <path
        d="M0 352c92 12 160 48 204 106 44 58 64 112 62 162H0Z"
        fill="#4c342a"
        opacity="0.88"
      />
      <path
        d="M102 264c86 40 154 110 204 210M48 306c96 28 172 82 228 162"
        stroke="#b35e4e"
        strokeLinecap="round"
        strokeWidth="16"
      />
      <path
        d="M1150 358c-48 66-92 164-132 294h582V358Z"
        fill="#33261f"
        opacity="0.62"
      />
    </ScenicShell>
  );
}

function MarrakechScene({ uid }: { uid: string }) {
  return (
    <ScenicShell
      uid={uid}
      palette={{
        skyTop: "#19110d",
        skyMid: "#8a5e3d",
        skyBottom: "#d0a07a",
        glow: "#f7d8a9",
        waterTop: "#31525c",
        waterBottom: "#18262a",
      }}
    >
      <circle cx="1144" cy="212" r="132" fill="#f4d3a3" opacity="0.2" />
      <path
        d="M326 186h948c54 0 98 44 98 98v704H228V284c0-54 44-98 98-98Z"
        fill="#1c130f"
        opacity="0.9"
      />
      <path
        d="M400 980V404c0-132 106-238 238-238h324c132 0 238 106 238 238v576Z"
        fill="#2a1d16"
      />
      <path
        d="M494 980V438c0-88 70-158 158-158h294c88 0 158 70 158 158v542Z"
        fill="#ba7d55"
      />
      <path
        d="M570 980V514c0-50 40-90 90-90h274c50 0 90 40 90 90v466Z"
        fill="#e3b78d"
      />
      <rect x="658" y="656" width="276" height="118" rx="18" fill={`url(#${uid}-water)`} />
      <path d="M570 552h454v24H570Zm0 92h454v20H570Z" fill="#f8ecd9" opacity="0.28" />
      <path
        d="M1178 344c42 18 80 58 114 120 34 62 54 132 62 210h-140c-6-154-18-264-36-330Z"
        fill="#304133"
      />
      <path
        d="M1196 360c42 42 74 112 94 210M1244 348c44 48 78 126 102 234"
        stroke="#617b57"
        strokeLinecap="round"
        strokeWidth="16"
      />
      <path
        d="M840 278c90 18 160 70 210 154H630c58-86 128-138 210-154Z"
        fill="#6e422c"
        opacity="0.5"
      />
    </ScenicShell>
  );
}

function PatagoniaScene({ uid }: { uid: string }) {
  return (
    <ScenicShell
      uid={uid}
      palette={{
        skyTop: "#17110f",
        skyMid: "#6d645f",
        skyBottom: "#c5a47f",
        glow: "#f0dfc7",
        waterTop: "#4f666c",
        waterBottom: "#253235",
      }}
    >
      <circle cx="1102" cy="176" r="126" fill="#f2e5d3" opacity="0.26" />
      <path
        d="M0 454c164 40 322 38 474-8 106-32 182-92 228-182 48 78 114 134 198 168 146 60 378 52 700-22v690H0Z"
        fill="#211c18"
      />
      <path
        d="M0 632c184 42 394 56 630 42 194-12 518-58 970-140v566H0Z"
        fill={`url(#${uid}-water)`}
      />
      <path
        d="M240 508 474 238 614 478 734 288 854 498 1014 228 1162 520Z"
        fill="#d8dde0"
      />
      <path
        d="M282 508 468 302 582 468 710 344 822 492 996 294 1124 520Z"
        fill="#8ea0a9"
      />
      <path
        d="M0 718c144-12 296-12 456 0 160 12 336 36 528 72 214 40 420 98 616 172v138H0Z"
        fill="#0f1618"
        opacity="0.5"
      />
      <path
        d="M794 592c84 12 172 18 264 18 110 0 222-8 336-24-18 34-40 58-68 72-94 20-188 30-282 30-92 0-190-12-294-36-18-18-36-38-54-60 34 0 66 0 98 0Z"
        fill="#edf2f4"
        opacity="0.1"
      />
    </ScenicShell>
  );
}

function StMoritzScene({ uid }: { uid: string }) {
  return (
    <ScenicShell
      uid={uid}
      palette={{
        skyTop: "#0e0d11",
        skyMid: "#2a2935",
        skyBottom: "#82674e",
        glow: "#eddab8",
        waterTop: "#273338",
        waterBottom: "#10181a",
      }}
    >
      <circle cx="1180" cy="204" r="112" fill="#f1dcb7" opacity="0.2" />
      <path
        d="M0 418c190 64 410 72 660 24 142-28 274-84 394-166 128 98 310 150 546 156v668H0Z"
        fill="#19181d"
      />
      <path
        d="M0 658c172 30 332 42 480 36 252-8 626-62 1120-162v568H0Z"
        fill={`url(#${uid}-water)`}
      />
      <path
        d="M232 552 404 334 544 514 678 286 786 488 930 310 1120 560Z"
        fill="#dfe6eb"
      />
      <path
        d="M320 552 430 410 544 518 692 354 780 486 944 388 1056 560Z"
        fill="#93a0ae"
      />
      <path d="M210 642h402v174H210Z" fill="#1f1815" />
      <path d="M178 642h468v22H178Zm32-60h404l72 60H138Z" fill="#433328" />
      <path
        d="M256 696h54v44h-54Zm96 0h54v44h-54Zm96 0h54v44h-54Zm-192 74h54v44h-54Zm96 0h54v44h-54Zm96 0h54v44h-54Z"
        fill="#d7b585"
      />
      <path
        d="M1344 584c44 28 90 88 138 180v336h-208V720c12-68 36-114 70-136Z"
        fill="#1d231f"
      />
      <path
        d="M1384 564c34 42 62 96 84 162M1328 584c34 42 58 92 72 150"
        stroke="#546754"
        strokeLinecap="round"
        strokeWidth="16"
      />
    </ScenicShell>
  );
}

function ZanzibarScene({ uid }: { uid: string }) {
  return (
    <ScenicShell
      uid={uid}
      palette={{
        skyTop: "#121111",
        skyMid: "#5d5b56",
        skyBottom: "#d9b68b",
        glow: "#f4d6ab",
        waterTop: "#3f6268",
        waterBottom: "#203034",
      }}
    >
      <circle cx="1188" cy="240" r="144" fill="#f7e2ba" opacity="0.24" />
      <path d="M0 666h1600v434H0Z" fill={`url(#${uid}-water)`} />
      <path d="M0 764c282-60 540-82 774-66 224 16 500 76 826 182v220H0Z" fill="#162025" />
      <path
        d="M196 988c22-162 58-274 108-336 50 58 86 170 108 336Z"
        fill="#223425"
      />
      <path
        d="M314 626c48 28 94 74 138 140M258 612c62 34 118 92 168 174"
        stroke="#58744e"
        strokeLinecap="round"
        strokeWidth="16"
      />
      <path
        d="M960 734c58-34 106-80 146-138 8 48 6 90-6 126 56 18 126 34 210 48-102 18-212 28-330 30-16-26-22-48-20-66Z"
        fill="#f3ebdc"
        opacity="0.92"
      />
      <path d="M956 730h18v110h-18Z" fill="#f3ebdc" />
      <path
        d="M766 896c92 10 184 16 276 16 118 0 230-8 338-24-26 28-54 48-84 62-92 18-184 28-276 28-94 0-188-12-284-34-18-12-40-30-66-54 30 2 62 4 96 6Z"
        fill="#f5f5f1"
        opacity="0.12"
      />
    </ScenicShell>
  );
}

function YachtScene({ uid }: { uid: string }) {
  return (
    <ScenicShell
      uid={uid}
      palette={{
        skyTop: "#14100f",
        skyMid: "#785e46",
        skyBottom: "#d1a373",
        glow: "#f5d8aa",
        waterTop: "#2d505b",
        waterBottom: "#162227",
      }}
    >
      <circle cx="1140" cy="220" r="146" fill="#f5ddb4" opacity="0.24" />
      <path d="M0 622h1600v478H0Z" fill={`url(#${uid}-water)`} />
      <path d="M0 722c194-48 420-70 678-66 262 4 570 54 922 150v294H0Z" fill="#0f181c" opacity="0.48" />
      <path
        d="M588 656h514c-16 52-54 96-114 132H542c18-14 36-32 54-54 22-28 36-54 42-78Z"
        fill="#f2ece3"
      />
      <path d="M720 510h24v148h-24Zm146 0h22v148h-22Z" fill="#f2ece3" />
      <path d="M732 510 888 510 994 656H626Z" fill="#e7ddd0" />
      <path
        d="M0 844c146-12 296-12 450 0 170 14 360 44 570 92 198 46 392 106 580 180v84H0Z"
        fill="#0d1417"
        opacity="0.34"
      />
    </ScenicShell>
  );
}

function ArchitectureScene({ uid }: { uid: string }) {
  return (
    <ScenicShell
      uid={uid}
      palette={{
        skyTop: "#14110f",
        skyMid: "#64594f",
        skyBottom: "#d0b091",
        glow: "#f3e0c6",
        waterTop: "#284750",
        waterBottom: "#15242a",
      }}
    >
      <circle cx="1168" cy="216" r="126" fill="#f4dfbc" opacity="0.24" />
      <rect x="224" y="420" width="1152" height="470" rx="24" fill="#d8c7af" />
      <rect x="224" y="420" width="1152" height="82" fill="#c4b49d" />
      <rect x="306" y="510" width="416" height="302" fill="#ede2d4" />
      <rect x="790" y="510" width="502" height="230" fill="#2e2b2a" />
      <rect x="790" y="768" width="502" height="44" fill="#f0e4d6" />
      <rect x="540" y="560" width="104" height="252" fill="#c6af8a" />
      <rect x="902" y="550" width="172" height="104" fill="#c59162" />
      <rect x="250" y="864" width="1100" height="118" rx="18" fill={`url(#${uid}-water)`} />
      <path d="M260 912h1080" stroke="#d8ebe9" strokeLinecap="round" strokeOpacity="0.16" strokeWidth="10" />
      <path
        d="M164 988c36-120 76-198 120-234 44 38 74 116 92 234Z"
        fill="#243224"
      />
      <path
        d="M280 746c48 28 88 72 120 132M236 726c62 34 108 84 138 150"
        stroke="#5f7a56"
        strokeLinecap="round"
        strokeWidth="14"
      />
    </ScenicShell>
  );
}

function AstronomyScene({ uid }: { uid: string }) {
  return (
    <ScenicShell
      uid={uid}
      palette={{
        skyTop: "#09080c",
        skyMid: "#1a1730",
        skyBottom: "#5f4a3e",
        glow: "#d2b38d",
        glowOpacity: 0.34,
        waterTop: "#5e4737",
        waterBottom: "#2f231b",
      }}
    >
      <circle cx="1190" cy="160" r="128" fill="#efe4c8" opacity="0.08" />
      <circle cx="238" cy="164" r="2.6" fill="#ffffff" />
      <circle cx="338" cy="94" r="1.8" fill="#ffffff" />
      <circle cx="436" cy="184" r="2.2" fill="#ffffff" />
      <circle cx="688" cy="112" r="1.8" fill="#ffffff" />
      <circle cx="884" cy="162" r="2.4" fill="#ffffff" />
      <circle cx="1062" cy="112" r="1.8" fill="#ffffff" />
      <circle cx="1328" cy="214" r="2.2" fill="#ffffff" />
      <path
        d="M0 716c224-172 474-224 750-156 150 38 298 98 446 180 126 70 260 118 404 144v216H0Z"
        fill="#4f392e"
      />
      <path
        d="M0 824c178-58 388-80 630-66 218 14 542 84 970 210v132H0Z"
        fill="#241912"
      />
      <path d="M1044 826c34-112 72-182 114-210 40 26 70 96 88 210Z" fill="#e7c89b" opacity="0.22" />
      <path d="M1142 640h18v182h-18Z" fill="#0d0a0a" />
      <path d="M1088 714h124l-62 124Z" fill="#0d0a0a" />
      <path d="M1220 792h114v84h-114Z" fill="#c69c72" opacity="0.88" />
      <path d="M1232 776h90l42 28h-174Z" fill="#8c5e41" />
    </ScenicShell>
  );
}

function WellnessScene({ uid }: { uid: string }) {
  return (
    <ScenicShell
      uid={uid}
      palette={{
        skyTop: "#101014",
        skyMid: "#373741",
        skyBottom: "#8a7058",
        glow: "#ead7ba",
        waterTop: "#30484e",
        waterBottom: "#182428",
      }}
    >
      <circle cx="1164" cy="210" r="126" fill="#f0dfc2" opacity="0.18" />
      <rect x="202" y="186" width="1196" height="770" rx="26" fill="#1a1717" />
      <rect x="286" y="264" width="1028" height="442" rx="12" fill="#2a2624" />
      <path
        d="M286 618c154-52 286-96 396-132 108-34 198-92 270-174 76 64 162 108 258 132 36 10 70 16 104 18v244H286Z"
        fill="#a5b2ba"
      />
      <path
        d="M286 650c166 24 334 36 504 36 210 0 386-20 524-60v80H286Z"
        fill="#dbe8eb"
        opacity="0.1"
      />
      <rect x="356" y="746" width="888" height="128" rx="24" fill={`url(#${uid}-water)`} />
      <rect x="372" y="764" width="856" height="14" rx="7" fill="#eef4f2" opacity="0.12" />
      <path d="M234 736h1132v24H234Zm0 0 80 200H154Z" fill="#2b2623" />
      <path d="M1262 736h88l96 224h-184Z" fill="#2b2623" />
      <path
        d="M116 988c22-86 54-142 96-170 40 28 70 84 88 170Z"
        fill="#202c20"
      />
      <path
        d="M206 846c28 18 56 48 84 92M168 836c34 20 66 54 96 102"
        stroke="#586d55"
        strokeLinecap="round"
        strokeWidth="14"
      />
    </ScenicShell>
  );
}

const scenes = {
  amalfi: AmalfiScene,
  kyoto: KyotoScene,
  marrakech: MarrakechScene,
  patagonia: PatagoniaScene,
  stMoritz: StMoritzScene,
  zanzibar: ZanzibarScene,
  yacht: YachtScene,
  architecture: ArchitectureScene,
  astronomy: AstronomyScene,
  wellness: WellnessScene,
} satisfies Record<SceneKey, ({ uid }: { uid: string }) => ReactNode>;

export function SceneArt({ scene, className }: SceneArtProps) {
  const uid = useId().replace(/:/g, "");
  const Scene = scenes[scene];

  return (
    <svg
      aria-hidden="true"
      className={cn("h-full w-full", className)}
      viewBox="0 0 1600 1100"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Scene uid={uid} />
    </svg>
  );
}
