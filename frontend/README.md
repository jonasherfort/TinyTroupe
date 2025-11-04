# TinyTroupe Frontend

A modern Next.js frontend for TinyTroupe that enables domain experts to run AI-powered simulations for business insights.

## Features

- **Persona Management**: Create and manage AI personas with detailed characteristics
- **Interview Simulations**: Conduct one-on-one interviews with personas
- **Survey Tools**: Collect responses from multiple personas simultaneously
- **Focus Groups**: Facilitate group discussions and observe emergent conversations
- **Dashboard**: View insights and analytics from your simulations

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Icons**: Heroicons
- **HTTP Client**: Axios
- **Backend**: FastAPI (Python)

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- Python 3.9+
- TinyTroupe backend installed

### Installation

1. **Install frontend dependencies:**

```bash
cd frontend
npm install
```

2. **Set up environment variables:**

```bash
cp .env.example .env
```

Edit `.env` if needed to point to your backend API.

3. **Install and set up the backend:**

```bash
cd ../backend
pip install -r requirements.txt
```

Make sure TinyTroupe is properly configured with your OpenAI API key or other LLM provider.

### Running the Application

1. **Start the backend API server:**

```bash
cd backend
python main.py
```

The API will run on `http://localhost:8000`

2. **Start the Next.js development server:**

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:3000`

3. **Open your browser** and navigate to `http://localhost:3000`

## Project Structure

```
frontend/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── page.tsx      # Home page
│   │   ├── layout.tsx    # Root layout
│   │   ├── personas/     # Persona management
│   │   ├── simulations/  # Simulation pages
│   │   │   ├── interview/
│   │   │   ├── survey/
│   │   │   └── focus-group/
│   │   └── dashboard/    # Analytics dashboard
│   ├── components/       # React components
│   │   ├── Navigation.tsx
│   │   ├── PersonaCard.tsx
│   │   ├── CreatePersonaModal.tsx
│   │   └── GeneratePersonasModal.tsx
│   ├── lib/              # Utilities
│   │   └── api.ts        # API client
│   └── types/            # TypeScript types
│       └── index.ts
├── public/               # Static assets
└── package.json

backend/
├── main.py               # FastAPI application
└── requirements.txt      # Python dependencies
```

## Usage Guide

### Creating Personas

1. Navigate to **Personas** page
2. Click **Create Persona** button
3. Fill in persona details:
   - Name (required)
   - Age, nationality, occupation
   - Personality description
   - Interests, routines, skills
4. Click **Create Persona**

**Batch Generation**: Use the **Generate Batch** button to create multiple personas at once based on a context description.

### Running an Interview

1. Go to **Simulations > Interview**
2. Select a persona from the dropdown
3. Add your interview questions
4. Click **Run Interview**
5. View responses in real-time

### Creating a Survey

1. Go to **Simulations > Survey**
2. Select multiple personas to survey
3. Add survey questions
4. Click **Run Survey**
5. Compare responses across personas

### Facilitating a Focus Group

1. Go to **Simulations > Focus Group**
2. Select 2 or more participants
3. Enter a discussion topic
4. Set duration (number of conversation turns)
5. Click **Start Focus Group**
6. Read the transcript of the discussion

### Viewing Analytics

Visit the **Dashboard** to see:
- Total personas and simulations
- Recent activity
- Simulation type breakdown

## API Endpoints

The backend provides the following REST API endpoints:

### Personas
- `POST /personas` - Create a new persona
- `GET /personas` - List all personas
- `GET /personas/{name}` - Get persona details
- `DELETE /personas/{name}` - Delete a persona
- `POST /personas/generate-batch` - Generate multiple personas

### Simulations
- `POST /simulations/interview` - Run an interview
- `POST /simulations/survey` - Run a survey
- `POST /simulations/focus-group` - Run a focus group
- `GET /simulations` - List all simulations
- `GET /simulations/{id}` - Get simulation results

## Configuration

### Environment Variables

- `NEXT_PUBLIC_API_URL`: Backend API URL (default: `http://localhost:8000`)

### Backend Configuration

The backend uses TinyTroupe's configuration system. Make sure to configure:
- OpenAI API key or other LLM provider
- Model settings
- Other TinyTroupe configurations

See TinyTroupe documentation for details.

## Building for Production

```bash
# Frontend
cd frontend
npm run build
npm start

# Backend
cd backend
# Use a production ASGI server like gunicorn
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker
```

## Troubleshooting

### Backend connection issues
- Ensure the backend is running on port 8000
- Check CORS settings in `backend/main.py`
- Verify `NEXT_PUBLIC_API_URL` in `.env`

### Simulation errors
- Verify TinyTroupe is properly configured
- Check that OpenAI API key is set
- Look at backend logs for detailed errors

### No personas showing up
- Create personas first using the Personas page
- Check browser console for API errors
- Verify backend is running

## Development

### Adding New Features

1. Add API endpoints in `backend/main.py`
2. Update API client in `frontend/src/lib/api.ts`
3. Create UI components in `frontend/src/components/`
4. Add pages in `frontend/src/app/`

### Code Style

- Use TypeScript for type safety
- Follow React best practices
- Use Tailwind CSS for styling
- Keep components modular and reusable

## License

This project is part of TinyTroupe. See the main TinyTroupe repository for license information.

## Support

For issues and questions:
- Check TinyTroupe documentation
- Open an issue on GitHub
- Review API logs for debugging

## Roadmap

Future enhancements:
- [ ] Export simulation results to PDF/CSV
- [ ] Advanced analytics and visualization
- [ ] Persona templates library
- [ ] Real-time simulation progress
- [ ] Collaboration features
- [ ] Integration with data analysis tools
- [ ] Custom simulation types
- [ ] A/B testing capabilities
