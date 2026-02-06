/* ===============================
   APP ID
================================ */
if (!localStorage.getItem("app_id")) {
    localStorage.setItem("app_id", "RDC2043DFS12");
}

/* ===============================
   UTILITY
================================ */
function getTodayDate() {
    return new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    });
}

/* ===============================
   NAVIGATION
================================ */
function openPage(url) {
    window.location.href = url;
}

function openLog() { openPage("login.html"); }
function openLogin() { openPage("login.html"); }
function openReg() { openPage("register.html"); }
function openPre() { openPage("process1.html"); }
function openPre1() { openPage("process2.html"); }
function openPre2() { openPage("process3.html"); }
function openNext1() { openPage("process4.html"); }
function goBack() { openPage("process4.html"); }
function openHome() { openPage("home.html"); }
function openViewTrack() { openPage("track.html"); }
function openProcess() { openPage("process1.html"); }
function openProcess1() { openPage("process4.html"); }
function openProcess2() { openPage("track1.html"); }
function openProcess3() { openPage("track2.html"); }
function openProcess4() { openPage("profile1.html"); }
function openReview() { openPage("review.html"); }
function openDownAck() { openPage("track2.html"); } 
function opentrack1() {
    const input = document.getElementById("appInput");
    if (!input || input.value.trim() === "") {
        alert("Please enter your Application Number");
        return;
    }

    const savedAppId = localStorage.getItem("app_id");
    if (input.value.trim() === savedAppId) {
        // Application number matches → redirect
        window.location.href = "track2.html";
    } else {
        alert("Invalid Application Number");
    }
}

function opentrack() {
    const input = document.getElementById("appInput");
    if (!input || input.value.trim() === "") {
        alert("Please enter your Application Number");
        return;
    }

    const savedAppId = localStorage.getItem("app_id");
    if (input.value.trim() === savedAppId) {
        // Application number matches → redirect
        window.location.href = "track2.html";
    } else {
        alert("Invalid Application Number");
    }
}
function openMsg() { setTimeout(() => { document.getElementById("profile-Alert").style.display = "flex"; }, 100); setTimeout(() => { document.getElementById("profile-Alert").style.display = "none"; window.location.href = "profile.html"; }, 5000); }
function openDown() { setTimeout(() => { document.getElementById("successAlert").style.display = "flex"; }, 100); setTimeout(() => { document.getElementById("successAlert").style.display = "none"; window.location.href = "profile.html"; }, 5000); }
document.addEventListener("DOMContentLoaded", () => {
    const profileNameEl = document.getElementById("app_name");
    if (profileNameEl) {
        // Get applicant details from localStorage
        const applicant = JSON.parse(localStorage.getItem("applicantDetails"));
        // Set name if it exists
        profileNameEl.textContent = applicant && applicant.name ? applicant.name : "User";
    }
});

/* ===============================
   LOGIN / REGISTER
================================ */
function openLog1() {
    const user_id = document.getElementById("userid").value.trim();
    const pass_word = document.getElementById("password").value.trim();
    if (!user_id || !pass_word) { alert("All fields are required"); return; }
    openPage("process1.html");
}

function openLog() {
    const name = document.getElementById("name").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const otp = document.getElementById("otp").value.trim();
    const aadhaar = document.getElementById("a_number").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!name || !mobile || !otp || !aadhaar || !password) {
        alert("Please fill all the fields"); return;
    }
    if (mobile.length !== 10) { alert("Enter valid 10-digit mobile number"); return; }
    if (aadhaar.length !== 12) { alert("Enter valid 12-digit Aadhaar number"); return; }

    openPage("login.html");
}

/* ===============================
   STEP 1 – APPLICANT DETAILS
================================ */
function nextPro() {
    const applicant = {
        name: document.getElementById("name").value.trim(),
        gender: document.getElementById("gender").value,
        dob: document.getElementById("date").value.trim(),
        aadhaar: document.getElementById("a_number").value.trim(),
        mobile: document.getElementById("mobile").value.trim()
    };
    if (Object.values(applicant).includes("")) { alert("All fields are required"); return; }
    localStorage.setItem("applicantDetails", JSON.stringify(applicant));
    openPage("process2.html");
}

/* ===============================
   STEP 2 – ADDRESS DETAILS
================================ */
const districtSelect = document.getElementById("district");
const talukSelect = document.getElementById("taluk");
const villageSelect = document.getElementById("village");

