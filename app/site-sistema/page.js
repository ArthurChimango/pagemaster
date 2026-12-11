import ProductLandingPage from '../components/ProductLandingPage';
import { PRODUCT_PAGES } from '../lib/productPagesData';

const config = PRODUCT_PAGES['site-sistema'];

export const metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  alternates: { canonical: config.slug },
};

export default function SiteSistemaProduct() {
  return <ProductLandingPage config={config} />;
}
