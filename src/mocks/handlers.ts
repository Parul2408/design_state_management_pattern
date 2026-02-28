import { http, HttpResponse, delay } from 'msw';
import { mockProducts } from './data';

export const handlers = [
  http.get('/api/products', async () => {
    await delay(500);
    
    return HttpResponse.json({
      success: true,
      data: mockProducts
    });
  }),

  http.get('/api/products/:id', async ({ params }) => {
    await delay(300);
    
    const { id } = params;
    const product = mockProducts.find(p => p.id === id);
    
    if (!product) {
      return HttpResponse.json(
        { success: false, error: 'Product not found' },
        { status: 404 }
      );
    }
    
    return HttpResponse.json({
      success: true,
      data: product
    });
  }),
];
