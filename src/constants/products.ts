export type Product = {
  id: string;
  name: string;
  description: string;
  datasheet: string;
  ebrochure: string;
  emailer: string;
};

export const products: Product[] = [
  {
    id: 'product1',
    name: 'Super Widget',
    description: 'High-performance widget for modern applications.',
    datasheet: '/files/product1-datasheet.pdf',
    ebrochure: '/files/product1-ebrochure.pdf',
    emailer: '/files/product1-emailer.pdf',
  },
  {
    id: 'product2',
    name: 'Mega Gadget',
    description: 'Next-gen gadget with advanced features.',
    datasheet: '/files/product2-datasheet.pdf',
    ebrochure: '/files/product2-ebrochure.pdf',
    emailer: '/files/product2-emailer.pdf',
  },
];
