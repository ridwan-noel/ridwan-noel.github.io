(function () {
    "use strict";

    // ==================================================
    // 01. PAGE ELEMENTS AND PROJECT DATA
    // ==================================================

    const list = document.getElementById("capstone-list");

    // This script only runs on the senior seminar archive.
    if (!list) {
        return;
    }

    const form = document.getElementById("capstone-filters");
    const search = document.getElementById("capstone-search");
    const semester = document.getElementById("capstone-semester");
    const area = document.getElementById("capstone-area");
    const count = document.getElementById("capstone-count");
    const reset = document.getElementById("capstone-reset");

    if (!Array.isArray(window.ACADEMIC_CAPSTONES)) {
        count.textContent = "The project archive could not be loaded.";
        return;
    }

    const projects = window.ACADEMIC_CAPSTONES;


    // ==================================================
    // 02. SHARED UTILITIES
    // ==================================================

    // Use textContent so project data cannot be interpreted as HTML.
    function element(tag, className, content) {
        const node = document.createElement(tag);

        if (className) {
            node.className = className;
        }

        if (content !== undefined) {
            node.textContent = content;
        }

        return node;
    }

    // Sort semesters newest first, regardless of the data array order.
    function semesterOrder(value) {
        const [term, year] = value.split(" ");
        const termOrder = { Spring: 1, Summer: 2, Fall: 3 };

        return Number(year) * 10 + (termOrder[term] || 0);
    }

    function addOptions(select, values) {
        values.forEach(value => {
            const option = element("option", "", value);
            option.value = value;
            select.append(option);
        });
    }

    // Make searches case-insensitive and insensitive to punctuation.
    function normalize(value) {
        return String(value)
            .normalize("NFKD")
            .toLowerCase()
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9]+/g, " ")
            .trim();
    }


    // ==================================================
    // 03. FILTER OPTIONS
    // ==================================================

    const semesters = [...new Set(projects.map(p => p.semester))]
        .sort((a, b) => semesterOrder(b) - semesterOrder(a));

    const areas = [...new Set(projects.map(p => p.area))]
        .sort((a, b) => a.localeCompare(b));

    addOptions(semester, semesters);
    addOptions(area, areas);


    // ==================================================
    // 04. PROJECT ENTRY AND SEMESTER GROUP
    // ==================================================

    function createProject(project) {
        const article = element("article", "capstone-entry");

        const title = element("h3", "capstone-title", project.title);
        const student = element("p", "capstone-student", project.student);

        // Show co-supervision only where it applies.
        if (project.coSupervisor) {
            student.append(
                element(
                    "span",
                    "capstone-co-supervisor",
                    " (Co-supervised with " + project.coSupervisor + ")"
                )
            );
        }

        article.append(
            title,
            student,
            element("p", "capstone-area", project.area),
            element("p", "capstone-summary", project.summary)
        );

        return article;
    }

    function createSemester(value, entries) {
        const section = element("section", "capstone-semester");
        const heading = element("h2", "capstone-semester-title", value);

        // Link each semester section to its accessible heading.
        heading.id = "semester-" + value.toLowerCase().replace(/\s+/g, "-");
        section.setAttribute("aria-labelledby", heading.id);

        const header = element("div", "capstone-semester-heading");
        header.append(
            heading,
            element(
                "span",
                "capstone-semester-count",
                entries.length + (entries.length === 1 ? " project" : " projects")
            )
        );

        const entriesContainer = element("div", "capstone-entries");
        entries.forEach(project => {
            entriesContainer.append(createProject(project));
        });

        section.append(header, entriesContainer);

        return section;
    }


    // ==================================================
    // 05. SEARCH, FILTER, AND RENDER
    // ==================================================

    function draw() {
        const terms = normalize(search.value).split(" ").filter(Boolean);

        const matching = projects.filter(project => {
            const haystack = normalize(Object.values(project).join(" "));

            return terms.every(term => haystack.includes(term))
                && (!semester.value || project.semester === semester.value)
                && (!area.value || project.area === area.value);
        });

        count.textContent = matching.length + " of " + projects.length + " projects";
        list.replaceChildren();

        // Report an empty result without leaving unused semester headings.
        if (!matching.length) {
            list.append(
                element("p", "empty", "No matching projects. Try a different search or clear the filters.")
            );
            return;
        }

        const fragment = document.createDocumentFragment();

        semesters.forEach(value => {
            const entries = matching.filter(project => project.semester === value);

            if (entries.length) {
                fragment.append(createSemester(value, entries));
            }
        });

        list.append(fragment);
    }


    // ==================================================
    // 06. FILTER EVENTS AND INITIAL PAGE RENDER
    // ==================================================

    form.addEventListener("submit", event => {
        event.preventDefault();
        draw();
    });

    search.addEventListener("input", draw);
    semester.addEventListener("change", draw);
    area.addEventListener("change", draw);

    reset.addEventListener("click", () => {
        form.reset();
        draw();
        search.focus();
    });

    draw();
})();
