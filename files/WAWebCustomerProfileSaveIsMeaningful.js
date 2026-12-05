__d(
  "WAWebCustomerProfileSaveIsMeaningful",
  [
    "WATimeUtils",
    "WAWebCustomerManagerCustomerProfileDecoders",
    "WAWebCustomerOrderPreferences",
    "WAWebCustomerProfileBirthday",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.field === "orderPreferences" &&
          "value" in e
        ) {
          var n = e.value;
          return o("WAWebCustomerOrderPreferences")
            .toOrderPreferences(n)
            .some(function (e, n) {
              var r;
              return (
                e !==
                ((r = t == null ? void 0 : t.orderPreferences) != null
                  ? r
                  : o("WAWebCustomerOrderPreferences").EMPTY_ORDER_PREFERENCES)[
                  n
                ]
              );
            });
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.field === "birthday" &&
          "value" in e &&
          "storedDob" in e
        ) {
          var r,
            a = e.value,
            i = e.storedDob;
          return (
            (a != null
              ? o("WAWebCustomerProfileBirthday").formatBirthdayToIso(
                  o("WATimeUtils").castToUnixTime(a),
                  i,
                )
              : null) !==
            ((r = t == null ? void 0 : t.birthdayIso) != null ? r : null)
          );
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.field === "acquisitionSource" &&
          "value" in e
        ) {
          var l,
            c = e.value;
          return (
            (c == null ||
              o(
                "WAWebCustomerManagerCustomerProfileDecoders",
              ).fromProfileAcquisitionSourceId(c) != null) &&
            (c != null ? c : null) !==
              ((l = t == null ? void 0 : t.acquisitionSource) != null
                ? l
                : null)
          );
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.field === "leadStage" &&
          "value" in e
        ) {
          var d,
            m = e.value;
          return (
            (m != null ? m : null) !==
            ((d = t == null ? void 0 : t.leadStage) != null ? d : null)
          );
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.field === "lastOrderDescription" &&
          "value" in e
        ) {
          var p = e.value;
          return u(p) !== u(t == null ? void 0 : t.lastOrderDescription);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.field === "email" &&
          "value" in e
        ) {
          var _ = e.value;
          return s(_) !== s(t == null ? void 0 : t.email);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.field === "address" &&
          "value" in e
        ) {
          var f = e.value;
          return s(f) !== s(t == null ? void 0 : t.address);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.field === "confirmedAppointmentDate" &&
          "value" in e
        ) {
          var g = e.value;
          return s(g) !== s(t == null ? void 0 : t.confirmedAppointmentDate);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.field === "customField"
        )
          return !1;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function s(e) {
      return e == null || e === "" ? null : e;
    }
    function u(e) {
      return e == null || e.trim() === "" ? null : e;
    }
    l.isMeaningfulCustomerProfileSave = e;
  },
  98,
);
