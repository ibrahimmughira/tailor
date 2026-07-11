export const UnitType = {
  Piece: 'Piece',
  Meter: 'Meter',
  Kilogram: 'Kilogram',
  Roll: 'Roll'
} as const;

export type UnitType = typeof UnitType[keyof typeof UnitType];
