import { FAQ_ITEMS, PIPELINE_SCENARIOS, PROJECTS, type ProjectCase } from '../data/siteData';
import type {
  A2UiComponentNode,
  A2UiSurface,
  AgUiEvent,
  BeforeAfterMediaProps,
  IntentChip,
  SmartPilotProps,
  TailoredBlueprintProps,
} from './protocol';

export const STARTER_INTENT_CHIPS: IntentChip[] = [
  {
    id: 'mobler-lager',
    label: 'Fra lagerbilde til møbelfilm',
    query: 'Vi har bare mobilbilder på lageret – blir møbelvideoen ekte?',
  },
  {
    id: 'mote-nettbutikk',
    label: 'Produktfilm uten fotoshoot',
    query: 'Hvordan lager dere reklamefilm for nettbutikk uten fotoshoot?',
  },
  {
    id: 'roi-pris',
    label: 'Beregn tid & pris på pilot',
    query: 'Hva sparer vi og hva koster en pilot på produktfilm?',
  },
  {
    id: 'gdpr-byra',
    label: 'GDPR, rettigheter & byrå',
    query: 'Hvordan fungerer GDPR, rettigheter og byråsamarbeid?',
  },
];

type ServiceChoice = 'AI-Reklame & Produktfilm' | 'KI-Implementering' | 'Bedrifts-Workshop';

interface IndustryProfile {
  id: string;
  keywords: string[];
  industryLabel: string;
  caseId: 'teakklinikken' | 'reborn-rebel' | 'revira-promo';
  recommendedService: ServiceChoice;
  defaultMonthlyVideos: number;
  goalSummary: string;
  estimatedTurnaround: string;
  steps: TailoredBlueprintProps['steps'];
  pilotTitle: string;
  priceNote: string;
  framingText: string;
}

const VALID_FAQ_IDS = new Set(FAQ_ITEMS.map((item) => item.id));

function findProject(projectId: 'teakklinikken' | 'reborn-rebel' | 'revira-promo'): ProjectCase {
  const found = PROJECTS.find((project) => project.id === projectId);
  if (!found) {
    throw new Error(`Missing required project case in siteData: ${projectId}`);
  }
  return found;
}

function buildBeforeAfterNode(
  nodeId: string,
  projectId: 'teakklinikken' | 'reborn-rebel' | 'revira-promo',
  overrides?: Partial<BeforeAfterMediaProps>
): A2UiComponentNode {
  const project = findProject(projectId);

  const defaultsByProject: Record<typeof projectId, BeforeAfterMediaProps> = {
    teakklinikken: {
      projectId: project.id,
      company: project.company,
      title: project.title,
      impactBadge: project.impactBadge,
      beforeLabel: 'Før: Lagerbilder',
      beforeImage: 'images/projects/teakklinikken-input-photos.webp',
      beforeCaption: '14 enkle mobilbilder tatt på lageret mot hvit vegg.',
      afterLabel: 'Etter: Ferdig film',
      afterVideoUrl: 'video/projects/TeakBordStol_p.mp4',
      afterImage: 'images/projects/teakklinikken-result-dm.webp',
      afterCaption: 'Låst Kling AI-asset plassert i eksklusiv arkitektur med naturlig lys.',
      metrics: project.metrics,
    },
    'reborn-rebel': {
      projectId: project.id,
      company: project.company,
      title: project.title,
      impactBadge: project.impactBadge,
      beforeLabel: 'Før: Produktfoto',
      beforeImage: 'images/projects/reborn-process.webp',
      beforeCaption: 'Ekte plaggfoto brukt som låst referanse for søm, snitt og logo.',
      afterLabel: 'Etter: Kampanjefilm',
      afterVideoUrl: 'video/projects/Reborn_P_hero.mp4',
      afterImage: 'images/projects/reborn-cover.webp',
      afterCaption: 'Virtuelle modeller i urbant bymiljø uten fysisk location-shoot.',
      metrics: project.metrics,
    },
    'revira-promo': {
      projectId: project.id,
      company: project.company,
      title: project.title,
      impactBadge: project.impactBadge,
      beforeLabel: 'Før: Referanse',
      beforeImage: 'images/projects/revira-sand-process.webp',
      beforeCaption: 'Teknisk produktbeskrivelse og referanse av granulat og emballasje.',
      afterLabel: 'Etter: Instruksjonsfilm',
      afterVideoUrl: 'video/projects/Revira_P_small.mp4',
      afterImage: 'images/projects/revira-cover.webp',
      afterCaption: 'Pedagogisk steg-for-steg video med norsk ElevenLabs-stemme.',
      metrics: project.metrics,
    },
  };

  return {
    id: nodeId,
    component: 'BeforeAfterMediaCard',
    props: {
      ...defaultsByProject[projectId],
      ...overrides,
    },
  };
}

function buildSmartPilotProps(
  recommendedService: ServiceChoice,
  pilotTitle: string,
  prefilledSummary: string,
  priceNote: string
): SmartPilotProps {
  return {
    recommendedService,
    pilotTitle,
    prefilledSummary,
    priceNote,
  };
}

function clampFramingText(text: string): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  const sentences = normalized.split(/(?<=[.!?])\s+/).slice(0, 2);
  const twoSentences = sentences.join(' ');
  if (twoSentences.length <= 200) {
    return twoSentences;
  }
  return `${twoSentences.slice(0, 197).trimEnd()}...`;
}

function filterValidFaqIds(ids: string[]): string[] {
  const valid = ids.filter((id) => VALID_FAQ_IDS.has(id));
  return valid.length > 0 ? valid : ['autentisitet', 'leveringstid'];
}

