import Link from 'next/link';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Button } from '@/components/ui/button';

export default function ProductPage() {
  const products = [
    { name: 'Datasheet', href: '/dashboard/product/datasheet' },
    { name: 'eBrochure', href: '/dashboard/product/ebrochure' },
    { name: 'Emailer', href: '/dashboard/product/emailer' },
  ];

  return (
    <div className="p-8 space-y-6">
      <Heading size="2xl">Products</Heading>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((prod) => (
          <Card key={prod.name}>
            <CardContent>
              <Heading size="lg">{prod.name}</Heading>
              <p>Check out the {prod.name} feature of our product.</p>
            </CardContent>
            <CardFooter>
              <Link href={prod.href}>
                <Button>View {prod.name}</Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
