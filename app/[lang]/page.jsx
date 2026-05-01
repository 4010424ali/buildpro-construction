import HomeClient from './HomeClient';
import { getDictionary } from '../../lib/dictionary';

export default async function Page({ params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return <HomeClient dict={dict} lang={lang} />;
}
