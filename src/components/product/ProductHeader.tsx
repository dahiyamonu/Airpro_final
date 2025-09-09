'use client';
import { Heading} from '@/components/ui/heading';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

type Props = { name: string };

export const ProductHeader = ({ name }: Props) => (
  <div className="flex justify-between items-center mb-6">
    <Heading size="xl">{name}</Heading>
    <div className="flex gap-2">
      <Link href="datasheet"><Button>DataSheet</Button></Link>
      <Link href="ebrochure"><Button>E-Brochure</Button></Link>
      <Link href="emailer"><Button>E-Mailer</Button></Link>
    </div>
  </div>
);
