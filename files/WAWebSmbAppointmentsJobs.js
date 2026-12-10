__d(
  "WAWebSmbAppointmentsJobs",
  [
    "WAJobOrchestratorTypes",
    "WAWebOrchestratorNonPersistedJob",
    "WAWebPromiseQueue",
    "WAWebSmbAppointmentStore",
    "WAWebSmbAppointmentsFetchJob",
    "WAWebSmbAppointmentsGating",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "REQUESTED",
      s = new (o("WAWebPromiseQueue").PromiseQueue)(),
      u = null;
    function c() {
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob("syncSmbAppointments", p, {
          priority: o("WAJobOrchestratorTypes").JobPriority.UI_ACTION,
        })
        .waitUntilCompleted();
    }
    function d(e) {
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob("getSmbAppointmentsInRange", _, {
          priority: o("WAJobOrchestratorTypes").JobPriority.UI_ACTION,
        })
        .waitUntilCompleted(e);
    }
    function m(e) {
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob("getSmbAppointmentRequests", f, {
          priority: o("WAJobOrchestratorTypes").JobPriority.UI_ACTION,
        })
        .waitUntilCompleted(e);
    }
    function p() {
      return (
        u == null &&
          (u = s.enqueue(function () {
            return (
              (u = null),
              o("WAWebSmbAppointmentsFetchJob").fetchSmbAppointments()
            );
          })),
        u
      );
    }
    async function _(e) {
      var t = e.endSec,
        n = e.startSec;
      return o("WAWebSmbAppointmentsGating").isSmbAppointmentsEnabled()
        ? o("WAWebSmbAppointmentStore")
            .readStoredSmbAppointments()
            .filter(function (e) {
              return (
                e.startTimeSec < t &&
                (e.endTimeSec > n || e.startTimeSec === n) &&
                !o("WAWebSmbAppointmentStore").isDeletedSmbAppointment(e)
              );
            })
            .sort(g)
        : [];
    }
    async function f(t) {
      return o("WAWebSmbAppointmentsGating").isSmbAppointmentsEnabled()
        ? o("WAWebSmbAppointmentStore")
            .readStoredSmbAppointments()
            .filter(function (n) {
              return n.status === e && n.startTimeSec >= t;
            })
            .sort(g)
        : [];
    }
    function g(e, t) {
      return (
        e.startTimeSec - t.startTimeSec ||
        e.appointmentId.localeCompare(t.appointmentId)
      );
    }
    ((l.syncSmbAppointmentsJob = c),
      (l.getSmbAppointmentsInRangeJob = d),
      (l.getSmbAppointmentRequestsJob = m),
      (l.syncSmbAppointments = p),
      (l.readSmbAppointmentsInRange = _),
      (l.readSmbAppointmentRequests = f));
  },
  98,
);