const talukData = {
    Thoothukudi: {
        Ettayapuram: ["Ram Nagar", "Bharathipuram", "Samathuvapuram"],
        Erakaal: ["Anna Nagar", "Gandhi Nagar","Kadalaiyur"]
    },
    Kovilpatti: {
        Kovilpatti: ["Rajaji Nagar", "Vivekananda Nagar","Kanavaipuram"]
    },
    Virudhunagar: {
        VirudhunagarNorth: ["Nehru Nagar", "Jawahar Nagar"],
        VirudhunagarSouth: ["Ezhumalai","Parambupatti","Uppalai"]
    },
    Madurai: {
        Koripalayam: ["KK Nagar", "Anna Nagar"],
        MaduraiSouth: ["Avaniyapuram", "Thirupparankundram","Theppakulam"],
        Kalavasal: ["Usilampatti","Pazhanganatham","Yananimalai"]
    }
};


if (districtSelect && talukSelect && villageSelect) {
    districtSelect.addEventListener("change", () => {
        talukSelect.innerHTML = `<option value="">Select Taluk</option>`;
        villageSelect.innerHTML = `<option value="">Select Village/City</option>`;
        const selectedDistrict = districtSelect.value;
        if (!selectedDistrict) return;
        Object.keys(talukData[selectedDistrict]).forEach(taluk => {
            const option = document.createElement("option");
            option.value = taluk;
            option.textContent = taluk;
            talukSelect.appendChild(option);
        });
    });

    talukSelect.addEventListener("change", () => {
        villageSelect.innerHTML = `<option value="">Select Village/City</option>`;
        const district = districtSelect.value;
        const taluk = talukSelect.value;
        if (!district || !taluk) return;
        talukData[district][taluk].forEach(village => {
            const option = document.createElement("option");
            option.value = village;
            option.textContent = village;
            villageSelect.appendChild(option);
        });
    });
}


function openNext() {
    const district = districtSelect.value;
    const taluk = talukSelect.value;
    const village = villageSelect.value;
    const address = document.getElementById("address").value.trim();
    const pin = document.getElementById("pin").value.trim();
    if (!district || !taluk || !village || !address || !pin) { alert("Please fill all address details"); return; }
    if (pin.length !== 6) { alert("Enter valid 6-digit pincode"); return; }

    localStorage.setItem("addressDetails", JSON.stringify({ district, taluk, village, address, pin }));
    openPage("process3.html");
}

