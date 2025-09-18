from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import math

router = APIRouter(prefix="/settlingbasin", tags=["Settling Basin Design"])

class SettlingBasinRequest(BaseModel):
    flow_rate: float
    particle_diameter: float
    particle_density: float = 2650

@router.post("/calculate")
def calculate_settling_basin(request: SettlingBasinRequest):
    if request.flow_rate <= 0 or request.particle_diameter <= 0:
        raise HTTPException(status_code=400, detail="Flow Rate and Particle Diameter must be positive.")
    
    g, rho_w, mu = 9.81, 998.2, 0.001002
    d_m = request.particle_diameter / 1000
    settling_velocity = (g * (request.particle_density - rho_w) * (d_m ** 2)) / (18 * mu)
    
    if settling_velocity == 0:
        raise HTTPException(status_code=400, detail="Calculation resulted in zero settling velocity.")

    surface_area = request.flow_rate / settling_velocity
    width = math.sqrt(surface_area / 3)
    length = 3 * width

    return {
        "settling_velocity_m_s": round(settling_velocity, 5),
        "required_surface_area_m2": round(surface_area, 2),
        "suggested_width_m": round(width, 2),
        "suggested_length_m": round(length, 2),
    }