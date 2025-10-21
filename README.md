## API Documentation

This project provides a RESTful API for managing companies. The Companies resource represents organizations that hire candidates, including details such as name, location, salary bands (base, bonus, stock), hiring criteria (minimum CGPA, required skills, prior experience), interview rounds, employee benefits, and current headcount.

For detailed interactive documentation, see the [Postman Docs](https://documenter.getpostman.com/view/39189648/2sB3QRmSR1).

**Base URL:** `https://companies-next-js.vercel.app`

### Endpoints

#### GET /api/companies
Fetch all companies from the database. Supports optional pagination via `limit` and `page` query parameters.

**Query Parameters:**
- `limit` (optional): Number of companies to return (default: 0, returns all).
- `page` (optional): Page number for pagination (default: 1).

**Example Request:**
```bash
curl --location 'https://companies-next-js.vercel.app/api/companies?limit=10&page=1'
```

**Example Response:**
```json
[
  {
    "_id": "company_id",
    "name": "Example Company",
    "location": "Bangalore",
    // ... other fields
  }
]
```

#### POST /api/companies
Insert a new company document. Requires at least `name` and `location`.

**Request Body:**
```json
{
  "name": "Tesla",
  "location": "Bangalore"
}
```

**Example Request:**
```bash
curl --location 'https://companies-next-js.vercel.app/api/companies' \
--header 'Content-Type: application/json' \
--data '{"name":"Tesla","location":"Bangalore"}'
```

**Example Response:**
```json
{
  "insertedId": "new_company_id"
}
```

#### GET /api/companies/[id]
Retrieve a single company by its ID.

**Path Parameters:**
- `id`: The company's ObjectId.

**Example Request:**
```bash
curl --location 'https://companies-next-js.vercel.app/api/companies/507f1f77bcf86cd799439011'
```

**Example Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Example Company",
  "location": "Hyderabad",
  // ... other fields
}
```

#### PUT /api/companies/[id]
Update an existing company by its ID.

**Path Parameters:**
- `id`: The company's ObjectId.

**Request Body:** Fields to update (e.g., partial updates).

**Example Request:**
```bash
curl --location --request PUT 'https://companies-next-js.vercel.app/api/companies/507f1f77bcf86cd799439011' \
--header 'Content-Type: application/json' \
--data '{"location":"New Location"}'
```

**Example Response:**
```json
{
  "modifiedCount": 1
}
```

#### DELETE /api/companies/[id]
Delete a company by its ID.

**Path Parameters:**
- `id`: The company's ObjectId.

**Example Request:**
```bash
curl --location --request DELETE 'https://companies-next-js.vercel.app/api/companies/507f1f77bcf86cd799439011'
```

**Example Response:**
```json
{
  "deletedCount": 1
}
```

#### PATCH /api/companies/[id]/add-benefit
Add a benefit to a company's benefits array.

**Path Parameters:**
- `id`: The company's ObjectId.

**Request Body:**
```json
{
  "benefit": "Health Insurance"
}
```

**Example Request:**
```bash
curl --location --request PATCH 'https://companies-next-js.vercel.app/api/companies/507f1f77bcf86cd799439011/add-benefit' \
--header 'Content-Type: application/json' \
--data '{"benefit":"Health Insurance"}'
```

**Example Response:**
```json
{
  "modifiedCount": 1
}
```

#### PATCH /api/companies/[id]/push-round
Add an interview round to a company's interviewRounds array.

**Path Parameters:**
- `id`: The company's ObjectId.

**Request Body:**
```json
{
  "round": "Technical Interview",
  "type": "Coding"
}
```

**Example Request:**
```bash
curl --location --request PATCH 'https://companies-next-js.vercel.app/api/companies/507f1f77bcf86cd799439011/push-round' \
--header 'Content-Type: application/json' \
--data '{"round":"Technical Interview","type":"Coding"}'
```

**Example Response:**
```json
{
  "modifiedCount": 1
}
```

#### POST /api/companies/bulk
Bulk insert multiple companies.

**Request Body:** Array of company objects.

**Example Request:**
```bash
curl --location 'https://companies-next-js.vercel.app/api/companies/bulk' \
--header 'Content-Type: application/json' \
--data '[{"name":"Company1","location":"Delhi"},{"name":"Company2","location":"Mumbai"}]'
```

**Example Response:**
```json
{
  "insertedCount": 2
}
```

#### GET /api/companies/count
Get the count of companies, optionally filtered by location.

**Query Parameters:**
- `location` (optional): Filter by location.

**Example Request:**
```bash
curl --location 'https://companies-next-js.vercel.app/api/companies/count?location=Hyderabad'
```

**Example Response:**
```json
{
  "total": 5
}
```

#### GET /api/companies/paginate
Return paginated results of companies.

**Query Parameters:**
- `page` (optional): Page number (default: 1).
- `limit` (optional): Number of companies per page (default: 10).

**Example Request:**
```bash
curl --location 'https://companies-next-js.vercel.app/api/companies/paginate?page=1&limit=10'
```

**Example Response:**
```json
[
  {
    "_id": "company_id",
    "name": "Example Company",
    // ... other fields
  }
]
```

#### GET /api/companies/search
Search companies by city, minimum base salary, or skill.

**Query Parameters:**
- `city` (optional): City name.
- `minBase` (optional): Minimum base salary (default: 0).
- `skill` (optional): Required skill.

**Example Request:**
```bash
curl --location 'https://companies-next-js.vercel.app/api/companies/search?city=Hyderabad&minBase=30&skill=JavaScript'
```

**Example Response:**
```json
[
  {
    "_id": "company_id",
    "name": "Example Company",
    // ... other fields
  }
]
```

#### GET /api/companies/text-search
Perform text-based search on company names or skills.

**Query Parameters:**
- `q` (optional): Search term for company name.
- `skill` (optional): Search term for skills.

**Example Request:**
```bash
curl --location 'https://companies-next-js.vercel.app/api/companies/text-search?q=Tesla&skill=Python'
```

**Example Response:**
```json
[
  {
    "_id": "company_id",
    "name": "Tesla",
    // ... other fields
  }
]
```

#### GET /api/mongodb
Check database connection status.

**Example Request:**
```bash
curl --location 'https://companies-next-js.vercel.app/api/mongodb'
```

**Example Response:**
```json
{
  "message": "Database connection successful"
}
```