/* ===============================
   STEP 3 – FAMILY MEMBERS
================================ */
// Populate family members table on page load
document.addEventListener("DOMContentLoaded", () => {
    const tableBody = document.getElementById("ftablebody");
    if (!tableBody) return;

    const family = JSON.parse(localStorage.getItem("familyMembers")) || [];
    tableBody.innerHTML = ""; // Clear table first

    family.forEach(member => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${member.name}</td>
            <td>${member.relation}</td>
            <td>${member.age}</td>
            <td>${member.aadhaar}</td>
        `;
        tableBody.appendChild(row);
    });
});

// Render family table from localStorage
function renderFamilyTable() {
    const tableBody = document.getElementById("ftablebody");
    if (!tableBody) return;

    const family = JSON.parse(localStorage.getItem("familyMembers")) || [];
    tableBody.innerHTML = ""; // Clear table

    family.forEach((member, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${member.name}</td>
            <td>${member.relation}</td>
            <td>${member.age}</td>
            <td>${member.aadhaar}</td>
            <td>
                <button type="button" class="btn btn-danger btn-sm" onclick="deleteMember(${index})">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Add family member
function displayMember() {
    const name = document.getElementById("name").value.trim();
    const relation = document.getElementById("relation").value;
    const age = document.getElementById("age").value.trim();
    const aadhaar = document.getElementById("a_number").value.trim();

    if (!name || !relation || !age || !aadhaar) {
        alert("Please fill all family member details");
        return;
    }

    if (aadhaar.length !== 12) {
        alert("Enter valid 12-digit Aadhaar number");
        return;
    }

    let family = JSON.parse(localStorage.getItem("familyMembers")) || [];
    if (family.some(m => m.aadhaar === aadhaar)) {
        alert("This Aadhaar number is already added!");
        return;
    }

    family.push({ name, relation, age, aadhaar });
    localStorage.setItem("familyMembers", JSON.stringify(family));

    renderFamilyTable(); // Render after adding

    // Clear inputs
    document.getElementById("name").value = "";
    document.getElementById("relation").value = "";
    document.getElementById("age").value = "";
    document.getElementById("a_number").value = "";
}

// Delete member by index
function deleteMember(index) {
    let family = JSON.parse(localStorage.getItem("familyMembers")) || [];
    if (index < 0 || index >= family.length) return;

    family.splice(index, 1);
    localStorage.setItem("familyMembers", JSON.stringify(family));

    renderFamilyTable(); // Re-render table
}

// Render table on page load
document.addEventListener("DOMContentLoaded", () => {
    renderFamilyTable();
});

/* ===============================
   STEP 4 – UPLOADS
================================ */
function openUpload(inputId, btnId) {
    const input = document.getElementById(inputId);
    input.click();
    input.onchange = () => {
        if (input.files.length > 0) {
            const btn = document.getElementById(btnId);
            btn.textContent = "Uploaded"; btn.disabled = true;

            let uploads = JSON.parse(localStorage.getItem("uploadedDocs")) || [];
            if (!uploads.includes(inputId)) { uploads.push(inputId); localStorage.setItem("uploadedDocs", JSON.stringify(uploads)); }
        }
    };
}

function validateUploads() {
    const required = ["aadhaarProof","addressProof","incomeCertificate","passport","m_Certificate"];
    for (let id of required) {
        const input = document.getElementById(id);
        if (!input || input.files.length === 0) { alert("Please upload all required documents"); return; }
    }
    openPage("review.html");
}

/* ===============================
   FINAL SUBMIT
================================ */
function finalSubmit() {
    if (!document.getElementById("condition").checked) { alert("You must check the box!"); return; }
    openPage("success.html");
}

/* ===============================
   REVIEW PAGE DATA POPULATION
================================ */
document.addEventListener("DOMContentLoaded", () => {
    // Applicant
    const applicant = JSON.parse(localStorage.getItem("applicantDetails"));
    const applicantEl = document.getElementById("applicant");
    if (applicant && applicantEl) {
        applicantEl.innerHTML = `
            <p><b>Name:</b> ${applicant.name}</p>
            <p><b>Gender:</b> ${applicant.gender}</p>
            <p><b>DOB:</b> ${applicant.dob}</p>
            <p><b>Aadhaar:</b> ${applicant.aadhaar}</p>
            <p><b>Mobile:</b> ${applicant.mobile}</p>
        `;
    }

    // Address
    const address = JSON.parse(localStorage.getItem("addressDetails"));
    const addressEl = document.getElementById("address");
    if (address && addressEl) {
        addressEl.innerHTML = `
            <p><b>District:</b> ${address.district}</p>
            <p><b>Taluk:</b> ${address.taluk}</p>
            <p><b>Village:</b> ${address.village}</p>
            <p><b>Address:</b> ${address.address}</p>
            <p><b>Pincode:</b> ${address.pin}</p>
        `;
    }

    // Family Members
    const family = JSON.parse(localStorage.getItem("familyMembers")) || [];
    const familyBody = document.getElementById("family");
    if (familyBody) {
        familyBody.innerHTML = "";
        family.forEach(member => {
            familyBody.innerHTML += `<tr><td>${member.name}</td><td>${member.relation}</td><td>${member.age}</td><td>${member.aadhaar}</td></tr>`;
        });
    }

    // Uploaded Docs
    const uploads = JSON.parse(localStorage.getItem("uploadedDocs")) || [];
    const uploadsDiv = document.getElementById("uploads");
    if (uploadsDiv) {
        uploadsDiv.innerHTML = "";
        uploads.forEach(file => uploadsDiv.innerHTML += `<p>✔ ${file}</p>`);
    }
});

function openMsg() { setTimeout(() => { document.getElementById("profile-Alert").style.display = "flex"; }, 100); setTimeout(() => { document.getElementById("profile-Alert").style.display = "none"; window.location.href = "profile.html"; }, 5000); }
function sendOtp() { setTimeout(() => document.getElementById("otpAlert").style.display = "flex", 100); setTimeout(() => document.getElementById("otpAlert").style.display = "none", 5000); }
document.addEventListener("DOMContentLoaded", () => {
    // Application ID
    const appId = localStorage.getItem("app_id");
    if (appId) document.getElementById("app_id").textContent = appId;

    // Applicant Name
    const applicant = JSON.parse(localStorage.getItem("applicantDetails"));
    if (applicant && applicant.name) {
        document.getElementById("apply_name").textContent = applicant.name;
    }

    // Application Date (today's date)
    const today = new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    });
    document.getElementById("apply_date").textContent = today;
});

localStorage.setItem("applicantDetails")

console.log(localStorage.setItem("addressDetails"))

console.log(localStorage.setItem("familyMembers"))

console.log(localStorage.setItem("uploadedDocs"))


