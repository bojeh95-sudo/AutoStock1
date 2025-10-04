
export interface CarPart {
  id: string;
  name: string;
  partNumber: string;
  carType: string;
  shelfNumber: string;
  quantity: number;
  initialQuantity: number;
  soldQuantity: number;
  notes?: string;
}
