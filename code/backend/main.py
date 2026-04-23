from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime

app = FastAPI(title="MindGraph API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class MentalHealthMetric(BaseModel):
    id: int
    name: str
    value: float
    trend: str
    history: List[float]
    last_updated: str

class Milestone(BaseModel):
    id: int
    title: str
    completed: bool
    date: Optional[str]
    target_value: float

class Insight(BaseModel):
    type: str
    message: str
    confidence: float
    recommendation: str

@app.get("/")
async def root():
    return {"message": "MindGraph API - Mental Health Progress Mapper", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.get("/api/metrics", response_model=List[MentalHealthMetric])
async def get_metrics():
    metrics = [
        {"id": 1, "name": "Mood Stability", "value": 75, "trend": "up", "history": [65, 70, 72, 75, 78], "last_updated": datetime.now().isoformat()},
        {"id": 2, "name": "Sleep Quality", "value": 68, "trend": "up", "history": [60, 62, 65, 68, 70], "last_updated": datetime.now().isoformat()},
        {"id": 3, "name": "Stress Level", "value": 42, "trend": "down", "history": [55, 50, 48, 45, 42], "last_updated": datetime.now().isoformat()},
        {"id": 4, "name": "Focus Score", "value": 82, "trend": "up", "history": [70, 75, 78, 80, 82], "last_updated": datetime.now().isoformat()},
    ]
    return metrics

@app.get("/api/metrics/{metric_id}", response_model=MentalHealthMetric)
async def get_metric(metric_id: int):
    metrics = await get_metrics()
    for metric in metrics:
        if metric["id"] == metric_id:
            return metric
    raise HTTPException(status_code=404, detail="Metric not found")

@app.get("/api/milestones", response_model=List[Milestone])
async def get_milestones():
    milestones = [
        {"id": 1, "title": "30-Day Streak", "completed": True, "date": "2024-01-10", "target_value": 30},
        {"id": 2, "title": "Mood Target", "completed": True, "date": "2024-01-12", "target_value": 75},
        {"id": 3, "title": "Sleep Goal", "completed": False, "date": None, "target_value": 80},
        {"id": 4, "title": "Focus Mastery", "completed": False, "date": None, "target_value": 85},
    ]
    return milestones

@app.post("/api/milestones/{milestone_id}/complete")
async def complete_milestone(milestone_id: int):
    return {
        "message": "Milestone completed",
        "milestone_id": milestone_id,
        "completed_at": datetime.now().isoformat()
    }

@app.get("/api/insights", response_model=List[Insight])
async def get_insights():
    insights = [
        {
            "type": "pattern",
            "message": "Your mood improves with consistent sleep",
            "confidence": 0.85,
            "recommendation": "Maintain sleep schedule for continued improvement"
        },
        {
            "type": "warning",
            "message": "Stress levels increase on weekdays",
            "confidence": 0.72,
            "recommendation": "Consider adding mindfulness breaks during work hours"
        },
        {
            "type": "achievement",
            "message": "Focus score has improved 15% this month",
            "confidence": 0.90,
            "recommendation": "Continue current productivity strategies"
        }
    ]
    return insights

@app.get("/api/analytics")
async def get_analytics():
    return {
        "overall_score": 68,
        "trend": "improving",
        "active_days": 45,
        "streak_days": 12,
        "metrics_count": 4,
        "milestones_completed": 2,
        "total_milestones": 4
    }

@app.post("/api/metrics/{metric_id}/log")
async def log_metric_value(metric_id: int, value: float):
    return {
        "message": "Metric value logged",
        "metric_id": metric_id,
        "value": value,
        "logged_at": datetime.now().isoformat()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
