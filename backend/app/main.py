from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine
from app.models.equipment import Equipment
from app.routes.equipment import router as equipment_router
from fastapi import WebSocket, WebSocketDisconnect
from app.websocket.manager import manager

app = FastAPI(title="EyeROV Equipment Tracker")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

app.include_router(equipment_router)

@app.get("/")
def root():
    return {"message": "EyeROV Equipment Tracker API running"}


@app.get("/health")
def health():
    return {"status": "healthy"}

@app.websocket("/ws/equipment")
async def equipment_websocket(websocket: WebSocket):

    await manager.connect(websocket)

    try:
        while True:
            await websocket.receive_text()

    except WebSocketDisconnect:
        manager.disconnect(websocket)