import { createRouter, createWebHashHistory } from 'vue-router'
import ContactList from '../views/ContactList.vue'
import ContactDetail from '../views/ContactDetail.vue'
import ContactNew from '../views/ContactNew.vue'
import ContactEdit from '../views/ContactEdit.vue'
import NotFound from '../views/NotFound.vue'

const routes = [
  { path: '/', name: 'home', component: ContactList },
  { path: '/contacts/new', name: 'contact-new', component: ContactNew },
  { path: '/contacts/:id', name: 'contact-detail', component: ContactDetail, props: true },
  { path: '/contacts/:id/edit', name: 'contact-edit', component: ContactEdit, props: true },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound },
]

export default createRouter({
  // Hash history works on any static host (e.g. GitHub Pages) without server config.
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})
