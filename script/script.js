// Job Data
const jobs = [
  { id:1, company:"Mobile First Corp",
    position:"React Native Developer",
    location:"Remote", type:"Full-time",
    salary:"$130,000 - $175,000", 
    description:"Build cross-platform mobile apps.",
    details:"Cross-platform mobile applications using React Native. Work on products used by millions of users worldwide.",
    status:"all" },

  { id:2, company:"WebFlow Agency",
    position:"Web Designer & Developer",
    location:"Los Angeles, CA", type:"Part-time", 
    salary:"$80,000 - $120,000",
    description:"Create modern web experiences.", 
    details:"Create stunning web experiences for high-profile clients. Must have portfolio and experience with modern web design trends.",
    status:"all" },

  { id:3, company:"DataViz Solutions",
    position:"Data Visualization Specialist", 
    location:"Boston, MA", type:"Full-time", 
    salary:"$125,000 - $165,000", description:"Transform data into visuals.",
    details:"Transform complex data into compelling visualizations. Required skills: D3.js, React, and strong analytical thinking.",
     status:"all" },

  { id:4, company:"CloudFirst Inc", 
    position:"Backend Developer", 
    location:"Seattle, WA", type:"Full-time", 
    salary:"$140,000 - $190,000", 
    description:"Design scalable backend systems.", 
    details:"Design and maintain scalable backend systems using Python and AWS. Work with modern DevOps practices and cloud infrastructure.",
    status:"all" }, 

  { id:5, company:"Innovation Labs",
     position:"UI/UX Engineer", 
     location:"Austin, TX", 
     type:"Full-time", 
     salary:"$110,000 - $150,000",
     description:"Create user interfaces.",
     details:"Create beautiful and functional user interfaces for our suite of products. Strong design skills and frontend development expertise required.",
     status:"all" },

  { id:6, company:"MegaCorp Solutions", 
    position:"JavaScript Developer", 
    location:"New York, NY", type:"Full-time", 
    salary:"$130,000 - $170,00", 
    description:"Build enterprise apps.", 
    details:"Build enterprise applications with JavaScript and modern frameworks. We offer competitive compensation, health insurance, and professional development opportunities.",
    status:"all" },

  { id:7, company:"StartupXYZ", 
    position:"Full Stack Engineer", 
    location:"Remote", type:"Full-time", 
    salary:"$120,000 - $160,000",
    description:"Work on startup platform.", 
    details:"Join our fast-growing startup and work on our core platform. Experience with Node.js and React required. Great benefits and equity package included.",
    status:"all" },

  { id:8, company:"TechCorp Industries",
    position:"Senior Frontend Developer", 
    location:"San Francisco, CA", type:"Full-time", 
    salary:"$130,000 - $170,000", 
    description:"Build scalable web apps.", 
    details:"We are looking for an experienced Frontend Developer to build scalable web applications using React and TypeScript. You will work with a talented team on cutting-edge projects.",
    status:"all" }
];

let activeTab = "all";

// DOM Elements
const cardsContainer = document.getElementById("cardsContainer");
const emptyState = document.getElementById("emptyState");
const totalCount = document.getElementById("totalCount");
const interviewCount = document.getElementById("interviewCount");
const rejectedCount = document.getElementById("rejectedCount");
const tabCount = document.getElementById("tabCount");
const tabButtons = document.querySelectorAll(".tab-btn");


// Render
function render() {
  cardsContainer.innerHTML = "";

  let filteredJobs;
  if (activeTab === "all") {
    filteredJobs = jobs;
  } else {
    filteredJobs = jobs.filter(function (job) {
      return job.status === activeTab;
    });
  }

  // Dashboard
  totalCount.textContent = jobs.length;
  interviewCount.textContent = jobs.filter(function (j) {
    return j.status === "interview";
  }).length;

  rejectedCount.textContent = jobs.filter(function (j) {
    return j.status === "rejected";
  }).length;

  tabCount.textContent = `${filteredJobs.length} jobs`;

  // Empty
  if (filteredJobs.length === 0) {
    emptyState.classList.remove("hidden");
  } else {
    emptyState.classList.add("hidden");
  }

  // Cards
  filteredJobs.forEach(function (job) {

    let badgeClass;
    if (job.status === "interview") {
      badgeClass = "badge badge-success";
    } else if (job.status === "rejected") {
      badgeClass = "badge badge-error";
    } else {
      badgeClass = "bg-[#EEF4FF] text-[#002C5C] border-0 rounded-none px-3py-1 text-sm font-semibold";
    }

    let badgeText;
    if (job.status === "all") {
      badgeText = "NOT APPLIED";
    } else {
      badgeText = job.status.toUpperCase();
    }

    const card = document.createElement("div");
    card.className =
      "border rounded-xl bg-white shadow-md p-6 relative hover:shadow-lg transition-shadow";

    card.innerHTML = `
  
  <button class="deleteBtn absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl">
    <i class="far fa-trash-can"></i>
  </button>

  <h3 class="font-bold text-lg text-blue-900 mb-1 job-company">${job.company}</h3>
  <p class="text-gray-600 mb-2 job-position">${job.position}</p>

  <p class="text-gray-500 text-sm mb-2 job-info">
    ${job.location} • ${job.type} • ${job.salary}
  </p>

  <p class="text-gray-600 mb-2 job-description">${job.description}</p>

 
  <span class="${badgeClass} mb-2 job-badge">
    ${badgeText}
  </span>

  <p class="text-[#323B49] text-sm mb-3">
    ${job.details}
  </p>

  <div class="flex gap-3">
    <button class="interviewBtn btn btn-sm btn-success bg-white text-green-500 hover:bg-green-100">
      INTERVIEW
    </button>
    <button class="rejectBtn btn btn-sm btn-error bg-white text-red-500 hover:bg-red-100">
      REJECTED
    </button>
  </div>
`;

    const interviewBtn = card.querySelector(".interviewBtn");
    const rejectBtn = card.querySelector(".rejectBtn");
    const deleteBtn = card.querySelector(".deleteBtn");

    interviewBtn.addEventListener("click", function () {
      if (job.status === "interview") {
        job.status = "all";
      } else {
        job.status = "interview";
      }
      render();
    });

    rejectBtn.addEventListener("click", function () {
      if (job.status === "rejected") {
        job.status = "all";
      } else {
        job.status = "rejected";
      }
      render();
    });

    deleteBtn.addEventListener("click", function () {
      const index = jobs.findIndex(function (j) {
        return j.id === job.id;
      });
      jobs.splice(index, 1);
      render();
    });

    cardsContainer.appendChild(card);
  });
}

// Tabs
tabButtons.forEach(function (tab) {
  tab.addEventListener("click", function () {

    tabButtons.forEach(function (t) {
      t.classList.remove("tab-active", "bg-blue-500", "text-white");
    });

    tabButtons.forEach(function (t) {
      t.classList.add("bg-gray-200", "text-gray-600");
    });

    tab.classList.add("tab-active", "bg-blue-500", "text-white");
    tab.classList.remove("bg-gray-200", "text-gray-600");

    activeTab = tab.dataset.tab;
    render();
  });
});

render();




































