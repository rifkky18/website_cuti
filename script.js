// ================================
// DATA KARYAWAN
// ================================

const employees = [
    {
        nama: "Dhafin",
        jabatan: "Staff IT",
        sisaCuti: 12
    },
    {
        nama: "Roi",
        jabatan: "Staff Marketing",
        sisaCuti: 10
    },
    {
        nama: "Iky",
        jabatan: "Staff Keuangan",
        sisaCuti: 8
    },
    {
        nama: "Bayu",
        jabatan: "Staff Operasional",
        sisaCuti: 14
    },
    {
        nama: "Arnold",
        jabatan: "Staff HRD",
        sisaCuti: 11
    }
];


// ================================
// AMBIL DATA CUTI
// ================================

let leaves = JSON.parse(localStorage.getItem("leaves")) || [];


// ================================
// NAVIGASI HALAMAN
// ================================

function showPage(pageName) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active-page");
    });

    document.getElementById(pageName).classList.add("active-page");


    const titles = {
        dashboard: "Dashboard",
        karyawan: "Data Karyawan",
        pengajuan: "Pengajuan Cuti",
        riwayat: "Riwayat Cuti"
    };

    document.getElementById("pageTitle").textContent = titles[pageName];


    const navLinks = document.querySelectorAll("nav a");

    navLinks.forEach(link => {
        link.classList.remove("active");
    });


    event.currentTarget?.classList.add("active");


    updateDashboard();
    renderLeaves();
}


// ================================
// FORM PENGAJUAN
// ================================

document.getElementById("leaveForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const jenis = document.getElementById("jenis").value;
    const mulai = document.getElementById("mulai").value;
    const selesai = document.getElementById("selesai").value;
    const alasan = document.getElementById("alasan").value;


    if (selesai < mulai) {
        alert("Tanggal selesai tidak boleh lebih awal dari tanggal mulai.");
        return;
    }


    const newLeave = {
        id: Date.now(),
        nama: nama,
        jenis: jenis,
        mulai: mulai,
        selesai: selesai,
        alasan: alasan,
        status: "Menunggu"
    };


    leaves.push(newLeave);

    localStorage.setItem("leaves", JSON.stringify(leaves));


    alert("Pengajuan cuti berhasil dikirim!");


    this.reset();

    renderLeaves();
    updateDashboard();

    showPage("riwayat");
});


// ================================
// TAMPILKAN DATA CUTI
// ================================

function renderLeaves() {

    const table = document.getElementById("leaveTable");
    const emptyMessage = document.getElementById("emptyMessage");

    table.innerHTML = "";


    if (leaves.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";


    leaves.forEach((leave, index) => {

        let statusClass = "";

        if (leave.status === "Menunggu") {
            statusClass = "waiting";
        }

        else if (leave.status === "Disetujui") {
            statusClass = "approved";
        }

        else if (leave.status === "Ditolak") {
            statusClass = "rejected";
        }


        let action = "";

        if (leave.status === "Menunggu") {

            action = `
                <button
                    class="action-btn approve-btn"
                    onclick="approveLeave(${leave.id})">
                    Setujui
                </button>

                <button
                    class="action-btn reject-btn"
                    onclick="rejectLeave(${leave.id})">
                    Tolak
                </button>
            `;

        } else {

            action = `
                <button
                    class="action-btn delete-btn"
                    onclick="deleteLeave(${leave.id})">
                    Hapus
                </button>
            `;
        }


        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>

            <td>
                <b>${leave.nama}</b>
            </td>

            <td>${leave.jenis}</td>

            <td>
                ${formatDate(leave.mulai)}
                <br>
                sampai
                <br>
                ${formatDate(leave.selesai)}
            </td>

            <td>${leave.alasan}</td>

            <td>
                <span class="status ${statusClass}">
                    ${leave.status}
                </span>
            </td>

            <td>
                ${action}
            </td>
        `;

        table.appendChild(row);
    });
}


// ================================
// SETUJUI CUTI
// ================================

function approveLeave(id) {

    const leave = leaves.find(item => item.id === id);

    if (!leave) return;


    leave.status = "Disetujui";


    localStorage.setItem("leaves", JSON.stringify(leaves));

    renderLeaves();
    updateDashboard();

    alert(`Pengajuan cuti ${leave.nama} telah disetujui.`);
}


// ================================
// TOLAK CUTI
// ================================

function rejectLeave(id) {

    const leave = leaves.find(item => item.id === id);

    if (!leave) return;


    leave.status = "Ditolak";


    localStorage.setItem("leaves", JSON.stringify(leaves));

    renderLeaves();
    updateDashboard();

    alert(`Pengajuan cuti ${leave.nama} telah ditolak.`);
}


// ================================
// HAPUS DATA
// ================================

function deleteLeave(id) {

    const confirmDelete = confirm(
        "Apakah Anda yakin ingin menghapus pengajuan ini?"
    );

    if (!confirmDelete) {
        return;
    }


    leaves = leaves.filter(item => item.id !== id);


    localStorage.setItem("leaves", JSON.stringify(leaves));

    renderLeaves();
    updateDashboard();
}


// ================================
// FORMAT TANGGAL
// ================================

function formatDate(date) {

    const options = {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    };

    return new Date(date).toLocaleDateString("id-ID", options);
}


// ================================
// UPDATE DASHBOARD
// ================================

function updateDashboard() {

    document.getElementById("totalKaryawan").textContent =
        employees.length;


    const menunggu = leaves.filter(
        item => item.status === "Menunggu"
    ).length;

    const disetujui = leaves.filter(
        item => item.status === "Disetujui"
    ).length;

    const ditolak = leaves.filter(
        item => item.status === "Ditolak"
    ).length;


    document.getElementById("totalMenunggu").textContent =
        menunggu;

    document.getElementById("totalDisetujui").textContent =
        disetujui;

    document.getElementById("totalDitolak").textContent =
        ditolak;
}


// ================================
// JALANKAN SAAT WEBSITE DIBUKA
// ================================

document.addEventListener("DOMContentLoaded", function() {

    renderLeaves();

    updateDashboard();

});