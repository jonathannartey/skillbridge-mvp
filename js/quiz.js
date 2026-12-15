const PASS_MARK = 3;

const params = new URLSearchParams(window.location.search);
const courseId = params.get("course");
const course = COURSES.find(function (c) { return c.id === courseId; });

const container = document.getElementById("quiz-container");

if (!course) {
  container.innerHTML = `
    <h1>Course not found</h1>
    <p><a href="courses.html" class="btn btn-primary">Back to courses</a></p>
  `;
} else {
  startQuiz(course);
}

function startQuiz(course) {
  let currentQuestion = 0;
  let score = 0;
  const total = course.quiz.length;

  renderQuestion();

  function renderQuestion() {
    const q = course.quiz[currentQuestion];
    const progressPercent = ((currentQuestion) / total) * 100;

    container.innerHTML = `
      <div class="quiz-header">
        <span class="quiz-course">${course.title}</span>
        <span class="quiz-progress-text">Question ${currentQuestion + 1} of ${total}</span>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${progressPercent}%"></div>
      </div>

      <h1 class="quiz-question">${q.question}</h1>

      <div class="quiz-options" id="options">
        ${q.options.map(function (opt, i) {
          return `<button class="option-btn" data-index="${i}">${opt}</button>`;
        }).join("")}
      </div>

      <p id="quiz-feedback" class="quiz-feedback"></p>
    `;

    document.querySelectorAll(".option-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        handleAnswer(parseInt(btn.dataset.index), btn);
      });
    });
  }

  function handleAnswer(selectedIndex, btn) {
    const q = course.quiz[currentQuestion];
    const correct = selectedIndex === q.answer;

    document.querySelectorAll(".option-btn").forEach(function (b) {
      b.disabled = true;
      if (parseInt(b.dataset.index) === q.answer) {
        b.classList.add("correct");
      }
    });

    if (!correct) {
      btn.classList.add("wrong");
    }

    if (correct) score++;

    const feedback = document.getElementById("quiz-feedback");
    feedback.textContent = correct ? "✓ Correct!" : "✗ Not quite — the correct answer is highlighted.";
    feedback.className = "quiz-feedback " + (correct ? "feedback-correct" : "feedback-wrong");

    setTimeout(function () {
      currentQuestion++;
      if (currentQuestion < total) {
        renderQuestion();
      } else {
        showResult();
      }
    }, 1200);
  }

  async function showResult() {
    const passed = score >= PASS_MARK;

    if (passed) {
      const user = auth.currentUser;
      let userName = "SkillBridge Learner";

      if (user) {
        try {
          const userDoc = await db.collection("users").doc(user.uid).get();
          if (userDoc.exists && userDoc.data().name) {
            userName = userDoc.data().name;
          }
        } catch (e) {
          console.error("Could not fetch user name:", e);
        }

        try {
          await db.collection("badges").add({
            userId: user.uid,
            userName: userName,
            courseId: course.id,
            courseTitle: course.title,
            score: score,
            total: total,
            earnedAt: firebase.firestore.FieldValue.serverTimestamp()
          });
        } catch (e) {
          console.error("Could not save badge:", e);
        }
      }

      container.innerHTML = `
        <div class="quiz-result">
          <h1>🎉 You passed!</h1>
          
          <div class="certificate" id="certificate">
            <h2>Certificate of Completion</h2>
            <p>This is to certify that</p>
            <h1 style="color: #2563eb; margin: 10px 0;">${userName}</h1>
            <p>has successfully completed the course</p>
            <h2 style="margin: 10px 0;">${course.title}</h2>
            <p>and earned a Verified Skill Badge.</p>
            <div style="margin-top: 20px; font-size: 0.8rem; color: #6b7280;">
              Score: ${score}/${total} | Date: ${new Date().toLocaleDateString()}
            </div>
          </div>

          <div style="margin-top: 24px; display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
            <button onclick="window.print()" class="btn btn-primary">Download / Print Certificate</button>
            <button onclick="shareCertificate('${userName}', '${course.title}')" class="btn btn-secondary">Share Certificate</button>
            <a href="dashboard.html" class="btn btn-secondary">View My Badges</a>
          </div>
        </div>
      `;
    } else {
      container.innerHTML = `
        <div class="quiz-result">
          <h1>Not this time</h1>
          <p class="result-score">You scored <strong>${score} out of ${total}</strong></p>
          <p class="result-message">You need ${PASS_MARK} out of ${total} to earn the badge. Review the course and try again.</p>
          <a href="watch.html?course=${course.id}" class="btn btn-primary">Watch Lesson Again</a>
          <a href="courses.html" class="btn btn-secondary">Back to Courses</a>
        </div>
      `;
    }
  }
}

function shareCertificate(name, courseTitle) {
  const text = `${name} just earned a verified SkillBridge badge in ${courseTitle}!`;
  if (navigator.share) {
    navigator.share({
      title: "SkillBridge Certificate",
      text: text,
      url: window.location.origin + "/dashboard.html"
    }).catch(function () {});
  } else {
    navigator.clipboard.writeText(text + " — " + window.location.origin);
    alert("Certificate text copied to clipboard! Paste it in WhatsApp or email.");
  }
}