function createTraceEvents(
  query: string,
  toolName: string,
  surface: A2UiSurface,
  baseTime: number,
  stepMs = 0
): AgUiEvent[] {
  const componentNames = surface.components.map((node) => node.component).join(', ');
  const t = (index: number) => baseTime + index * stepMs;

  return [
    {
      type: 'RUN_STARTED',
      timestamp: t(0),
      detail: `Starter AG-UI økt for: «${query}»`,
      payload: { surfaceId: surface.surfaceId, cached: surface.isInstantCached },
    },
    {
      type: 'TOOL_CALL_START',
      timestamp: t(1),
      detail: `Kaller ${toolName}`,
      payload: { tool: toolName },
    },
    {
      type: 'TOOL_CALL_ARGS',
      timestamp: t(2),
      detail: `Parametre: bransje & beviskatalog (${surface.catalogId})`,
      payload: { query, catalogId: surface.catalogId },
    },
    {
      type: 'TOOL_CALL_END',
      timestamp: t(3),
      detail: `${toolName} fullført`,
      payload: { tool: toolName },
    },
    {
      type: 'TOOL_CALL_RESULT',
      timestamp: t(4),
      detail: `Valgte ${surface.components.length} A2UI-moduler: ${componentNames}`,
      payload: { components: surface.components.map((node) => node.component) },
    },
    {
      type: 'TEXT_MESSAGE_CONTENT',
      timestamp: t(5),
      detail: surface.framingText,
      payload: { text: surface.framingText },
    },
    {
      type: 'STATE_SNAPSHOT',
      timestamp: t(6),
      detail: `Rendrer A2UI v1.0-flate (${surface.surfaceId})`,
      payload: { surfaceId: surface.surfaceId, nodeCount: surface.components.length },
    },
    {
      type: 'RUN_FINISHED',
      timestamp: t(7),
      detail: surface.isInstantCached
        ? 'Instant-flate levert på 0 ms'
        : `Ferdig strømmet (${stepMs * 7} ms)`,
      payload: { surfaceId: surface.surfaceId },
    },
  ];
}

