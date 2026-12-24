
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from fastapi.encoders import jsonable_encoder
from app.websocket.manager import manager

from app.database import get_db
from app.models.equipment import Equipment
from app.schemas.equipment import (
    EquipmentCreate,
    EquipmentUpdate,
    EquipmentResponse
)

router = APIRouter(
    prefix="/api/equipment",
    tags=["Equipment"]
)


# CREATE EQUIPMENT
@router.post(
    "/",
    response_model=EquipmentResponse,
    status_code=status.HTTP_201_CREATED
)
async def create_equipment(
    equipment_data: EquipmentCreate,
    db: Session = Depends(get_db)
):
    equipment = Equipment(**equipment_data.model_dump())

    db.add(equipment)
    db.commit()
    db.refresh(equipment)

    await manager.broadcast({
        "event": "equipment.created",
        "data": jsonable_encoder(equipment)
    })

    return equipment


# GET ALL EQUIPMENT
@router.get(
    "/",
    response_model=list[EquipmentResponse]
)
def get_all_equipment(db: Session = Depends(get_db)):

    equipment = (
        db.query(Equipment)
        .order_by(Equipment.created_at.desc())
        .all()
    )

    return equipment


# GET EQUIPMENT BY ID
@router.get(
    "/{equipment_id}",
    response_model=EquipmentResponse
)
def get_equipment(
    equipment_id: UUID,
    db: Session = Depends(get_db)
):

    equipment = (
        db.query(Equipment)
        .filter(Equipment.id == equipment_id)
        .first()
    )

    if not equipment:
        raise HTTPException(
            status_code=404,
            detail="Equipment not found"
        )

    return equipment


# UPDATE EQUIPMENT
@router.patch(
    "/{equipment_id}",
    response_model=EquipmentResponse
)
async def update_equipment(
    equipment_id: UUID,
    equipment_data: EquipmentUpdate,
    db: Session = Depends(get_db)
):

    equipment = (
        db.query(Equipment)
        .filter(Equipment.id == equipment_id)
        .first()
    )

    if not equipment:
        raise HTTPException(
            status_code=404,
            detail="Equipment not found"
        )

    update_data = equipment_data.model_dump(
        exclude_unset=True,
        exclude_none=True
    )

    for key, value in update_data.items():
        setattr(equipment, key, value)

    db.commit()
    db.refresh(equipment)

    await manager.broadcast({
        "event": "equipment.updated",
        "data": jsonable_encoder(equipment)
    })

    return equipment


# DELETE EQUIPMENT
@router.delete(
    "/{equipment_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
async def delete_equipment(
    equipment_id: UUID,
    db: Session = Depends(get_db)
):

    equipment = (
        db.query(Equipment)
        .filter(Equipment.id == equipment_id)
        .first()
    )

    if not equipment:
        raise HTTPException(
            status_code=404,
            detail="Equipment not found"
        )
    
    equipment_id_str = str(equipment.id)

    db.delete(equipment)
    db.commit()

    await manager.broadcast({
        "event": "equipment.deleted",
        "data": {
            "id": equipment_id_str
        }
    })


    return None
