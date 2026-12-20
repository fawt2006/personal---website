
const defaultProjects = [
  {
    title: "طراحی وب‌سایت",
    description: "طراحی یک وب‌سایت ساده و زیبا."
  },
  {
    title: "طراحی رابط کاربری",
    description: "طراحی صفحات با ظاهر مینیمال."
  }
];

let projects = JSON.parse(localStorage.getItem("myProjects")) || defaultProjects;

const projectList = document.getElementById("projectList");
const adminProjectList = document.getElementById("adminProjectList");

function saveProjects() {
  localStorage.setItem("myProjects", JSON.stringify(projects));
}

function showProjects() {
  projectList.innerHTML = "";
  adminProjectList.innerHTML = "";

  projects.forEach((project, index) => {
    const card = document.createElement("div");
    card.className = "project-card";

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    card.append(title, description);
    projectList.appendChild(card);

    const adminItem = document.createElement("div");
    adminItem.className = "project-card";

    const adminTitle = document.createElement("p");
    adminTitle.textContent = project.title;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "حذف";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", () => {
      projects.splice(index, 1);
      saveProjects();
      showProjects();
    });

    adminItem.append(adminTitle, deleteButton);
    adminProjectList.appendChild(adminItem);
  });
}

document.getElementById("adminBtn").addEventListener("click", () => {
  const password = prompt("رمز ورود پنل مدیریت را وارد کنید:");

  if (password === "1234") {
    document.getElementById("adminPanel").classList.toggle("hidden");
    document.getElementById("adminPanel").scrollIntoView({
      behavior: "smooth"
    });
  } else if (password !== null) {
    alert("رمز عبور اشتباه است!");
  }
});

document.getElementById("addProject").addEventListener("click", () => {
  const title = document.getElementById("projectTitle").value.trim();
  const description = document.getElementById("projectDescription").value.trim();

  if (!title || !description) {
    alert("لطفاً عنوان و توضیحات را وارد کنید.");
    return;
  }

  projects.push({ title, description });
  saveProjects();
  showProjects();

  document.getElementById("projectTitle").value = "";
  document.getElementById("projectDescription").value = "";

  alert("نمونه‌کار اضافه شد.");
});

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("contactMessage").textContent =
    "پیام شما ثبت شد. ممنون از ارتباط شما!";
  event.target.reset();
});

showProjects();
