__d(
  "WAWebContactManagerCustomerProfilesQuery",
  [
    "WAJids",
    "WALogger",
    "WAWebContactManagerCustomerProfilesQuery.graphql",
    "WAWebContactManagerCustomerProfilesQuery_customFieldValue.graphql",
    "WAWebCustomerManagerCustomFieldTypes",
    "WAWebCustomerManagerCustomerProfileDecoders",
    "WAWebCustomerManagerProfileRequest",
    "WAWebCustomerProfileBirthday",
    "WAWebRelayClient",
    "err",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c =
        e !== void 0
          ? e
          : (e = n(
              "WAWebContactManagerCustomerProfilesQuery_customFieldValue.graphql",
            )),
      d =
        s !== void 0
          ? s
          : (s = n("WAWebContactManagerCustomerProfilesQuery.graphql")),
      m = 50,
      p = 21,
      _ = (p - 1) * m,
      f = { cursor: null, records: [] };
    async function g(e) {
      return h(await y(e), e.candidateLids != null);
    }
    function h(e, t) {
      if (e == null && t)
        throw r("err")(
          "[CustomerManager] fetchCustomerProfilePage: no scoped profile response",
        );
      return e != null ? e : f;
    }
    async function y(e) {
      return e.candidateLids != null && e.candidateLids.length === 0 ? f : L(e);
    }
    function C(e) {
      return v(e != null ? e : {}, e == null ? void 0 : e.cursor, 0, []).then(
        function (e) {
          return e.records;
        },
      );
    }
    function b(e) {
      return v(e != null ? e : {}, e == null ? void 0 : e.cursor, 0, []).then(
        function (e) {
          return e.isComplete ? e.records : null;
        },
      );
    }
    async function v(e, t, n, r) {
      var a = await y(babelHelpers.extends({}, e, { cursor: t }));
      return a == null
        ? { isComplete: !1, records: r }
        : (r.push.apply(r, a.records),
          a.cursor == null
            ? { isComplete: !0, records: r }
            : n + 1 >= p
              ? (o("WALogger")
                  .WARN(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "[CustomerManager] fetchCustomerProfileRecords: stopped at ",
                        " pages with a cursor still open",
                      ])),
                    p,
                  )
                  .sendLogs("customer_manager_profiles_page_cap_hit"),
                { isComplete: !1, records: r })
              : v(e, a.cursor, n + 1, r));
    }
    function S(e, t) {
      var n = [];
      for (var r of (a = e == null ? void 0 : e.profiles) != null ? a : []) {
        var a,
          i =
            r.lid_jid != null
              ? o("WAJids").validateLidUserJid(r.lid_jid)
              : null;
        i != null &&
          n.push({
            acquisitionSource: o(
              "WAWebCustomerManagerCustomerProfileDecoders",
            ).toProfileAcquisitionSourceId(r.acquisition_source),
            address: r.address,
            birthday: o("WAWebCustomerProfileBirthday").parseBirthdayFromIso(
              r.dob,
            ),
            birthdayIso: r.dob,
            chatJid: i,
            customFieldValues: R(r.custom_field_values, t),
            email: r.email,
            hasUnparsableLeadStage: o(
              "WAWebCustomerManagerCustomerProfileDecoders",
            ).isUnparsableLeadStage(r.lead_stage),
            lastOrderDescription: r.last_order,
            leadStage: o(
              "WAWebCustomerManagerCustomerProfileDecoders",
            ).toLeadStageType(r.lead_stage),
            modifiedAt: o(
              "WAWebCustomerManagerCustomerProfileDecoders",
            ).latestUpdateTs(
              r.last_updates.map(function (e) {
                var t = e.ts;
                return t;
              }),
            ),
            name: r.name,
          });
      }
      return n;
    }
    function R(e, t) {
      var n = [];
      for (var r of e != null ? e : []) {
        var a,
          i,
          l,
          s,
          u,
          d,
          m,
          p,
          _ = t(c, r),
          f = _.custom_field_definition,
          g = f == null ? void 0 : f.id,
          h = f == null ? void 0 : f.name,
          y = f == null ? void 0 : f.field_type;
        if (!(f == null || g == null || h == null || y == null)) {
          var C = y;
          n.push({
            currency: f.currency,
            currencyDecimalPlaces:
              (a = f.currency_decimal_places) != null ? a : null,
            dateValue: (i = _.date_value) != null ? i : null,
            enumOptionKey: (l = _.enum_option_key) != null ? l : null,
            enumOptionKeys: [].concat(
              (s = f.enum_option_keys) != null ? s : [],
            ),
            enumValues: [].concat((u = f.enum_values) != null ? u : []),
            fieldId: g,
            fieldName: h,
            fieldType: o(
              "WAWebCustomerManagerCustomFieldTypes",
            ).toCustomFieldType(C),
            moneyAmount: (d = _.money_amount) != null ? d : null,
            numericValue: (m = _.numeric_value) != null ? m : null,
            textValue: (p = _.text_value) != null ? p : null,
            value: o(
              "WAWebCustomerManagerCustomerProfileDecoders",
            ).formatCustomFieldExportValue({
              currencyDecimalPlaces: f.currency_decimal_places,
              dateValue: _.date_value,
              enumLabels: f.enum_values,
              enumOptionKey: _.enum_option_key,
              enumOptionKeys: f.enum_option_keys,
              fieldType: C,
              moneyAmount: _.money_amount,
              numericValue: _.numeric_value,
              textValue: _.text_value,
            }),
          });
        }
      }
      return n;
    }
    async function L(e) {
      var t = null,
        n = await o(
          "WAWebCustomerManagerProfileRequest",
        ).runCustomerProfileRequest(
          "fetchCustomerProfiles",
          function (n) {
            var r, a, i, l;
            return o("WAWebRelayClient").fetchQuery(
              d,
              {
                input: {
                  candidate_lids: (r = e.candidateLids) != null ? r : [],
                  custom_field_filters: ((a = e.customFieldFilters) != null
                    ? a
                    : []
                  ).map(function (e) {
                    return {
                      custom_field_id: e.custom_field_id,
                      date_value: e.date_value,
                      enum_option_key: e.enum_option_key,
                      money_amount: e.money_amount,
                      numeric_value: e.numeric_value,
                      text_value: e.text_value,
                    };
                  }),
                  filters: ((i = e.filters) != null ? i : []).map(function (e) {
                    var t = e.fieldName,
                      n = e.filterText;
                    return { field_name: t, filter_text: n };
                  }),
                  sort_column: e.sortColumn,
                  sort_descending: e.sortDescending === !0,
                  page_size: (l = e.pageSize) != null ? l : m,
                  cursor: e.cursor,
                },
                includeCustomFields: e.includeCustomFields === !0,
              },
              babelHelpers.extends({}, n, {
                getInlineDataReader: function (n) {
                  t = n;
                },
              }),
            );
          },
          { rateLimitSurface: "read" },
        ),
        a = n == null ? void 0 : n.xfb_wa_customer_profiles;
      return a == null
        ? null
        : {
            cursor: a.cursor,
            records: S(
              a,
              r("nullthrows")(t, "fetchQuery resolved without a data reader"),
            ),
          };
    }
    ((l.MAX_COMPLETE_PROFILE_RECORDS = _),
      (l.fetchCustomerProfilePage = g),
      (l.fetchCustomerProfileRecords = C),
      (l.fetchCompleteCustomerProfileRecords = b),
      (l.decodeCustomFieldValues = R));
  },
  98,
);
