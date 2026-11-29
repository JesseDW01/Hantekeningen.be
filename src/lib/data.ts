import type { Product, PortfolioItem, Album } from '../types/index';
import productsJson from '../data/products.json';
import portfolioJson from '../data/portfolio.json';
import albumsJson from '../data/albums.json';

export const products: Product[] = productsJson as Product[];
export const portfolioItems: PortfolioItem[] = portfolioJson as PortfolioItem[];
export const albums: Album[] = albumsJson as Album[];
