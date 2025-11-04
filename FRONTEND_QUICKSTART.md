# TinyTroupe Frontend - Quick Start Guide

Get up and running with the TinyTroupe business insights platform in minutes!

## 🚀 Quick Setup

### Step 1: Install Dependencies

```bash
# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
pip install -r requirements.txt
```

### Step 2: Configure Environment

```bash
# Set up frontend environment
cd frontend
cp .env.example .env

# Configure TinyTroupe (if not already done)
# Make sure your OpenAI API key is configured in TinyTroupe's config
```

### Step 3: Start the Servers

**Terminal 1 - Backend API:**
```bash
cd backend
python main.py
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Step 4: Open the Application

Navigate to **http://localhost:3000** in your browser!

## 📋 First Steps

### 1. Create Your First Persona

1. Click **Personas** in the navigation
2. Click **Create Persona**
3. Fill in:
   - Name: "Sarah Johnson"
   - Age: 32
   - Occupation: "Marketing Manager"
   - Personality: "Creative, data-driven, and collaborative"
   - Interests: "Digital marketing, analytics, design"
4. Click **Create Persona**

### 2. Run Your First Interview

1. Go to **Simulations > Interview**
2. Select "Sarah Johnson"
3. Add questions:
   - "What do you think about social media advertising?"
   - "How do you measure marketing success?"
   - "What tools do you use daily?"
4. Click **Run Interview**
5. Read Sarah's responses!

### 3. Try Batch Generation

1. Go to **Personas**
2. Click **Generate Batch**
3. Enter context: "Software developers who use mobile apps"
4. Set count: 5
5. Click **Generate Personas**
6. Watch as 5 diverse personas are created!

### 4. Run a Focus Group

1. Go to **Simulations > Focus Group**
2. Select 3-4 of your generated personas
3. Topic: "What features do you want in a mobile app?"
4. Duration: 5 turns
5. Click **Start Focus Group**
6. Read the group discussion!

## 🎯 Use Cases

### Market Research
- Create personas matching your target audience
- Survey them about product ideas
- Analyze response patterns

### Product Testing
- Generate diverse user personas
- Conduct interviews about features
- Run focus groups for feedback

### User Experience Research
- Simulate user interviews
- Test messaging and copy
- Validate design decisions

### Business Strategy
- Interview personas about market trends
- Survey customer segments
- Test business ideas

## 🛠 Troubleshooting

### Backend won't start
- **Issue**: Port 8000 already in use
- **Solution**: Kill the process using port 8000 or change the port in `backend/main.py`

### Frontend can't connect to backend
- **Issue**: API connection failed
- **Solution**:
  1. Verify backend is running on http://localhost:8000
  2. Check `.env` file has correct `NEXT_PUBLIC_API_URL`
  3. Look at browser console for errors

### Simulations return empty responses
- **Issue**: TinyTroupe not configured
- **Solution**:
  1. Ensure OpenAI API key is set in TinyTroupe config
  2. Check backend logs for errors
  3. Verify personas are created successfully

### Generate Batch not working
- **Issue**: Factory generation failing
- **Solution**: This feature requires the TinyPersonFactory class. Verify your TinyTroupe installation is up to date.

## 📚 Next Steps

- Read the full [Frontend README](frontend/README.md)
- Explore TinyTroupe documentation for advanced features
- Check out the [Architecture Documentation](TINYTROUPE_ARCHITECTURE.md)
- Review [Examples and Patterns](TINYTROUPE_EXAMPLES_AND_PATTERNS.md)

## 🎨 Features at a Glance

| Feature | Description | Use Case |
|---------|-------------|----------|
| **Persona Management** | Create detailed AI personas | Build your target audience |
| **Interviews** | 1-on-1 Q&A sessions | Deep user insights |
| **Surveys** | Multi-persona data collection | Quantitative research |
| **Focus Groups** | Group discussions | Qualitative feedback |
| **Batch Generation** | Auto-create multiple personas | Quick setup |
| **Dashboard** | Analytics and insights | Track progress |

## 💡 Pro Tips

1. **Be Specific**: The more detailed your persona definitions, the better the responses
2. **Mix Personas**: Create diverse personas to get varied perspectives
3. **Use Context**: When generating batches, provide detailed context for better results
4. **Save Results**: Copy simulation results for your analysis (export features coming soon!)
5. **Iterate**: Run multiple simulations to explore different angles

## 🤝 Getting Help

- Check the README files in `frontend/` and `backend/`
- Review TinyTroupe core documentation
- Look at example simulations in the codebase
- Check API logs for detailed error messages

## 🎉 You're Ready!

You now have a powerful tool for gathering AI-driven business insights. Start creating personas and running simulations!

**Happy simulating! 🚀**
