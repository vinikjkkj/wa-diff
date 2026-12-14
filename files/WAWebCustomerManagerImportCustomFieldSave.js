__d(
  "WAWebCustomerManagerImportCustomFieldSave",
  [
    "WALogger",
    "WAWebContactManagerCustomerProfileUpsertMutation",
    "WAWebContactManagerCustomerProfilesQuery",
    "WAWebCustomerManagerImportCustomFieldValues",
    "WAWebCustomerManagerImportPhoneRowMerge",
    "WAWebCustomerManagerLocalSearch",
    "WAWebCustomerProfileChangeNotifier",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 50;
    async function d(e, t, n) {
      var r = p(e, t, n);
      return m(r, 0);
    }
    async function m(e, t) {
      if (t >= e.length) return 0;
      var n = e.slice(t, t + c),
        r = await f(
          n
            .filter(function (e) {
              var t = e.saved;
              return !t.wasNewProfile;
            })
            .map(function (e) {
              var t = e.saved;
              return t.chatJid;
            }),
          0,
        ),
        o = n.filter(function (e) {
          var t = e.saved;
          return !t.wasNewProfile && !r.has(t.chatJid);
        }).length,
        a = n.flatMap(function (e) {
          var t = e.saved,
            n = e.values;
          if (t.wasNewProfile) return [{ chatJid: t.chatJid, values: n }];
          var o = r.get(t.chatJid);
          if (o == null) return [];
          var a = n.filter(function (e) {
            return !o.has(e.custom_field_id);
          });
          return a.length > 0 ? [{ chatJid: t.chatJid, values: a }] : [];
        }),
        i = o + (await _(a, 0));
      return i + (await m(e, t + c));
    }
    function p(e, t, n) {
      if (n.length === 0) return [];
      var r = o(
          "WAWebCustomerManagerImportCustomFieldValues",
        ).createImportedCustomFieldReader(n),
        a = new Map(
          o("WAWebCustomerManagerImportPhoneRowMerge")
            .mergeImportedPhoneRows(e)
            .contacts.map(function (e) {
              return [e.rowIndex, e];
            }),
        );
      return t.flatMap(function (e) {
        var t = a.get(e.rowIndex),
          n = t != null ? r(t).values : [];
        return n.length > 0 ? [{ saved: e, values: n }] : [];
      });
    }
    async function _(t, n) {
      if (n >= t.length) return 0;
      var a = t.slice(n, n + c),
        i = 0;
      try {
        (await o(
          "WAWebContactManagerCustomerProfileUpsertMutation",
        ).upsertCustomFieldValuesToServer(a),
          a.forEach(function (e) {
            var t = e.chatJid;
            return o(
              "WAWebCustomerProfileChangeNotifier",
            ).notifyCustomerProfileChanged(t);
          }));
      } catch (t) {
        (o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[cm:import] custom field values not saved for ",
                " rows",
              ])),
            a.length,
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("cm-import-custom-fields-write-failed"),
          (i = a.length));
      }
      return i + (await _(t, n + c));
    }
    async function f(e, t) {
      var n;
      if (t >= e.length) return new Map();
      var a = e.slice(t, t + c),
        i =
          (n = o("WAWebCustomerManagerLocalSearch").toCandidateLids(
            a.map(String),
          )) != null
            ? n
            : [];
      i.length < a.length &&
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[cm:import] custom field values not saved to ",
                " existing profiles: no LID to read their stored values by",
              ])),
            a.length - i.length,
          )
          .sendLogs("cm-import-custom-fields-read-skipped");
      var l = [],
        d = new Set();
      try {
        ((l =
          i.length > 0
            ? await o(
                "WAWebContactManagerCustomerProfilesQuery",
              ).fetchCustomerProfileRecords({
                candidateLids: i,
                includeCustomFields: !0,
              })
            : []),
          (d = new Set(i.map(String))));
      } catch (e) {
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[cm:import] custom field values not saved to ",
                " existing profiles: stored values unread",
              ])),
            a.length,
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("cm-import-custom-fields-read-failed");
      }
      var m = await f(e, t + c);
      for (var p of a) d.has(String(p)) && m.set(p, new Set());
      for (var _ of l) {
        var g;
        m.set(
          _.chatJid,
          new Set(
            ((g = _.customFieldValues) != null ? g : []).map(function (e) {
              return e.fieldId;
            }),
          ),
        );
      }
      return m;
    }
    ((l.saveImportedCustomFieldValues = d),
      (l.savedRowsWithCustomFieldValues = p));
  },
  98,
);
