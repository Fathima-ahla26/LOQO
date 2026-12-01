# LOQO Backend

Express + TypeScript API for the LOQO agency website.

## Setup

1. Open a terminal in the `server` folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env`.
4. Add your MongoDB Atlas connection string to `MONGODB_URI`.
5. Run the development server:

   ```bash
   npm run dev
   ```

## Endpoints

- `GET /api/health` - checks that the API is running.
- `POST /api/quotations` - validates and stores a quotation request.

## Example request

```json
{
  "name": "John Silva",
  "email": "john@example.com",
  "phone": "+94 71 123 4567",
  "projectType": "Web Development",
  "budgetRange": "LKR 50,000 - 150,000",
  "projectDetails": "I need a responsive website for my small business."
}
```

Do not commit `.env`. Keep your database credentials private.
