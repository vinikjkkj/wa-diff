__d(
  "WAWebContactManagerCustomerProfileQuery",
  [
    "WAJids",
    "WAWebContactManagerCustomerProfileQuery.graphql",
    "WAWebContactManagerCustomerProfilesQuery",
    "WAWebCustomerManagerCustomerProfileDecoders",
    "WAWebCustomerManagerMissingContainerError",
    "WAWebCustomerManagerProfileRequest",
    "WAWebCustomerOrderPreferences",
    "WAWebCustomerProfileBirthday",
    "WAWebRelayClient",
    "err",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("WAWebContactManagerCustomerProfileQuery.graphql"));
    async function u(e, t, n) {
      var a = n === void 0 ? {} : n,
        i = a.includeCustomFields,
        l = i === void 0 ? !1 : i,
        u = o("WAJids").validateLidUserJid(e);
      if (u == null)
        throw r("err")(
          "[CustomerManager] fetchCustomerProfile: chatJid must be a LID-based JID",
        );
      var d = null,
        m = await o(
          "WAWebCustomerManagerProfileRequest",
        ).runCustomerProfileRequest(
          "fetchCustomerProfile",
          function (e) {
            return o("WAWebRelayClient").fetchQuery(
              s,
              { lid: u, includeCustomFields: l },
              babelHelpers.extends({}, e, {
                getInlineDataReader: function (t) {
                  d = t;
                },
              }),
            );
          },
          {
            onTokenSettled: function () {
              t == null || t();
            },
          },
        );
      if (m == null || m.xfb_wa_customer_profile === void 0)
        throw new (o(
          "WAWebCustomerManagerMissingContainerError",
        ).CustomerManagerMissingContainerError)(
          "[CustomerManager] fetchCustomerProfile: incomplete response",
        );
      var p = m.xfb_wa_customer_profile;
      if (p == null) return null;
      var _ = p.etag;
      if (_ == null || _ === "")
        throw r("err")(
          "[CustomerManager] fetchCustomerProfile: missing profile etag",
        );
      var f = p.last_updates,
        g = f.map(function (e) {
          var t = e.field_name,
            n = e.item_key,
            r = e.source,
            o = e.ts;
          return {
            fieldName: t,
            itemKey: n != null ? n : null,
            source: r != null ? r : null,
            ts: o,
          };
        }),
        h = f.flatMap(function (e) {
          var t = e.field_name;
          return t != null && t !== "" ? [t] : [];
        });
      return {
        acquisitionSource: o(
          "WAWebCustomerManagerCustomerProfileDecoders",
        ).toProfileAcquisitionSourceId(p.acquisition_source),
        address: c(p.address),
        aiSummary: p.ai_summary,
        birthday: o("WAWebCustomerProfileBirthday").parseBirthdayFromIso(p.dob),
        birthdayIso: p.dob,
        confirmedAppointmentDate: p.confirmed_appointment_date,
        customFieldValues: o(
          "WAWebContactManagerCustomerProfilesQuery",
        ).decodeCustomFieldValues(
          p.custom_field_values,
          r("nullthrows")(d, "fetchQuery resolved without a data reader"),
        ),
        etag: _,
        email: p.email,
        fieldUpdates: o(
          "WAWebCustomerManagerCustomerProfileDecoders",
        ).toFieldUpdates(g),
        hasLeadStageUpdate: h.includes("lead_stage"),
        hasUnparsableLeadStage: o(
          "WAWebCustomerManagerCustomerProfileDecoders",
        ).isUnparsableLeadStage(p.lead_stage),
        lastOrderDescription: c(p.last_order),
        leadStage: o(
          "WAWebCustomerManagerCustomerProfileDecoders",
        ).toLeadStageType(p.lead_stage),
        modifiedAt: o(
          "WAWebCustomerManagerCustomerProfileDecoders",
        ).latestUpdateTs(
          f.map(function (e) {
            var t = e.ts;
            return t;
          }),
        ),
        name: p.name,
        orderPreferences: o("WAWebCustomerOrderPreferences").toOrderPreferences(
          p.order_preferences,
        ),
        orderPreferenceSlotUpdates: o(
          "WAWebCustomerManagerCustomerProfileDecoders",
        ).toOrderPreferenceSlotUpdates(g),
        updatedFields: h.length === f.length ? h : void 0,
      };
    }
    function c(e) {
      return (e == null ? void 0 : e.trim()) === "" ? "" : e;
    }
    l.fetchCustomerProfile = u;
  },
  98,
);
