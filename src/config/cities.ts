export interface CityDeliveryInfo {
  name: string;
  province: string;
  standardFee: number;
  expressFee: number;
  estimatedDays: string;
}

export const PAKISTAN_CITIES: CityDeliveryInfo[] = [
  { name: 'Lahore', province: 'Punjab', standardFee: 180, expressFee: 320, estimatedDays: '1-2 Days' },
  { name: 'Karachi', province: 'Sindh', standardFee: 220, expressFee: 380, estimatedDays: '2-3 Days' },
  { name: 'Islamabad', province: 'ICT', standardFee: 190, expressFee: 340, estimatedDays: '1-2 Days' },
  { name: 'Rawalpindi', province: 'Punjab', standardFee: 190, expressFee: 340, estimatedDays: '1-2 Days' },
  { name: 'Faisalabad', province: 'Punjab', standardFee: 200, expressFee: 350, estimatedDays: '2-3 Days' },
  { name: 'Multan', province: 'Punjab', standardFee: 200, expressFee: 350, estimatedDays: '2-3 Days' },
  { name: 'Peshawar', province: 'KPK', standardFee: 220, expressFee: 380, estimatedDays: '2-3 Days' },
  { name: 'Quetta', province: 'Balochistan', standardFee: 280, expressFee: 450, estimatedDays: '3-4 Days' },
  { name: 'Sialkot', province: 'Punjab', standardFee: 200, expressFee: 350, estimatedDays: '2-3 Days' },
  { name: 'Gujranwala', province: 'Punjab', standardFee: 200, expressFee: 350, estimatedDays: '2-3 Days' },
  { name: 'Hyderabad', province: 'Sindh', standardFee: 230, expressFee: 390, estimatedDays: '2-3 Days' },
  { name: 'Bahawalpur', province: 'Punjab', standardFee: 220, expressFee: 370, estimatedDays: '2-3 Days' },
  { name: 'Abbottabad', province: 'KPK', standardFee: 230, expressFee: 390, estimatedDays: '2-3 Days' },
  { name: 'Sargodha', province: 'Punjab', standardFee: 210, expressFee: 360, estimatedDays: '2-3 Days' },
  { name: 'Sukkur', province: 'Sindh', standardFee: 240, expressFee: 400, estimatedDays: '2-4 Days' },
  { name: 'Muzaffarabad', province: 'AJK', standardFee: 260, expressFee: 420, estimatedDays: '3-4 Days' },
  { name: 'Gilgit', province: 'GB', standardFee: 320, expressFee: 500, estimatedDays: '4-5 Days' },
  { name: 'Other Cities (Nationwide Delivery)', province: 'Pakistan', standardFee: 250, expressFee: 420, estimatedDays: '2-4 Days' },
];

export const FREE_DELIVERY_THRESHOLD = 3500; // PKR 3,500+ gets free standard shipping
