# In backend/app/routers/weir.py

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import math

router = APIRouter(prefix="/weir", tags=["Ogee Weir Design"])

# --- Pydantic Model for all User Inputs ---
class OgeeWeirRequest(BaseModel):
    crest_length: float # Gross length (L)
    head_over_crest: float # Design head (Hd or H)
    weir_height: float # Height of weir from riverbed (P)
    num_piers: int # Number of piers (N)
    pier_coeff: float # Pier contraction coefficient (Kp)
    abutment_coeff: float # Abutment contraction coefficient (Ka)

# --- Main Calculation Endpoint ---
@router.post("/calculate-ogee")
def calculate_ogee_weir(request: OgeeWeirRequest):
    # Input validation
    if any(val < 0 for val in [request.crest_length, request.head_over_crest, request.weir_height, request.num_piers]):
        raise HTTPException(status_code=400, detail="All numerical inputs must be non-negative.")

    L = request.crest_length
    H = request.head_over_crest
    P = request.weir_height
    N = request.num_piers
    Kp = request.pier_coeff
    Ka = request.abutment_coeff

    # 1. Calculate the Coefficient of Discharge (C)
    # This is a simplified empirical formula that approximates the charts in IS 6934
    # for a vertical upstream face. The value of C increases as P/H decreases.
    p_h_ratio = P / H if H > 0 else float('inf')
    
    # A simplified curve fit for the IS chart. C is around 2.2 for high weirs.
    # This value decreases slightly for lower weirs.
    if p_h_ratio > 1.33:
        discharge_coeff = 2.20
    else:
        # Simple linear interpolation for lower P/H ratios, based on standard charts
        discharge_coeff = 2.20 - 0.18 * (1.33 - p_h_ratio)
    
    if discharge_coeff < 1.9: discharge_coeff = 1.9 # Clamp to a reasonable minimum

    # 2. Calculate the Effective Length of the Crest (Le)
    effective_length = L - (2 * (N * Kp + Ka) * H)
    if effective_length < 0:
        effective_length = 0

    # 3. Calculate the Final Discharge (Q)
    # Using Q = C * Le * H^(3/2)
    discharge = discharge_coeff * effective_length * math.pow(H, 1.5)

    # 4. Generate the Ogee Profile Coordinates
    # Based on the formula X^1.85 = 2 * Hd^0.85 * Y
    profile_coords = []
    if H > 0:
        K = 2.0
        n = 1.85
        denominator = K * math.pow(H, n - 1)
        
        # Generate 11 points for the curve
        for i in range(11):
            x = (i / 10.0) * (2*H) # Calculate x for a reasonable downstream distance
            y = math.pow(x, n) / denominator
            profile_coords.append({"x": round(x, 2), "y": round(y, 3)})

    return {
        "discharge_m3_s": round(discharge, 3),
        "effective_length_m": round(effective_length, 2),
        "discharge_coeff_C": round(discharge_coeff, 3),
        "profile_coordinates": profile_coords
    }