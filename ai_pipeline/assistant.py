import os
from langchain_openai import ChatOpenAI
from langchain.prompts import PromptTemplate
from dotenv import load_dotenv

load_dotenv()

class InstituteAssistant:
    def __init__(self):
        # Requires OPENAI_API_KEY to be set in environment
        try:
            self.llm = ChatOpenAI(temperature=0.2, model="gpt-4o-mini")
        except Exception as e:
            print(f"Failed to initialize ChatOpenAI: {e}")
            self.llm = None
        
        self.prompt = PromptTemplate(
            input_variables=["query", "context"],
            template="""You are an AI Workflow Assistant for an educational institute.
Use the following context to answer the user's question. If you don't know the answer based on the context, say so.

Context:
{context}

Question: {query}
Answer:"""
        )

    def query(self, question: str, context: str = "") -> str:
        if not self.llm:
            return "AI Assistant is currently offline. Please provide an OpenAI API Key."
        
        chain = self.prompt | self.llm
        response = chain.invoke({"query": question, "context": context})
        return response.content

if __name__ == "__main__":
    assistant = InstituteAssistant()
    sample_context = "Student John Doe has missed 4 classes this month. Total revenue this month is $15,000."
    print("Test Query: Which students missed more than 3 classes?")
    print(assistant.query("Which students missed more than 3 classes?", sample_context))
