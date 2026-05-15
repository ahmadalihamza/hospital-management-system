// =========================
// SHOW/HIDE PASSWORD
// =========================

const showPassword = document.getElementById("showPassword");

if(showPassword){

    showPassword.addEventListener("change", function(){

        const password = document.getElementById("password");

        if(this.checked){
            password.type = "text";
        }else{
            password.type = "password";
        }

    });

}

// =========================
// LOGIN FUNCTION
// =========================

function login(){

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if(email === "admin@hospital.com" && password === "123456"){

        alert("Login Successful");

        window.location.href = "dashboard.html";

    }else{

        alert("Invalid Credentials");

    }

}
// =========================
// REAL TIME CLOCK
// =========================

function updateClock(){

    const clock = document.getElementById("clock");

    if(clock){

        const now = new Date();

        clock.innerHTML = now.toLocaleString();

    }

}

setInterval(updateClock, 1000);

// =========================
// CHART JS
// =========================

const chartCanvas = document.getElementById("hospitalChart");

if(chartCanvas){

    new Chart(chartCanvas, {

        type: 'bar',

        data: {

            labels: [
                'Patients',
                'Doctors',
                'Appointments',
                'Revenue',
                'Emergency'
            ],

            datasets: [{

                label: 'Hospital Data',

                data: [1200, 85, 56, 125, 14],

                borderWidth: 1

            }]

        },

        options: {

            responsive: true,

            scales: {

                y: {

                    beginAtZero: true

                }

            }

        }

    });

}
// =========================
// PATIENT STORAGE
// =========================

let patients = JSON.parse(localStorage.getItem("patients")) || [];

// =========================
// RENDER PATIENTS
// =========================

function renderPatients(data = patients){

    const tableBody = document.getElementById("patientTableBody");

    if(!tableBody) return;

    tableBody.innerHTML = "";

    data.forEach((patient, index) => {

        tableBody.innerHTML += `

            <tr>

                <td>${patient.id}</td>
                <td>${patient.name}</td>
                <td>${patient.age}</td>
                <td>${patient.gender}</td>
                <td>${patient.blood}</td>
                <td>${patient.disease}</td>

                <td>

                    <button class="edit-btn"
                        onclick="editPatient(${index})">

                        Edit

                    </button>

                    <button class="delete-btn"
                        onclick="deletePatient(${index})">

                        Delete

                    </button>

                </td>

            </tr>

        `;

    });

}

// =========================
// ADD PATIENT
// =========================

function addPatient(){

    const name = document.getElementById("patientName").value;
    const age = document.getElementById("patientAge").value;
    const gender = document.getElementById("patientGender").value;
    const contact = document.getElementById("patientContact").value;
    const address = document.getElementById("patientAddress").value;
    const blood = document.getElementById("patientBlood").value;
    const disease = document.getElementById("patientDisease").value;
    const emergency = document.getElementById("patientEmergency").value;

    if(
        name === "" ||
        age === "" ||
        contact === ""
    ){

        alert("Please fill all required fields");
        return;

    }

    const patient = {

        id: "P" + Date.now(),

        name,
        age,
        gender,
        contact,
        address,
        blood,
        disease,
        emergency

    };

    patients.push(patient);

    localStorage.setItem(
        "patients",
        JSON.stringify(patients)
    );

    renderPatients();

    alert("Patient Added Successfully");

    clearPatientForm();

}

// =========================
// CLEAR FORM
// =========================

function clearPatientForm(){

    document.getElementById("patientName").value = "";
    document.getElementById("patientAge").value = "";
    document.getElementById("patientContact").value = "";
    document.getElementById("patientAddress").value = "";
    document.getElementById("patientDisease").value = "";
    document.getElementById("patientEmergency").value = "";

}

// =========================
// DELETE PATIENT
// =========================

function deletePatient(index){

    if(confirm("Delete this patient?")){

        patients.splice(index, 1);

        localStorage.setItem(
            "patients",
            JSON.stringify(patients)
        );

        renderPatients();

    }

}

// =========================
// EDIT PATIENT
// =========================

function editPatient(index){

    const patient = patients[index];

    document.getElementById("patientName").value = patient.name;
    document.getElementById("patientAge").value = patient.age;
    document.getElementById("patientContact").value = patient.contact;
    document.getElementById("patientAddress").value = patient.address;
    document.getElementById("patientDisease").value = patient.disease;
    document.getElementById("patientEmergency").value = patient.emergency;

    deletePatient(index);

}

