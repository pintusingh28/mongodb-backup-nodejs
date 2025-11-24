# MongoDB Backup Node

A lightweight, efficient Node.js utility to backup MongoDB databases. It streams collections to JSON files, making it suitable for large datasets without consuming excessive memory.

## Features

- **Stream Processing**: Uses MongoDB cursors to stream documents one by one, keeping memory usage low even for large collections.
- **JSON Output**: Saves each collection as a standard JSON array file.
- **TypeScript**: Built with TypeScript for type safety and modern features.
- **Environment Support**: Easily configurable via environment variables.

## Prerequisites

- Node.js (v20+ recommended)
- npm, pnpm, or yarn

## Installation

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd mongodb-backup-node
   ```

2. **Install dependencies:**

   ```bash
   npm install
   # or
   pnpm install
   ```

## Configuration

1. Create a `.env.local` file in the root directory.
2. Add your MongoDB connection details:

   ```env
   MONGODB_URI="mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority"
   MONGODB_DB="your_database_name"
   ```

## Usage

### Development

Run the backup script in development mode (using `tsx` with watch mode):

```bash
npm run dev
# or
pnpm dev
```

This will start the backup process and watch for file changes.

### Production

To run in a production environment, build the project and run the compiled JavaScript:

1. **Build the project:**

   ```bash
   npm run build
   or
   pnpm run build
   ```

2. **Start the backup:**

   ```bash
   npm start
   or
   pnpm start
   ```

## Output

Backups are generated in the `backups/` directory in the project root.
The structure will be:

```text
backups/
└── <database_name>/
    ├── collection1.json
    ├── collection2.json
    └── ...
```

## License

ISC
