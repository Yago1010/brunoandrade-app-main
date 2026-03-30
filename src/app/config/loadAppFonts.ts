/**
 * Tipografia base: **Avenir Next** (`design-system.json` + telas).
 *
 * - **iOS:** `Avenir Next` / `AvenirNext-*` vêm do sistema; só carregamos **Gebuk**.
 * - **Android:** esses nomes não existem no SO. Carregamos os mesmos nomes via TTF
 *   (Montserrat do pacote `@expo-google-fonts/montserrat`, licença SIL OFL) para
 *   peso/visual próximos. Para usar ficheiros **Avenir Next** oficiais, coloque-os
 *   em `assets/fonts/avenir-next/` e altere os `require` abaixo.
 */
import {
  Montserrat_300Light,
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
  Montserrat_700Bold,
  Montserrat_800ExtraBold,
} from "@expo-google-fonts/montserrat";
import { Platform } from "react-native";

import { ASSETS } from "../constants/assets";

export type AppFontMap = Record<string, number | string>;

/** Mapa Android: nomes do design → ficheiros embutidos (Montserrat). */
const androidAvenirNextFamily: AppFontMap = {
  "Avenir Next": Montserrat_400Regular,
  "AvenirNext-Regular": Montserrat_400Regular,
  "AvenirNext-Light": Montserrat_300Light,
  "AvenirNext-Medium": Montserrat_500Medium,
  "AvenirNext-DemiBold": Montserrat_600SemiBold,
  "AvenirNextLTPro-Demi": Montserrat_600SemiBold,
  "AvenirNext-Bold": Montserrat_700Bold,
  "AvenirNext-Heavy": Montserrat_800ExtraBold,
};

export function getAppFontMap(): AppFontMap {
  const gebuk: AppFontMap = {
    "Gebuk-Regular": ASSETS.fonts.gebukRegular,
  };

  if (Platform.OS === "ios") {
    return gebuk;
  }

  return {
    ...gebuk,
    ...androidAvenirNextFamily,
  };
}
