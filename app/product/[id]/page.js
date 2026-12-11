import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import products from '@/data/products';

export default async function Product({ params }) {
  const { id } = await params;
  const item = products.find((p) => p.id === Number(id));

  if (!item) {
    notFound();
  }

  return (
    <>
      <Link href="/">Назад к товарам</Link>
      <div className="product">
        <Image src={item.img} alt={item.name} width={300} height={300} />
        <div>
          <h1>{item.name}</h1>
          <p className="price">{item.price} ₽</p>
          <p>{item.text}</p>
          <ul>
            {Object.entries(item.info).map(([key, value]) => (
              <li key={key}>{key}: {value}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
