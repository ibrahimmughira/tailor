import { ICategory } from '../interfaces/ICategory';
import { IComponent } from '../interfaces/IComponent';
import { FormFieldType } from '../Enums/FormFieldType';
/**
 * معرفات بسيطة
 */
let catId = 1;
let compId = 1;
let attrId = 1;
let valId = 1;

/**
 * فئات المكوّنات
 */
export const mockCategories: ICategory[] = [
  {
    id: catId++,
    name: 'أقمشة',
    createdAt: '2026-04-15T09:00:00Z',
    componentCount: 3,
    attributeCount: 0,
  },
  {
    id: catId++,
    name: 'أزرار',
    createdAt: '2026-04-16T10:30:00Z',
    componentCount: 2,
    attributeCount: 0,
  },
  {
    id: catId++,
    name: 'خيوط',
    createdAt: '2026-04-17T14:15:00Z',
    componentCount: 2,
    attributeCount: 0,
  },
  {
    id: catId++,
    name: 'سحابات (سوست)',
    createdAt: '2026-04-18T08:45:00Z',
    componentCount: 1,
    attributeCount: 0,
  },
  {
    id: catId++,
    name: 'إكسسوارات',
    createdAt: '2026-04-19T12:00:00Z',
    componentCount: 2,
    attributeCount: 0,
  },
];

/**
 * مكوّنات وهمية مع خصائصها
 */
