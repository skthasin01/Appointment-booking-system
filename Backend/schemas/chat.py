from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field
from schemas.doctor import DoctorResponse


class ChatRequest(BaseModel):
    message: str = Field(
        min_length=1,
        max_length=1000,
        description="The message to send to the AI model.",
    )
    session_id: int | None = Field(None, description="The session ID for the chat.")


class AIRecommendation(BaseModel):
    reply: str
    recommended_specialty: str | None = None
    doctor_ids: list[int] = []
    is_emergency: bool = False


class ChatMessageResponse(BaseModel):
    id: int
    role: str
    content: str
    recommended_specialty: str | None = None
    is_emergency: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class ChatSessionSummary(BaseModel):
    id: int
    title: str
    created_at: datetime
    last_message: str | None = None

    model_config = ConfigDict(from_attributes=True)


class ChatSessionDetail(BaseModel):
    id: int
    title: str
    created_at: datetime
    messages: list[ChatMessageResponse] = []

    model_config = ConfigDict(from_attributes=True)


class ChatResponse(BaseModel):
    session_id: int
    reply: str
    recommended_specialty: str | None = None
    is_emergency: bool = False
    recommended_doctors: list[DoctorResponse] = []
