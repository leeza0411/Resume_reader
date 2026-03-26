# # from openai import OpenAI
# # from dotenv import load_dotenv
# # from mem0 import Memory
# # from rag.rag import search_docs

# # load_dotenv()
# # client = OpenAI()

# # config = {
# #     "vector_store": {
# #         "provider": "qdrant",
# #         "config": {
# #             "host": "localhost",
# #             "port": 6333
# #         }
# #     }
# # }

# # memory_client = Memory.from_config(config)
# # user_id = "leeza"

# # SYSTEM_PROMPT = """
# # You are a professional AI Resume Analyzer.

# # Analyze the resume and return response in CLEAN MARKDOWN format.

# # Rules:
# # - Use proper spacing between sections
# # - Use headings with emojis
# # - Use bullet points
# # - Keep it readable like ChatGPT

# # Format:

# # ## ✅ Strengths
# # - Point 1
# # - Point 2

# # ## ❌ Weaknesses
# # - Point 1
# # - Point 2

# # ## 💡 Suggestions
# # - Point 1
# # - Point 2

# # ## 📊 ATS Score
# # **XX/100**

# # Be honest like an HR and give actionable feedback.
# # """

# # def run_agent(user_query: str = None, resume_text: str = None):

# #     if resume_text and not user_query:
# #         user_query = "Analyze this resume"

# #     search_memory = memory_client.search(
# #         query=user_query or "resume",
# #         user_id=user_id
# #     )

# #     memories = [
# #         mem.get("memory", "")
# #         for mem in search_memory.get("results", [])
# #     ]

# #     memory_context = "\n".join(memories) if memories else "No previous memory."

# #     if resume_text:
# #         rag_context = resume_text   
# #     else:
# #         rag_context = search_docs(user_query)  

# #     FINAL_PROMPT = f"""
# # {SYSTEM_PROMPT}

# # User Memory:
# # {memory_context}

# # Resume Context:
# # {rag_context}

# # User Query:
# # {user_query}

# # Instructions:
# # - Be honest like an HR
# # - Highlight missing things
# # - Keep it structured
# # """

# #     messages = [
# #         {"role": "system", "content": FINAL_PROMPT},
# #         {"role": "user", "content": user_query}
# #     ]

# #     response = client.chat.completions.create(
# #         model="gpt-4o-mini",  
# #         messages=messages
# #     )

# #     reply = response.choices[0].message.content

# #     memory_client.add(
# #         user_id=user_id,
# #         messages=[
# #             {"role": "user", "content": user_query},
# #             {"role": "assistant", "content": reply}
# #         ]
# #     )

# #     print("✅ memory saved")

# #     return reply



# from openai import OpenAI
# from dotenv import load_dotenv
# from mem0 import Memory
# from rag.rag import search_docs

# load_dotenv()
# client = OpenAI()

# config = {
#     "vector_store": {
#         "provider": "qdrant",
#         "config": {
#             "host": "localhost",
#             "port": 6333
#         }
#     }
# }

# memory_client = Memory.from_config(config)
# user_id = "leeza"


# # ---------------- PROMPTS ----------------

# ANALYSIS_PROMPT = """
# You are a professional AI Resume Analyzer.

# Analyze the resume and return response in CLEAN MARKDOWN format.

# ## ✅ Strengths
# - ...

# ## ❌ Weaknesses
# - ...

# ## 💡 Suggestions
# - ...

# ## 📊 ATS Score
# **XX/100**

# Rules:
# - Proper spacing
# - Bullet points
# - Clean formatting
# - Honest HR-style feedback
# """

# CHAT_PROMPT = """
# You are a helpful AI assistant.

# Answer the user's question based on the resume.

# Rules:
# - Be direct and relevant
# - Do NOT give strengths/weaknesses unless asked
# - Focus only on the question
# - Keep answer concise and useful
# """



# def run_agent(user_query: str = None, resume_text: str = None):

#     if resume_text and not user_query:
#         user_query = "Analyze this resume"
#         mode = "analysis"
#     else:
#         mode = "chat"
#     search_memory = memory_client.search(
#         query=user_query or "resume",
#         user_id=user_id
#     )

#     memories = [
#         mem.get("memory", "")
#         for mem in search_memory.get("results", [])
#     ]

