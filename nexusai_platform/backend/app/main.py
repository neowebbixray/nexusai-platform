"""
NexusAI Platform - Main Application Entry Point
Enterprise Digital Marketing Agency Platform
"""

from fastapi import FastAPI
from app.routers import campaigns, analytics, clients
from app.middleware import auth_middleware, logging_middleware
from app.database import init_db

app = FastAPI(
    title="NexusAI Platform",
    description="Enterprise Digital Marketing Agency Platform",
    version="1.0.0"
)

# Include routers
app.include_router(campaigns.router, prefix="/api/v1/campaigns", tags=["campaigns"])
app.include_router(analytics.router, prefix="/api/v1/analytics", tags=["analytics"])
app.include_router(clients.router, prefix="/api/v1/clients", tags=["clients"])

# Add middleware
# app.middleware("http")(auth_middleware)
# app.middleware("http")(logging_middleware)

@app.on_event("startup")
async def startup_event():
    await init_db()

@app.get("/")
async def root():
    return {"message": "Welcome to NexusAI Platform"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "nexusai-platform"}