export const formatPhone = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, "");
  const match = cleaned.match(/^(\d{2})(\d{5})(\d{4})$/);

  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }

  return phone;
};

export const formatDate = (date: string): string => {
  try {
    const parsedDate = new Date(date);
    return parsedDate.toLocaleDateString("pt-BR");
  } catch {
    return date;
  }
};

export const formatDateTime = (date: string): string => {
  try {
    const parsedDate = new Date(date);
    return parsedDate.toLocaleString("pt-BR");
  } catch {
    return date;
  }
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substr(0, maxLength) + "...";
};
