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
      var c = null,
        d = await o(
          "WAWebCustomerManagerProfileRequest",
        ).runCustomerProfileRequest(
          "fetchCustomerProfile",
          function (e) {
            return o("WAWebRelayClient").fetchQuery(
              s,
              { lid: u, includeCustomFields: l },
              babelHelpers.extends({}, e, {
                getInlineDataReader: function (t) {
                  c = t;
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
      if (d == null || d.xfb_wa_customer_profile === void 0)
        throw new (o(
          "WAWebCustomerManagerMissingContainerError",
        ).CustomerManagerMissingContainerError)(
          "[CustomerManager] fetchCustomerProfile: incomplete response",
        );
      var m = d.xfb_wa_customer_profile;
      if (m == null) return null;
      var p = m.etag;
      if (p == null || p === "")
        throw r("err")(
          "[CustomerManager] fetchCustomerProfile: missing profile etag",
        );
      var _ = m.last_updates,
        f = _.map(function (e) {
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
        g = _.flatMap(function (e) {
          var t = e.field_name;
          return t != null && t !== "" ? [t] : [];
        });
      return {
        acquisitionSource: o(
          "WAWebCustomerManagerCustomerProfileDecoders",
        ).toProfileAcquisitionSourceId(m.acquisition_source),
        address: m.address,
        aiSummary: m.ai_summary,
        birthday: o("WAWebCustomerProfileBirthday").parseBirthdayFromIso(m.dob),
        birthdayIso: m.dob,
        confirmedAppointmentDate: m.confirmed_appointment_date,
        customFieldValues: o(
          "WAWebContactManagerCustomerProfilesQuery",
        ).decodeCustomFieldValues(
          m.custom_field_values,
          r("nullthrows")(c, "fetchQuery resolved without a data reader"),
        ),
        etag: p,
        email: m.email,
        fieldUpdates: o(
          "WAWebCustomerManagerCustomerProfileDecoders",
        ).toFieldUpdates(f),
        hasLeadStageUpdate: g.includes("lead_stage"),
        hasUnparsableLeadStage: o(
          "WAWebCustomerManagerCustomerProfileDecoders",
        ).isUnparsableLeadStage(m.lead_stage),
        lastOrderDescription: m.last_order,
        leadStage: o(
          "WAWebCustomerManagerCustomerProfileDecoders",
        ).toLeadStageType(m.lead_stage),
        modifiedAt: o(
          "WAWebCustomerManagerCustomerProfileDecoders",
        ).latestUpdateTs(
          _.map(function (e) {
            var t = e.ts;
            return t;
          }),
        ),
        name: m.name,
        orderPreferences: o("WAWebCustomerOrderPreferences").toOrderPreferences(
          m.order_preferences,
        ),
        orderPreferenceSlotUpdates: o(
          "WAWebCustomerManagerCustomerProfileDecoders",
        ).toOrderPreferenceSlotUpdates(f),
        updatedFields: g.length === _.length ? g : void 0,
      };
    }
    l.fetchCustomerProfile = u;
  },
  98,
);
