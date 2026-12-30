// 주제별 파일(src/more/)의 카드를 한데 모아요. data.ts 가 BASE 뒤에 붙여요.
import type { Entry } from './data'
import { PAYMENT } from './more/payment'
import { COMMERCE } from './more/commerce'
import { SETTINGS } from './more/settings'
import { PROFILE } from './more/profile'
import { AUTH } from './more/auth'
import { FORM_FLOW } from './more/form-flow'
import { MEDIA } from './more/media'
import { CHAT } from './more/chat'
import { SOCIAL } from './more/social'
import { MAP } from './more/map'
import { TABLE } from './more/table'
import { EDITOR } from './more/editor'
import { CALENDAR } from './more/calendar'
import { A11Y } from './more/a11y'
import { COPY } from './more/copy'
import { DEVICE } from './more/device'
import { GAME } from './more/game'
import { PARTS } from './more/parts'
import { BANK } from './more/bank' // 0.8.0
import { DELIVERY } from './more/delivery' // 0.8.0
import { PROMO } from './more/promo' // 0.8.0
import { TICKET } from './more/ticket' // 0.8.0
import { TRAVEL } from './more/travel' // 0.8.0
import { HEALTH } from './more/health' // 0.8.0
import { SMARTHOME } from './more/smarthome' // 0.8.0
import { REALTY } from './more/realty' // 0.8.0
import { JOBS } from './more/jobs' // 0.8.0
import { GOV } from './more/gov' // 0.8.0
import { WEATHER } from './more/weather' // 0.8.0
import { SPORT } from './more/sport' // 0.8.0
import { EMAIL } from './more/email' // 0.8.0
import { BOARD } from './more/board' // 0.8.0
import { LIVE } from './more/live' // 0.8.0
import { PUSH } from './more/push' // 0.8.0
import { SUPPORT } from './more/support' // 0.8.0
import { CAMERA } from './more/camera' // 0.8.0
import { NEWS } from './more/news' // 0.8.0
import { EDU } from './more/edu' // 0.8.0
import { WORK } from './more/work' // 0.8.0
import { ADMIN } from './more/admin' // 0.8.0
import { FILES } from './more/files' // 0.8.0
import { DEV } from './more/dev' // 0.8.0
import { DESIGN } from './more/design' // 0.8.0
import { ERROR } from './more/error' // 0.8.0
import { SURVEY } from './more/survey' // 0.8.0
import { LANDING } from './more/landing' // 0.8.0
import { CURSOR } from './more/cursor' // 0.8.0
import { SYMBOL } from './more/symbol' // 0.8.0
import { SHAPE } from './more/shape' // 0.8.0
import { COLOR } from './more/color' // 0.8.0
import { SPACING } from './more/spacing' // 0.8.0
import { PHONEOS } from './more/phoneos' // 0.8.0
import { DESKTOP } from './more/desktop' // 0.8.0
import { BROWSER } from './more/browser' // 0.8.0
import { KIOSK } from './more/kiosk' // 0.8.0
import { VOICE } from './more/voice' // 0.8.0
import { XR } from './more/xr' // 0.8.0
import { KIDS } from './more/kids' // 0.8.0

export const MORE: Entry[] = [
  ...PARTS,
  ...PAYMENT, ...COMMERCE, ...SETTINGS, ...PROFILE, ...AUTH, ...FORM_FLOW, ...MEDIA, ...CHAT,
  ...SOCIAL, ...MAP, ...TABLE, ...EDITOR, ...CALENDAR, ...A11Y, ...COPY, ...DEVICE, ...GAME,
  ...BANK, ...DELIVERY, ...PROMO, ...TICKET, ...TRAVEL, ...HEALTH, ...SMARTHOME, ...REALTY, ...JOBS, ...GOV, // 0.8.0
  ...WEATHER, ...SPORT, ...EMAIL, ...BOARD, ...LIVE, ...PUSH, ...SUPPORT, ...CAMERA, ...NEWS, ...EDU, // 0.8.0
  ...WORK, ...ADMIN, ...FILES, ...DEV, ...DESIGN, ...ERROR, ...SURVEY, ...LANDING, ...CURSOR, ...SYMBOL, // 0.8.0
  ...SHAPE, ...COLOR, ...SPACING, ...PHONEOS, ...DESKTOP, ...BROWSER, ...KIOSK, ...VOICE, ...XR, ...KIDS, // 0.8.0
]
