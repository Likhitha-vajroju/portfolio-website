async function loadProjects() {

    try {

        const response = await fetch("http://localhost:5000/projects");

        const projects = await response.json();

        const container = document.getElementById("project-container");

        projects.forEach(project => {

            const div = document.createElement("div");

            div.classList.add("project-card");

            div.innerHTML = `
                <h3>${project.title}</h3>
                <p>${project.description}</p>

                <a href="${project.githubLink}" target="_blank">
                    GitHub Link
                </a>
            `;

            container.appendChild(div);
        });

    } catch(error) {

        console.log(error);
    }
}

loadProjects();