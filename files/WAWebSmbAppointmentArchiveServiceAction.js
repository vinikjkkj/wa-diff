__d(
  "WAWebSmbAppointmentArchiveServiceAction",
  [
    "WAWebSmbAppointmentArchiveServiceJob",
    "WAWebSmbAppointmentServiceCollection",
    "WAWebSmbAppointmentServicesAction",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = await o(
        "WAWebSmbAppointmentArchiveServiceJob",
      ).archiveSmbAppointmentServiceJob(e);
      return t.type === "failed"
        ? t.type
        : (o(
            "WAWebSmbAppointmentServiceCollection",
          ).SmbAppointmentServiceCollection.remove(e),
          t.type === "not_found"
            ? await o(
                "WAWebSmbAppointmentServicesAction",
              ).reloadSmbAppointmentServicesFromServer()
            : t.isStored ||
              r("promiseDone")(
                o(
                  "WAWebSmbAppointmentServicesAction",
                ).reloadSmbAppointmentServicesFromServer(),
              ),
          "archived");
    }
    l.archiveSmbAppointmentServiceAction = e;
  },
  98,
);
