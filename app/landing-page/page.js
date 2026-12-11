import ProductLandingPage from '../components/ProductLandingPage';
import { PRODUCT_PAGES } from '../lib/productPagesData';

const config = PRODUCT_PAGES['landing-page'];

export const metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  alternates: { canonical: config.slug },
};

export default function LandingPageProduct() {
  return <ProductLandingPage config={config} />;
}
