import { BrandOption, PriceRangeOption } from '@/types';

export const brandOptions: BrandOption[] = [
  { id: '1', label: 'Brand Asus', value: 'asus' },
  { id: '2', label: 'Brand Lenovo', value: 'lenovo' },
  { id: '3', label: 'Brand HP', value: 'hp' },
  { id: '4', label: 'Brand Acer', value: 'acer' },
  { id: '5', label: 'Brand Dell', value: 'dell' },
  { id: '6', label: 'Brand Axioo', value: 'axioo' },
  { id: '7', label: 'Brand Advan', value: 'advan' },
  { id: '8', label: 'Brand MSI', value: 'msi' },
  { id: '9', label: 'Lain-lain', value: 'other' },
];

export const priceRangeOptions: PriceRangeOption[] = [
  { id: '1', label: '<2.000.000', value: 'under2m', min: 0, max: 2000000 },
  { id: '2', label: '<5.000.000', value: 'under5m', min: 0, max: 5000000 },
  { id: '3', label: '<10.000.000', value: 'under10m', min: 0, max: 10000000 },
  { id: '4', label: '<20.000.000', value: 'under20m', min: 0, max: 20000000 },
  { id: '5', label: '>20.000.000', value: 'over20m', min: 20000000, max: Infinity },
];

export const mainBrands = ['asus', 'lenovo', 'hp', 'acer', 'dell', 'axioo', 'advan', 'msi'];
