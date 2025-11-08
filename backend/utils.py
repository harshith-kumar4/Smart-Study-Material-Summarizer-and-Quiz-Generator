import os
import re
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM, pipeline
from PyPDF2 import PdfReader

# -------------------------------
# MODEL INITIALIZATION
# -------------------------------

# Summarization model (BART)
SUMMARIZATION_MODEL = "facebook/bart-large-cnn"
summarizer = pipeline("summarization", model=SUMMARIZATION_MODEL)

# Quiz generation model (Flan-T5)
QG_MODEL = "google/flan-t5-base"
qg_tokenizer = AutoTokenizer.from_pretrained(QG_MODEL)
qg_model = AutoModelForSeq2SeqLM.from_pretrained(QG_MODEL)


# -------------------------------
# TEXT EXTRACTION FROM PDF
# -------------------------------
def extract_text_from_pdf(file_path):
    """Extracts text content from a PDF file."""
    text = ""
    with open(file_path, "rb") as f:
        reader = PdfReader(f)
        for page in reader.pages:
            text += page.extract_text() or ""
    return text.strip()


# -------------------------------
# TEXT SUMMARIZATION
# -------------------------------
def summarize_text(text):
    if not text.strip():
        return "No valid text found for summarization."

    chunks = [text[i:i + 1000] for i in range(0, len(text), 1000)]
    summary_parts = []

    for chunk in chunks:
        summarized = summarizer(chunk, max_length=150, min_length=50, do_sample=False)
        summary_parts.append(summarized[0]["summary_text"])

    return " ".join(summary_parts)


# -------------------------------
# QUIZ GENERATION
# -------------------------------
def generate_quiz(text, num_questions=5):
    """
    Generates structured quiz questions and answers from summarized text.
    Returns a list of {question, answer} dictionaries.
    """
    if not text.strip():
        return [{"question": "No valid text found for quiz generation.", "answer": ""}]

    prompt = f"Generate {num_questions} question-answer pairs from this text:\n{text}\n\nFormat:\nQ: <question>\nA: <answer>\n\n"

    inputs = qg_tokenizer(prompt, return_tensors="pt", truncation=True, padding=True)
    outputs = qg_model.generate(**inputs, max_length=512, temperature=0.7, num_beams=4)
    quiz_text = qg_tokenizer.decode(outputs[0], skip_special_tokens=True)

    # Clean and parse Q&A pairs
    quiz_items = []
    qa_pairs = re.split(r"Q:\s*", quiz_text)
    for pair in qa_pairs:
        if not pair.strip():
            continue
        parts = re.split(r"A:\s*", pair)
        question = parts[0].strip()
        answer = parts[1].strip() if len(parts) > 1 else "Answer not available"
        quiz_items.append({"question": question, "answer": answer})

    return quiz_items
