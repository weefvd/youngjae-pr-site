// Keep one project open so readers can move between the three activities.
const projects = document.querySelectorAll('#work details');
for (const project of projects) {
  project.addEventListener('toggle', () => {
    if (project.open) {
      for (const other of projects) {
        if (other !== project) other.open = false;
      }
    }
  });
}
