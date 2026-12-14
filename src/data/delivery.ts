export type DeliveryZoneId = 'ub-standard' | 'countryside' | 'pickup';

export interface DeliveryZone {
  id: DeliveryZoneId;
  name: string;
  eta: string;
  feeMnt: number;
  description: string;
}

export const UB_STANDARD_FEE_MNT = 8000;
export const COUNTRYSIDE_CARRIER_FEE_MNT = 8000;

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'ub-standard',
    name: 'Улаанбаатар — Үндсэн хүргэлт',
    eta: '24–48 цагийн дотор',
    feeMnt: UB_STANDARD_FEE_MNT,
    description:
      'Захиалга баталгаажсанаас хойш 24–48 цагийн дотор хүргэгдэнэ (бүсчлэлээс хэтэрсэн тохиолдолд нэмэлт төлбөр бодогдоно).',
  },
  {
    id: 'countryside',
    name: 'Орон нутгийн унаанд тавьж өгөх',
    eta: '24–48 цагийн дотор',
    feeMnt: COUNTRYSIDE_CARRIER_FEE_MNT,
    description:
      'Аймаг, сумын хот хоорондын унаанд хүргэж өгнө (унааны хөлсийг хүлээн авагч хариуцна).',
  },
  {
    id: 'pickup',
    name: 'Өөрөө очиж авах (Саппоро Гурвалжин-1, 19-р лангуу)',
    eta: 'Ажлын цагаар (Пүрэв амарна, 09:30–18:00)',
    feeMnt: 0,
    description:
      'БГД 29-р хороо, Саппоро Гурвалжин-1 төв 1 давхар, 19-р лангуу · 9009-4890 утсаар холбогдон авна.',
  },
];

export type OrderStatusId =
  | 'created'
  | 'paid'
  | 'packing'
  | 'out_for_delivery'
  | 'delivered';

export interface OrderStatusStep {
  id: OrderStatusId;
  label: string;
  description: string;
}

export const ORDER_STATUS_STEPS: OrderStatusStep[] = [
  {
    id: 'created',
    label: 'Бүртгэгдсэн',
    description: 'Захиалга safetyPT системд амжилттай үүслээ',
  },
  {
    id: 'paid',
    label: 'Төлбөр төлөгдсөн',
    description: 'QPay төлбөр болон eBarimt баталгаажлаа',
  },
  {
    id: 'packing',
    label: 'Бэлтгэж байна',
    description: '19-р лангуу / агуулахаас шалгаж хүргэлтэнд бэлтгэж байна',
  },
  {
    id: 'out_for_delivery',
    label: 'Хүргэлтэнд гарсан',
    description: 'Хүргэлтийн ажилтан таны хаягаар эсвэл унаанд хүргэж байна',
  },
  {
    id: 'delivered',
    label: 'Хүлээлгэн өгсөн',
    description: 'Захиалга амжилттай хүргэгдлээ',
  },
];

export function calculateDeliveryFee(zoneId: DeliveryZoneId): number {
  const zone = DELIVERY_ZONES.find((z) => z.id === zoneId);
  if (!zone) return UB_STANDARD_FEE_MNT;
  return zone.feeMnt;
}
