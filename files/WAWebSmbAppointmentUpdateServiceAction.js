__d(
  "WAWebSmbAppointmentUpdateServiceAction",
  [
    "WAWebSmbAppointmentServiceCollection",
    "WAWebSmbAppointmentServicesAction",
    "WAWebSmbAppointmentUpdateServiceJob",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "ACTIVE";
    async function s(e) {
      var t = await o(
        "WAWebSmbAppointmentUpdateServiceJob",
      ).updateSmbAppointmentServiceJob(e);
      return t.type === "not_found"
        ? (o(
            "WAWebSmbAppointmentServiceCollection",
          ).SmbAppointmentServiceCollection.remove(e.serviceId),
          await o(
            "WAWebSmbAppointmentServicesAction",
          ).reloadSmbAppointmentServicesFromServer(),
          t.type)
        : t.type !== "updated"
          ? t.type
          : (t.service != null && u(t.service),
            t.isStored ||
              r("promiseDone")(
                o(
                  "WAWebSmbAppointmentServicesAction",
                ).reloadSmbAppointmentServicesFromServer(),
              ),
            "updated");
    }
    function u(t) {
      t.state === e
        ? o(
            "WAWebSmbAppointmentServiceCollection",
          ).SmbAppointmentServiceCollection.add(
            o("WAWebSmbAppointmentServicesAction").toServiceModelAttrs(t),
            { merge: !0 },
          )
        : o(
            "WAWebSmbAppointmentServiceCollection",
          ).SmbAppointmentServiceCollection.remove(t.serviceId);
    }
    l.updateSmbAppointmentServiceAction = s;
  },
  98,
);
