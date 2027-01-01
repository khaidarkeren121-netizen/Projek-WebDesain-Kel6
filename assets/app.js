// ==========================================
// DATA DESTINASI WISATA LAMPUNG
// ==========================================

const D = [
    [
        1,
        "Pantai Kyokko Beach",
        "Pantai",
        "kec.Padang Cermin, Kab. Pesawaran",
        "Pantai dengan garis pesisir panjang dan dikenal sebagai salah satu lokasi selancar di Lampung.",
        "https://comm2.tribunnews.com/travel/foto/bank/images/Kyokko-Beach-tempat-wisata-hits-di-Lampung-untuk-liburan-akhir-pekan1.jpg",
        "https://maps.app.goo.gl/bRp9FNKUp57onTy87?g_st=aw"
    ],

    [
        2,
        "Pulau Pahawang",
        "Pantai",
        "Pesawaran",
        "Kawasan pulau dengan panorama laut dan kegiatan wisata bahari. Ikuti aturan pengelola dan jaga lingkungan pesisir.",
        "https://img.cnt.traveloka.com/tvlk/blog/2024/08/shutterstock_2392736037.jpg?tr=q-70,c-at_max,w-1000,h-600",
        "https://www.google.com/maps/search/?api=1&query=Pulau+Pahawang+Lampung"
    ],

    [
        3,
        "Taman Nasional Way Kambas",
        "Alam",
        "Lampung Timur",
        "Kawasan konservasi yang menjadi habitat berbagai satwa, termasuk gajah Sumatra. Kunjungan mengikuti ketentuan pengelola.",
        "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1100&q=85",
        "https://www.google.com/maps/search/?api=1&query=Taman+Nasional+Way+Kambas"
    ],

    [
        4,
        "Air Terjun Putri Malu",
        "Alam",
        "Way Kanan",
        "Air terjun dengan suasana alam hijau yang dapat menjadi pilihan bagi pencinta alam.",
        "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1100&q=85",
        "https://www.google.com/maps/search/?api=1&query=Air+Terjun+Putri+Malu+Way+Kanan"
    ],

    [
        5,
        "Menara Siger",
        "Budaya",
        "Bakauheni",
        "Bangunan ikonik yang menjadi salah satu penanda wilayah Lampung dan lekat dengan identitas budaya daerah.",
        "https://ak-d.tripcdn.com/images/1i64f22344a5jmr4x5FB6_Q90.jpg?proc=source/trip",
        "https://www.google.com/maps/search/?api=1&query=Menara+Siger+Lampung"
    ],

    [
        6,
        "Pantai Mutun",
        "Pantai",
        "Pesawaran",
        "Pilihan rekreasi pesisir dekat Bandar Lampung dengan pemandangan pantai dan pulau di sekitarnya.",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTiRg5ERaiI4Mii1r2H0eOFq5zKKWW8GQJSYk1VuVbMW3p1wCXww5J5AM&s=10",
        "https://www.google.com/maps/search/?api=1&query=Pantai+Mutun+Lampung"
    ]
];


// ==========================================
// DATA KULINER KHAS LAMPUNG
// ==========================================

const F = [
    [
        "Seruit",
        "Hidangan tradisional",
        "Hidangan khas Lampung yang identik dengan ikan, sambal, dan pelengkap seperti tempoyak atau lalapan.",
        "https://7summitstravel.com/public/uploads/news-2699.jpg"
    ],

    [
        "Tempoyak",
        "Olahan durian fermentasi",
        "Olahan durian yang difermentasi dan kerap digunakan sebagai campuran sambal atau masakan.",
        "https://assets.promediateknologi.id/crop/0x0:0x0/1200x0/webp/photo/2023/02/16/1156203595.jpg"
    ],

    [
        "Gulai Taboh",
        "Masakan tradisional",
        "Masakan berkuah santan yang dikenal dalam tradisi kuliner Lampung, dipadukan dengan ikan atau sayuran.",
        "https://cdn0-production-images-kly.akamaized.net/dFuCP-7pAu-sBKZbw_gTfz7n7wk=/105x159:1000x663/1200x675/filters:quality(75):strip_icc():format(webp)/kly-media-production/medias/3257936/original/007226300_1601873351-shutterstock_1734013943.jpg"
    ],

    [
        "Engkak Ketan",
        "Kue tradisional",
        "Kue berlapis berbahan ketan dan santan dengan tekstur lembut serta rasa manis.",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHMpF45ZMpWjX-PWhpnsfBw-cOALDPLXWEwL9F9b6gNIgU2I-iVQ7vlNo2&s=10"
    ],

    [
        "Keripik Pisang",
        "Camilan khas",
        "Camilan renyah berbahan pisang yang populer sebagai oleh-oleh Lampung.",
        "https://image.idn.media/post/20251128/1000064595_2622ebf2-dff9-40be-aaa6-51ab311d370b.jpg"
    ],

    [
        "Kopi Lampung",
        "Minuman daerah",
        "Lampung dikenal sebagai salah satu daerah penghasil kopi. Menikmati kopi lokal bagian dari pengalaman mengenal daerah.",
        "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhbqD8sNMRyagABpO-PEIocd1OgvsfQLT1foM6cKyvjvsCcLrmjz59CfUvEirvpGcmB_MByOWGSlcadM-wRwuOxBI8fqLqPA9F_Y1gwiM8azFpZ8d3y8bcEPhuzhL6IpaTW_zpsKGZvamI/s1600/Jenis-Jenis+Kopi+Lampung+Yang+Nikmat.jpg"
    ]
];


