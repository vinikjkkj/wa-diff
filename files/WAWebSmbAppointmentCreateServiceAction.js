__d(
  "WAWebSmbAppointmentCreateServiceAction",
  [
    "WAWebSmbAppointmentCreateServiceJob",
    "WAWebSmbAppointmentServiceCollection",
    "WAWebSmbAppointmentServicesAction",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = await o(
        "WAWebSmbAppointmentCreateServiceJob",
      ).createSmbAppointmentServiceJob(e);
      return t.type !== "created"
        ? t.type
        : (t.service != null &&
            o(
              "WAWebSmbAppointmentServiceCollection",
            ).SmbAppointmentServiceCollection.add(
              o("WAWebSmbAppointmentServicesAction").toServiceModelAttrs(
                t.service,
              ),
              { merge: !0 },
            ),
          t.isStored ||
            r("promiseDone")(
              o(
                "WAWebSmbAppointmentServicesAction",
              ).reloadSmbAppointmentServicesFromServer(),
            ),
          "created");
    }
    l.createSmbAppointmentServiceAction = e;
  },
  98,
);
