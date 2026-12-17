import type { Project } from "@/types/portfolio";
import { akukatsoe } from "./akukatsoe";
import { audioVideoRecording } from "./audio-video-recording";
import { aurexa } from "./aurexa";
import { damuMachinery } from "./damu-machinery";
import { f1FanApp } from "./f1-fan-app";
import { financialTracker } from "./financial-tracker";
import { giftMicrosites } from "./gift-microsites";
import { homelab } from "./homelab";
import { inwAuth } from "./inw-auth";
import { klausell } from "./klausell";
import { kopiLima } from "./kopi-lima";
import { ledgr } from "./ledgr";
import { mesinproduksi } from "./mesinproduksi";
import { nw3dMachines } from "./nw-3d-machines";
import { nwMachinesIndonesia } from "./nw-machines-indonesia";
import { nwPlatform } from "./nw-platform";
import { ptWinnings } from "./pt-winnings";
import { sentinelGo } from "./sentinel-go";
import { temasTrainingHub } from "./temas-training-hub";
import { temasWms } from "./temas-wms";
import { theBootjack } from "./the-bootjack";
import { theFonbuk } from "./the-fonbuk";
import { timesServiceDesk } from "./times-service-desk";
import { trafficControlAi } from "./traffic-control-ai";
import { waRotator } from "./wa-rotator";
import { watermarkApp } from "./watermark-app";

/**
 * Projects in display order. Projects with `featured: true` are shown first,
 * as large cards, in the order they appear here.
 *
 * To add a project:
 *   1. Copy an existing file in this folder to `<id>.ts` and edit it.
 *   2. Add it to the list below.
 *   3. Run `npm run previews` to create `public/images/projects/<id>.jpg`
 *      (a screenshot of `liveUrl`, or a generated cover).
 */
export const projects: Project[] = [
  nwPlatform,
  nw3dMachines,
  aurexa,
  trafficControlAi,
  timesServiceDesk,
  damuMachinery,
  nwMachinesIndonesia,
  sentinelGo,
  homelab,
  temasTrainingHub,
  temasWms,
  mesinproduksi,
  waRotator,
  klausell,
  watermarkApp,
  ledgr,
  financialTracker,
  inwAuth,
  giftMicrosites,
  kopiLima,
  ptWinnings,
  audioVideoRecording,
  theBootjack,
  theFonbuk,
  f1FanApp,
  akukatsoe,
];