const INDUSTRY_PROFILES: IndustryProfile[] = [
  {
    id: 'hudpleie',
    keywords: ['hudpleie', 'kosmetikk', 'krem', 'serum', 'parfyme', 'såpe', 'sjampo', 'skincare'],
    industryLabel: 'Hudpleie & Emballasje',
    caseId: 'reborn-rebel',
    recommendedService: 'AI-Reklame & Produktfilm',
    defaultMonthlyVideos: 6,
    goalSummary: 'Gjør enkle produktbilder av krukker og flasker om til konverterende 9:16-reklamefilm.',
    estimatedTurnaround: '3–7 dager',
    steps: [
      {
        step: '01',
        title: 'Mobilbilder av krukke & etikett',
        detail: 'Send 5–10 skarpe mobilbilder av flaske, krukke og etikett i jevnt dagslys.',
        toolBadge: 'Mobilbilder',
      },
      {
        step: '02',
        title: 'Lås logo & etikett i miljø',
        detail: 'Image-to-Image-ankring bevarer eksakt typografi, glass og farge på virtuelt baderom eller studio.',
        toolBadge: 'Nano Banana Pro + Kling AI',
      },
      {
        step: '03',
        title: '9:16 Meta & TikTok-annonse',
        detail: 'Filmatisk lys, dråpe- eller teksturbevegelse og klipp levert klar for annonsekontoen på 3–7 dager.',
        toolBadge: 'Kling AI + CapCut',
      },
    ],
    pilotTitle: 'Pilot: 2–3 produktfilmer for hudpleie',
    priceNote: 'Fastpris avtalt på forhånd • Fulle rettigheter inkludert',
    framingText: 'Mobilbilder av krukke og etikett blir til eksklusiv 9:16-reklamefilm uten studio. Se arbeidsflyt og produkt-troskap under.',
  },
  {
    id: 'sko',
    keywords: ['sko', 'joggesko', 'sneakers', 'støvler', 'fottøy'],
    industryLabel: 'Sko & Fottøy',
    caseId: 'reborn-rebel',
    recommendedService: 'AI-Reklame & Produktfilm',
    defaultMonthlyVideos: 6,
    goalSummary: 'Vis frem såle, materiale og passform i bevegelse uten kostbar location-shoot.',
    estimatedTurnaround: '3–7 dager',
    steps: [
      {
        step: '01',
        title: '360° mobilbilder av skoen',
        detail: '6–10 bilder fra side, hæl, såle og overdel så sømmer og logoer låses eksakt.',
        toolBadge: 'Kling AI Assets',
      },
      {
        step: '02',
        title: 'Gate- eller løpemiljø',
        detail: 'Plasser skoen på virtuell modell i urbant gatemiljø eller nordisk natur uten fysisk opptak.',
        toolBadge: 'Nano Banana Pro + Kling AI',
      },
      {
        step: '03',
        title: 'Dynamisk annonseklipp',
        detail: 'Tette detaljskudd, kameraføring og tempo klippet for Meta, TikTok og produktside.',
        toolBadge: 'CapCut',
      },
    ],
    pilotTitle: 'Pilot: Lanseringsfilm for skomodell',
    priceNote: 'Fastpris på 1–3 filmer før oppskalering',
    framingText: 'Vi låser skoens eksakte sømmer og såle fra vanlige produktbilder. Her er oppsettet for rask reklamefilm uten fotoshoot.',
  },
  {
    id: 'mote',
    keywords: ['klær', 'mote', 'nettbutikk', 'plagg', 'jakke', 'genser', 'kjole', 'klesmerke', 'etikett', 'logo'],
    industryLabel: 'Mote & Nettbutikk',
    caseId: 'reborn-rebel',
    recommendedService: 'AI-Reklame & Produktfilm',
    defaultMonthlyVideos: 8,
    goalSummary: 'Få ekte plagg på virtuelle modeller i valgfrie miljøer for løpende Meta- og TikTok-testing.',
    estimatedTurnaround: '3–7 dager',
    steps: [
      {
        step: '01',
        title: 'Ekte produktfoto som anker',
        detail: 'Vi bruker skarpe bilder av plagget som låst referanse slik at passform, tekstil og logo bevares.',
        toolBadge: 'Image-to-Image',
      },
      {
        step: '02',
        title: 'Virtuell modell & location',
        detail: 'Plagget settes inn i ønsket urbant eller nordisk miljø uten reise, studioleie eller stylist.',
        toolBadge: 'Nano Banana Pro + Kling AI',
      },
      {
        step: '03',
        title: 'Flere hooks for annonser',
        detail: 'Animerte scener leveres i 9:16 og 4:5 klare for rask A/B-testing i nettbutikk og SoMe.',
        toolBadge: 'Kling AI + CapCut',
      },
    ],
    pilotTitle: 'Pilot: Reklamefilm for nettbutikk-kolleksjon',
    priceNote: 'Fastpris per pilotpakke • 0 kr i location-leie',
    framingText: 'Ekte plagg låses via Image-to-Image så tekstil og logo forblir autentiske. Se Reborn Rebel-casen og planen for nettbutikk.',
  },
  {
    id: 'mat-kaffe',
    keywords: ['mat', 'kaffe', 'drikke', 'te', 'sjokolade', 'brygg', 'drikkevare', 'snacks', 'flaske'],
    industryLabel: 'Mat, Kaffe & Drikke',
    caseId: 'reborn-rebel',
    recommendedService: 'AI-Reklame & Produktfilm',
    defaultMonthlyVideos: 6,
    goalSummary: 'Skap stemningsfulle produktfilmer med damp, hellebevegelser og tro emballasje.',
    estimatedTurnaround: '3–7 dager',
    steps: [
      {
        step: '01',
        title: 'Bilder av pose, boks eller flaske',
        detail: 'Enkle bilder av emballasje og etikett fra ulike vinkler låser merkevarens visuelle uttrykk.',
        toolBadge: 'Produkt-Ankring',
      },
      {
        step: '02',
        title: 'Kafé- eller kjøkkenscene',
        detail: 'Plasser produktet i varmt morgensol-miljø med realistisk damp, tekstur og servering.',
        toolBadge: 'Nano Banana Pro + Kling AI',
      },
      {
        step: '03',
        title: 'Ferdig SoMe- & nettbutikkfilm',
        detail: 'Kort, appetittvekkende video med lyddesign levert klar for Reels, TikTok og kampanjesider.',
        toolBadge: 'CapCut',
      },
    ],
    pilotTitle: 'Pilot: Stemningsfilm for mat eller drikke',
    priceNote: 'Fastpris avtalt før oppstart • Klar på 3–7 dager',
    framingText: 'Vi låser emballasje og etikett og bygger varm serveringsstemning med KI. Her er planen og et eksempel på produkt-troskap.',
  },
  {
    id: 'smykker',
    keywords: ['smykker', 'smykke', 'klokke', 'klokker', 'ring', 'armbånd', 'veske', 'briller'],
    industryLabel: 'Smykker, Klokker & Tilbehør',
    caseId: 'reborn-rebel',
    recommendedService: 'AI-Reklame & Produktfilm',
    defaultMonthlyVideos: 5,
    goalSummary: 'Fremhev metallglans, urskive og detaljer i eksklusive makromiljøer uten dyre studioopptak.',
    estimatedTurnaround: '3–7 dager',
    steps: [
      {
        step: '01',
        title: 'Detaljbilder av smykke/klokke',
        detail: 'Skarpe nærbilder fra mobil eller kamera sikrer riktig form, gravering og refleksjoner.',
        toolBadge: 'Asset-Låsing',
      },
      {
        step: '02',
        title: 'Makrolyssetting & miljø',
        detail: 'Produktet integreres på stein, lin eller håndledd med kontrollert nordisk lys og dybdeskarphet.',
        toolBadge: 'Nano Banana Pro + Kling AI',
      },
      {
        step: '03',
        title: 'Eksklusiv kampanjefilm',
        detail: 'Rolige, presise kamerabevegelser som løfter merkevarens opplevde verdi på mobil og nett.',
        toolBadge: 'Kling AI + CapCut',
      },
    ],
    pilotTitle: 'Pilot: Makro-kampanjefilm for smykker/klokker',
    priceNote: 'Fastpris for 1–3 filmer • Ingen studioleie',
    framingText: 'Nærbilder låses så gravering og materialer sitter 100 %. Se hvordan dere får eksklusiv kampanjefilm på 3–7 dager.',
  },
  {
    id: 'sport',
    keywords: ['sport', 'trening', 'utstyr', 'sykkel', 'friluft', 'tur'],
    industryLabel: 'Sport & Treningsutstyr',
    caseId: 'reborn-rebel',
    recommendedService: 'AI-Reklame & Produktfilm',
    defaultMonthlyVideos: 6,
    goalSummary: 'Sett utstyr og bekledning rett inn i aktiv bruk og krevende værforhold uten reisekostnad.',
    estimatedTurnaround: '3–7 dager',
    steps: [
      {
        step: '01',
        title: 'Bilder av utstyr fra lager',
        detail: '8–12 mobilbilder av produktet fra flere vinkler gir full kontroll på proporsjoner og logo.',
        toolBadge: 'Kling AI Assets',
      },
      {
        step: '02',
        title: 'Action- eller naturmiljø',
        detail: 'Produktet plasseres i nordisk fjell, løype eller treningsstudio uten værforbehold.',
        toolBadge: 'Nano Banana Pro + Kling AI',
      },
      {
        step: '03',
        title: 'Energisk annonseklipp',
        detail: 'Rask klipping og kamerabevegelse skreddersydd for høy stopprate i Meta og TikTok.',
        toolBadge: 'CapCut',
      },
    ],
    pilotTitle: 'Pilot: Action-film for sportsprodukt',
    priceNote: 'Fastpris avtalt på forhånd • Levering på dager',
    framingText: 'Dere slipper værforbehold og dyre uteopptak med produkt-låst KI-video. Her er oppsettet og bevis på produkt-troskap.',
  },
  {
    id: 'mobler',
    keywords: ['møbler', 'møbel', 'stol', 'bord', 'sofa', 'interiør', 'lampe', 'teak', 'lager'],
    industryLabel: 'Møbler & Interiør',
    caseId: 'teakklinikken',
    recommendedService: 'AI-Reklame & Produktfilm',
    defaultMonthlyVideos: 6,
    goalSummary: 'Flytt tunge møbler fra trange lagerrom rett inn i arkitektoniske drømmerom uten transport.',
    estimatedTurnaround: '3–7 dager',
    steps: [
      {
        step: '01',
        title: '10–14 mobilbilder fra lageret',
        detail: 'Fotografer møbelet fra ulike vinkler på lageret – vi bygger en 3D-konsistent Kling Asset.',
        toolBadge: 'Kling AI Assets',
      },
      {
        step: '02',
        title: 'Pinterest-setting & møbel-swap',
        detail: 'Vi finner riktig interiør-referanse og erstatter møblene i rommet med deres faktiske produkt.',
        toolBadge: 'Nano Banana Pro + Swap',
      },
      {
        step: '03',
        title: 'Solskinn & kameraføring',
        detail: 'Naturlig dagslys og rolig kamerabevegelse gir en ferdig reklamefilm levert på 3–7 dager.',
        toolBadge: 'Kling AI + CapCut',
      },
    ],
    pilotTitle: 'Pilot: Møbel-reklamefilm fra lagerbilder',
    priceNote: '0 kr i transport & studioleie • Fast pilotpris',
    framingText: 'Med 10–14 mobilbilder låser vi treverk og proporsjoner før møbelet settes inn i drømmerommet. Se Teakklinikken-casen under.',
  },
  {
    id: 'b2b-instruksjon',
    keywords: [
      'verktøy',
      'b2b',
      'saas',
      'programvare',
      'instruksjon',
      'manual',
      'forklaring',
      'demo',
      'maskin',
      'teknisk',
    ],
    industryLabel: 'B2B & Instruksjonsfilm',
    caseId: 'revira-promo',
    recommendedService: 'AI-Reklame & Produktfilm',
    defaultMonthlyVideos: 4,
    goalSummary: 'Gjør tunge PDF-manualer og tekniske produkter om til tydelige demo- og forklaringsvideoer.',
    estimatedTurnaround: '3–7 dager',
    steps: [
      {
        step: '01',
        title: 'PDF-instruks & produktbilder',
        detail: 'Vi henter kjernebudskapet fra teknisk underlag og låser produktets visuelle kjennetegn.',
        toolBadge: 'PDF + Referanse',
      },
      {
        step: '02',
        title: 'Pedagogisk steg-for-steg-scene',
        detail: 'Visuelle miljøer animeres i Kling AI så kunden ser nøyaktig hvordan produktet brukes.',
        toolBadge: 'Nano Banana Pro + Kling AI',
      },
      {
        step: '03',
        title: 'Norsk stemme & flerspråklig dub',
        detail: 'Krystallklar norsk fortellerstemme via ElevenLabs og teksting for mobil – kan skaleres til 10 språk.',
        toolBadge: 'ElevenLabs + CapCut',
      },
    ],
    pilotTitle: 'Pilot: Nøkkelferdig B2B- eller instruksjonsfilm',
    priceNote: 'Opptil 75 % lavere produksjonskostnad • Fastpris',
    framingText: 'Tunge manualer blir til pedagogisk video med norsk fortellerstemme på dager. Se Revira-casen og B2B-arbeidsflyten.',
  },
];