// =========================
// SEARCH PATIENT
// =========================

const searchPatient =
    document.getElementById("searchPatient");

if(searchPatient){

    searchPatient.addEventListener("keyup", function(){

        const value =
            this.value.toLowerCase();

        const filteredPatients =
            patients.filter(patient =>

                patient.name.toLowerCase().includes(value)

            );

        renderPatients(filteredPatients);

    });

}

// =========================
// INITIAL RENDER
// =========================

renderPatients();
// =========================
// DOCTOR STORAGE
// =========================

let doctors =
    JSON.parse(localStorage.getItem("doctors")) || [];

// =========================
// RENDER DOCTORS
// =========================

function renderDoctors(data = doctors){

    const container =
        document.getElementById("doctorContainer");

    if(!container) return;

    container.innerHTML = "";

    data.forEach((doctor, index) => {

        container.innerHTML += `

            <div class="doctor-card">

                <h3>${doctor.name}</h3>

                <p>
                    <strong>Specialization:</strong>
                    ${doctor.specialization}
                </p>

                <p>
                    <strong>Working Days:</strong>
                    ${doctor.days}
                </p>

                <p>
                    <strong>Timing:</strong>
                    ${doctor.timing}
                </p>

                <p>

                    <span class="${
                        doctor.status === 'Available'
                        ? 'available'
                        : 'busy'
                    }">

                        ${doctor.status}

                    </span>

                </p>

                <div class="card-buttons">

                    <button class="edit-btn"
                        onclick="editDoctor(${index})">

                        Edit

                    </button>

                    <button class="delete-btn"
                        onclick="deleteDoctor(${index})">

                        Delete

                    </button>

                </div>

            </div>

        `;

    });

}

// =========================
// ADD DOCTOR
// =========================

function addDoctor(){

    const name =
        document.getElementById("doctorName").value;

    const specialization =
        document.getElementById("doctorSpecialization").value;

    const days =
        document.getElementById("doctorDays").value;

    const timing =
        document.getElementById("doctorTiming").value;

    const status =
        document.getElementById("doctorStatus").value;

    if(
        name === "" ||
        days === "" ||
        timing === ""
    ){

        alert("Please fill all fields");
        return;

    }

    const doctor = {

        name,
        specialization,
        days,
        timing,
        status

    };

    doctors.push(doctor);

    localStorage.setItem(
        "doctors",
        JSON.stringify(doctors)
    );

    renderDoctors();

    alert("Doctor Added Successfully");

    clearDoctorForm();

}

// =========================
// CLEAR FORM
// =========================

function clearDoctorForm(){

    document.getElementById("doctorName").value = "";
    document.getElementById("doctorDays").value = "";
    document.getElementById("doctorTiming").value = "";

}

// =========================
// DELETE DOCTOR
// =========================

function deleteDoctor(index){

    if(confirm("Delete this doctor?")){

        doctors.splice(index, 1);

        localStorage.setItem(
            "doctors",
            JSON.stringify(doctors)
        );

        renderDoctors();

    }

}

// =========================
// EDIT DOCTOR
// =========================

function editDoctor(index){

    const doctor = doctors[index];

    document.getElementById("doctorName").value =
        doctor.name;

    document.getElementById("doctorDays").value =
        doctor.days;

    document.getElementById("doctorTiming").value =
        doctor.timing;

    deleteDoctor(index);

}

// =========================
// SEARCH DOCTOR
// =========================

const searchDoctor =
    document.getElementById("searchDoctor");

if(searchDoctor){

    searchDoctor.addEventListener("keyup", function(){

        const value =
            this.value.toLowerCase();

        const filteredDoctors =
            doctors.filter(doctor =>

                doctor.name
                .toLowerCase()
                .includes(value)

            );

        renderDoctors(filteredDoctors);

    });

}

// =========================
// INITIAL RENDER
// =========================

renderDoctors();
// =========================
// APPOINTMENTS STORAGE
// =========================

let appointments =
    JSON.parse(localStorage.getItem("appointments")) || [];

// =========================
// LOAD DROPDOWNS
// =========================

