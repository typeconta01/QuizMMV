/** Player Vturb (ConverteAI) — etapa de vídeo do quiz. */
export {
  VTURB_PLAYER_ID,
  VTURB_SCRIPT_SRC,
  VTURB_SCRIPT_ID,
} from "./vturb";

/** URL de checkout / pagamento do curso. */
export const CHECKOUT_URL =
  "https://pay.hotmart.com/S106933364X?off=o8ur5nsp&checkoutMode=10";

/** Meta (Facebook) Pixel ID. */
export const META_PIXEL_ID = "1027089623063050";

export const COURSE_NAME = "Método Multiplicador de Vendas";
export const COURSE_PRICE = "49,90";
export const COURSE_OLD_PRICE = "197,00";

export const TOTAL_STEPS = 9;

export const QUIZ_STEPS = {
  WELCOME: 1,
  REVENUE: 2,
  ADS_COUNT: 3,
  CHALLENGE: 4,
  PAID_ADS: 5,
  VIDEO: 6,
  BELIEF: 7,
  LOADING: 8,
  RESULTS: 9,
} as const;
