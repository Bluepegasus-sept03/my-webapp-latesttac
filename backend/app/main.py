from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Import new items
from . import database, models
from .routers import weir, settlingbasin, trashrack, auth, project

# This line creates the database tables on startup
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(
    title="Hydropower Design API",
    description="API for calculating preliminary design parameters of hydropower components."
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"],
)


# Add the new authentication router
app.include_router(auth.router)
app.include_router(project.router)

# Keep the existing module routers
app.include_router(weir.router, prefix="/api")
app.include_router(settlingbasin.router, prefix="/api")
app.include_router(trashrack.router, prefix="/api")
@app.get("/")
def read_root():
    return {"message": "Welcome to the HydroPower Design API. Navigate to /docs for details."}