function loadDropdowns(){

    const patientSelect =
        document.getElementById("appPatient");

    const doctorSelect =
        document.getElementById("appDoctor");

    if(!patientSelect || !doctorSelect) return;

    const patients =
        JSON.parse(localStorage.getItem("patients")) || [];

    const doctors =
        JSON.parse(localStorage.getItem("doctors")) || [];

    patientSelect.innerHTML = "";

    doctorSelect.innerHTML = "";

    patients.forEach(p => {

        patientSelect.innerHTML +=
        `<option>${p.name}</option>`;

    });

    doctors.forEach(d => {

        doctorSelect.innerHTML +=
        `<option>${d.name}</option>`;

    });

}

// =========================
// BOOK APPOINTMENT
// =========================

function bookAppointment(){

    const patient =
        document.getElementById("appPatient").value;

    const doctor =
        document.getElementById("appDoctor").value;

    const date =
        document.getElementById("appDate").value;

    const time =
        document.getElementById("appTime").value;

    const reason =
        document.getElementById("appReason").value;

    if(!patient || !doctor || !date || !time){

        alert("Fill all fields");
        return;

    }

    const appointment = {

        patient,
        doctor,
        date,
        time,
        reason,
        status: "Booked"

    };

    appointments.push(appointment);

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );

    renderAppointments();

    alert("Appointment Booked Successfully");

}

// =========================
// RENDER APPOINTMENTS
// =========================

function renderAppointments(){

    const table =
        document.getElementById("appointmentTable");

    if(!table) return;

    table.innerHTML = "";

    appointments.forEach((a, index) => {

        table.innerHTML += `

            <tr>

                <td>${a.patient}</td>
                <td>${a.doctor}</td>
                <td>${a.date}</td>
                <td>${a.time}</td>
                <td>${a.reason}</td>

                <td>
                    <span class="status-booked">
                        ${a.status}
                    </span>
                </td>

                <td>

                    <button class="edit-btn"
                        onclick="cancelAppointment(${index})">

                        Cancel

                    </button>

                </td>

            </tr>

        `;

    });

}

// =========================
// CANCEL APPOINTMENT
// =========================

function cancelAppointment(index){

    appointments[index].status = "Cancelled";

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );

    renderAppointments();

}

// =========================
// INIT
// =========================

loadDropdowns();
renderAppointments();
// =========================
// BILLING STORAGE
// =========================

let bills =
    JSON.parse(localStorage.getItem("bills")) || [];

// =========================
// LOAD PATIENTS FOR BILLING
// =========================

function loadBillingPatients(){

    const select =
        document.getElementById("billPatient");

    if(!select) return;

    const patients =
        JSON.parse(localStorage.getItem("patients")) || [];

    select.innerHTML = "";

    patients.forEach(p => {

        select.innerHTML +=
        `<option>${p.name}</option>`;

    });

}

// =========================
// CALCULATE TOTAL
// =========================

function calculateTotal(){

    const consult =
        parseFloat(document.getElementById("consultFee").value) || 0;

    const medicine =
        parseFloat(document.getElementById("medicineFee").value) || 0;

    const test =
        parseFloat(document.getElementById("testFee").value) || 0;

    const room =
        parseFloat(document.getElementById("roomFee").value) || 0;

    const subtotal =
        consult + medicine + test + room;

    const tax =
        subtotal * 0.10;

    const total =
        subtotal + tax;

    return { subtotal, tax, total };

}

// =========================
// GENERATE BILL
// =========================

function generateBill(){

    const patient =
        document.getElementById("billPatient").value;

    if(!patient){

        alert("Select patient");
        return;

    }

    const calc =
        calculateTotal();

    const bill = {

        patient,
        subtotal: calc.subtotal,
        tax: calc.tax,
        total: calc.total,
        status: "Pending"

    };

    bills.push(bill);

    localStorage.setItem(
        "bills",
        JSON.stringify(bills)
    );

    renderBills();

    alert("Invoice Generated Successfully");

}

// =========================
// RENDER BILLS
// =========================

function renderBills(){

    const table =
        document.getElementById("billTable");

    if(!table) return;

    table.innerHTML = "";

    bills.forEach((b, index) => {

        table.innerHTML += `

            <tr>

                <td>${b.patient}</td>
                <td>$${b.total.toFixed(2)}</td>
                <td>$${b.tax.toFixed(2)}</td>

                <td>
                    <span class="pending">
                        ${b.status}
                    </span>
                </td>

                <td>

                    <button class="edit-btn"
                        onclick="markPaid(${index})">

                        Paid

                    </button>

                    <button class="delete-btn"
                        onclick="deleteBill(${index})">

                        Delete

                    </button>

                </td>

            </tr>

        `;

    });

}