function extractCustomProduct(query: string): string | null {
  const patterns = [
    /(?:vi\s+(?:selger|lager|produserer|driver\s+med|jobber\s+med|tilbyr|har))\s+([^.,!?;\n]+)/i,
    /(?:reklamefilm|produktfilm|video|film|pilot)\s+(?:for|til|av|om)\s+([^.,!?;\n]+)/i,
  ];

  for (const pattern of patterns) {
    const match = query.match(pattern);
    if (!match?.[1]) continue;
    const cleaned = match[1]
      .replace(/\b(på\s+nett|i\s+norge|med\s+ki|med\s+ai|uten\s+fotoshoot|for\s+oss)\b/gi, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (cleaned.length >= 3 && cleaned.length <= 42) {
      return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
    }
  }
  return null;
}

function buildCustomIndustryBlueprint(subject: string): TailoredBlueprintProps {
  return {
    industryLabel: `${subject} (Skreddersydd)`,
    goalSummary: `Lås utseendet på ${subject.toLowerCase()} fra enkle bilder og lag ferdig reklamefilm uten fysisk opptak.`,
    estimatedTurnaround: '3–7 dager',
    steps: [
      {
        step: '01',
        title: `Mobilbilder av ${subject.toLowerCase()}`,
        detail: `Send 5–12 enkle mobil- eller produktbilder av ${subject.toLowerCase()} fra ulike vinkler i godt lys.`,
        toolBadge: 'Mobilbilder',
      },
      {
        step: '02',
        title: 'Lås form, logo & miljø',
        detail: `Nano Banana Pro og Kling AI låser detaljer og plasserer ${subject.toLowerCase()} i ønsket nordisk miljø.`,
        toolBadge: 'Nano Banana Pro + Kling AI',
      },
      {
        step: '03',
        title: 'Ferdig 9:16- & 16:9-film',
        detail: 'Klippes med filmatisk lys, tempo og eventuelt norsk voiceover – klar for kampanje på 3–7 dager.',
        toolBadge: 'Kling AI + CapCut',
      },
    ],
  };
}

function getPipelineSummaryHint(): string {
  const firstPipe = PIPELINE_SCENARIOS[0];
  return firstPipe ? `${firstPipe.timeSaved} dokumentert` : '70–85 % raskere produksjon';
}

function buildPresetSurface(chipId: string, queryOverride?: string): A2UiSurface | null {
  switch (chipId) {
    case 'mobler-lager': {
      const profile = INDUSTRY_PROFILES.find((item) => item.id === 'mobler')!;
      return {
        version: 'v1.0',
        surfaceId: 'surface-mobler-lager',
        catalogId: 'aiali-nordic-catalog-v1',
        query: queryOverride ?? STARTER_INTENT_CHIPS[0].query,
        framingText: clampFramingText(profile.framingText),
        isInstantCached: true,
        components: [
          buildBeforeAfterNode('ba-teakklinikken', 'teakklinikken'),
          {
            id: 'bp-mobler',
            component: 'TailoredBlueprintCard',
            props: {
              industryLabel: profile.industryLabel,
              goalSummary: profile.goalSummary,
              estimatedTurnaround: profile.estimatedTurnaround,
              steps: profile.steps,
            },
          },
          {
            id: 'pilot-mobler',
            component: 'SmartPilotCard',
            props: buildSmartPilotProps(
              'AI-Reklame & Produktfilm',
              profile.pilotTitle,
              'Vi vil teste en pilot der vi sender lager-/mobilbilder av møbler og får en ferdig reklamefilm.',
              profile.priceNote
            ),
          },
        ],
        followUpChips: [
          {
            id: 'roi-pris',
            label: 'Beregn tid & pris på pilot',
            query: 'Hva sparer vi og hva koster en pilot på produktfilm?',
          },
          {
            id: 'mote-nettbutikk',
            label: 'Se produkt-låsing for nettbutikk',
            query: 'Hvordan lager dere reklamefilm for nettbutikk uten fotoshoot?',
          },
          {
            id: 'gdpr-byra',
            label: 'GDPR & bruksrettigheter',
            query: 'Hvordan fungerer GDPR, rettigheter og byråsamarbeid?',
          },
        ],
      };
    }

    case 'mote-nettbutikk': {
      const profile = INDUSTRY_PROFILES.find((item) => item.id === 'mote')!;
      return {
        version: 'v1.0',
        surfaceId: 'surface-mote-nettbutikk',
        catalogId: 'aiali-nordic-catalog-v1',
        query: queryOverride ?? STARTER_INTENT_CHIPS[1].query,
        framingText: clampFramingText(profile.framingText),
        isInstantCached: true,
        components: [
          buildBeforeAfterNode('ba-reborn', 'reborn-rebel'),
          {
            id: 'bp-mote',
            component: 'TailoredBlueprintCard',
            props: {
              industryLabel: profile.industryLabel,
              goalSummary: profile.goalSummary,
              estimatedTurnaround: profile.estimatedTurnaround,
              steps: profile.steps,
            },
          },
          {
            id: 'pilot-mote',
            component: 'SmartPilotCard',
            props: buildSmartPilotProps(
              'AI-Reklame & Produktfilm',
              profile.pilotTitle,
              'Vi ønsker å lage produkt- og kampanjefilmer for nettbutikken vår uten fysisk fotoshoot.',
              profile.priceNote
            ),
          },
        ],
        followUpChips: [
          {
            id: 'roi-pris',
            label: 'Beregn sparing i ROI-kalkulator',
            query: 'Hva sparer vi og hva koster en pilot på produktfilm?',
          },
          {
            id: 'mobler-lager',
            label: 'Se møbel-case fra lagerbilder',
            query: 'Vi har bare mobilbilder på lageret – blir møbelvideoen ekte?',
          },
          {
            id: 'workshop-team',
            label: 'Lær metoden i team-workshop',
            query: 'Hvordan fungerer en praktisk KI-workshop for teamet vårt?',
          },
        ],
      };
    }

    case 'roi-pris': {
      return {
        version: 'v1.0',
        surfaceId: 'surface-roi-pris',
        catalogId: 'aiali-nordic-catalog-v1',
        query: queryOverride ?? STARTER_INTENT_CHIPS[2].query,
        framingText: clampFramingText(
          `Beregn besparelse i kalkulatoren under (${getPipelineSummaryHint()}). Alle piloter avtales med fastpris før oppstart.`
        ),
        isInstantCached: true,
        components: [
          {
            id: 'roi-main',
            component: 'ROICalculatorCard',
            props: {
              defaultMonthlyVideos: 6,
              industryHint: 'Nettbutikk, møbel eller B2B-produktfilm',
            },
          },
          {
            id: 'faq-pris',
            component: 'FaqTrustCard',
            props: {
              faqIds: filterValidFaqIds(['pilot-pris', 'leveringstid']),
              highlightBadge: 'Fastpris & 3–7 dagers levering',
            },
          },
          {
            id: 'pilot-pris',
            component: 'SmartPilotCard',
            props: buildSmartPilotProps(
              'AI-Reklame & Produktfilm',
              'Start med en avgrenset pilot (1–3 filmer)',
              'Vi ønsker fastpris på en pilotpakke med 1–3 produktfilmer for å teste kvalitet og effekt.',
              'Tydelig omfang & fastpris avtalt på forhånd'
            ),
          },
        ],
        followUpChips: [
          {
            id: 'mote-nettbutikk',
            label: 'Se Reborn Rebel før/etter',
            query: 'Hvordan lager dere reklamefilm for nettbutikk uten fotoshoot?',
          },
          {
            id: 'mobler-lager',
            label: 'Se Teakklinikken før/etter',
            query: 'Vi har bare mobilbilder på lageret – blir møbelvideoen ekte?',
          },
          {
            id: 'gdpr-byra',
            label: 'Rettigheter & GDPR',
            query: 'Hvordan fungerer GDPR, rettigheter og byråsamarbeid?',
          },
        ],
      };
    }

    case 'gdpr-byra': {
      return {
        version: 'v1.0',
        surfaceId: 'surface-gdpr-byra',
        catalogId: 'aiali-nordic-catalog-v1',
        query: queryOverride ?? STARTER_INTENT_CHIPS[3].query,
        framingText: clampFramingText(
          'Dere får fulle kommersielle rettigheter uten persondata i produktvideo. Byråer kan bruke oss som fast visuell KI-partner.'
        ),
        isInstantCached: true,
        components: [
          {
            id: 'faq-gdpr',
            component: 'FaqTrustCard',
            props: {
              faqIds: filterValidFaqIds(['rettigheter-gdpr', 'byra-samarbeid', 'autentisitet']),
              highlightBadge: 'Rettigheter, GDPR & Byråpartner',
            },
          },
          {
            id: 'pilot-gdpr',
            component: 'SmartPilotCard',
            props: buildSmartPilotProps(
              'KI-Implementering',
              'Sett opp trygg KI-pipeline eller byråavtale',
              'Vi ønsker å høre mer om kommersielle rettigheter, GDPR-trygg arbeidsflyt eller fast byråsamarbeid.',
              'Skreddersydd implementering eller fast produksjonspartner'
            ),
          },
        ],
        followUpChips: [
          {
            id: 'roi-pris',
            label: 'Beregn tid & pris på pilot',
            query: 'Hva sparer vi og hva koster en pilot på produktfilm?',
          },
          {
            id: 'workshop-team',
            label: 'Hands-on workshop for team',
            query: 'Hvordan fungerer en praktisk KI-workshop for teamet vårt?',
          },
          {
            id: 'b2b-instruksjon',
            label: 'Se B2B instruksjonsfilm',
            query: 'Hvordan lager dere B2B- og instruksjonsfilm med norsk stemme?',
          },
        ],
      };
    }

    case 'b2b-instruksjon': {
      const profile = INDUSTRY_PROFILES.find((item) => item.id === 'b2b-instruksjon')!;
      return {
        version: 'v1.0',
        surfaceId: 'surface-b2b-instruksjon',
        catalogId: 'aiali-nordic-catalog-v1',
        query: queryOverride ?? 'Hvordan lager dere B2B- og instruksjonsfilm med norsk stemme?',
        framingText: clampFramingText(profile.framingText),
        isInstantCached: true,
        components: [
          buildBeforeAfterNode('ba-revira', 'revira-promo'),
          {
            id: 'bp-b2b',
            component: 'TailoredBlueprintCard',
            props: {
              industryLabel: profile.industryLabel,
              goalSummary: profile.goalSummary,
              estimatedTurnaround: profile.estimatedTurnaround,
              steps: profile.steps,
            },
          },
          {
            id: 'pilot-b2b',
            component: 'SmartPilotCard',
            props: buildSmartPilotProps(
              'AI-Reklame & Produktfilm',
              profile.pilotTitle,
              'Vi vil gjøre en teknisk veiledning eller B2B-demo om til en enkel instruksjonsvideo.',
              profile.priceNote
            ),
          },
        ],
        followUpChips: [
          {
            id: 'roi-pris',
            label: 'Beregn tid & kostnad',
            query: 'Hva sparer vi og hva koster en pilot på produktfilm?',
          },
          {
            id: 'gdpr-byra',
            label: 'GDPR & rettigheter',
            query: 'Hvordan fungerer GDPR, rettigheter og byråsamarbeid?',
          },
        ],
      };
    }

    case 'workshop-team': {
      return {
        version: 'v1.0',
        surfaceId: 'surface-workshop-team',
        catalogId: 'aiali-nordic-catalog-v1',
        query: queryOverride ?? 'Hvordan fungerer en praktisk KI-workshop for teamet vårt?',
        framingText: clampFramingText(
          'Teamet jobber direkte med egne produkter i en halvdags eller heldags workshop. Dere går ut med ferdige videoer og maler.'
        ),
        isInstantCached: true,
        components: [
          {
            id: 'bp-workshop',
            component: 'TailoredBlueprintCard',
            props: {
              industryLabel: 'Bedrifts-Workshop & Opplæring',
              goalSummary: 'Hands-on trening der teamet lærer å lage kommersiell KI-video med egne produkter.',
              estimatedTurnaround: 'Halvdags eller heldags',
              steps: [
                {
                  step: '01',
                  title: 'Egne produkter inn i økten',
                  detail: 'Vi dropper generisk teori og bruker bedriftens egne varebilder og merkevareprofil.',
                  toolBadge: 'Forberedelse',
                },
                {
                  step: '02',
                  title: 'Produkt-låsing & kontinuitet',
                  detail: 'Teamet lærer metodene som bevarer logo, tekstur og samme stil på tvers av kampanjer.',
                  toolBadge: 'Nano Banana Pro + Kling AI',
                },
                {
                  step: '03',
                  title: 'Oppskriftshefte & ferdig film',
                  detail: 'Dere forlater samlingen med ferdig produsert materiale og dokumentert arbeidsflyt.',
                  toolBadge: 'Malverk + Prompt-bibliotek',
                },
              ],
            },
          },
          {
            id: 'faq-workshop',
            component: 'FaqTrustCard',
            props: {
              faqIds: filterValidFaqIds(['workshop', 'autentisitet']),
              highlightBadge: '100 % Hands-on Workshop',
            },
          },
          {
            id: 'pilot-workshop',
            component: 'SmartPilotCard',
            props: buildSmartPilotProps(
              'Bedrifts-Workshop',
              'Book halvdags eller heldags team-workshop',
              'Vi ønsker en praktisk KI-workshop (fysisk eller digitalt) tilpasset våre produkter og team.',
              'Fysisk eller digitalt • Inkluderer oppskriftshefte'
            ),
          },
        ],
        followUpChips: [
          {
            id: 'gdpr-byra',
            label: 'GDPR & rettigheter',
            query: 'Hvordan fungerer GDPR, rettigheter og byråsamarbeid?',
          },
          {
            id: 'roi-pris',
            label: 'Beregn sparing med egen flyt',
            query: 'Hva sparer vi og hva koster en pilot på produktfilm?',
          },
        ],
      };
    }

    default:
      return null;
  }
}

function buildDynamicSurface(query: string): {
  surface: A2UiSurface;
  toolName: string;
} {
  const lower = query.toLowerCase();

  const wantsWorkshop = /\b(workshop|kurs|opplæring|lære|teamet)\b/i.test(lower);
  const wantsImplementation = /\b(implementering|arbeidsflyt|pipeline|automatisering|system)\b/i.test(lower);
  const wantsRoiOrPrice = /\b(pris|kostnad|koster|budsjett|roi|sparing|sparer|tid|leveringstid|pilot)\b/i.test(lower);
  const wantsGdprOrAgency = /\b(gdpr|personvern|rettigheter|eier|byrå|underleverandør)\b/i.test(lower);

  // Exact match against starter chip queries or preset topics
  if (wantsWorkshop && !/\b(hudpleie|møbel|klær|sko)\b/i.test(lower)) {
    const preset = buildPresetSurface('workshop-team', query)!;
    return {
      surface: { ...preset, isInstantCached: false, surfaceId: `surface-dyn-${Date.now()}` },
      toolName: 'match_consulting_service',
    };
  }

  // Industry match
  const matchedProfile = INDUSTRY_PROFILES.find((profile) =>
    profile.keywords.some((keyword) => lower.includes(keyword))
  );

  const customSubject = extractCustomProduct(query);

  if (matchedProfile) {
    const customLabel =
      customSubject && !matchedProfile.industryLabel.toLowerCase().includes(customSubject.toLowerCase())
        ? `${matchedProfile.industryLabel} • ${customSubject}`
        : matchedProfile.industryLabel;

    const components: A2UiComponentNode[] = [
      buildBeforeAfterNode(`ba-${matchedProfile.id}`, matchedProfile.caseId),
      {
        id: `bp-${matchedProfile.id}`,
        component: 'TailoredBlueprintCard',
        props: {
          industryLabel: customLabel,
          goalSummary: matchedProfile.goalSummary,
          estimatedTurnaround: matchedProfile.estimatedTurnaround,
          steps: matchedProfile.steps,
        },
      },
    ];

    if (wantsRoiOrPrice) {
      components.push({
        id: `roi-${matchedProfile.id}`,
        component: 'ROICalculatorCard',
        props: {
          defaultMonthlyVideos: matchedProfile.defaultMonthlyVideos,
          industryHint: customLabel,
        },
      });
    }

    if (wantsGdprOrAgency) {
      components.push({
        id: `faq-${matchedProfile.id}`,
        component: 'FaqTrustCard',
        props: {
          faqIds: filterValidFaqIds(['rettigheter-gdpr', 'byra-samarbeid']),
          highlightBadge: 'Rettigheter & Byrå',
        },
      });
    }

    const serviceChoice: ServiceChoice = wantsImplementation
      ? 'KI-Implementering'
      : matchedProfile.recommendedService;

    components.push({
      id: `pilot-${matchedProfile.id}`,
      component: 'SmartPilotCard',
      props: buildSmartPilotProps(
        serviceChoice,
        customSubject ? `Pilot: Produktfilm for ${customSubject}` : matchedProfile.pilotTitle,
        `Vi ønsker en pilot tilpasset ${customLabel}: «${query}»`,
        matchedProfile.priceNote
      ),
    });

    const framing = customSubject
      ? `Her er planen for ${customSubject.toLowerCase()} fra enkle bilder til ferdig film på 3–7 dager. Se beviset fra tilsvarende produksjon under.`
      : matchedProfile.framingText;

    return {
      surface: {
        version: 'v1.0',
        surfaceId: `surface-${matchedProfile.id}-${Date.now()}`,
        catalogId: 'aiali-nordic-catalog-v1',
        query,
        framingText: clampFramingText(framing),
        isInstantCached: false,
        components,
        followUpChips: [
          {
            id: 'roi-pris',
            label: 'Beregn tid & pris i ROI-kalkulator',
            query: 'Hva sparer vi og hva koster en pilot på produktfilm?',
          },
          {
            id: 'gdpr-byra',
            label: 'GDPR & kommersielle rettigheter',
            query: 'Hvordan fungerer GDPR, rettigheter og byråsamarbeid?',
          },
        ],
      },
      toolName: 'build_industry_blueprint',
    };
  }

  // Pure ROI / Price query without a specific industry
  if (wantsRoiOrPrice && !customSubject) {
    const preset = buildPresetSurface('roi-pris', query)!;
    return {
      surface: { ...preset, isInstantCached: false, surfaceId: `surface-roi-${Date.now()}` },
      toolName: 'calculate_pilot_roi',
    };
  }

  // Pure GDPR / Agency query without a specific industry
  if (wantsGdprOrAgency && !customSubject) {
    const preset = buildPresetSurface('gdpr-byra', query)!;
    return {
      surface: { ...preset, isInstantCached: false, surfaceId: `surface-gdpr-${Date.now()}` },
      toolName: 'lookup_trust_and_rights',
    };
  }

  // Implementation query without specific industry
  if (wantsImplementation) {
    return {
      surface: {
        version: 'v1.0',
        surfaceId: `surface-impl-${Date.now()}`,
        catalogId: 'aiali-nordic-catalog-v1',
        query,
        framingText: clampFramingText(
          'Vi bygger en fast, repeterbar KI-pipeline på 30 dager så teamet produserer 60–80 % raskere. Se oppsettet under.'
        ),
        isInstantCached: false,
        components: [
          {
            id: 'bp-impl',
            component: 'TailoredBlueprintCard',
            props: {
              industryLabel: customSubject ? `KI-Pipeline • ${customSubject}` : 'KI-Implementering & Pipeline',
              goalSummary: 'Kartlegging av flaskehalser, verktøykasse og faste merkevare-maler for teamet.',
              estimatedTurnaround: '30 dager til full drift',
              steps: [
                {
                  step: '01',
                  title: 'Kartlegg flaskehalser',
                  detail: 'Vi finner hvor produksjonen stopper opp i dag og velger riktig verktøykasse.',
                  toolBadge: 'Audit',
                },
                {
                  step: '02',
                  title: 'Bygg maler & produkt-ankre',
                  detail: 'Ferdige prompt-biblioteker og låste produkt-/stilmaler for visuell kontinuitet.',
                  toolBadge: 'Kling AI + Nano Banana Pro',
                },
                {
                  step: '03',
                  title: '1-til-1 innføring i teamet',
                  detail: 'Oppfølging til arbeidsflyten sitter i ryggmargen og leverer 60–80 % raskere.',
                  toolBadge: '1:1 Implementering',
                },
              ],
            },
          },
          {
            id: 'roi-impl',
            component: 'ROICalculatorCard',
            props: {
              defaultMonthlyVideos: 10,
              industryHint: customSubject ?? 'Internt innholds- eller markedsteam',
            },
          },
          {
            id: 'pilot-impl',
            component: 'SmartPilotCard',
            props: buildSmartPilotProps(
              'KI-Implementering',
              'Kartlegging & skreddersydd KI-pipeline',
              `Vi vil sette opp en repeterbar KI-arbeidsflyt i bedriften: «${query}»`,
              'Fastpris på oppsett • Kutter produksjonstid med 60–80 %'
            ),
          },
        ],
        followUpChips: [
          {
            id: 'workshop-team',
            label: 'Se halvdags team-workshop',
            query: 'Hvordan fungerer en praktisk KI-workshop for teamet vårt?',
          },
          {
            id: 'gdpr-byra',
            label: 'GDPR & personvern i pipeline',
            query: 'Hvordan fungerer GDPR, rettigheter og byråsamarbeid?',
          },
        ],
      },
      toolName: 'design_ki_implementation',
    };
  }

  // Generic custom industry / product fallback ("Vi selger <X>" or any custom query)
  const subject = customSubject ?? 'Deres produkt';
  const blueprint = buildCustomIndustryBlueprint(subject);
  const closestCaseId: 'teakklinikken' | 'reborn-rebel' | 'revira-promo' =
    /\b(rom|interiør|kontor|design|bygg|bolig|eiendom)\b/i.test(lower)
      ? 'teakklinikken'
      : /\b(tjeneste|system|veiledning|forklaring|opplæring)\b/i.test(lower)
        ? 'revira-promo'
        : 'reborn-rebel';

  return {
    surface: {
      version: 'v1.0',
      surfaceId: `surface-custom-${Date.now()}`,
      catalogId: 'aiali-nordic-catalog-v1',
      query,
      framingText: clampFramingText(
        `Slik tar vi ${subject.toLowerCase()} fra enkle produktbilder til ferdig reklamefilm på 3–7 dager. Se planen og tilsvarende case under.`
      ),
      isInstantCached: false,
      components: [
        {
          id: 'bp-custom',
          component: 'TailoredBlueprintCard',
          props: blueprint,
        },
        buildBeforeAfterNode('ba-custom-proof', closestCaseId),
        {
          id: 'pilot-custom',
          component: 'SmartPilotCard',
          props: buildSmartPilotProps(
            'AI-Reklame & Produktfilm',
            `Pilot for ${subject.toLowerCase()}`,
            `Vi ønsker en uforpliktende pilot på produktfilm for ${subject.toLowerCase()}: «${query}»`,
            'Fastpris avtalt på forhånd • Levering på 3–7 dager'
          ),
        },
      ],
      followUpChips: [
        {
          id: 'roi-pris',
          label: 'Beregn tid & pris på pilot',
          query: 'Hva sparer vi og hva koster en pilot på produktfilm?',
        },
        {
          id: 'gdpr-byra',
          label: 'GDPR & rettigheter',
          query: 'Hvordan fungerer GDPR, rettigheter og byråsamarbeid?',
        },
      ],
    },
    toolName: 'synthesize_custom_blueprint',
  };
}

const PRESET_CHIP_ALIASES: Record<string, string> = {
  'followup-roi': 'roi-pris',
  'followup-gdpr': 'gdpr-byra',
};

export function hasPresetIntent(chipId: string): boolean {
  const resolvedId = PRESET_CHIP_ALIASES[chipId] ?? chipId;
  return (
    resolvedId === 'mobler-lager' ||
    resolvedId === 'mote-nettbutikk' ||
    resolvedId === 'roi-pris' ||
    resolvedId === 'gdpr-byra' ||
    resolvedId === 'b2b-instruksjon' ||
    resolvedId === 'workshop-team'
  );
}

export function runInstantIntent(chipId: string): { surface: A2UiSurface; events: AgUiEvent[] } {
  const resolvedId = PRESET_CHIP_ALIASES[chipId] ?? chipId;
  const preset = buildPresetSurface(resolvedId);
  const surface =
    preset ??
    buildDynamicSurface(
      STARTER_INTENT_CHIPS.find((chip) => chip.id === resolvedId)?.query ?? chipId
    ).surface;

  const events = createTraceEvents(surface.query, 'load_instant_a2ui_surface', surface, Date.now(), 0);
  return { surface, events };
}

function getAgentApiUrl(): string | undefined {
  const meta = import.meta as unknown as { env?: Record<string, string | undefined> };
  const raw = meta.env?.VITE_AGENT_API_URL;
  return raw && raw.trim().length > 0 ? raw.trim() : undefined;
}

const VALID_A2UI_COMPONENTS = new Set([
  'BeforeAfterMediaCard',
  'TailoredBlueprintCard',
  'ROICalculatorCard',
  'FaqTrustCard',
  'SmartPilotCard',
]);

function isValidSurface(value: unknown): value is A2UiSurface {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<A2UiSurface>;
  if (
    candidate.version !== 'v1.0' ||
    candidate.catalogId !== 'aiali-nordic-catalog-v1' ||
    typeof candidate.surfaceId !== 'string' ||
    typeof candidate.framingText !== 'string' ||
    !Array.isArray(candidate.components) ||
    candidate.components.length === 0 ||
    !Array.isArray(candidate.followUpChips)
  ) {
    return false;
  }

  return candidate.components.every((node) => {
    if (!node || typeof node !== 'object') return false;
    const n = node as { id?: unknown; component?: unknown; props?: unknown };
    return (
      typeof n.id === 'string' &&
      n.id.trim().length > 0 &&
      typeof n.component === 'string' &&
      VALID_A2UI_COMPONENTS.has(n.component) &&
      typeof n.props === 'object' &&
      n.props !== null
    );
  });
}

function waitMs(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function runAgenticQuery(
  query: string,
  onEvent?: (ev: AgUiEvent) => void
): Promise<{ surface: A2UiSurface; events: AgUiEvent[] }> {
  const cleanQuery = query.trim() || STARTER_INTENT_CHIPS[0].query;
  const apiUrl = getAgentApiUrl();

  if (apiUrl) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 7500);
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: cleanQuery }),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (response.ok) {
        const data = (await response.json()) as { surface?: unknown; events?: AgUiEvent[] };
        if (isValidSurface(data.surface)) {
          const safeSurface: A2UiSurface = {
            ...data.surface,
            framingText: clampFramingText(data.surface.framingText),
          };
          const events =
            Array.isArray(data.events) && data.events.length > 0
              ? data.events
              : createTraceEvents(cleanQuery, 'remote_agent_gateway', safeSurface, Date.now(), 40);

          if (onEvent) {
            for (const ev of events) {
              onEvent(ev);
            }
          }
          return { surface: safeSurface, events };
        }
      }
    } catch {
      // Graceful fallback to local deterministic/industry engine
    }
  }

  const { surface, toolName } = buildDynamicSurface(cleanQuery);
  const events = createTraceEvents(cleanQuery, toolName, surface, Date.now(), 60);
  const emitted: AgUiEvent[] = [];

  // Stream in 6 phases (~60ms apart, ~300ms total) so X-Ray updates visibly under ~350ms
  const delayBeforeIndex = new Set([1, 3, 4, 5, 6]);
  for (let i = 0; i < events.length; i += 1) {
    if (delayBeforeIndex.has(i)) {
      await waitMs(60);
    }
    const ev = events[i];
    emitted.push(ev);
    onEvent?.(ev);
  }

  return { surface, events: emitted };
}
