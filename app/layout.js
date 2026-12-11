import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'Витрина',
  description: 'Витрина интернет-магазина',
};

export default function Layout({ children }) {
  return (
    <html lang="ru">
      <body>
        <header>
          <Link href="/">Витрина</Link>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
