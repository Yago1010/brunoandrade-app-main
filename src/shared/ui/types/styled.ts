import type {
  ButtonVariant,
  ButtonState,
  TextVariant,
  BackgroundVariant,
  SpacingValue,
  FontSize,
  FontWeight,
  BorderRadiusValue,
} from "./designTokens";

export interface IStyledButtonProps {
  variant?: ButtonVariant;
  state?: ButtonState;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

export interface IStyledTextProps {
  variant?: TextVariant;
  size?: FontSize;
  weight?: FontWeight;
  textAlign?: "left" | "center" | "right";
}

export interface IStyledContainerProps {
  background?: BackgroundVariant;
  padding?: SpacingValue;
  margin?: SpacingValue;
  borderRadius?: BorderRadiusValue;
  flex?: number;
  direction?: "row" | "column";
  justify?:
    | "flex-start"
    | "center"
    | "flex-end"
    | "space-between"
    | "space-around";
  align?: "flex-start" | "center" | "flex-end" | "stretch";
  gap?: SpacingValue;
}

export interface IStyledScreenProps {
  scrollable?: boolean;
  background?: BackgroundVariant;
  padding?: SpacingValue;
}
