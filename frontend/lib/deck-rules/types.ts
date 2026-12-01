export type GameRules = {
  copyLimit: number;
  main: { min: number; max: number };
  extra: { max: number } | null;
  groups: string[];
  groupOf: (type?: string) => string;
  goesToExtraDeck: (type?: string) => boolean;
  fetchTypes?: (ids: string[]) => Promise<Record<string, string>>;
};
