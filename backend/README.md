# TinyTroupe Backend API

FastAPI-based REST API that wraps TinyTroupe functionality for the web frontend.

## Overview

This backend provides HTTP endpoints to interact with TinyTroupe's core features:
- Creating and managing TinyPerson agents (personas)
- Running simulations (interviews, surveys, focus groups)
- Batch persona generation
- Retrieving simulation results

## API Documentation

### Base URL
```
http://localhost:8000
```

### Endpoints

#### Health Check
```
GET /health
```
Returns API health status.

#### Persona Management

**Create Persona**
```
POST /personas
Content-Type: application/json

{
  "name": "John Doe",
  "age": 30,
  "occupation": "Software Engineer",
  "personality": "Analytical and creative",
  "interests": ["coding", "music", "hiking"],
  "routines": ["morning coffee", "evening walk"],
  "skills": ["Python", "JavaScript"]
}
```

**List Personas**
```
GET /personas
```

**Get Persona**
```
GET /personas/{name}
```

**Delete Persona**
```
DELETE /personas/{name}
```

**Generate Batch**
```
POST /personas/generate-batch?context={context}&count={count}
```

#### Simulations

**Run Interview**
```
POST /simulations/interview
Content-Type: application/json

{
  "agent_name": "John Doe",
  "questions": [
    "What is your favorite programming language?",
    "How do you approach problem solving?"
  ]
}
```

**Run Survey**
```
POST /simulations/survey
Content-Type: application/json

{
  "agent_names": ["John Doe", "Jane Smith"],
  "questions": [
    {"question": "What is your experience level?"},
    {"question": "What tools do you use?"}
  ]
}
```

**Run Focus Group**
```
POST /simulations/focus-group
Content-Type: application/json

{
  "agent_names": ["John Doe", "Jane Smith", "Bob Wilson"],
  "topic": "Discussion about remote work",
  "duration": 5
}
```

**List Simulations**
```
GET /simulations
```

**Get Simulation**
```
GET /simulations/{simulation_id}
```

## Running the Server

### Development
```bash
python main.py
```

The server will start on `http://localhost:8000`

### Production

Use a production ASGI server like gunicorn:

```bash
pip install gunicorn
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

## Configuration

### CORS

By default, CORS is configured to allow requests from `http://localhost:3000`.

To modify, edit `main.py`:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://yourdomain.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### TinyTroupe Configuration

The backend uses TinyTroupe's standard configuration. Ensure:
- OpenAI API key is configured
- Model settings are appropriate
- Any other TinyTroupe configs are set

## Architecture

### In-Memory Storage

The current implementation uses in-memory dictionaries to store:
- `agents_store`: TinyPerson instances
- `worlds_store`: TinyWorld instances
- `simulations_store`: Simulation results

**Note**: For production, replace with a proper database (PostgreSQL, MongoDB, etc.)

### Data Models

Pydantic models define the API schema:
- `PersonaCreate`: Persona creation payload
- `InterviewRequest`: Interview configuration
- `SurveyRequest`: Survey configuration
- `FocusGroupRequest`: Focus group configuration
- `Message`: Chat message format

## Error Handling

All endpoints return appropriate HTTP status codes:
- `200`: Success
- `404`: Resource not found
- `500`: Internal server error

Error responses include a `detail` field with the error message.

## Testing

### Manual Testing

Use curl or a tool like Postman:

```bash
# Health check
curl http://localhost:8000/health

# Create persona
curl -X POST http://localhost:8000/personas \
  -H "Content-Type: application/json" \
  -d '{"name": "Test User", "occupation": "Tester"}'

# List personas
curl http://localhost:8000/personas
```

### Interactive API Docs

FastAPI provides automatic interactive documentation:

- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Development

### Adding New Endpoints

1. Define Pydantic models for request/response
2. Add endpoint function with appropriate decorators
3. Implement TinyTroupe logic
4. Handle errors appropriately
5. Update this README

### Code Structure

```python
# Imports
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

# App initialization
app = FastAPI()

# Middleware (CORS, etc.)
app.add_middleware(...)

# Data stores
agents_store = {}

# Pydantic models
class PersonaCreate(BaseModel):
    ...

# Helper functions
def persona_to_dict(agent):
    ...

# API routes
@app.post("/personas")
def create_persona(...):
    ...
```

## Dependencies

- `fastapi`: Web framework
- `uvicorn`: ASGI server
- `pydantic`: Data validation
- `python-multipart`: Form data support

Plus TinyTroupe and its dependencies.

## Limitations

Current limitations to be aware of:
1. **In-memory storage**: Data lost on restart
2. **No authentication**: All endpoints are public
3. **Single process**: No horizontal scaling
4. **Synchronous**: Long simulations block the request

## Future Improvements

- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] Authentication and authorization
- [ ] WebSocket support for real-time updates
- [ ] Background task processing with Celery
- [ ] Rate limiting
- [ ] Request logging and monitoring
- [ ] API versioning
- [ ] Caching layer
- [ ] Export functionality (PDF, CSV)
- [ ] Simulation templates

## Security Considerations

For production deployment:

1. **Enable authentication**: Add JWT or OAuth2
2. **Use HTTPS**: Configure TLS certificates
3. **Validate inputs**: Add additional validation
4. **Rate limiting**: Prevent abuse
5. **Secrets management**: Use environment variables for sensitive data
6. **CORS restrictions**: Limit allowed origins
7. **Audit logging**: Track all operations

## Monitoring

Consider adding:
- Application performance monitoring (APM)
- Error tracking (Sentry)
- Health checks and readiness probes
- Metrics collection (Prometheus)
- Log aggregation (ELK stack)

## License

Part of TinyTroupe. See main repository for license information.
