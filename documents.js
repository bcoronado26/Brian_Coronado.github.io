(() => {
  const docs = [
    ["TED 407 Interactive Methods Notebook", "Interactive methods presentation notebook", "documents/ted-407-interactive-methods-notebook.pdf"],
    ["Critical Media Literacy Project", "Presentation document", "documents/critical-media-literacy-project.pdf"],
    ["Vlog 2 Literacy Theories in the Classroom", "Literacy theories presentation", "documents/vlog-2-literacy-theories.pdf"],
    ["Vlog 3 Literacy Lesson STEM Challenge", "Literacy lesson and STEM challenge presentation", "documents/vlog-3-literacy-lesson-stem-challenge.pdf"],
    ["What Is Literacy Skills", "Literacy skills presentation", "documents/what-is-literacy-skills.pdf"],
    ["Weekly Quizzes 1", "Weekly quiz document", "documents/weekly-quizzes-1.pdf"],
    ["Weekly Quizzes 2", "Weekly quiz document", "documents/weekly-quizzes-2.pdf"],
    ["Weekly Quizzes 5", "Weekly quiz document", "documents/weekly-quizzes-5.pdf"],
    ["Weekly Quizzes 9", "Weekly quiz document", "documents/weekly-quizzes-9.pdf"]
  ];
  const cardTitle = document.querySelector("#document-card-title");
  if (!cardTitle) return;
  const title = document.querySelector("#document-title");
  const description = document.querySelector("#document-card-description");
  const count = document.querySelector("#document-count");
  const open = document.querySelector("#document-open");
  let index = 0;
  const show = (next) => {
    index = (next + docs.length) % docs.length;
    title.textContent = docs[index][0];
    cardTitle.textContent = docs[index][0];
    description.textContent = docs[index][1];
    count.textContent = `${index + 1} of ${docs.length}`;
    open.href = docs[index][2];
  };
  document.querySelector("#document-prev").addEventListener("click", () => show(index - 1));
  document.querySelector("#document-next").addEventListener("click", () => show(index + 1));
  window.setInterval(() => show(index + 1), 7000);
})();
