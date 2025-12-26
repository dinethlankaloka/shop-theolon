import { gql } from '@apollo/client';

export const GET_PRODUCTS = gql`
  query GetProducts($pageSize: Int = 12, $currentPage: Int = 1) {
    products(
      pageSize: $pageSize
      currentPage: $currentPage
      filter: {}
      sort: { position: ASC }
    ) {
      items {
        id
        sku
        name
        url_key
        price_range {
          minimum_price {
            final_price {
              value
              currency
            }
          }
        }
        image {
          url
          label
        }
      }
      total_count
      page_info {
        current_page
        page_size
        total_pages
      }
    }
  }
`;

export const GET_PRODUCT_DETAIL = gql`
  query GetProductDetail($urlKey: String!) {
    products(filter: { url_key: { eq: $urlKey } }) {
      items {
        id
        sku
        name
        description {
          html
        }
        price_range {
          minimum_price {
            final_price {
              value
              currency
            }
          }
        }
        image {
          url
          label
        }
        media_gallery {
          url
          label
        }
      }
    }
  }
`;
