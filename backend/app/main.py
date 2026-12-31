from fastapi import FastAPI

app = FastAPI(title="EduVision AI")


@app.get("/api/v1/health")
def health():
    return {"status": "ok"}
