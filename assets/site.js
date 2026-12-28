
(function () {

    /* ==================================================
       01. SHARED DATA AND HELPER FUNCTIONS
       ================================================== */

    // Load website data from assets/data.js
    const data = window.ACADEMIC;

    // Escape special HTML characters before displaying data
    const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[c]));

    // Shortcut for retrieving an HTML element by its ID
    const $ = id => document.getElementById(id);


    /* ==================================================
       02. MOBILE NAVIGATION
       ================================================== */

    const nav = $("nav");
    const menu = $("menu");

    if (menu && nav) {

        // Open or close the mobile navigation menu
        menu.addEventListener("click", () => {

            const open = nav.classList.toggle("open");

            menu.setAttribute("aria-expanded", open);
            menu.textContent = open ? "Close" : "Menu";

        });

        // Close the mobile menu when a navigation item is selected
        nav.addEventListener("click", () => {

            nav.classList.remove("open");

            menu.setAttribute("aria-expanded", "false");
            menu.textContent = "Menu";

        });

    }


    /* ==================================================
       03. PUBLICATION TEMPLATE
       ================================================== */

    // Generate the HTML for an individual publication
    const pub = p => `
        <article class="pub-row">

            <div class="pub-year">
                ${esc(p.year)}
            </div>

            <div>
                <h3>${esc(p.title)}</h3>

                <p class="meta">
                    ${esc(p.authors)}
                </p>

                <div class="venue">
                    ${esc(p.venue)}
                </div>
            </div>

        </article>
    `;


    /* ==================================================
       04. RESEARCH AREA ACCENT COLORS
       ================================================== */

    /*
        These colors control the top border of each research
        project card on both the personal academic website
        and the AIM Lab website.

        Research area names must match the corresponding
        area values in assets/data.js.
    */

    const accent = {

        "Generative AI":              "#488f8f", // Teal
        "Applied ML":                 "#678ba9", // Steel blue
        "Responsible AI & Education": "#bc905c", // Muted gold
        "Intelligent Systems":        "#8b719f"  // Muted purple

    };


    /* ==================================================
       05. RESEARCH PROJECT CARD TEMPLATE
       ================================================== */

    /*
        Generate an individual research project card.

        The prefix determines the relative path to the
        project detail page:

        Personal website: "aimlab/"
        AIM Lab website:  ""
    */

    const card = (p, prefix) => `
        <article class="project-card"
                 style="--cardaccent:${accent[p.area] ?? "#7ea4af"}">

            <div class="card-body">

                <span class="tag">
                    ${esc(p.area)}
                </span>

                <h3>${esc(p.title)}</h3>

                <p>${esc(p.summary)}</p>

                <a href="${prefix}project.html?id=${encodeURIComponent(p.id)}">
                    Project details
                </a>

            </div>

        </article>
    `;


    /* ==================================================
       06. SHARED SEARCH AND FILTER HELPERS
       ================================================== */

    // Populate a dropdown menu with available filter options
    const fillOptions = (el, options) => {

        // Stop if the dropdown does not exist on the current page
        if (!el) {
            return;
        }

        for (const v of options) {

            const opt = document.createElement("option");

            opt.value = v;
            opt.textContent = v;

            el.append(opt);

        }

    };


    // Perform a case-insensitive search across all record values
    const match = (p, q) => Object.values(p)
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase().trim());


    /* ==================================================
       07. HOMEPAGE PUBLICATIONS
       ================================================== */

    /*
        Display the first three publications from data.js
        on the personal academic homepage.

        Publication ordering is controlled by data.js.
    */

    if ($("home-pubs")) {

        $("home-pubs").innerHTML = data.publications
            .slice(0, 3)
            .map(pub)
            .join("");

    }


    /* ==================================================
       08. FEATURED RESEARCH PROJECTS
       ================================================== */

    /*
        Display all projects marked as featured: true
        in assets/data.js.

        This section is shared by the personal research
        page and the AIM Lab homepage.

        To add or remove featured projects, update the
        featured property in data.js.
    */

    if ($("featured-projects")) {

        $("featured-projects").innerHTML = data.projects

            // Select only featured projects
            .filter(p => p.featured)

            // Generate cards with the appropriate relative path
            .map(p => card(
                p,
                document.body.classList.contains("lab")
                    ? ""
                    : "aimlab/"
            ))

            // Combine all cards into one HTML string
            .join("");

    }


    /* ==================================================
       09. PUBLICATION SEARCH AND FILTERING
       ================================================== */

    if ($("publications-list")) {

        // Retrieve search and filter controls
        const search = $("pub-search");
        const year = $("pub-year");
        const area = $("pub-area");


        // Populate publication years in descending order
        fillOptions(
            year,
            [...new Set(data.publications.map(p => p.year))]
                .sort((a, b) => b - a)
        );


        // Populate available publication research areas
        fillOptions(
            area,
            [...new Set(data.publications.map(p => p.area))]
        );


        // Filter and display matching publications
        const draw = () => {

            // Apply search, year, and research area filters
            const arr = data.publications.filter(p =>

                match(p, search.value) &&

                (!year.value || String(p.year) === year.value) &&

                (!area.value || p.area === area.value)

            );


            // Update the number of matching publications
            $("pub-count").textContent =
                arr.length + " of " +
                data.publications.length + " publications";


            // Display matching publications or an empty-state message
            $("publications-list").innerHTML = arr.length

                ? arr.map(pub).join("")

                : '<p class="empty">No matching publications. Try another search.</p>';

        };


        // Refresh results whenever a search or filter changes
        search.addEventListener("input", draw);
        year.addEventListener("change", draw);
        area.addEventListener("change", draw);


        // Display the initial publication list
        draw();

    }


    /* ==================================================
       10. RESEARCH PROJECT SEARCH AND FILTERING
       ================================================== */

    /*
        Display research projects on the AIM Lab projects page.

        The project order is preserved from the projects
        array in assets/data.js.
    */

    if ($("project-list")) {

        // Retrieve search and filter controls
        const search = $("project-search");
        const area = $("project-area");
        const kind = $("project-kind");


        // Populate available research areas
        fillOptions(
            area,
            [...new Set(data.projects.map(p => p.area))]
        );


        // Populate available project categories
        fillOptions(
            kind,
            [...new Set(data.projects.map(p => p.kind))]
        );


        // Filter and display matching research projects
        const draw = () => {

            // Apply search, research area, and category filters
            const arr = data.projects.filter(p =>

                match(p, search.value) &&

                (!area.value || p.area === area.value) &&

                (!kind.value || p.kind === kind.value)

            );


            // Update the number of matching projects
            $("project-count").textContent =
                arr.length + " of " +
                data.projects.length + " projects";


            // Display matching project cards or an empty-state message
            $("project-list").innerHTML = arr.length

                ? arr.map(p => card(p, "")).join("")

                : '<p class="empty">No matching projects. Try another search.</p>';

        };


        // Refresh results whenever a search or filter changes
        search.addEventListener("input", draw);
        area.addEventListener("change", draw);
        kind.addEventListener("change", draw);


        // Display the initial project list
        draw();

    }


    /* ==================================================
       11. DYNAMIC RESEARCH PROJECT DETAIL PAGE
       ================================================== */

    /*
        All individual research projects use project.html.

        The project ID is obtained from the URL.

        Example:
        project.html?id=rag-education

        Project information is retrieved from data.js,
        eliminating the need for separate HTML files
        for each research project.
    */

    if ($("project-detail")) {

        // Find the project matching the ID in the URL
        const p = data.projects.find(
            x => x.id === new URLSearchParams(location.search).get("id")
        );


        // Display an error message if the project does not exist
        if (!p) {

            $("project-detail").innerHTML = `
                <h1>Project not found</h1>

                <p><a href="projects.html">Browse all research projects</a>.</p>
            `;

            return;

        }


        // Update the browser tab title
        document.title = p.title + " | AIM Lab";


        // Generate the complete project detail page
        $("project-detail").innerHTML = `

            <!-- Breadcrumb navigation -->
            <p class="breadcrumb">
                <a href="projects.html">Research projects</a> / ${esc(p.area)}
            </p>


            <!-- Project category -->
            <span class="tag">
                ${esc(p.kind)}
            </span>


            <!-- Project title -->
            <h1 style="font-size:clamp(2.5rem,5vw,4rem)">
                ${esc(p.title)}
            </h1>


            <!-- Short project summary -->
            <p class="lede" style="margin-top:20px">
                ${esc(p.summary)}
            </p>


            <!-- Detailed project overview -->
            <h2>Overview</h2>

            <p>${esc(p.detail)}</p>


            <!-- Research topics and focus -->
            <h2>Research focus</h2>

            <p>${esc(p.focus)}</p>


            <!-- Contributors (displayed only when available) -->
            ${p.contributors ? `

                <h2>Contributors</h2>

                <p>${esc(p.contributors)}</p>

            ` : ''}


            <!-- Related publication (displayed only when available) -->
            ${p.related ? `

                <h2>Related publication</h2>

                <p>${esc(p.related)}</p>

                <p>
                    <a href="../publications.html">View publication list</a>
                </p>

            ` : ''}


            <!-- Project navigation and contact buttons -->
            <div class="button-row">

                <a class="btn secondary" href="projects.html">
                    Browse all projects
                </a>

                <a class="btn" href="mailto:rnoel@tlu.edu">
                    Contact the lab
                </a>

            </div>

        `;

    }


    /* ==================================================
       12. TEACHING PAGE: COURSE LIST
       ================================================== */

    // Generate the course list using course data from data.js
    if ($("course-list")) {

        $("course-list").innerHTML = data.courses

            .map(c => `
                <article class="course">
                    <span>${esc(c[0])}</span><strong>${esc(c[1])}</strong>
                </article>
            `)

            .join("");

    }


    /* ==================================================
       13. CURRICULUM VITAE: PUBLICATIONS
       ================================================== */

    // Generate publication citations for the CV page
    if ($("cv-pubs")) {

        $("cv-pubs").innerHTML = data.publications

            .map(p => `
                <li>${esc(p.authors)}. (${esc(p.year)}). <strong>${esc(p.title)}</strong>. ${esc(p.venue)}.</li>
            `)

            .join("");

    }


    /* ==================================================
       14. CURRICULUM VITAE: COURSES
       ================================================== */

    // Generate the list of courses taught for the CV page
    if ($("cv-courses")) {

        $("cv-courses").innerHTML = data.courses

            .map(c => `
                <li>${esc(c[0])} — ${esc(c[1])}</li>
            `)

            .join("");

    }


    /* ==================================================
       15. CURRICULUM VITAE: PRINT FUNCTIONALITY
       ================================================== */

    // Open the browser print dialog when the print button is clicked
    if ($("print-cv")) {

        $("print-cv").addEventListener("click", () => {

            window.print();

        });

    }

})();
