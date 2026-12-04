import os

import models
from database import get_db
from dotenv import load_dotenv
from fastapi import APIRouter, Depends, HTTPException, status
from groq import Groq
from groq.types.chat import ChatCompletionMessageParam
from router.auth import get_current_user
from schemas.chat import (
    AIRecommendation,
    ChatRequest,
    ChatResponse,
    ChatSessionDetail,
    ChatSessionSummary,
)
from schemas.doctor import DoctorResponse
from sqlalchemy.orm import Session

load_dotenv()

router = APIRouter(
    prefix="/chat",
    tags=["AI Chat Assistant"],
)

GREETING_WORDS = {
    "hi",
    "hello",
    "hey",
    "salam",
    "assalamu alaikum",
    "good morning",
    "good afternoon",
    "good evening",
    "thanks",
    "thank you",
}

EMERGENCY_KEYWORDS = (
    "chest pain",
    "shortness of breath",
    "severe bleeding",
    "unconscious",
    "severe allergic reaction",
    "stroke symptoms",
    "heart attack symptoms",
    "severe burns",
    "severe head injury",
    "severe abdominal pain",
    "cannot breathe",
    "severe trauma",
    "severe injury",
    "severe infection",
    "severe asthma attack",
    "severe seizure",
    "severe poisoning",
    "severe dehydration",
    "severe hypothermia",
    "severe hyperthermia",
    "severe shock",
    "severe burns or scalds",
    "severe frostbite",
    "severe laceration",
    "severe fracture",
    "severe dislocation",
    "severe eye injury",
    "can't breathe",
    "can't move",
    "can't see",
    "can't hear",
    "can't speak",
    "can't swallow",
    "can't walk",
    "can't stand",
    "can't sit up",
    "can't lift",
    "can't grasp",
    "can't hold",
    "can't reach",
    "can't bend",
    "can't twist",
    "can't rotate",
    "can't flex",
    "can't extend",
    "can't abduct",
    "can't adduct",
    "can't pronate",
    "can't supinate",
    "difficulty breathing",
    "difficulty speaking",
    "difficulty swallowing",
    "difficulty moving",
    "difficulty seeing",
    "difficulty hearing",
    "difficulty walking",
    "difficulty standing",
    "difficulty sitting up",
    "difficulty lifting",
    "difficulty grasping",
    "difficulty holding",
    "difficulty reaching",
    "difficulty bending",
    "difficulty twisting",
    "difficulty rotating",
    "difficulty flexing",
    "difficulty extending",
    "difficulty abducting",
    "difficulty adducting",
    "difficulty pronating",
    "difficulty supinating",
)

SYMPTOM_TO_SPECIALTY = {
    "Neurology": (
        "headache",
        "migraine",
        "seizure",
        "dizziness",
        "numbness",
        "tingling",
        "weakness",
        "memory loss",
        "confusion",
        "tremor",
        "paralysis",
        "stroke",
        "epilepsy",
        "parkinson's disease",
        "alzheimer's disease",
    ),
    "Dermatology": (
        "rash",
        "acne",
        "eczema",
        "psoriasis",
        "skin infection",
        "skin cancer",
        "mole",
        "wart",
        "fungal infection",
        "hair loss",
        "nail disorder",
    ),
    "Cardiology": (
        "chest pain",
        "shortness of breath",
        "palpitations",
        "high blood pressure",
        "heart disease",
        "arrhythmia",
        "heart attack",
        "heart failure",
        "angina",
        "cardiomyopathy",
        "valvular heart disease",
    ),
    "Orthopedics": (
        "joint pain",
        "back pain",
        "fracture",
        "sprain",
        "dislocation",
        "arthritis",
        "osteoporosis",
        "tendonitis",
        "bursitis",
        "carpal tunnel syndrome",
    ),
    "Pediatrics": (
        "fever",
        "cough",
        "cold",
        "ear infection",
        "sore throat",
        "vomiting",
        "diarrhea",
        "rash",
        "asthma",
        "allergies",
        "growth and development issues",
    ),
    "Gynecology": (
        "menstrual irregularities",
        "pelvic pain",
        "infertility",
        "pregnancy complications",
        "menopause symptoms",
        "endometriosis",
        "polycystic ovary syndrome",
    ),
}


