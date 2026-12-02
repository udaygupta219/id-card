
const $ = (id) => document.getElementById(id);

// Form elements
const studentName = $("studentName");
const rollNumber = $("rollNumber");
const course = $("course");
const branch = $("branch");
const year = $("year");
const phone = $("phone");
const address = $("address");
const photo = $("photo");

// Preview elements
const previewName = $("previewName");
const previewRoll = $("previewRoll");
const previewCourse = $("previewCourse");
const previewBranch = $("previewBranch");
const previewYear = $("previewYear");
const previewPhone = $("previewPhone");
const previewPhoto = $("previewPhoto");
const photoPlaceholder = $("photoPlaceholder");

// Buttons
const generateBtn = $("generateBtn");
const resetBtn = $("resetBtn");
const printBtn = $("printBtn");
const themeToggle = $("themeToggle");

let uploadedPhoto = "";

// ======================================
// LIVE PREVIEW
// ======================================

function updatePreview() {
    previewName.textContent = studentName.value.trim() || "Student Name";

    previewRoll.textContent =
        "Roll No: " + (rollNumber.value.trim() || "XXXXX");

    previewCourse.textContent = course.value || "B.Tech";

    previewBranch.textContent = branch.value || "Computer Science";

    const selectedSection = document.querySelector(
        'input[name="section"]:checked'
    );

    const section = selectedSection ? selectedSection.value : "A";

    previewYear.textContent =
        `${year.value || "1st Year"} / ${section}`;

    previewPhone.textContent =
        "Phone: " + (phone.value.trim() || "XXXXXXXX");
}

// Update preview whenever details change
[
    studentName,
    rollNumber,
    course,
    branch,
    year,
    phone,
    address
].forEach((element) => {
    element.addEventListener("input", updatePreview);
    element.addEventListener("change", updatePreview);
});

document.querySelectorAll('input[name="section"]').forEach((radio) => {
    radio.addEventListener("change", updatePreview);
});

// ======================================
// PHOTO UPLOAD
// ======================================

photo.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image file.");
        this.value = "";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("Image size should be less than 5 MB.");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {
        uploadedPhoto = event.target.result;

        previewPhoto.src = uploadedPhoto;
        previewPhoto.style.display = "block";
        photoPlaceholder.style.display = "none";

        $("uploadText").textContent = file.name;
    };

    reader.readAsDataURL(file);
});

// ======================================
// GENERATE ID CARD
// ======================================

generateBtn.addEventListener("click", function () {
    if (!studentName.value.trim()) {
        alert("Please enter student name.");
        studentName.focus();
        return;
    }

    if (!rollNumber.value.trim()) {
        alert("Please enter roll number.");
        rollNumber.focus();
        return;
    }

    if (!course.value) {
        alert("Please select your course.");
        course.focus();
        return;
    }

    if (!branch.value) {
        alert("Please select your branch.");
        branch.focus();
        return;
    }

    if (!year.value) {
        alert("Please select your academic year.");
        year.focus();
        return;
    }

    updatePreview();

    $("studentCard").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

// ======================================
// RESET FORM
// ======================================

resetBtn.addEventListener("click", function () {
    setTimeout(() => {
        uploadedPhoto = "";

        previewPhoto.src = "";
        previewPhoto.style.display = "none";

        photoPlaceholder.style.display = "grid";

        $("uploadText").textContent =
            "Click to upload photograph";

        updatePreview();
    }, 0);
});

// ======================================
// DARK / LIGHT MODE
// ======================================

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeToggle.innerHTML = isDark
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';

    localStorage.setItem("cardify-theme", isDark ? "dark" : "light");
});

// Restore saved theme
const savedTheme = localStorage.getItem("cardify-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
}

// ======================================
// PRINT / SAVE AS PDF
// ======================================

printBtn.addEventListener("click", function () {
    const name = studentName.value.trim();
    const roll = rollNumber.value.trim();

    if (!name || !roll) {
        alert("Please enter student name and roll number first.");
        return;
    }

    window.print();
});

// Initial preview
updatePreview();
