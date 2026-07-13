/**
 * Formats an integer with thousands separators (e.g. 1024 -> "1,024").
 */
export const formatInteger = (value: number): string => {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

/**
 * Returns the current time as an "HH:MM:SS" string, used for terminal log rows.
 */
export const getTimestamp = (): string => {
  return new Date().toTimeString().split(" ")[0];
};

/**
 * Generates a short random identifier for ephemeral client-side list keys.
 */
export const createId = (): string => {
  return Math.random().toString();
};