def fallback_recommendation(
    message: str, doctors: list[models.Doctor]
) -> AIRecommendation:
    text = message.lower().strip()

    if text.rstrip("!?., ") in GREETING_WORDS:
        return AIRecommendation(
            reply=(
                "Hello! I'm your clinic assistant. Tell me what symptoms or health concerns "
                "you're experiencing, and I'll help suggest the right specialist from our clinic."
            ),
            recommended_specialty=None,
            doctor_ids=[],
            is_emergency=False,
        )

    is_emergency = any(k in text for k in EMERGENCY_KEYWORDS)

    if is_emergency:
        return AIRecommendation(
            reply=(
                "Your symptoms may require urgent medical attention. Please call emergency services "
                "or visit the nearest emergency room immediately. (This is not medical advice.)"
            ),
            recommended_specialty=None,
            doctor_ids=[],
            is_emergency=True,
        )

    matched_specialty = None
    for specialty, keywords in SYMPTOM_TO_SPECIALTY.items():
        if any(word.lower() in text for word in keywords):
            matched_specialty = specialty
            break

    matched_ids = [
        d.id
        for d in doctors
        if matched_specialty
        and d.specialty
        and matched_specialty.lower() in d.specialty.lower()
    ]

    if matched_ids:
        return AIRecommendation(
            reply=(
                f"Based on your symptoms, a {matched_specialty} specialist would be a good fit. "
                "Here are our available doctors you can book with. (This is not medical advice.)"
            ),
            recommended_specialty=matched_specialty,
            doctor_ids=matched_ids,
            is_emergency=False,
        )

    return AIRecommendation(
        reply=(
            "Could you share a bit more detail about your symptoms (such as duration or area affected) "
            "so I can suggest the most suitable specialist from our clinic? (This is not medical advice.)"
        ),
        recommended_specialty=matched_specialty,
        doctor_ids=[],
        is_emergency=False,
    )


def get_groq_client() -> Groq | None:
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        return None
    return Groq(api_key=api_key)


