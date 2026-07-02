import os
from typing import List, Tuple
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain_community.vectorstores import Chroma
from langchain.prompts import PromptTemplate
from langchain.chains import create_retrieval_chain
from langchain.chains.combine_documents import create_stuff_documents_chain

# Global instances for vector store
_vector_stores = {}

def get_vector_store(document_id: str):
    """
    Retrieves or initializes a Chroma vector store for a specific document.
    """
    persist_directory = os.path.join(os.getenv("CHROMA_DB_PATH", "./chroma_db"), document_id)
    embeddings = OpenAIEmbeddings()
    
    if document_id not in _vector_stores:
        if os.path.exists(persist_directory):
            # Load existing
            _vector_stores[document_id] = Chroma(
                persist_directory=persist_directory,
                embedding_function=embeddings
            )
        else:
            return None
            
    return _vector_stores[document_id]

def index_document(document_id: str, lines: List[Tuple[int, str]]):
    """
    Indexes the document text into ChromaDB.
    """
    # Combine lines into text metadata
    text_content = "\n".join([f"Line {line_no}: {text}" for line_no, text in lines])
    
    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=200,
        length_function=len
    )
    
    chunks = text_splitter.split_text(text_content)
    metadatas = [{"document_id": document_id, "chunk_index": i} for i in range(len(chunks))]
    
    persist_directory = os.path.join(os.getenv("CHROMA_DB_PATH", "./chroma_db"), document_id)
    embeddings = OpenAIEmbeddings()
    
    vector_store = Chroma.from_texts(
        texts=chunks,
        embedding=embeddings,
        metadatas=metadatas,
        persist_directory=persist_directory
    )
    
    _vector_stores[document_id] = vector_store

def ask_question(document_id: str, question: str) -> Tuple[str, List[str]]:
    """
    Uses RAG to answer a question based on the indexed document.
    """
    vector_store = get_vector_store(document_id)
    if not vector_store:
        return "Document not found or not indexed.", []
        
    llm = ChatOpenAI(model="gpt-3.5-turbo", temperature=0)
    
    prompt = PromptTemplate(
        template="""You are a compliance and security analyst. Use the following pieces of context to answer the question at the end. 
        If you don't know the answer, just say that you don't know, don't try to make up an answer.
        
        Context: {context}
        
        Question: {input}
        
        Answer:""",
        input_variables=["context", "input"]
    )
    
    document_chain = create_stuff_documents_chain(llm, prompt)
    retriever = vector_store.as_retriever(search_kwargs={"k": 4})
    retrieval_chain = create_retrieval_chain(retriever, document_chain)
    
    response = retrieval_chain.invoke({"input": question})
    
    answer = response["answer"]
    sources = [doc.page_content[:100] + "..." for doc in response["context"]]
    
    return answer, sources
