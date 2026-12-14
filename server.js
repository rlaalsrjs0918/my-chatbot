const express = require("express");

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static("public"));

app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    if (!userMessage) {
      return res.status(400).json({
        error: "질문을 입력해 주세요."
      });
    }

    const response = await fetch("http://127.0.0.1:11434/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "qwen2.5:3b",
        messages: [
          {
            role: "user",
            content: userMessage
          }
        ],
        stream: false
      })
    });

    if (!response.ok) {
      throw new Error("Ollama 응답 오류");
    }

    const data = await response.json();

    res.json({
      reply: data.message.content
    });

  } catch (error) {
    console.error("오류:", error.message);

    res.status(500).json({
      error: "AI 답변을 가져오지 못했습니다. Ollama가 실행 중인지 확인해 주세요."
    });
  }
});

app.listen(port, () => {
  console.log(`챗봇 서버 실행 중: http://localhost:${port}`);
});