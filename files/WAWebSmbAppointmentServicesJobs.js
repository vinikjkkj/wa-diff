__d(
  "WAWebSmbAppointmentServicesJobs",
  [
    "WAJobOrchestratorTypes",
    "WAWebOrchestratorNonPersistedJob",
    "WAWebSmbAppointmentServiceStore",
    "WAWebSmbAppointmentServicesFetchJob",
    "WAWebSmbAppointmentsGating",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "ACTIVE";
    function s() {
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob("getStoredSmbAppointmentServices", d, {
          priority: o("WAJobOrchestratorTypes").JobPriority.UI_ACTION,
        })
        .waitUntilCompleted();
    }
    function u() {
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob("refreshSmbAppointmentServices", c, {
          priority: o("WAJobOrchestratorTypes").JobPriority.UI_ACTION,
        })
        .waitUntilCompleted();
    }
    async function c() {
      var e = await o(
          "WAWebSmbAppointmentServicesFetchJob",
        ).fetchSmbAppointmentServices(),
        t = e.result,
        n = e.services;
      return { result: t, services: n.filter(m) };
    }
    async function d() {
      return o("WAWebSmbAppointmentsGating").isSmbAppointmentsEnabled()
        ? o("WAWebSmbAppointmentServiceStore")
            .readSmbAppointmentServices()
            .filter(m)
        : [];
    }
    function m(t) {
      return t.state === e;
    }
    ((l.getStoredSmbAppointmentServicesJob = s),
      (l.refreshSmbAppointmentServicesJob = u),
      (l.refreshSmbAppointmentServices = c),
      (l.readActiveSmbAppointmentServices = d));
  },
  98,
);
