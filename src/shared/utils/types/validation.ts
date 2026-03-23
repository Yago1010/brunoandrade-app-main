export type IValidationType =
  | "email"
  | "password"
  | "confirmPassword"
  | "name"
  | "phone"
  | "bio"
  | "authorizedEmail"
  | "custom";

export interface IValidationRule<T = unknown> {
  type: IValidationType;
  required?: boolean;
  matchField?: keyof T;
  validator?: (value: unknown, data: T) => boolean;
}

export type IValidationRules<T> = {
  [K in keyof T]?: IValidationRule<T>;
};

export interface IValidationResult<T> {
  isValid: boolean;
  results: Record<keyof T, boolean>;
  getFieldError: (field: keyof T) => boolean;
}
