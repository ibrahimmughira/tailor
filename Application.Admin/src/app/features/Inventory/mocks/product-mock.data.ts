import { IProduct } from '../interfaces/product/IProduct';

export const mockProducts: IProduct[] = [
  {
    id: 1,
    name: 'جلباب سعودي',
    description: 'جلباب سعودي تقليدي فاخر',
    imageUrl: 'https://picsum.photos/id/101/400',
    productComponents: [
      { id: 1, componentId: 1, componentName: 'قماش قطني أبيض', quantity: 3.5, isOptional: false },
      { id: 2, componentId: 7, componentName: 'خيط بوليستر أحمر', quantity: 1, isOptional: false },
    ],
    designOptions: [
      {
        id: 1,
        name: 'شكل الياقة',
        optionType: 'Select',
        isRequired: true,
        values: [
          {
            id: 1,
            value: 'ياقة واقفة',
            componentId: 1,
            componentName: 'قماش قطني أبيض',
            additionalQuantity: 0.2,
            albums: [
              {
                id: 1,
                name: 'ياقة واقفة أمامية',
                thumbnailUrl: 'https://picsum.photos/id/201/200',
              },
              {
                id: 2,
                name: 'ياقة واقفة جانبية',
                thumbnailUrl: 'https://picsum.photos/id/202/200',
              },
            ],
          },
          {
            id: 2,
            value: 'بدون ياقة',
            componentId:  undefined,
            componentName: undefined,
            additionalQuantity: undefined,
            albums: [
              {
                id: 3,
                name: 'بدون ياقة نموذج 1',
                thumbnailUrl: 'https://picsum.photos/id/203/200',
              },
            ],
          },
        ],
      },
      {
        id: 2,
        name: 'نوع الأكمام',
        optionType: 'Select',
        isRequired: true,
        values: [
          {
            id: 3,
            value: 'أكمام طويلة',
            componentId: 1,
            componentName: 'قماش قطني أبيض',
            additionalQuantity: 0.5,
            albums: [{ id: 4, name: 'كم طويل', thumbnailUrl: 'https://picsum.photos/id/204/200' }],
          },
          {
            id: 4,
            value: 'أكمام قصيرة',
            componentId: 1,
            componentName: 'قماش قطني أبيض',
            additionalQuantity: 0.2,
            albums: [{ id: 5, name: 'كم قصير', thumbnailUrl: 'https://picsum.photos/id/205/200' }],
          },
        ],
      },
      {
        id: 3,
        name: 'الجيوب',
        optionType: 'Boolean',
        isRequired: false,
        values: [
          {
            id: 5,
            value: 'مع جيوب',
            componentId: 1,
            componentName: 'قماش قطني أبيض',
            additionalQuantity: 0.1,
            albums: [
              { id: 6, name: 'جيب جانبي', thumbnailUrl: 'https://picsum.photos/id/206/200' },
            ],
          },
          {
            id: 6,
            value: 'بدون جيوب',
            componentId: undefined,
            componentName: undefined,
            additionalQuantity: undefined,
            albums: [],
          },
        ],
      },
    ],
  },
  {
    id: 2,
    name: 'قميص رسمي',
    description: 'قميص أبيض أنيق',
    imageUrl: 'https://picsum.photos/id/102/400',
    productComponents: [
      { id: 3, componentId: 2, componentName: 'قماش جينز أزرق', quantity: 2.5, isOptional: false },
      {
        id: 4,
        componentId: 4,
        componentName: 'زر بلاستيك دائري 10 مم',
        quantity: 5,
        isOptional: false,
      },
    ],
    designOptions: [
      {
        id: 4,
        name: 'نوع الياقة',
        optionType: 'Select',
        isRequired: true,
        values: [
          {
            id: 7,
            value: 'ياقة كلاسيك',
            componentId: 2,
            componentName: 'قماش جينز أزرق',
            additionalQuantity: 0.1,
            albums: [
              {
                id: 7,
                name: 'ياقة كلاسيك أمامية',
                thumbnailUrl: 'https://picsum.photos/id/207/200',
              },
            ],
          },
          {
            id: 8,
            value: 'بدون ياقة',
            componentId: undefined,
            componentName: undefined,
            additionalQuantity: undefined,
            albums: [],
          },
        ],
      },
    ],
  },
];
