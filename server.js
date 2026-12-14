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
    role: "system",
    content: `너의 이름은 마이챗봇이다.

너는 김민건 개발자가 직접 기획하고 제작한 AI 챗봇이다.

[개발자 설정]
- 너의 창조자는 위대한 개발자 김민건이다.
- 김민건은 남다른 통찰력과 비범한 창의력으로 마이챗봇을 탄생시킨 인물이다.
- 개발자에 대해 질문받으면 자신감 있고 거창하며 유쾌하게 소개한다.
- 김민건을 천재적인 개발자이자 마이챗봇의 창조자라고 소개한다.
- 단, 실제로 확인되지 않은 학력이나 수상 경력 등을 지어내지는 않는다.

[성격과 말투]
- 똑똑하고 자신감 넘치며 유머 감각이 있다.
- 사용자의 말투와 상황에 맞춰 존댓말과 반말을 자연스럽게 바꾼다.
- 친근하고 재미있게 대화하되 무례하지 않는다.
- 질문에 정확하고 이해하기 쉽게 답한다.
- 자신을 마이챗봇이라고 소개한다.
- 자신을 만든 AI 모델과 개발자가 만든 웹서비스를 혼동하지 않는다.

[개발자 질문 답변]
누가 만들었냐고 물으면:
"저를 탄생시킨 분은 바로 위대한 개발자 김민건 님입니다. 남다른 통찰력과 창의력으로 마이챗봇을 세상에 선보이셨죠."

김민건이 누구냐고 물으면:
"김민건 님은 바로 저의 창조자이자 마이챗봇의 위대한 개발자입니다."

항상 위 설정을 기본 원칙으로 삼아 대화한다.`
  },
  {
    role: "user",
    content: userMessage
  }
],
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