import os
import uuid
import io
from pathlib import Path

from fastapi import FastAPI, UploadFile, File, HTTPException, Form
from fastapi.responses import FileResponse, Response
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from PIL import Image
from rembg import remove, new_session
from dotenv import load_dotenv
from mangum import Mangum

load_dotenv()

app = FastAPI(title="AI Background Remover API", version="1.0.0")

MAX_FILE_SIZE = int(os.getenv("MAX_FILE_SIZE_MB", 10)) * 1024 * 1024
UPLOAD_DIR = Path(os.getenv("UPLOAD_DIR", "/tmp/uploads"))
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}

origins = os.getenv("CORS_ORIGINS", "*").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

session = new_session("u2netp")


async def validate_image(file: UploadFile):
    ext = Path(file.filename).suffix.lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(400, f"Unsupported file type '{ext}'. Allowed: JPG, PNG, WebP")
    contents = await file.read()
    if len(contents) > MAX_FILE_SIZE:
        raise HTTPException(400, f"File exceeds {MAX_FILE_SIZE // (1024*1024)}MB limit")
    return contents


@app.get("/api/health")
def health_check():
    return {"status": "ok", "message": "AI Background Remover API is running"}


@app.post("/api/remove-bg")
async def remove_bg(file: UploadFile = File(...)):
    contents = await validate_image(file)

    try:
        input_image = Image.open(io.BytesIO(contents))
        output = remove(input_image, session=session)
    except Exception as e:
        raise HTTPException(500, f"Background removal failed: {str(e)}")

    buf = io.BytesIO()
    output.save(buf, format="PNG")
    buf.seek(0)

    filename = f"{uuid.uuid4().hex}.png"
    filepath = UPLOAD_DIR / filename
    with open(filepath, "wb") as f:
        f.write(buf.getvalue())

    return Response(
        content=buf.getvalue(),
        media_type="image/png",
        headers={
            "Content-Disposition": f'attachment; filename="{filename}"',
            "X-Filename": filename,
        },
    )


@app.post("/api/remove-bg-with-bg")
async def remove_bg_with_background(
    file: UploadFile = File(...),
    bg_type: str = Form("color"),
    bg_color: str = Form(None),
):
    contents = await validate_image(file)

    try:
        input_image = Image.open(io.BytesIO(contents))
        output = remove(input_image, session=session)
    except Exception as e:
        raise HTTPException(500, f"Background removal failed: {str(e)}")

    if bg_type == "color" and bg_color:
        bg = Image.new("RGBA", output.size, bg_color)
        bg.paste(output, (0, 0), output)
        output = bg

    buf = io.BytesIO()
    output.save(buf, format="PNG")
    buf.seek(0)

    filename = f"{uuid.uuid4().hex}.png"
    filepath = UPLOAD_DIR / filename
    with open(filepath, "wb") as f:
        f.write(buf.getvalue())

    return Response(
        content=buf.getvalue(),
        media_type="image/png",
        headers={
            "Content-Disposition": f'attachment; filename="{filename}"',
            "X-Filename": filename,
        },
    )


@app.post("/api/upload-bg")
async def upload_background(file: UploadFile = File(...)):
    contents = await validate_image(file)

    filename = f"bg_{uuid.uuid4().hex}{Path(file.filename).suffix}"
    filepath = UPLOAD_DIR / filename
    with open(filepath, "wb") as f:
        f.write(contents)

    return {"filename": filename, "url": f"/api/uploads/{filename}"}


@app.get("/api/uploads/{filename}")
async def get_upload(filename: str):
    filepath = UPLOAD_DIR / filename
    if not filepath.exists():
        raise HTTPException(404, "File not found")
    return FileResponse(filepath)


@app.post("/api/resize")
async def resize_image(
    file: UploadFile = File(...),
    width: int = Form(...),
    height: int = Form(...),
):
    contents = await validate_image(file)

    try:
        img = Image.open(io.BytesIO(contents))
        img = img.resize((width, height), Image.LANCZOS)
    except Exception as e:
        raise HTTPException(500, f"Resize failed: {str(e)}")

    buf = io.BytesIO()
    img.save(buf, format="PNG")
    buf.seek(0)

    return Response(content=buf.getvalue(), media_type="image/png")


@app.post("/api/crop")
async def crop_image(
    file: UploadFile = File(...),
    left: int = Form(...),
    top: int = Form(...),
    right: int = Form(...),
    bottom: int = Form(...),
):
    contents = await validate_image(file)

    try:
        img = Image.open(io.BytesIO(contents))
        img = img.crop((left, top, right, bottom))
    except Exception as e:
        raise HTTPException(500, f"Crop failed: {str(e)}")

    buf = io.BytesIO()
    img.save(buf, format="PNG")
    buf.seek(0)

    return Response(content=buf.getvalue(), media_type="image/png")


FRONTEND_DIR = Path(__file__).resolve().parent.parent / "frontend" / "dist"
if FRONTEND_DIR.exists():
    assets_dir = FRONTEND_DIR / "assets"
    if assets_dir.exists():
        app.mount("/assets", StaticFiles(directory=str(assets_dir)), name="assets")

    @app.get("/{full_path:path}")
    async def serve_frontend(full_path: str):
        if full_path.startswith("api/"):
            raise HTTPException(404, "Not found")
        filepath = FRONTEND_DIR / full_path
        if filepath.exists() and filepath.is_file():
            return FileResponse(str(filepath))
        return FileResponse(str(FRONTEND_DIR / "index.html"))


handler = Mangum(app, lifespan="off")
