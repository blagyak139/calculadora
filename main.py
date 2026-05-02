from fastapi import FastAPI
from simpleeval import simple_eval
from fastapi.middleware.cors import CORSMiddleware

app= FastAPI()

app.add_middleware (
    CORSMiddleware,
    allow_origins = ["*"]
)

# http(s)://host:puerto/calcular

@app.get("/calcular")
def calcular(expresion:str):
    resultado= simple_eval(expresion)

    respuesta= {
        "expresion" : expresion,
        "resultado" : resultado
    }

    return respuesta


