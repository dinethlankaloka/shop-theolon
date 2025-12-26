export interface MagentoProduct {
    id: string;
    sku: string;
    name: string;
    url_key: string;
    price_range: {
      minimum_price: {
        final_price: {
          value: number;
          currency: string;
        };
      };
    };
    image: {
      url: string;
      label: string;
    };
    description?: {
      html: string;
    };
    media_gallery?: Array<{
      url: string;
      label: string;
    }>;
  }