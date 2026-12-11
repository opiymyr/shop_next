import Link from 'next/link';
import Image from 'next/image';
import products from '@/data/products';

export default function Home() {
  return (
    <>
      <h1>Товары первой необходимости</h1>
      <div className="grid">
        {products.map((item) => (
          <Link key={item.id} href={`/product/${item.id}`} className="card">
            <Image src={item.img} alt={item.name} width={300} height={300} />
            <h2>{item.name}</h2>
            <p className="price">{item.price} ₽</p>
          </Link>
        ))}
      </div>
    </>
  );
}
