
from pydantic import BaseModel, ConfigDict, Field
from typing import Literal
from datetime import datetime
from uuid import UUID


# Allowed equipment statuses
EquipmentStatus = Literal[
    "AVAILABLE",
    "IN_USE",
    "MAINTENANCE",
    "EXPIRED"
]


# Schema for creating equipment
class EquipmentCreate(BaseModel):

    name: str = Field(
        min_length=1,
        max_length=150
    )

    type: str = Field(
        min_length=1,
        max_length=100
    )

    status: EquipmentStatus = "AVAILABLE"


# Schema for updating equipment
class EquipmentUpdate(BaseModel):

    name: str | None = Field(
        default=None,
        min_length=1,
        max_length=150
    )

    type: str | None = Field(
        default=None,
        min_length=1,
        max_length=100
    )

    status: EquipmentStatus | None = None


# Schema for returning equipment
class EquipmentResponse(BaseModel):

    id: UUID
    name: str
    type: str
    status: EquipmentStatus
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