// =========================
// MARK PAID
// =========================

function markPaid(index){

    bills[index].status = "Paid";

    localStorage.setItem(
        "bills",
        JSON.stringify(bills)
    );

    renderBills();

}

// =========================
// DELETE BILL
// =========================

function deleteBill(index){

    if(confirm("Delete this invoice?")){

        bills.splice(index, 1);

        localStorage.setItem(
            "bills",
            JSON.stringify(bills)
        );

        renderBills();

    }

}

// =========================
// INIT
// =========================

loadBillingPatients();
renderBills();

let prescriptions = JSON.parse(localStorage.getItem("prescriptions")) || [];

function loadPrescriptionDropdowns(){

let p = JSON.parse(localStorage.getItem("patients")) || [];
let d = JSON.parse(localStorage.getItem("doctors")) || [];

let pp = document.getElementById("prePatient");
let dd = document.getElementById("preDoctor");

if(!pp || !dd) return;

pp.innerHTML = "";
dd.innerHTML = "";

p.forEach(x => pp.innerHTML += `<option>${x.name}</option>`);
d.forEach(x => dd.innerHTML += `<option>${x.name}</option>`);
}

function addPrescription(){

let obj = {
patient: prePatient.value,
doctor: preDoctor.value,
medicine: medicine.value,
dosage: dosage.value,
instructions: instructions.value
};

prescriptions.push(obj);
localStorage.setItem("prescriptions", JSON.stringify(prescriptions));

renderPrescriptions();
}

function renderPrescriptions(){

let table = document.getElementById("preTable");
if(!table) return;

table.innerHTML = "";

prescriptions.forEach(p => {
table.innerHTML += `
<tr>
<td>${p.patient}</td>
<td>${p.doctor}</td>
<td>${p.medicine}</td>
<td>${p.dosage}</td>
</tr>
`;
});
}

loadPrescriptionDropdowns();
renderPrescriptions();
// =========================
// ADMIN DASHBOARD LOGIC
// =========================

function loadAdminStats(){

// Get data from localStorage
let patients = JSON.parse(localStorage.getItem("patients")) || [];
let doctors = JSON.parse(localStorage.getItem("doctors")) || [];
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
let bills = JSON.parse(localStorage.getItem("bills")) || [];

// COUNT VALUES
let totalPatients = patients.length;
let totalDoctors = doctors.length;
let totalAppointments = appointments.length;

// CALCULATE REVENUE
let totalRevenue = bills.reduce((sum, b) => sum + (b.total || 0), 0);

// UPDATE UI
document.getElementById("totalPatients").innerText = totalPatients;
document.getElementById("totalDoctors").innerText = totalDoctors;
document.getElementById("totalAppointments").innerText = totalAppointments;
document.getElementById("totalRevenue").innerText = "$" + totalRevenue.toFixed(2);

}

// =========================
// ADMIN CHART
// =========================

function loadAdminChart(){

let ctx = document.getElementById("adminChart");

if(!ctx) return;

new Chart(ctx, {

type: "doughnut",

data: {

labels: ["Patients", "Doctors", "Appointments", "Revenue"],

datasets: [{

data: [

JSON.parse(localStorage.getItem("patients") || "[]").length,

JSON.parse(localStorage.getItem("doctors") || "[]").length,

JSON.parse(localStorage.getItem("appointments") || "[]").length,

JSON.parse(localStorage.getItem("bills") || "[]")
.reduce((s,b)=>s+(b.total||0),0)

],

backgroundColor: [
"#1e88e5",
"#22c55e",
"#f59e0b",
"#ef4444"
]

}]

}

});

}

// =========================
// ACTIVITY LOG (FAKE REALISTIC DATA)
// =========================

function loadActivityLog(){

let table = document.getElementById("activityLog");

if(!table) return;

let logs = [

{module:"Patients", action:"New Patient Added", status:"Success"},
{module:"Doctors", action:"Doctor Scheduled", status:"Success"},
{module:"Appointments", action:"Appointment Booked", status:"Success"},
{module:"Billing", action:"Invoice Generated", status:"Pending"}

];

table.innerHTML = "";

logs.forEach(l => {

table.innerHTML += `

<tr>

<td>${l.module}</td>
<td>${l.action}</td>
<td>
<span class="badge-green">${l.status}</span>
</td>

</tr>

`;

});

}

// =========================
// INIT
// =========================

loadAdminStats();
loadAdminChart();
loadActivityLog();