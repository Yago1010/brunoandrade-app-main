export const validateEmail = (email: string): boolean => {
  if (!email) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): boolean => {
  if (!password) return false;
  if (password.length < 8) return false;
  if (!/[A-Z]/.test(password)) return false;
  if (!/[a-z]/.test(password)) return false;
  return true;
};

export const validateConfirmPassword = (
  password: string,
  confirmPassword: string
): boolean => {
  if (!confirmPassword) return false;
  return password === confirmPassword;
};

export const validatePhone = (phone: string): boolean => {
  if (!phone) return false;
  const cleaned = phone.replace(/\D/g, "");
  return cleaned.length === 11;
};

export const validateName = (name: string): boolean => {
  if (!name) return false;
  return name.trim().length >= 2;
};

export const validateBirthDate = (birthDate: string): boolean => {
  if (!birthDate) return false;
  try {
    const date = new Date(birthDate);
    const now = new Date();
    return date < now && date.getFullYear() > 1900;
  } catch {
    return false;
  }
};

export const validateBio = (bio: string): boolean => {
  if (!bio) return true;
  return bio.trim().length <= 500;
};

export const isAuthorizedEmail = (email: string): boolean => {
  return email === "testefroide@gmail.com";
};

export const validateQuizStep = (
  value: string | string[] | undefined
): boolean => {
  if (Array.isArray(value)) {
    return value.length > 0;
  }
  return Boolean(value?.toString().trim().length);
};

export const validateQuizInput = (
  value: string | string[],
  type: "text" | "select" | "multiSelect" | "date"
): boolean => {
  switch (type) {
    case "text":
      return typeof value === "string" && value.trim().length > 0;
    case "select":
      return typeof value === "string" && value.trim().length > 0;
    case "multiSelect":
      return Array.isArray(value) && value.length > 0;
    case "date":
      return typeof value === "string" && value.trim().length > 0;
    default:
      return false;
  }
};