export const mockComponents: IComponent[] = [
  // ---------- فئة الأقمشة (id=1) ----------
  {
    id: compId++,
    name: 'قماش قطني أبيض',
    imageFileName: 'https://picsum.photos/id/10/200',
    categoryId: 1,
    stockQuantity: 50,
    unitPrice: 10,
    createdAt: '2026-04-20T10:00:00Z',
    componentAttributes: [
      {
        id: attrId++,
        name: 'العرض (سم)',
        dataType: FormFieldType.Integer,
        attributeValues: [{ id: valId++, value: '150', attributeId: attrId - 1 }],
      },
      {
        id: attrId++,
        name: 'اللون',
        dataType: FormFieldType.Color,
        attributeValues: [{ id: valId++, value: '#FFFFFF', attributeId: attrId - 1 }],
      },
      {
        id: attrId++,
        name: 'التركيب',
        dataType: FormFieldType.String,
        attributeValues: [{ id: valId++, value: 'قطن 100%', attributeId: attrId - 1 }],
      },
    ],
  },
  {
    id: compId++,
    name: 'قماش جينز أزرق',
    imageFileName: 'https://picsum.photos/id/20/200',
    categoryId: 1,
    stockQuantity: 30,
    unitPrice: 10,
    createdAt: '2026-04-21T10:00:00Z',
    componentAttributes: [
      {
        id: attrId++,
        name: 'العرض (سم)',
        dataType: FormFieldType.Integer,
        attributeValues: [{ id: valId++, value: '140', attributeId: attrId - 1 }],
      },
      {
        id: attrId++,
        name: 'اللون',
        dataType: FormFieldType.Color,
        attributeValues: [{ id: valId++, value: '#1E3A8A', attributeId: attrId - 1 }],
      },
      {
        id: attrId++,
        name: 'التركيب',
        dataType: FormFieldType.String,
        attributeValues: [{ id: valId++, value: 'جينز 80% قطن', attributeId: attrId - 1 }],
      },
    ],
  },
  {
    id: compId++,
    name: 'حرير طبيعي أحمر',
    imageFileName: 'https://picsum.photos/id/30/200',
    categoryId: 1,
    unitPrice: 10,
    stockQuantity: 15,
    createdAt: '2026-04-22T10:00:00Z',
    componentAttributes: [
      {
        id: attrId++,
        name: 'العرض (سم)',
        dataType: FormFieldType.Integer,
        attributeValues: [{ id: valId++, value: '120', attributeId: attrId - 1 }],
      },
      {
        id: attrId++,
        name: 'اللون',
        dataType: FormFieldType.Color,
        attributeValues: [{ id: valId++, value: '#DC2626', attributeId: attrId - 1 }],
      },
    ],
  },

  // ---------- فئة الأزرار (id=2) ----------
  {
    id: compId++,
    name: 'زر بلاستيك دائري 10 مم',
    imageFileName: 'https://picsum.photos/id/40/200',
    categoryId: 2,
    unitPrice: 10,
    stockQuantity: 200,
    createdAt: '2026-04-23T10:00:00Z',
    componentAttributes: [
      {
        id: attrId++,
        name: 'المقاس (مم)',
        dataType: FormFieldType.Integer,
        attributeValues: [{ id: valId++, value: '10', attributeId: attrId - 1 }],
      },
      {
        id: attrId++,
        name: 'عدد الثقوب',
        dataType: FormFieldType.Integer,
        attributeValues: [{ id: valId++, value: '4', attributeId: attrId - 1 }],
      },
      {
        id: attrId++,
        name: 'الخامة',
        dataType: FormFieldType.Select,
        attributeValues: [{ id: valId++, value: 'بلاستيك', attributeId: attrId - 1 }],
      },
      {
        id: attrId++,
        name: 'اللون',
        dataType: FormFieldType.Color,
        attributeValues: [{ id: valId++, value: '#000000', attributeId: attrId - 1 }],
      },
    ],
  },
  {
    id: compId++,
    name: 'زر خشبي مزخرف',
    imageFileName: 'https://picsum.photos/id/50/200',
    categoryId: 2,
    unitPrice: 10,

    stockQuantity: 80,
    createdAt: '2026-04-24T10:00:00Z',
    componentAttributes: [
      {
        id: attrId++,
        name: 'المقاس (مم)',
        dataType: FormFieldType.Integer,
        attributeValues: [{ id: valId++, value: '15', attributeId: attrId - 1 }],
      },
      {
        id: attrId++,
        name: 'عدد الثقوب',
        dataType: FormFieldType.Integer,
        attributeValues: [{ id: valId++, value: '2', attributeId: attrId - 1 }],
      },
      {
        id: attrId++,
        name: 'الخامة',
        dataType: FormFieldType.Select,
        attributeValues: [{ id: valId++, value: 'خشب', attributeId: attrId - 1 }],
      },
    ],
  },

  // ---------- فئة الخيوط (id=3) ----------
  {
    id: compId++,
    name: 'خيط بوليستر أحمر',
    imageFileName: 'https://picsum.photos/id/60/200',
    categoryId: 3,
    stockQuantity: 500,
    unitPrice: 10,
    createdAt: '2026-04-25T10:00:00Z',
    componentAttributes: [
      {
        id: attrId++,
        name: 'السُمك (Tex)',
        dataType: FormFieldType.Double,
        attributeValues: [{ id: valId++, value: '40.5', attributeId: attrId - 1 }],
      },
      {
        id: attrId++,
        name: 'اللون',
        dataType: FormFieldType.Color,
        attributeValues: [{ id: valId++, value: '#EF4444', attributeId: attrId - 1 }],
      },
      {
        id: attrId++,
        name: 'الخامة',
        dataType: FormFieldType.Select,
        attributeValues: [{ id: valId++, value: 'بوليستر', attributeId: attrId - 1 }],
      },
    ],
  },
  {
    id: compId++,
    name: 'خيط قطني أسود',
    imageFileName: 'https://picsum.photos/id/70/200',
    categoryId: 3,
    stockQuantity: 300,
    unitPrice: 10,

    createdAt: '2026-04-26T10:00:00Z',
    componentAttributes: [
      {
        id: attrId++,
        name: 'السُمك (Tex)',
        dataType: FormFieldType.Double,
        attributeValues: [{ id: valId++, value: '60.0', attributeId: attrId - 1 }],
      },
      {
        id: attrId++,
        name: 'اللون',
        dataType: FormFieldType.Color,
        attributeValues: [{ id: valId++, value: '#111827', attributeId: attrId - 1 }],
      },
    ],
  },

  // ---------- فئة السحابات (id=4) ----------
  {
    id: compId++,
    name: 'سحاب معدني طويل 20 سم',
    imageFileName: 'https://picsum.photos/id/80/200',
    unitPrice: 10,
    categoryId: 4,
    stockQuantity: 120,
    createdAt: '2026-04-27T10:00:00Z',
    componentAttributes: [
      {
        id: attrId++,
        name: 'الطول (سم)',
        dataType: FormFieldType.Integer,
        attributeValues: [{ id: valId++, value: '20', attributeId: attrId - 1 }],
      },
      {
        id: attrId++,
        name: 'النوع',
        dataType: FormFieldType.Select,
        attributeValues: [{ id: valId++, value: 'معدن', attributeId: attrId - 1 }],
      },
      {
        id: attrId++,
        name: 'اللون',
        dataType: FormFieldType.Color,
        attributeValues: [{ id: valId++, value: '#9CA3AF', attributeId: attrId - 1 }],
      },
    ],
  },

  // ---------- فئة الإكسسوارات (id=5) ----------
  {
    id: compId++,
    name: 'مشبك زينة فضّي',
    imageFileName: 'https://picsum.photos/id/90/200',
    categoryId: 5,
    stockQuantity: 40,
    unitPrice: 10,
    createdAt: '2026-04-28T10:00:00Z',
    componentAttributes: [
      {
        id: attrId++,
        name: 'اللون',
        dataType: FormFieldType.Color,
        attributeValues: [{ id: valId++, value: '#D1D5DB', attributeId: attrId - 1 }],
      },
      {
        id: attrId++,
        name: 'ملاحظات',
        dataType: FormFieldType.String,
        attributeValues: [
          { id: valId++, value: 'مشبك معدني غير قابل للصدأ', attributeId: attrId - 1 },
        ],
      },
    ],
  },
  {
    id: compId++,
    name: 'خرز زجاجي أزرق',
    imageFileName: 'https://picsum.photos/id/100/200',
    categoryId: 5,
    stockQuantity: 600,
    unitPrice: 10,
    createdAt: '2026-04-29T10:00:00Z',
    componentAttributes: [
      {
        id: attrId++,
        name: 'المقاس (مم)',
        dataType: FormFieldType.Integer,
        attributeValues: [{ id: valId++, value: '8', attributeId: attrId - 1 }],
      },
      {
        id: attrId++,
        name: 'اللون',
        dataType: FormFieldType.Color,
        attributeValues: [{ id: valId++, value: '#60A5FA', attributeId: attrId - 1 }],
      },
    ],
  },
];