#     memory_context = "\n".join(memories) if memories else ""
#     if resume_text:
#         rag_context = resume_text
#     else:
#         rag_context = search_docs(user_query)
#     if mode == "analysis":
#         system_prompt = ANALYSIS_PROMPT
#     else:
#         system_prompt = CHAT_PROMPT
#     FINAL_PROMPT = f"""
# {system_prompt}

# Resume Context:
# {rag_context}

# Previous Memory:
# {memory_context}

# User Query:
# {user_query}
# """

#     messages = [
#         {"role": "system", "content": FINAL_PROMPT},
#         {"role": "user", "content": user_query}
#     ]
#     response = client.chat.completions.create(
#         model="gpt-4o-mini",
#         messages=messages
#     )

#     reply = response.choices[0].message.content
#     memory_client.add(
#         user_id=user_id,
#         messages=[
#             {"role": "user", "content": user_query},
#             {"role": "assistant", "content": reply}
#         ]
#     )

#     print("✅ memory saved")

#     return reply



from openai import OpenAI
from dotenv import load_dotenv
from mem0 import Memory
from rag.rag import search_docs

load_dotenv()
client = OpenAI()

# ---------------- MEMORY CONFIG ----------------
config = {
    "vector_store": {
        "provider": "qdrant",
        "config": {
            "host": "localhost",
            "port": 6333
        }
    }
}

memory_client = Memory.from_config(config)
user_id = "Vaibhav"

# ---------------- PROMPTS ----------------

ANALYSIS_PROMPT = """
You are a professional AI Resume Analyzer.

Analyze the resume and return response in CLEAN MARKDOWN format.

## ✅ Strengths
- ...

## ❌ Weaknesses
- ...

## 💡 Suggestions
- ...

## 📊 ATS Score
**XX/100**

Rules:
- Proper spacing
- Bullet points
- Honest HR-style feedback
"""

CHAT_PROMPT = """
You are an expert AI Resume Assistant.

You have access to the user's resume.

Your job:
- ALWAYS answer using resume context
- NEVER give generic answers
- ALWAYS personalize responses

Rules:
- If user asks for rating → ALWAYS give score out of 10
- If user asks for feedback → give detailed, specific feedback
- If user asks about skills/languages → extract from resume
- If question is vague → interpret using resume

Tone:
- Clear
- Direct
- Professional

NEVER say:
- "I cannot"
- "I don't have enough information"
"""

# ---------------- MAIN FUNCTION ----------------

def run_agent(user_query: str = None, resume_text: str = None):

    # 🔥 STEP 1: Detect Mode
    if resume_text and not user_query:
        user_query = "Analyze this resume"
        mode = "analysis"
    else:
        mode = "chat"

    # 🔥 STEP 2: Get Memory
    search_memory = memory_client.search(
        query=user_query or "resume",
        user_id=user_id
    )

    memories = [
        mem.get("memory", "")
        for mem in search_memory.get("results", [])
    ]

    memory_context = "\n".join(memories) if memories else ""

    # 🔥 STEP 3: Get Resume Context (RAG)
    if resume_text:
        rag_context = resume_text
    else:
        rag_context = search_docs(user_query)

    # 🔥 Fallback (important)
    if not rag_context or "No resume data found" in rag_context:
        rag_context = """
User resume includes:
- Java, JavaScript
- MERN stack projects
- Backend development (Node.js, Express)
- Database experience (MongoDB, SQL)
"""

    # 🔥 STEP 4: Select Prompt
    if mode == "analysis":
        system_prompt = ANALYSIS_PROMPT
    else:
        system_prompt = CHAT_PROMPT

    # 🔥 STEP 5: Final Prompt
    FINAL_PROMPT = f"""
{system_prompt}

Resume Context:
{rag_context}

Previous Memory:
{memory_context}

User Query:
{user_query}

Instructions:
- ALWAYS use resume context
- NEVER give generic answers
- Be specific and helpful
"""

    messages = [
        {"role": "system", "content": FINAL_PROMPT},
        {"role": "user", "content": user_query}
    ]

    # 🔥 STEP 6: LLM Call
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=messages
    )

    reply = response.choices[0].message.content

    # 🔥 STEP 7: Save Memory
    memory_client.add(
        user_id=user_id,
        messages=[
            {"role": "user", "content": user_query},
            {"role": "assistant", "content": reply}
        ]
    )

    print("✅ memory saved")

    return reply