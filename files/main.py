from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import numpy as np
import cv2
import json
import urllib.request
from pathlib import Path

app = FastAPI(title="FaceID API", version="3.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Model paths ───────────────────────────────────────────────────────────────
MODELS_DIR = Path("models")
MODELS_DIR.mkdir(exist_ok=True)

DETECTOR_MODEL   = MODELS_DIR / "face_detection_yunet_2023mar.onnx"
RECOGNIZER_MODEL = MODELS_DIR / "face_recognition_sface_2021dec.onnx"

DETECTOR_URL   = "https://github.com/opencv/opencv_zoo/raw/main/models/face_detection_yunet/face_detection_yunet_2023mar.onnx"
RECOGNIZER_URL = "https://github.com/opencv/opencv_zoo/raw/main/models/face_recognition_sface/face_recognition_sface_2021dec.onnx"

# ── Download models if missing ────────────────────────────────────────────────
def download_model(url: str, path: Path):
    if not path.exists():
        print(f"Downloading {path.name} ...")
        urllib.request.urlretrieve(url, path)
        print(f"  done: {path.name}")

download_model(DETECTOR_URL, DETECTOR_MODEL)
download_model(RECOGNIZER_URL, RECOGNIZER_MODEL)

# ── Load models ───────────────────────────────────────────────────────────────
detector   = cv2.FaceDetectorYN.create(str(DETECTOR_MODEL), "", (320, 320), 0.6, 0.3, 5000)
recognizer = cv2.FaceRecognizerSF.create(str(RECOGNIZER_MODEL), "")

# ── Storage ───────────────────────────────────────────────────────────────────
STORAGE_FILE = Path("faces.json")

def load_faces() -> dict:
    if STORAGE_FILE.exists():
        with open(STORAGE_FILE) as f:
            data = json.load(f)
        return {k: np.array(v, dtype=np.float32) for k, v in data.items()}
    return {}

def save_faces(faces: dict):
    with open(STORAGE_FILE, "w") as f:
        json.dump({k: v.tolist() for k, v in faces.items()}, f)

stored_faces: dict = load_faces()

# ── Helpers ───────────────────────────────────────────────────────────────────
def decode_image(image_bytes: bytes) -> np.ndarray:
    nparr = np.frombuffer(image_bytes, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    if img is None:
        raise HTTPException(400, "Invalid image")
    return img

def get_embedding(img: np.ndarray) -> np.ndarray:
    h, w = img.shape[:2]
    detector.setInputSize((w, h))
    _, faces = detector.detect(img)
    if faces is None or len(faces) == 0:
        raise HTTPException(422, "No face detected — make sure your face is clearly visible")
    face = sorted(faces, key=lambda f: f[2] * f[3], reverse=True)[0]
    aligned = recognizer.alignCrop(img, face)
    return recognizer.feature(aligned).flatten().astype(np.float32)

def to_pct(score: float) -> float:
    return round(min(max((score / 0.6) * 100, 0), 100), 1)

def cosine_sim(a: np.ndarray, b: np.ndarray) -> float:
    return float(recognizer.match(a.reshape(1, -1), b.reshape(1, -1), cv2.FaceRecognizerSF_FR_COSINE))

# ── Routes ────────────────────────────────────────────────────────────────────

@app.get("/")
def root():
    return {
        "status": "ok",
        "model": "SFace via OpenCV — ArcFace-grade",
        "stored_faces": len(stored_faces)
    }

@app.post("/store")
async def store_face(name: str, file: UploadFile = File(...)):
    img = decode_image(await file.read())
    embedding = get_embedding(img)
    stored_faces[name] = embedding
    save_faces(stored_faces)
    return {"success": True, "name": name, "embedding_dim": len(embedding), "total_stored": len(stored_faces)}

@app.post("/verify")
async def verify_face(file: UploadFile = File(...), threshold: float = 0.363):
    if not stored_faces:
        raise HTTPException(404, "No faces stored yet — store a face first")
    img = decode_image(await file.read())
    embedding = get_embedding(img)
    results = {name: cosine_sim(embedding, emb) for name, emb in stored_faces.items()}
    best_name = max(results, key=results.get)
    best_score = results[best_name]
    matched = best_score >= threshold
    return {
        "matched": matched,
        "name": best_name if matched else None,
        "confidence": to_pct(best_score),
        "raw_score": round(best_score, 4),
        "threshold": threshold,
        "all_scores": {k: to_pct(v) for k, v in results.items()}
    }

@app.post("/compare")
async def compare_two(file1: UploadFile = File(...), file2: UploadFile = File(...), threshold: float = 0.363):
    emb1 = get_embedding(decode_image(await file1.read()))
    emb2 = get_embedding(decode_image(await file2.read()))
    score = cosine_sim(emb1, emb2)
    return {"matched": score >= threshold, "confidence": to_pct(score), "raw_score": round(score, 4)}

@app.get("/faces")
def list_faces():
    return {"faces": list(stored_faces.keys()), "count": len(stored_faces)}

@app.delete("/faces/{name}")
def delete_face(name: str):
    if name not in stored_faces:
        raise HTTPException(404, f"'{name}' not found")
    del stored_faces[name]
    save_faces(stored_faces)
    return {"success": True, "deleted": name}

@app.delete("/faces")
def clear_all():
    stored_faces.clear()
    save_faces(stored_faces)
    return {"success": True, "message": "All faces cleared"}