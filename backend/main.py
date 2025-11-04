"""
FastAPI backend for TinyTroupe Frontend
Provides REST API endpoints to interact with TinyTroupe functionality
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
import sys
import os
import json
from datetime import datetime

# Add parent directory to path to import tinytroupe
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from tinytroupe.agent import TinyPerson
from tinytroupe.environment import TinyWorld
from tinytroupe.factory import TinyPersonFactory
from tinytroupe.control import Simulation

app = FastAPI(title="TinyTroupe API", version="1.0.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage (in production, use a database)
agents_store: Dict[str, TinyPerson] = {}
worlds_store: Dict[str, TinyWorld] = {}
simulations_store: Dict[str, Dict[str, Any]] = {}

# Pydantic models for API
class PersonaCreate(BaseModel):
    name: str
    age: Optional[int] = None
    nationality: Optional[str] = None
    occupation: Optional[str] = None
    personality: Optional[str] = None
    interests: Optional[List[str]] = []
    routines: Optional[List[str]] = []
    skills: Optional[List[str]] = []
    relationships: Optional[Dict[str, str]] = {}

class InterviewRequest(BaseModel):
    agent_name: str
    questions: List[str]

class SurveyRequest(BaseModel):
    agent_names: List[str]
    questions: List[Dict[str, Any]]

class FocusGroupRequest(BaseModel):
    agent_names: List[str]
    topic: str
    duration: Optional[int] = 5

class WorldSimulationRequest(BaseModel):
    world_name: str
    agent_names: List[str]
    duration: Optional[int] = 10

class Message(BaseModel):
    agent_name: str
    content: str

# Helper functions
def persona_to_dict(agent: TinyPerson) -> Dict[str, Any]:
    """Convert TinyPerson to dictionary"""
    return {
        "name": agent.name,
        "age": getattr(agent, "_configuration", {}).get("age"),
        "nationality": getattr(agent, "_configuration", {}).get("nationality"),
        "occupation": getattr(agent, "_configuration", {}).get("occupation"),
        "personality": getattr(agent, "_configuration", {}).get("personality"),
        "interests": getattr(agent, "_configuration", {}).get("interests", []),
        "routines": getattr(agent, "_configuration", {}).get("routines", []),
        "skills": getattr(agent, "_configuration", {}).get("skills", []),
        "current_attention": agent.current_attention,
        "current_location": getattr(agent, "current_location", None),
        "current_emotions": getattr(agent, "current_emotions", None),
    }

# API Routes

@app.get("/")
def read_root():
    return {"message": "TinyTroupe API Server", "version": "1.0.0"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

# Persona Management
@app.post("/personas")
def create_persona(persona: PersonaCreate):
    """Create a new TinyPerson agent"""
    try:
        agent = TinyPerson(name=persona.name)

        # Define the agent with provided attributes
        config = {k: v for k, v in persona.dict().items() if v is not None and k != "name"}
        agent.define(**config)

        agents_store[persona.name] = agent

        return {
            "message": f"Agent '{persona.name}' created successfully",
            "agent": persona_to_dict(agent)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/personas")
def list_personas():
    """List all created personas"""
    return {
        "agents": [persona_to_dict(agent) for agent in agents_store.values()]
    }

@app.get("/personas/{name}")
def get_persona(name: str):
    """Get a specific persona by name"""
    if name not in agents_store:
        raise HTTPException(status_code=404, detail=f"Agent '{name}' not found")

    return persona_to_dict(agents_store[name])

@app.delete("/personas/{name}")
def delete_persona(name: str):
    """Delete a persona"""
    if name not in agents_store:
        raise HTTPException(status_code=404, detail=f"Agent '{name}' not found")

    del agents_store[name]
    return {"message": f"Agent '{name}' deleted successfully"}

# Interview Simulation
@app.post("/simulations/interview")
def run_interview(request: InterviewRequest):
    """Run an interview simulation with a single agent"""
    try:
        if request.agent_name not in agents_store:
            raise HTTPException(status_code=404, detail=f"Agent '{request.agent_name}' not found")

        agent = agents_store[request.agent_name]
        results = []

        for question in request.questions:
            agent.listen_and_act(question)
            response = agent.pop_latest_actions()

            results.append({
                "question": question,
                "response": response[0]["content"] if response else "No response"
            })

        simulation_id = f"interview_{request.agent_name}_{datetime.now().timestamp()}"
        simulations_store[simulation_id] = {
            "id": simulation_id,
            "type": "interview",
            "agent": request.agent_name,
            "results": results,
            "timestamp": datetime.now().isoformat()
        }

        return {
            "simulation_id": simulation_id,
            "results": results
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Survey Simulation
@app.post("/simulations/survey")
def run_survey(request: SurveyRequest):
    """Run a survey with multiple agents"""
    try:
        results = []

        for agent_name in request.agent_names:
            if agent_name not in agents_store:
                continue

            agent = agents_store[agent_name]
            agent_responses = []

            for question_data in request.questions:
                question = question_data.get("question", "")
                agent.listen_and_act(question)
                response = agent.pop_latest_actions()

                agent_responses.append({
                    "question": question,
                    "response": response[0]["content"] if response else "No response"
                })

            results.append({
                "agent": agent_name,
                "responses": agent_responses
            })

        simulation_id = f"survey_{datetime.now().timestamp()}"
        simulations_store[simulation_id] = {
            "id": simulation_id,
            "type": "survey",
            "agents": request.agent_names,
            "results": results,
            "timestamp": datetime.now().isoformat()
        }

        return {
            "simulation_id": simulation_id,
            "results": results
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Focus Group Simulation
@app.post("/simulations/focus-group")
def run_focus_group(request: FocusGroupRequest):
    """Run a focus group discussion simulation"""
    try:
        # Create a world for the focus group
        world = TinyWorld(name=f"FocusGroup_{datetime.now().timestamp()}")

        # Add agents to the world
        for agent_name in request.agent_names:
            if agent_name in agents_store:
                world.add_agent(agents_store[agent_name])

        # Broadcast the topic
        world.broadcast(f"Let's discuss: {request.topic}")

        # Run the simulation
        transcript = []
        for _ in range(request.duration):
            world.run(1)

            # Collect messages
            for agent_name in request.agent_names:
                if agent_name in agents_store:
                    agent = agents_store[agent_name]
                    actions = agent.pop_latest_actions()
                    for action in actions:
                        if action.get("type") == "TALK":
                            transcript.append({
                                "speaker": agent_name,
                                "content": action.get("content", ""),
                                "timestamp": datetime.now().isoformat()
                            })

        simulation_id = f"focus_group_{datetime.now().timestamp()}"
        simulations_store[simulation_id] = {
            "id": simulation_id,
            "type": "focus_group",
            "agents": request.agent_names,
            "topic": request.topic,
            "transcript": transcript,
            "timestamp": datetime.now().isoformat()
        }

        return {
            "simulation_id": simulation_id,
            "transcript": transcript
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Get simulation results
@app.get("/simulations/{simulation_id}")
def get_simulation(simulation_id: str):
    """Get simulation results by ID"""
    if simulation_id not in simulations_store:
        raise HTTPException(status_code=404, detail=f"Simulation '{simulation_id}' not found")

    return simulations_store[simulation_id]

@app.get("/simulations")
def list_simulations():
    """List all simulations"""
    return {
        "simulations": list(simulations_store.values())
    }

# Batch agent generation
@app.post("/personas/generate-batch")
def generate_batch_personas(context: str, count: int = 5):
    """Generate multiple personas using TinyPersonFactory"""
    try:
        factory = TinyPersonFactory(context)
        generated_agents = factory.generate_person_factories(count)

        created_agents = []
        for agent_config in generated_agents:
            name = agent_config.get("name", f"Generated_{len(agents_store)}")
            agent = TinyPerson(name=name)
            agent.define(**agent_config)
            agents_store[name] = agent
            created_agents.append(persona_to_dict(agent))

        return {
            "message": f"Generated {count} agents",
            "agents": created_agents
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
