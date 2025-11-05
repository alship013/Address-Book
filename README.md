# Address Book App

A modern address book application built with React, TypeScript, Tailwind CSS, and Supabase.

## Features

- ✅ User authentication (Sign up / Sign in)
- ✅ Full CRUD operations for contacts
- ✅ Search and filter contacts
- ✅ Responsive design with Tailwind CSS
- ✅ TypeScript for type safety
- ✅ Supabase for database and authentication
- ✅ Easy customization with component-based architecture

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth)
- **Icons**: Heroicons
- **Styling**: Tailwind CSS with custom theme

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
cd address-book-app
npm install
```

### 2. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API and copy your Project URL and anon public key
3. Run the SQL script from `supabase-schema.sql` in your Supabase SQL editor
4. Create a `.env` file in the root directory:

```env
REACT_APP_SUPABASE_URL=your_supabase_url_here
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 3. Run the Application

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Database Schema

The app uses a single `contacts` table with the following fields:

```sql
- id (UUID, Primary Key)
- first_name (Text, Required)
- last_name (Text, Required)
- email (Text, Optional, Unique)
- phone (Text, Optional)
- company (Text, Optional)
- job_title (Text, Optional)
- address (Text, Optional)
- city (Text, Optional)
- state (Text, Optional)
- postal_code (Text, Optional)
- country (Text, Optional)
- birthday (Date, Optional)
- notes (Text, Optional)
- created_at (Timestamp, Auto)
- updated_at (Timestamp, Auto)
- user_id (UUID, Foreign Key to auth.users)
```

## Component Structure

```
src/
├── components/
│   ├── AddressBook.tsx    # Main address book component
│   └── Auth.tsx           # Authentication component
├── lib/
│   └── supabase.ts        # Supabase client configuration
├── types/
│   └── contact.ts         # TypeScript interfaces
└── App.tsx                # Main application component
```

## Customization

### UI Templates

The app is built with Tailwind CSS and can be easily customized:

- **Hero UI**: Already integrated with Heroicons
- **Chatsy UI**: Replace Tailwind classes with Chatsy UI components
- **Other templates**: Modify the CSS classes in components

### Adding New Features

1. Add new fields to the Contact interface in `src/types/contact.ts`
2. Update the Supabase schema accordingly
3. Modify the AddressBook component form fields
4. Update any search/filter logic as needed

## Security Features

- Row Level Security (RLS) enabled on contacts table
- Users can only access their own contacts
- Authentication handled by Supabase Auth
- Input validation on forms

## Available Scripts

- `npm start` - Run development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App (one-way operation)

## Deployment

### Building for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files.

### Deployment Options

1. **Netlify**: Drag and drop the `build` folder
2. **Vercel**: Connect your GitHub repository
3. **AWS S3 + CloudFront**: Upload `build` folder to S3
4. **Supabase**: Use Supabase hosting

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.