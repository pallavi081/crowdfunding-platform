# Crowdfunding Platform - AI Agent Instructions

## Architecture Overview

**Stack**: Node.js/Express backend (ES modules), MongoDB database, client-side (client/ folder - currently empty).

**Current Structure**:
- `server/index.js` - Express server entry point, listens on port 5000
- `server/routes/projectRoutes.js` - API endpoints for project CRUD operations
- `server/models/Project.js` - Missing Mongoose schema (needs to be created)

**Data Flow**: Client → Express routes → Mongoose models → MongoDB

## Setup & Execution

### Prerequisites
- Node.js installed
- MongoDB running (URI in `.env` as `MONGO_URI`)
- `.env` file with configuration

### Commands
```bash
cd server
node index.js  # Starts server on port 5000
```

**Note**: Exit code 1 on last run indicates missing models or MongoDB connection issues. Check `.env` variables and ensure `server/models/Project.js` exists.

## Project Patterns & Conventions

### Routing Pattern
- Routes are modular (`server/routes/projectRoutes.js`)
- Routes use async/await with try-catch error handling
- Base route: `/api/projects`
  - `POST /api/projects/create` - Create project
  - `GET /api/projects` - Fetch all projects
- All responses return JSON with HTTP status codes

### Database Integration
- Mongoose for MongoDB operations
- Models imported from `server/models/` directory
- Async model operations (save, find) with proper error handling

### Middleware Stack (in `server/index.js`)
1. CORS enabled (allows cross-origin requests)
2. `express.json()` - JSON body parser
3. MongoDB connection on startup
4. Route mounting at `/api/projects`

## Critical Implementation Areas

### Missing Model Definition
The `Project.js` model must exist at `server/models/Project.js`. When creating:
- Use Mongoose Schema with appropriate project fields (title, description, fundingGoal, currentAmount, creator, status, etc.)
- Export as default: `export default mongoose.model('Project', projectSchema);`

### Environment Configuration
- Uses `dotenv` to load `.env` variables
- Critical: `MONGO_URI` must be set for database connection
- Server port is hardcoded as 5000 in `index.js`

## Development Conventions

- **Module System**: ES6 imports/exports (type: "module" in package.json)
- **Async Patterns**: All route handlers use `async (req, res) => { try/catch }`
- **Error Handling**: Errors caught in try-catch, responded with status 500 + error message
- **API Responses**: Standard JSON responses with appropriate HTTP status codes (201 for creation, 500 for errors)

## Next Steps for Agents

When extending this codebase:
1. Ensure `server/models/Project.js` exists with proper Mongoose schema
2. Add new routes following the pattern in `projectRoutes.js`
3. Test routes with `.env` properly configured
4. Client folder is empty - implement React/Vue frontend separately
5. Add test scripts to `package.json` (currently empty)
