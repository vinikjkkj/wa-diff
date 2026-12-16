__d(
  "WAWebContactManagerCustomerProfileUpsertInput",
  [
    "WAJids",
    "WALogger",
    "WATimeUtils",
    "WAWebCustomerManagerCustomerProfileDecoders",
    "WAWebCustomerOrderPreferences",
    "WAWebCustomerProfileBirthday",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t, n) {
      var r = { lid: _(t) };
      e: {
        var a = n;
        if (
          ((typeof a == "object" && a !== null) || typeof a == "function") &&
          a.field === "email" &&
          "value" in a
        ) {
          var i = a.value;
          r.email = d(i);
          break e;
        }
        if (
          ((typeof a == "object" && a !== null) || typeof a == "function") &&
          a.field === "address" &&
          "value" in a
        ) {
          var l = a.value;
          r.address = d(l);
          break e;
        }
        if (
          ((typeof a == "object" && a !== null) || typeof a == "function") &&
          a.field === "birthday" &&
          "value" in a &&
          "storedDob" in a
        ) {
          var s = a.value,
            u = a.storedDob;
          r.dob =
            s != null
              ? o("WAWebCustomerProfileBirthday").formatBirthdayToIso(
                  o("WATimeUtils").castToUnixTime(s),
                  u,
                )
              : null;
          break e;
        }
        if (
          ((typeof a == "object" && a !== null) || typeof a == "function") &&
          a.field === "leadStage" &&
          "value" in a
        ) {
          var c = a.value;
          r.lead_stage = c != null ? String(c) : null;
          break e;
        }
        if (
          ((typeof a == "object" && a !== null) || typeof a == "function") &&
          a.field === "orderPreferences" &&
          "value" in a
        ) {
          var f = a.value;
          r.order_preferences = p(f);
          break e;
        }
        if (
          ((typeof a == "object" && a !== null) || typeof a == "function") &&
          a.field === "customField" &&
          "value" in a
        ) {
          var g = a.value;
          r.custom_field_values = [babelHelpers.extends({}, g)];
          break e;
        }
        if (
          ((typeof a == "object" && a !== null) || typeof a == "function") &&
          a.field === "confirmedAppointmentDate" &&
          "value" in a
        ) {
          var h = a.value;
          r.confirmed_appointment_date = d(h);
          break e;
        }
        if (
          ((typeof a == "object" && a !== null) || typeof a == "function") &&
          a.field === "lastOrderDescription" &&
          "value" in a
        ) {
          var y = a.value;
          r.last_order = m(y) ? null : y;
          break e;
        }
        if (
          ((typeof a == "object" && a !== null) || typeof a == "function") &&
          a.field === "acquisitionSource" &&
          "value" in a
        ) {
          var C = a.value,
            b = o(
              "WAWebCustomerManagerCustomerProfileDecoders",
            ).fromProfileAcquisitionSourceId(C);
          C == null || b != null
            ? (r.acquisition_source = b)
            : o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[CustomerManager] customer profile upsert: acquisition source ",
                      " has no server enum member; leaving the stored value unchanged",
                    ])),
                  C,
                )
                .sendLogs("customer_manager_acquisition_source_unmapped");
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            a,
        );
      }
      return r;
    }
    function u(e, t) {
      var n = { lid: _(e) };
      t.leadStage != null && (n.lead_stage = String(t.leadStage));
      for (var r of ["name", "email", "address"]) {
        var a = t[r];
        a != null && a !== "" && (n[r] = a);
      }
      for (var i of (l = t.clearFields) != null ? l : []) {
        var l;
        n[i] == null && (n[i] = null);
      }
      var s = t.birthday;
      s != null &&
        ((n.dob = o("WAWebCustomerProfileBirthday").formatBirthdayToIso(
          s.value,
          s.storedDob,
        )),
        s.ifMatch != null && (n.if_match = s.ifMatch));
      var u = t.lastOrderDescription;
      u != null && !m(u) && (n.last_order = u);
      var c = o(
        "WAWebCustomerManagerCustomerProfileDecoders",
      ).fromProfileAcquisitionSourceId(t.acquisitionSource);
      return (c != null && (n.acquisition_source = c), n);
    }
    function c(e, t, n) {
      var r = {
        custom_field_values: t.map(function (e) {
          return babelHelpers.extends({}, e);
        }),
        lid: _(e),
      };
      return (n != null && (r.if_match = n), r);
    }
    function d(e) {
      return e == null || e === "" ? null : e;
    }
    function m(e) {
      return e == null || e.trim() === "";
    }
    function p(e) {
      return e != null
        ? o("WAWebCustomerOrderPreferences").toOrderPreferences(e)
        : o(
            "WAWebCustomerOrderPreferences",
          ).DISPLAYED_ORDER_PREFERENCE_SLOTS.map(function () {
            return "";
          });
    }
    function _(e) {
      var t = o("WAJids").validateLidUserJid(e);
      if (t == null)
        throw r("err")(
          "[CustomerManager] customer profile upsert: chatJid must be a LID-based JID",
        );
      return t;
    }
    ((l.buildFieldUpdateInput = s),
      (l.buildUpsertInput = u),
      (l.buildCustomFieldValuesInput = c));
  },
  98,
);
