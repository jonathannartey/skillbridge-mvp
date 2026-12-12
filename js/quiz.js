// Quiz logic: shows questions one at a time, scores them,
// and generates a badge + certificate if the learner passes (3/5 or more).

const PASS_MARK = 3; // out of 5

// Read which course from the URL (?course=data-entry)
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

    // Attach click handlers to the option buttons
    document.querySelectorAll(".option-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        handleAnswer(parseInt(btn.dataset.index), btn);
      });
    });
  }

  function handleAnswer(selectedIndex, btn) {
    const q = course.quiz[currentQuestion];
    const correct = selectedIndex === q.answer;

    // Disable all buttons after answering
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

    // Wait a moment, then move on
    setTimeout(function () {
      currentQuestion++;
      if (currentQuestion < total) {
        renderQuestion();
      } else {
        showResult();
      }
    }, 1200);
  }

  function showResult() {
    const passed = score >= PASS_MARK;

    if (passed) {
      // Save the badge to localStorage
      const progress = SkillBridge.getProgress();
      if (!progress.completedCourses.includes(course.id)) {
        progress.completedCourses.push(course.id);
      }
      if (!progress.badges.includes(course.title)) {
        progress.badges.push(course.title);
      }
      progress.quizScores[course.id] = score;
      SkillBridge.saveProgress(progress);

      // Get the user's name for the certificate
      const userName = localStorage.getItem("skillbridge_user") || "SkillBridge Learner";

      container.innerHTML = `
        <div class="quiz-result">
          <h1>🎉 You passed!</h1>
          
          <!-- The Certificate -->
          <div class="certificate" id="certificate">
            <h2>Certificate of Completion</h2>
            <p>This is to certify that</p>
            <h1 style="color: #2563eb; margin: 10px 0;">${userName}</h1>
            <p>has successfully completed the course</p>
            <h2 style="margin: 10px 0;">${course.title}</h2>
            <p>and earned a Verified Skill Badge.</p>
            <div style="margin-top: 20px; font-size: 0.8rem; color: #6b7280;">
              Score: ${score}/5 | Date: ${new Date().toLocaleDateString()}
            </div>
          </div>

          <div style="margin-top: 24px; display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
            <button onclick="window.print()" class="btn btn-primary">Download / Print Certificate</button>
            <a href="dashboard.html" class="btn btn-secondary">View My Badges</a>
          </div>
        </div>
      `;
    } else {
      // Failed the quiz
      container.innerHTML = `
        <div class="quiz-result">
          <h1>Not this time</h1>
          <p class="result-score">You scored <strong>${score} out of ${total}</strong></p>
          <p class="result-message">You need ${PASS_MARK} out of ${total} to earn the badge. Review the course and try again.</p>
          <a href="watch.html?course=${course.id}" class="btn btn-primary">Watch Video Again</a>
          <a href="courses.html" class="btn btn-secondary">Back to Courses</a>
        </div>
      `;
    }
  }
}