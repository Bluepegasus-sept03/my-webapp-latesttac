from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import math

router = APIRouter(prefix="/trashrack", tags=["Trash Rack Design"])

class TrashrackRequest(BaseModel):
    flow_velocity: float
    bar_thickness: float
    bar_spacing: float
    shape_factor: float
    angle: float = 75.0

@router.post("/calculate")
def calculate_trashrack_headloss(request: TrashrackRequest):
    if request.flow_velocity <= 0 or request.bar_thickness <= 0 or request.bar_spacing <= 0:
        raise HTTPException(status_code=400, detail="Inputs must be positive values.")

    g = 9.81
    t_m = request.bar_thickness / 1000
    b_m = request.bar_spacing / 1000
    angle_rad = math.radians(request.angle)
    
    head_loss = request.shape_factor * math.pow((t_m / b_m), 4/3) * (request.flow_velocity**2 / (2 * g)) * math.sin(angle_rad)

    return {"head_loss_m": round(head_loss, 4)}