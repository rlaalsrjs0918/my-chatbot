const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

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

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-20b",
          messages: [
            {
              role: "user",
              content: userMessage
            }
          ]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Groq 오류:", data);
      throw new Error("Groq API 응답 오류");
    }

    res.json({
      reply: data.choices[0].message.content
    });

  } catch (error) {
    console.error("오류:", error.message);

    res.status(500).json({
      error: "AI 답변을 가져오지 못했습니다. 잠시 후 다시 시도해 주세요."
    });
  }
});

app.listen(port, "0.0.0.0", () => {
  console.log(`챗봇 서버 실행 중: ${port}`);
});