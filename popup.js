let projects = [];

// Load projects from JSON file
fetch('projects.json')
    .then(response => response.json())
    .then(data => {
        projects = data.projects;
        setupEventListeners();
    })
    .catch(error => console.error('Error loading projects:', error));

function setupEventListeners() {
    ['local', 'dev', 'staging', 'prod'].forEach(env => {
        document.getElementById(env).addEventListener('click', (e) => {
            let newTab = (e.ctrlKey || e.metaKey) ? true : false;
            switchDomain(env, newTab);
        });
    });

    // Show current project name when popup opens
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        try {
            let url = new URL(tabs[0].url);
            let project = findProjectByDomain(url.hostname);
            updateProjectName(project);
        } catch (e) {
            console.error('Error getting current tab URL:', e);
        }
    });
}

function findProjectByDomain(hostname) {
    return projects.find(project => {
        const domains = Object.values(project.domains);
        return domains.some(domain => {
            try {
                return new URL(domain).hostname === hostname;
            } catch (e) {
                console.error('Invalid URL:', domain);
                return false;
            }
        });
    });
}

function updateProjectName(project) {
    const projectNameElement = document.getElementById('project-name');
    const buttons = ['local', 'dev', 'staging', 'prod'].map(id => document.getElementById(id));

    if (project) {
        console.log('Project found:', project);
        projectNameElement.textContent = project.name;
        projectNameElement.style.display = 'block';
        projectNameElement.style.color = project.color;
        // Enable all buttons and set project color
        buttons.forEach(button => {
            button.disabled = false;
            button.style.backgroundColor = project.color;
        });
    } else {
        console.log('Project not found');
        projectNameElement.textContent = 'Unsupported Domain';
        projectNameElement.style.color = '#bd1d0f';
        // Disable all buttons and reset to default color
        buttons.forEach(button => {
            button.disabled = true;
            button.style.backgroundColor = '#9a9898';
        });
    }
}

function switchDomain(environment, newTab) {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        let url = new URL(tabs[0].url);
        let project = findProjectByDomain(url.hostname);

        if (!project) {
            alert('This URL is not supported by the extension');
            return;
        }

        let newDomain = project.domains[environment];
        let newUrl = newDomain + url.pathname + url.search;

        if (newTab) {
            chrome.tabs.create({ url: newUrl });
        } else {
            chrome.tabs.update(tabs[0].id, { url: newUrl });
        }
    });
}
