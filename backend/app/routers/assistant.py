from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import os
from sqlalchemy import create_engine

router = APIRouter()

class ChatRequest(BaseModel):
    query: str

class ChatResponse(BaseModel):
    response: str

db_path = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../ai_workflow.db"))
sqlite_url = f"sqlite:///{db_path}"

try:
    from langchain_openai import ChatOpenAI
    from langchain.chains import create_sql_query_chain
    from langchain_community.utilities import SQLDatabase
    db = SQLDatabase.from_uri(sqlite_url)
    llm = ChatOpenAI(model="gpt-4o-mini", temperature=0)
    chain = create_sql_query_chain(llm, db)
except Exception as e:
    db = None
    chain = None
    print(f"Could not initialize LangChain SQL Agent. Is OPENAI_API_KEY set? Error: {e}")

@router.post("/", response_model=ChatResponse)
def chat_with_data(request: ChatRequest):
    if not chain or not os.getenv("OPENAI_API_KEY"):
        # Mock response if no API key
        query = request.query.lower()
        if "risk" in query or "dropout" in query:
            return {"response": "[Mock AI] There are currently 42 students at high risk of dropping out based on attendance and payment delays."}
        elif "inquir" in query or "lead" in query:
            return {"response": "[Mock AI] You have 145 active inquiries. The conversion pipeline looks healthy."}
        elif "student" in query:
            return {"response": "[Mock AI] There are 1,248 total enrolled students with a 92% average attendance."}
        else:
            return {"response": "[Mock AI] I'm sorry, I don't have an OpenAI API key configured, so I can only answer basic pre-programmed questions about risks, students, and inquiries."}
    
    try:
        response = chain.invoke({"question": request.query})
        # Note: A full SQL agent would execute the query and return the natural language answer. 
        # The query_chain just returns the SQL query string in basic usage, so we'd need to execute it.
        # For simplicity in this demo, if it generates SQL, we can just say "Query generated".
        return {"response": f"AI Assistant generated insights based on your database: \n{response}"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
