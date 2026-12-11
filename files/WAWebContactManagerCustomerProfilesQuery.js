__d(
  "WAWebContactManagerCustomerProfilesQuery",
  [
    "WAJids",
    "WALogger",
    "WAWebContactManagerCustomerProfilesQuery.graphql",
    "WAWebContactManagerCustomerProfilesQuery_customFieldValue.graphql",
    "WAWebCustomerManagerCustomFieldTypes",
    "WAWebCustomerManagerCustomerProfileDecoders",
    "WAWebCustomerManagerMissingContainerError",
    "WAWebCustomerManagerProfileRequest",
    "WAWebCustomerProfileBirthday",
    "WAWebRelayClient",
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
      f = { cursor: null, records: [] },
      g = { cursor: null, isMissingContainer: !0, records: [] };
    async function h(e) {
      return y(await C(e), e.candidateLids != null);
    }
    function y(e, t) {
      if (e == null && t)
        throw new (o(
          "WAWebCustomerManagerMissingContainerError",
        ).CustomerManagerMissingContainerError)(
          "[CustomerManager] fetchCustomerProfilePage: no scoped profile response",
        );
      return e != null ? e : g;
    }
    async function C(e) {
      return e.candidateLids != null && e.candidateLids.length === 0 ? f : E(e);
    }
    function b(e) {
      return S(e != null ? e : {}, e == null ? void 0 : e.cursor, 0, []).then(
        function (e) {
          return e.records;
        },
      );
    }
    function v(e) {
      return S(e != null ? e : {}, e == null ? void 0 : e.cursor, 0, []).then(
        function (e) {
          return e.isComplete ? e.records : null;
        },
      );
    }
    async function S(e, t, n, r) {
      var a = await C(babelHelpers.extends({}, e, { cursor: t }));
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
              : S(e, a.cursor, n + 1, r));
    }
    function R(e, t) {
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
            customFieldValues: L(r.custom_field_values, t),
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
    function L(e, t) {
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
          _,
          f = t(c, r),
          g = f.custom_field_definition,
          h = g == null ? void 0 : g.id,
          y = g == null ? void 0 : g.name,
          C = g == null ? void 0 : g.field_type;
        if (!(g == null || h == null || y == null || C == null)) {
          var b = C;
          n.push({
            booleanValue: (a = f.boolean_value) != null ? a : null,
            currency: g.currency,
            currencyDecimalPlaces:
              (i = g.currency_decimal_places) != null ? i : null,
            dateValue: (l = f.date_value) != null ? l : null,
            enumOptionKey: (s = f.enum_option_key) != null ? s : null,
            enumOptionKeys: [].concat(
              (u = g.enum_option_keys) != null ? u : [],
            ),
            enumValues: [].concat((d = g.enum_values) != null ? d : []),
            fieldId: h,
            fieldName: y,
            fieldType: o(
              "WAWebCustomerManagerCustomFieldTypes",
            ).toCustomFieldType(b),
            moneyAmount: (m = f.money_amount) != null ? m : null,
            numericValue: (p = f.numeric_value) != null ? p : null,
            requiredDefault: o(
              "WAWebCustomerManagerCustomerProfileDecoders",
            ).decodeRequiredDefault(h, {
              default_boolean_value: g.default_boolean_value,
              default_date_value: g.default_date_value,
              default_enum_option_key: g.default_enum_option_key,
              default_money_amount: g.default_money_amount,
              default_numeric_value: g.default_numeric_value,
              default_text_value: g.default_text_value,
              is_required: g.is_required,
            }),
            textValue: (_ = f.text_value) != null ? _ : null,
            value: o(
              "WAWebCustomerManagerCustomerProfileDecoders",
            ).formatCustomFieldExportValue({
              booleanValue: f.boolean_value,
              currencyDecimalPlaces: g.currency_decimal_places,
              dateValue: f.date_value,
              enumLabels: g.enum_values,
              enumOptionKey: f.enum_option_key,
              enumOptionKeys: g.enum_option_keys,
              fieldType: b,
              moneyAmount: f.money_amount,
              numericValue: f.numeric_value,
              textValue: f.text_value,
            }),
          });
        }
      }
      return n;
    }
    async function E(e) {
      var t,
        n = null,
        a = await o(
          "WAWebCustomerManagerProfileRequest",
        ).runCustomerProfileRequest(
          "fetchCustomerProfiles",
          function (t) {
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
                      boolean_value: e.boolean_value,
                      custom_field_id: e.custom_field_id,
                      date_max: e.date_max,
                      date_min: e.date_min,
                      date_value: e.date_value,
                      enum_option_key: e.enum_option_key,
                      money_amount: e.money_amount,
                      money_amount_max: e.money_amount_max,
                      money_amount_min: e.money_amount_min,
                      numeric_max: e.numeric_max,
                      numeric_min: e.numeric_min,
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
              babelHelpers.extends({}, t, {
                getInlineDataReader: function (t) {
                  n = t;
                },
              }),
            );
          },
          { rateLimitSurface: "read" },
        ),
        i = a == null ? void 0 : a.xfb_wa_customer_profiles;
      return i == null
        ? null
        : {
            cursor: i.cursor,
            records: R(
              i,
              r("nullthrows")(n, "fetchQuery resolved without a data reader"),
            ),
            returnedCount: ((t = i.profiles) != null ? t : []).length,
          };
    }
    ((l.MAX_COMPLETE_PROFILE_RECORDS = _),
      (l.fetchCustomerProfilePage = h),
      (l.fetchCustomerProfileRecords = b),
      (l.fetchCompleteCustomerProfileRecords = v),
      (l.decodeCustomFieldValues = L));
  },
  98,
);