@router.post(
    "/recommend-doctor",
    response_model=ChatResponse,
    summary="[Authenticated] AI Symptom Chat & Doctor Recommendation",
)
def recommend_doctor(
    data: ChatRequest,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    # 1. Load existing session or create a new one
    if data.session_id is not None:
        session = (
            db.query(models.ChatSession)
            .filter(
                models.ChatSession.id == data.session_id,
                models.ChatSession.user_id == current_user.id,
            )
            .first()
        )
        if not session:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Chat session not found",
            )
    else:
        title = data.message.strip()[:80]
        session = models.ChatSession(user_id=current_user.id, title=title)
        db.add(session)
        db.flush()

    # 2. Load last 6 messages for conversation context
    previous_messages = (
        db.query(models.ChatMessage)
        .filter(models.ChatMessage.session_id == session.id)
        .order_by(models.ChatMessage.created_at.desc())
        .limit(6)
        .all()
    )
    previous_messages.reverse()

    # 3. Load available doctors from DB
    doctors = db.query(models.Doctor).filter(models.Doctor.is_available.is_(True)).all()
    doctor_catalog = "\n".join(
        f"- ID: {d.id} | Name: {d.name} | Specialty: {d.specialty} | "
        f"Location: {d.location} | Fee: {d.consultation_fee} | "
        f"Experience: {d.experience_years} yrs | Rating: {d.rating} | Bio: {d.bio}"
        for d in doctors
    )

    system_prompt = f"""
You are a helpful medical triage and appointment assistant for a clinic.
Listen to the patient's symptoms, ask brief clarifying questions if needed,
and recommend the most suitable doctor(s) ONLY from the clinic's available doctor list below.

Rules:
1. NEVER diagnose conditions or prescribe medications. Include a brief reminder that this is not medical advice when discussing symptoms.
2. If the patient describes emergency symptoms (severe chest pain, difficulty breathing, stroke signs, heavy bleeding, unconsciousness), set "is_emergency": true and advise calling emergency services immediately.
3. Only return doctor_ids that exist in the list below. If no doctor matches the specialty, return "doctor_ids": [] and explain politely.
4. For greetings (like "hello", "hi") or general clinic questions, reply warmly and ask how you can help with symptoms or finding a doctor, with "recommended_specialty": null and "doctor_ids": []. Politely redirect off-topic questions back to clinic assistance.
5. You MUST respond ONLY with a valid JSON object matching this exact schema:
{{
  "reply": "your helpful response string",
  "recommended_specialty": "Neurology or null",
  "doctor_ids": [1, 2],
  "is_emergency": false
}}

Available Clinic Doctors:
{doctor_catalog or "No doctors currently available."}
"""

    messages: list[ChatCompletionMessageParam] = [
        {"role": "system", "content": system_prompt}
    ]
    for msg in previous_messages:
        if msg.role == "assistant":
            messages.append({"role": "assistant", "content": msg.content})
        else:
            messages.append({"role": "user", "content": msg.content})
    messages.append({"role": "user", "content": data.message.strip()})

    # 4. Call Groq (with automatic local fallback if API key is missing or rate-limited)
    client = get_groq_client()
    model_name = os.getenv("GROQ_MODEL", "openai/gpt-oss-20b")

    if client:
        try:
            completion = client.chat.completions.create(
                model=model_name,
                messages=messages,
                response_format={"type": "json_object"},
                temperature=0.3,
            )
            raw_content = completion.choices[0].message.content or "{}"
            ai_result = AIRecommendation.model_validate_json(raw_content)
        except Exception:
            ai_result = fallback_recommendation(data.message, doctors)
    else:
        ai_result = fallback_recommendation(data.message, doctors)

    # 5. Save user message and assistant reply to DB
    user_msg = models.ChatMessage(
        session_id=session.id,
        role="user",
        content=data.message.strip(),
    )
    assistant_msg = models.ChatMessage(
        session_id=session.id,
        role="assistant",
        content=ai_result.reply,
        recommended_specialty=ai_result.recommended_specialty,
        is_emergency=ai_result.is_emergency,
    )
    db.add(user_msg)
    db.add(assistant_msg)
    db.commit()

    # 6. Fetch matched doctors from DB
    recommended_doctors: list[models.Doctor] = []
    if ai_result.doctor_ids:
        recommended_doctors = (
            db.query(models.Doctor)
            .filter(
                models.Doctor.id.in_(ai_result.doctor_ids),
                models.Doctor.is_available.is_(True),
            )
            .all()
        )
    elif ai_result.recommended_specialty:
        recommended_doctors = (
            db.query(models.Doctor)
            .filter(
                models.Doctor.specialty.ilike(f"%{ai_result.recommended_specialty}%"),
                models.Doctor.is_available.is_(True),
            )
            .all()
        )

    return ChatResponse(
        session_id=session.id,
        reply=ai_result.reply,
        recommended_specialty=ai_result.recommended_specialty,
        is_emergency=ai_result.is_emergency,
        recommended_doctors=[
            DoctorResponse.model_validate(d) for d in recommended_doctors
        ],
    )


@router.get(
    "/sessions",
    response_model=list[ChatSessionSummary],
    summary="[Authenticated] List My Chat Sessions",
)
def list_chat_sessions(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    return (
        db.query(models.ChatSession)
        .filter(models.ChatSession.user_id == current_user.id)
        .order_by(models.ChatSession.created_at.desc())
        .all()
    )


@router.get(
    "/sessions/{session_id}",
    response_model=ChatSessionDetail,
    summary="[Authenticated] Get Chat Session History",
)
def get_chat_session(
    session_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    session = (
        db.query(models.ChatSession)
        .filter(
            models.ChatSession.id == session_id,
            models.ChatSession.user_id == current_user.id,
        )
        .first()
    )
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Chat session not found"
        )
    return session


@router.delete(
    "/sessions/{session_id}",
    summary="[Authenticated] Delete Chat Session",
)
def delete_chat_session(
    session_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    session = (
        db.query(models.ChatSession)
        .filter(
            models.ChatSession.id == session_id,
            models.ChatSession.user_id == current_user.id,
        )
        .first()
    )
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Chat session not found"
        )

    db.delete(session)
    db.commit()
    return {"message": "Chat session deleted"}
