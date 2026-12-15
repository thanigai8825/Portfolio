const slug = new URLSearchParams(window.location.search).get("project");
const project = websiteProjects.find(item => item.slug === slug);

if (!project) {
  location.replace("../#website");
} else {
  document.title = `${project.title} — Website design by Thanigai`;
  document.querySelector('meta[name="description"]').content = project.brief;
  document.getElementById("project-name").textContent = project.title;
  document.getElementById("project-role").textContent = project.role;
  document.getElementById("project-brief").textContent = project.brief;
  document.getElementById("project-cover").src = `media/${project.slug}.webp`;
  document.getElementById("site-domain").textContent = new URL(project.url).hostname.replace(/^www\./, "");
  document.getElementById("open-site").href = project.url;
  document.getElementById("challenge-copy").textContent = project.challenge;
  document.getElementById("outcome-copy").textContent = project.result;

  const decisions = document.getElementById("decision-copy");
  for (const [title, copy] of project.decisions) {
    const heading = document.createElement("h3");
    heading.textContent = title;
    const paragraph = document.createElement("p");
    paragraph.textContent = copy;
    decisions.append(heading, paragraph);
  }
  const figure = document.createElement("figure");
  const detail = document.createElement("img");
  detail.src = `media/${project.slug}-detail.webp`;
  detail.alt = project.detailAlt;
  detail.loading = "lazy";
  detail.width = project.slug === "growhut" ? 1366 : 1240;
  detail.height = project.slug === "growhut" ? 820 : 750;
  const caption = document.createElement("figcaption");
  caption.textContent = project.caption;
  figure.append(detail, caption);
  decisions.append(figure);

  const viewport = document.getElementById("viewport");
  if (project.preview === "capture") {
    document.getElementById("preview-title").textContent = "Scrollable preview";
    document.getElementById("capture-note").hidden = false;
    viewport.classList.add("captured-site");
    viewport.tabIndex = 0;
    viewport.setAttribute("role", "region");
    viewport.setAttribute("aria-label", "Scrollable capture of Growhut’s case study index");
    const picture = document.createElement("picture");
    const phone = document.createElement("source");
    phone.media = "(max-width: 640px)";
    phone.srcset = "media/growhut-mobile.webp";
    const desktop = document.createElement("img");
    desktop.src = "media/growhut-desktop.webp";
    desktop.alt = "Growhut’s case study index featuring eight projects, including Eddflix, DRCFO and Finnulate.";
    picture.append(phone, desktop);
    viewport.append(picture);
  } else {
    const site = document.createElement("iframe");
    site.title = `Explore the ${project.title} website`;
    site.referrerPolicy = "strict-origin-when-cross-origin";
    site.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-presentation");
    site.allowFullscreen = true;
    site.loading = "lazy";
    site.src = project.url;
    viewport.append(site);
  }

  const next = websiteProjects[(websiteProjects.indexOf(project) + 1) % websiteProjects.length];
  const nextLink = document.getElementById("next-project");
  nextLink.href = `?project=${next.slug}`;
  nextLink.textContent = `${next.title} →`;
}