// ==========================================
// FUNGSI PEMBANTU
// ==========================================

const $ = (selector) => {
    return document.querySelector(selector);
};


// ==========================================
// MEMBUAT KARTU DESTINASI
// ==========================================

function dc(d) {
    return `
        <article class="card">

            <a href="detail.html?id=${d[0]}">
                <img
                    src="${d[5]}"
                    alt="${d[1]}"
                    loading="lazy"
                >
            </a>

            <div>
                <small>
                    ${d[2]} · ${d[3]}
                </small>

                <h3>${d[1]}</h3>

                <p>${d[4]}</p>

                <a
                    class="read"
                    href="detail.html?id=${d[0]}"
                >
                    Baca cerita ↗
                </a>
            </div>

        </article>
    `;
}


// ==========================================
// MEMBUAT KARTU KULINER
// ==========================================

function fc(f) {
    return `
        <article class="card food">

            <img
                src="${f[3]}"
                alt="${f[0]}"
                loading="lazy"
            >

            <div>
                <small>${f[1]}</small>

                <h3>${f[0]}</h3>

                <p>${f[2]}</p>
            </div>

        </article>
    `;
}


// ==========================================
// MENJALANKAN PROGRAM
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // --------------------------------------
    // MENU NAVIGASI
    // --------------------------------------

    const menu = $(".menu");
    const nav = $("nav");

    if (menu) {
        menu.onclick = () => {
            nav.classList.toggle("open");
        };
    }


    // --------------------------------------
    // DESTINASI DI HALAMAN BERANDA
    // --------------------------------------

    if ($("#home-dest")) {
        $("#home-dest").innerHTML = D
            .slice(0, 3)
            .map(dc)
            .join("");
    }


    // --------------------------------------
    // KULINER DI HALAMAN BERANDA
    // --------------------------------------

    if ($("#home-food")) {
        $("#home-food").innerHTML = F
            .slice(0, 3)
            .map(fc)
            .join("");
    }


    // --------------------------------------
    // SEMUA KULINER
    // --------------------------------------

    if ($("#foods")) {
        $("#foods").innerHTML = F
            .map(fc)
            .join("");
    }


    // --------------------------------------
    // DAFTAR DESTINASI
    // --------------------------------------

    if ($("#dest-grid")) {

        const cat = $("#cat");
        const s = $("#search");

        function render() {

            let a = D.filter((d) => {

                const kategoriCocok =
                    cat.value === "semua" ||
                    d[2] === cat.value;

                const pencarianCocok =
                    (d[1] + " " + d[3])
                        .toLowerCase()
                        .includes(s.value.toLowerCase());

                return kategoriCocok && pencarianCocok;

            });

            $("#dest-grid").innerHTML = a
                .map(dc)
                .join("");

            $("#count").textContent =
                a.length + " destinasi ditemukan";

            $("#empty").hidden = !!a.length;
        }


        // Filter berdasarkan kategori

        cat.onchange = render;


        // Pencarian destinasi

        s.oninput = render;


        // Tombol reset

        $("#reset").onclick = () => {

            cat.value = "semua";

            s.value = "";

            render();

        };


        // Tampilkan destinasi pertama kali

        render();

    }


    // --------------------------------------
    // HALAMAN DETAIL DESTINASI
    // --------------------------------------

    if ($("#detail")) {

        const id = Number(
            new URLSearchParams(location.search).get("id")
        );

        const d = D.find((x) => x[0] === id) || D[0];

        document.title = d[1] + " | Explore Lampung";

        $("#detail").innerHTML = `
            <article class="detail">

                <img
                    src="${d[5]}"
                    alt="${d[1]}"
                >

                <div>

                    <small>
                        ${d[2]} · ${d[3]}
                    </small>

                    <h1>${d[1]}</h1>

                    <p class="lead">
                        ${d[4]}
                    </p>

                    <h2>Catatan perjalanan</h2>

                    <p>
                        Sebelum berkunjung, periksa informasi akses,
                        cuaca, jam operasional, biaya, dan ketentuan
                        dari pengelola setempat. Jaga kebersihan serta
                        hormati lingkungan dan masyarakat sekitar.
                    </p>

                    <a
                        class="btn"
                        href="${d[6]}"
                        target="_blank"
                        rel="noopener"
                    >
                        Lihat lokasi di Google Maps ↗
                    </a>

                </div>

            </article>
        `;

    }

});