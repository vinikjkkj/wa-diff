__d(
  "WAWebSmbAppointmentModel",
  ["WAWebBaseModel"],
  function (t, n, r, o, a, i, l) {
    var e = (function (e) {
      function t() {
        for (var t, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
          r[a] = arguments[a];
        return (
          (t = e.call.apply(e, [this].concat(r)) || this),
          (t.id = o("WAWebBaseModel").prop()),
          (t.kind = o("WAWebBaseModel").prop()),
          (t.status = o("WAWebBaseModel").prop()),
          (t.startTimeSec = o("WAWebBaseModel").prop()),
          (t.endTimeSec = o("WAWebBaseModel").prop()),
          (t.updateTimeSec = o("WAWebBaseModel").prop()),
          (t.timezoneId = o("WAWebBaseModel").prop()),
          (t.customerLid = o("WAWebBaseModel").prop()),
          (t.serviceId = o("WAWebBaseModel").prop()),
          (t.serviceTitle = o("WAWebBaseModel").prop()),
          (t.serviceColor = o("WAWebBaseModel").prop()),
          (t.locationType = o("WAWebBaseModel").prop()),
          (t.location = o("WAWebBaseModel").prop()),
          (t.customLocationText = o("WAWebBaseModel").prop()),
          (t.bookedBy = o("WAWebBaseModel").prop()),
          (t.title = o("WAWebBaseModel").prop()),
          (t.businessNote = o("WAWebBaseModel").prop()),
          (t.customerNote = o("WAWebBaseModel").prop()),
          (t.bookingFormAnswersJson = o("WAWebBaseModel").prop()),
          (t.capacity = o("WAWebBaseModel").prop()),
          (t.version = o("WAWebBaseModel").prop()),
          (t.participants = o("WAWebBaseModel").prop()),
          babelHelpers.assertThisInitialized(t) ||
            babelHelpers.assertThisInitialized(t)
        );
      }
      return (babelHelpers.inheritsLoose(t, e), t);
    })(o("WAWebBaseModel").BaseModel);
    e.Proxy = "smbAppointment";
    var s = o("WAWebBaseModel").defineModel(e);
    l.default = s;
  },
  98,
);
