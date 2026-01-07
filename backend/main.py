from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def root():
    return {"txt": "Server works correctly!"}

@app.get("/test")
def test():
    return {"status": "ok", "txt": "Test endpoint"}