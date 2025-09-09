import Link from 'next/link';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Button } from '@/components/ui/button';

export default function PackagesPage() {
  const packages = [
    { name: 'Silver', href: '/dashboard/packages/silver' },
    { name: 'Gold', href: '/dashboard/packages/gold' },
    { name: 'Platinum', href: '/dashboard/packages/platinum' },
  ];

  return (
    <div className="p-8 space-y-6">
      <Heading size="2xl">Our Packages</Heading>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {packages.map((pkg) => (
          <Card key={pkg.name}>
            <CardContent>
              <Heading size="lg">{pkg.name} Package</Heading>
              <p>Check out the features of the {pkg.name} package.</p>
            </CardContent>
            <CardFooter>
              <Link href={pkg.href}>
                <Button>View {pkg.name}</Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
