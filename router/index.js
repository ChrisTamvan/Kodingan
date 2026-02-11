import { createRouter, createWebHistory } from "vue-router";
import home from "../view/home.vue";
import Student from "../view/Student.vue";
import about from "../view/about.vue";

const routes = [
    {
     path: "/",
     name: "home",
     component: home,
    },
    {
     path: "/student",
     name: "student",
     component: Student,
    },
       {
     path: "/about",
     name: "About",
     component: about,
    },
];
const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
