import ProductLandingPage from '../components/ProductLandingPage';
import { PRODUCT_PAGES } from '../lib/productPagesData';

const config = PRODUCT_PAGES['filtro-whatsapp'];

export const metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  alternates: { canonical: config.slug },
};

export default function FiltroWhatsAppProduct() {
  return <ProductLandingPage config={config} />;
}
