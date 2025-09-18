
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from pydantic import BaseModel
from .. import models
from ..database import SessionLocal
from .auth import get_current_user


router = APIRouter(prefix="/projects", tags=["Projects"])

# Pydantic model for project creation
class ProjectCreate(BaseModel):
    name: str
    capacity: float
    location: str
    type: str

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/", response_model=dict)
def create_project(project: ProjectCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    db_project = models.Project(
        name=project.name,
        capacity=project.capacity,
        location=project.location,
        type=project.type,
        owner_id=current_user.id
    )
    db.add(db_project)
    db.commit()
    db.refresh(db_project)
    return {"id": db_project.id, "name": db_project.name, "capacity": db_project.capacity, "location": db_project.location, "type": db_project.type}

@router.get("/", response_model=List[dict])
def get_projects(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    projects = db.query(models.Project).filter(models.Project.owner_id == current_user.id).all()
    return [
        {"id": p.id, "name": p.name, "capacity": p.capacity, "location": p.location, "type": p.type}
        for p in projects
    ]
