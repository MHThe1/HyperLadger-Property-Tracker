# Property Tracker Application

This application tracks property details using Hyperledger Fabric blockchain technology.

## Features

1. **Add New Properties**: Users can add new properties with the following details:
   - Property ID (unique identifier)
   - Address
   - City
   - Property Size
   - Owner Name
   - Property Type

2. **View All Properties**: Users can view all registered properties in the system.

3. **Search Properties**: Users can search properties by:
   - Unique Property ID
   - City name

4. **Update Property Information**: Users can update any property information.

## How to Run the Application

### Prerequisites
- Docker and Docker Compose installed
- Node.js (version 18 recommended)
- Hyperledger Fabric test network

### Steps to Run

1. **Start the Network and Deploy Chaincode**:
   ```bash
   cd fabcar
   ./startFabric.sh javascript
   ```

2. **Start the API Server**:
   ```bash
   cd api-server
   npm install
   node enrollAdmin.js
   node registerUser.js
   npm start
   ```

3. **Start the Frontend**:
   - Open `fabcar-client/index.html` in a web browser
   - Or use Live Server extension in VS Code

### API Endpoints

- `GET /get-property` - Get all properties or search by property ID
- `POST /create` - Create a new property
- `POST /update` - Update an existing property
- `GET /search-city?city=<city_name>` - Search properties by city

### Sample Data

The application comes with 10 sample properties pre-loaded in different cities:
- New York, Los Angeles, Chicago, Houston, Phoenix
- Philadelphia, San Antonio, San Diego, Dallas, San Jose

### Usage Examples

1. **Create a Property**:
   - Property ID: PROP100
   - Address: 123 New Street
   - City: Seattle
   - Property Size: 1800 sq ft
   - Owner Name: Jane Doe
   - Property Type: House

2. **Search by City**: Enter "New York" in the city search field

3. **Search by ID**: Enter "PROP0" in the ID search field

4. **Update Property**: Fill in the Property ID and the fields you want to update

## Technical Details

- **Chaincode**: Modified FabCar chaincode to handle property data
- **Backend**: Node.js Express server with Fabric SDK
- **Frontend**: HTML/CSS/JavaScript web interface
- **Database**: CouchDB for state storage
- **Network**: Hyperledger Fabric test network

## File Structure

```
fabcar/
├── chaincode-javascript/
│   ├── lib/fabcar.js          # Main chaincode logic
│   └── index.js               # Chaincode entry point
├── api-server/
│   ├── index.js               # Main API server
│   ├── createProperty.js      # Create property API
│   ├── updateProperty.js      # Update property API
│   ├── searchProperty.js      # Search property API
│   └── query.js               # Query operations
├── fabcar-client/
│   ├── index.html             # Frontend interface
│   └── styles.css             # Styling
└── startFabric.sh             # Network startup script
```
