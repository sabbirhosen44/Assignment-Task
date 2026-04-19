# Product & Category Management API

A Node.js/Express backend API for managing products and categories with advanced product code generation and comprehensive filtering capabilities.

---

## Features

- **Product Management**: Create, read, update, and delete products
- **Category Management**: Manage product categories
- **Auto-generated Product Codes**: Unique codes generated using longest increasing substring algorithm + MD5 hashing
- **Advanced Filtering**: Filter by category, search by name, and pagination support
- **Pricing Calculation**: Automatic calculation of original and discounted prices
- **Validation**: Comprehensive input validation for all operations
- **Error Handling**: Centralized error handling with async wrapper

---

## Data Model Diagram

![Data Model Diagram](./assets/data_model_diagram.png)

### Relationships

- **One-to-Many**: One Category can have multiple Products
- **Foreign Key**: `Product.categoryId` references `Category._id`

---

## Product Code Generation Algorithm

The product code is auto-generated with the following format:

**Format**: `<bcrypt_hash>-<start_index><substrings><end_index>`

**Steps**:

1. Extract the **longest strictly increasing substring(s)** (consecutive letters in alphabetical order, lowercase)
2. If multiple substrings of equal length exist, concatenate them
3. Generate bcrypt hash of product name (extract 8 alphanumeric characters)
4. Combine: `hash-startIndexsubstringendIndex`

**Example**:

- Product Name: "Alpha Sorter"
- Lowercase without spaces: "alphasorter"
- Longest increasing substrings: "alp" (indices 0-2), "ort" (indices 6-8)
- Concatenated: "alport"
- Bcrypt Hash (first 8 chars): "k7f2m9x1"
- Product Code: `k7f2m9x1-0alport8`

---

## API Endpoints

### Categories

#### Create Category

```
POST /api/categories
Body: { name: string, description?: string }
Response: { data: Category, message: string }
```

#### Get All Categories

```
GET /api/categories
Response: { data: Category[], message: string }
```

#### Get Category by ID

```
GET /api/categories/:id
Response: { data: Category, message: string }
```

#### Update Category

```
PUT /api/categories/:id
Body: { name?: string, description?: string }
Response: { data: Category, message: string }
```

#### Delete Category

```
DELETE /api/categories/:id
Response: { message: string }
```

### Products

#### Create Product

```
POST /api/products
Body: {
  name: string,
  description: string,
  price: number,
  discount: number (0-100),
  image: string,
  status: "In Stock" | "Stock Out",
  categoryId: string
}
Response: { data: Product, message: string }
Note: productCode is auto-generated
```

#### Get Products with Filters

```
GET /api/products?categoryId=<id>&search=<term>&page=1&limit=10
Query Params:
  - categoryId: filter by category (optional)
  - search: search by name or description (optional)
  - page: pagination page number (default: 1)
  - limit: items per page (default: 10)
Response: {
  data: {
    products: Product[],
    pagination: { page, limit, total, pages }
  },
  message: string
}
Note: Each product includes originalPrice and finalPrice
```

#### Get Product by ID

```
GET /api/products/:id
Response: { data: Product, message: string }
Note: Includes originalPrice and finalPrice
```

#### Update Product

```
PUT /api/products/:id
Body: { status?: string, description?: string, discount?: number }
Response: { data: Product, message: string }
Note: Only status, description, and discount can be updated
```

#### Delete Product

```
DELETE /api/products/:id
Response: { message: string }
```

---

## Response Format

All responses follow a consistent format:

**Success Response**:

```json
{
  "data": {
    /* resource data */
  },
  "message": "Operation successful"
}
```

**Error Response**:

```json
{
  "message": "Error description",
  "errors": {
    /* validation errors */
  }
}
```

---

## Project Structure

```
src/
├── controllers/
│   ├── CategoryController.ts
│   └── ProductController.ts
├── models/
│   ├── Category.ts
│   └── Product.ts
├── routes/
│   ├── categoryRoutes.ts
│   └── productRoutes.ts
├── utils/
│   ├── asyncHandler.ts
│   ├── validators.ts
│   └── productCodeGenerator.ts
├── types/
│   └── index.ts
├── config/
│   └── dbConnect.ts
├── middleware/
└── index.ts
```

---

## Installation & Setup

```bash
npm install
npm run dev
```

---

## Requirements Checklist

✅ Create Product with all required attributes  
✅ Auto-generate Product Code (longest increasing substring + hashing)  
✅ Associate Products with Categories (with validation)  
✅ Update Product Information (status, description, discount)  
✅ Get Products with Filters (category, search, pagination)  
✅ Pricing Calculation (originalPrice + finalPrice with discount)  
✅ Data Model Diagram (above)  
✅ Proper Validation & Error Handling  
✅ Unique Product Code Constraint

---

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB
- **Validation**: Validation with Zod
- **Code Generation**: Bcrypt hashing + Algorithm
