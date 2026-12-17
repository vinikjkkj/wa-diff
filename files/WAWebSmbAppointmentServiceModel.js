__d(
  "WAWebSmbAppointmentServiceModel",
  ["WAWebBaseModel"],
  function (t, n, r, o, a, i, l) {
    var e = (function (e) {
      function t() {
        for (var t, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
          r[a] = arguments[a];
        return (
          (t = e.call.apply(e, [this].concat(r)) || this),
          (t.id = o("WAWebBaseModel").prop()),
          (t.title = o("WAWebBaseModel").prop()),
          (t.durationMinutes = o("WAWebBaseModel").prop()),
          (t.color = o("WAWebBaseModel").prop()),
          (t.locationTypes = o("WAWebBaseModel").prop(function () {
            return [];
          })),
          (t.location = o("WAWebBaseModel").prop()),
          (t.customLocationText = o("WAWebBaseModel").prop()),
          (t.availability = o("WAWebBaseModel").prop(function () {
            return [];
          })),
          (t.timezoneId = o("WAWebBaseModel").prop()),
          (t.bookingFormFields = o("WAWebBaseModel").prop(function () {
            return [];
          })),
          (t.acceptMode = o("WAWebBaseModel").prop()),
          (t.minNoticeMinutes = o("WAWebBaseModel").prop()),
          (t.maxAdvanceDays = o("WAWebBaseModel").prop()),
          (t.slotCapacity = o("WAWebBaseModel").prop()),
          babelHelpers.assertThisInitialized(t) ||
            babelHelpers.assertThisInitialized(t)
        );
      }
      return (babelHelpers.inheritsLoose(t, e), t);
    })(o("WAWebBaseModel").BaseModel);
    e.Proxy = "smbAppointmentService";
    var s = o("WAWebBaseModel").defineModel(e);
    l.default = s;
  },
  98,
);
