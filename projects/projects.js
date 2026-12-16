import { fetchJSON, renderProjectList } from '../global.js';
import '../sheet.js';

const projects = await fetchJSON('../lib/projects.json');
renderProjectList(projects.filter(p => p.category === 'project'), document.querySelector('.projects-list'));
