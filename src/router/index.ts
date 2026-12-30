import { createRouter, createWebHistory } from "vue-router";
import { useAuth } from "../composables/useAuth";
import NotFoundView from "../views/NotFoundView.vue";
import { Scope } from "../dennysClient/api";

const routes = [
  {
    path: "/login",
    name: "login",
    component: () => import("../views/LoginView.vue"),
    meta: { public: true },
  },
  {
    path: "/",
    redirect: "/events",
  },
  {
    path: "/events",
    name: "events",
    meta: { scope: Scope.EventsRead },
    component: () => import("../views/EventsView.vue"),
  },
  // {
  //   path: "/events/:eventId",
  //   name: "event-detail",
  //   component: () => import("../views/EventDetailView.vue"),
  //   props: true,
  // },
  {
    path: "/players",
    name: "players",
    component: () => import("../views/PlayersView.vue"),
    meta: { scope: Scope.PlayersRead },
  },
  {
    path: "/admin",
    name: "admin",
    component: () => import("../views/AdminView.vue"),
    meta: { scope: Scope.Admin },
  },
  {
    path: "/account/password",
    name: "password",
    component: () => import("../views/ChangePasswordView.vue"),
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: NotFoundView,
    meta: { public: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.onError((err, to) => {
  console.error("Navigation error:", err);
  if (to?.name !== "not-found") {
    router.replace({ name: "not-found", params: { pathMatch: ["404"] } });
  }
});

router.beforeEach(async (to) => {
  if (to.meta.public) return true;

  const { user, loadUser, hasScope } = useAuth();

  if (!user.value) {
    try {
      await loadUser();
    } catch {
      return { name: "login" };
    }
  }

  // Without the page's scope, go to Events, or to the password page, which needs none.
  const scope = to.meta.scope as Scope | undefined;
  if (scope && !hasScope(scope)) {
    return { name: hasScope(Scope.EventsRead) ? "events" : "password" };
  }

  return true;
});

export default router;
