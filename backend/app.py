from flask import Flask, request, jsonify
from flask_cors import CORS
from utils import extract_text_from_pdf, summarize_text, generate_quiz
import os

# Initialize Flask app
app = Flask(__name__)

# Enable CORS for frontend 
CORS(app, resources={r"/*": {"origins": "*"}})

# PDF Upload and Processing Route
@app.route("/generate", methods=["POST"])
def generate():
    # Check if PDF is uploaded
    if "pdf_file" not in request.files:
        return jsonify({"error": "No PDF file provided."}), 400

    pdf_file = request.files["pdf_file"]
    pdf_path = os.path.join("uploads", pdf_file.filename)

    # Ensure uploads folder exists
    os.makedirs("uploads", exist_ok=True)
    pdf_file.save(pdf_path)

    try:
        # Extract, summarize, and generate quiz
        text = extract_text_from_pdf(pdf_path)
        summary = summarize_text(text)
        quiz = generate_quiz(summary)

        # Return JSON response
        return jsonify({
            "summary": summary,
            "quiz": quiz
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        # Clean up uploaded file
        if os.path.exists(pdf_path):
            os.remove(pdf_path)



# Root route (for testing)
@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "✅ Smart Study Backend is running!"})

if __name__ == "__main__":
    app.run(debug=True, port=5000)
