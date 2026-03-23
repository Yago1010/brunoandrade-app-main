import "styled-components";
import type { DesignSystemTokens } from "./designTokens";

declare module "styled-components" {
  export interface DefaultTheme extends DesignSystemTokens {}
}
