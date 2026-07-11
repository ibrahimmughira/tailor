export interface IGarmentMeasurement {
  id: number;
  categoryId: number;
  categoryName: string;
  measurements: string[];       // JSON array from server, e.g. ["Shoulders","Hip"]
}
