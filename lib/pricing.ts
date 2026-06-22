import { Material, PrintingType, PrintSize, PriceBreakdown } from './types';

const PACKAGING_COST_PER_SQM = 5;
const VAT_PERCENT = 0.05;
const BASE_SHIPPING = 35;

export function generateCompatibleSizes(
  aspectRatio: number,
  material: Material
): PrintSize[] {
  const maxW = material.max_width_cm;
  const maxH = material.max_height_cm;
  const sizes: PrintSize[] = [];

  const standardWidths = [30, 40, 50, 60, 70, 80, 90, 100, 120, 150];

  for (const w of standardWidths) {
    if (w > maxW) break;
    const h = Math.round(w / aspectRatio);
    if (h <= maxH && h >= 20) {
      sizes.push({
        width_cm: w,
        height_cm: h,
        label: `${w} × ${h} cm`,
        area_sqm: parseFloat(((w * h) / 10000).toFixed(4)),
      });
    }
    // Also try landscape
    const hLandscape = w;
    const wLandscape = Math.round(w * aspectRatio);
    if (wLandscape <= maxW && wLandscape !== w && hLandscape <= maxH) {
      const exists = sizes.some(
        (s) => s.width_cm === wLandscape && s.height_cm === hLandscape
      );
      if (!exists) {
        sizes.push({
          width_cm: wLandscape,
          height_cm: hLandscape,
          label: `${wLandscape} × ${hLandscape} cm`,
          area_sqm: parseFloat(((wLandscape * hLandscape) / 10000).toFixed(4)),
        });
      }
    }
  }

  return sizes.filter(
    (s, i, arr) =>
      arr.findIndex((x) => x.label === s.label) === i
  ).sort((a, b) => a.area_sqm - b.area_sqm);
}

export function calculatePrice(
  material: Material,
  printingType: PrintingType,
  widthCm: number,
  heightCm: number,
  quantity: number
): PriceBreakdown {
  const areaSqm = (widthCm * heightCm) / 10000;

  // Base material + printing cost per unit
  const basePricePerSqm = material.price_per_sqm * printingType.price_multiplier;
  const materialCostPerUnit = basePricePerSqm * areaSqm;

  // Bulk discount
  let discount = 0;
  if (quantity >= 50) discount = 0.20;
  else if (quantity >= 20) discount = 0.15;
  else if (quantity >= 10) discount = 0.10;
  else if (quantity >= 5) discount = 0.05;

  const unitPriceBeforeDiscount = materialCostPerUnit;
  const unitPrice = unitPriceBeforeDiscount * (1 - discount);

  const printingCostPerUnit = material.price_per_sqm * (printingType.price_multiplier - 1) * areaSqm;
  const materialCostDisplay = material.price_per_sqm * areaSqm;

  const packagingCost = PACKAGING_COST_PER_SQM * areaSqm * quantity;
  const shippingCost = BASE_SHIPPING + (areaSqm > 1 ? (areaSqm - 1) * 10 : 0);

  const subtotal = unitPrice * quantity + packagingCost + shippingCost;
  const tax = subtotal * VAT_PERCENT;
  const total = subtotal + tax;

  return {
    material_cost: parseFloat(materialCostDisplay.toFixed(2)),
    printing_cost: parseFloat(printingCostPerUnit.toFixed(2)),
    area_sqm: parseFloat(areaSqm.toFixed(4)),
    quantity,
    packaging_cost: parseFloat(packagingCost.toFixed(2)),
    shipping_cost: parseFloat(shippingCost.toFixed(2)),
    subtotal: parseFloat(subtotal.toFixed(2)),
    tax: parseFloat(tax.toFixed(2)),
    total: parseFloat(total.toFixed(2)),
    unit_price: parseFloat(unitPrice.toFixed(2)),
  };
}

export function formatPrice(amount: number, currency = 'AED'): string {
  return `${currency} ${amount.toLocaleString('en-AE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function validateCustomSize(
  widthCm: number,
  heightCm: number,
  material: Material
): { valid: boolean; error?: string } {
  if (widthCm <= 0 || heightCm <= 0) {
    return { valid: false, error: 'Dimensions must be greater than 0' };
  }
  if (widthCm > material.max_width_cm) {
    return {
      valid: false,
      error: `Width cannot exceed ${material.max_width_cm}cm for ${material.name_en}`,
    };
  }
  if (heightCm > material.max_height_cm) {
    return {
      valid: false,
      error: `Height cannot exceed ${material.max_height_cm}cm for ${material.name_en}`,
    };
  }
  return { valid: true };
}
