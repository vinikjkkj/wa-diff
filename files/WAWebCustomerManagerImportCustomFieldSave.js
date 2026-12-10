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
      var r = m(e, t, n);
      if (r.length === 0) return 0;
      var o = await _(
          r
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
        a = r.filter(function (e) {
          var t = e.saved;
          return !t.wasNewProfile && !o.has(t.chatJid);
        }).length,
        i = r.flatMap(function (e) {
          var t = e.saved,
            n = e.values;
          if (t.wasNewProfile) return [{ chatJid: t.chatJid, values: n }];
          var r = o.get(t.chatJid);
          if (r == null) return [];
          var a = n.filter(function (e) {
            return !r.has(e.custom_field_id);
          });
          return a.length > 0 ? [{ chatJid: t.chatJid, values: a }] : [];
        });
      return a + (await p(i, 0));
    }
    function m(e, t, n) {
      if (n.length === 0) return [];
      var r = new Map(
        o("WAWebCustomerManagerImportPhoneRowMerge")
          .mergeImportedPhoneRows(e)
          .contacts.map(function (e) {
            return [e.rowIndex, e];
          }),
      );
      return t.flatMap(function (e) {
        var t = r.get(e.rowIndex),
          a =
            t != null
              ? o(
                  "WAWebCustomerManagerImportCustomFieldValues",
                ).readImportedCustomFieldValues(t, n).values
              : [];
        return a.length > 0 ? [{ saved: e, values: a }] : [];
      });
    }
    async function p(t, n) {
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
      return i + (await p(t, n + c));
    }
    async function _(e, t) {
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
      var m = await _(e, t + c);
      for (var p of a) d.has(String(p)) && m.set(p, new Set());
      for (var f of l) {
        var g;
        m.set(
          f.chatJid,
          new Set(
            ((g = f.customFieldValues) != null ? g : []).map(function (e) {
              return e.fieldId;
            }),
          ),
        );
      }
      return m;
    }
    ((l.saveImportedCustomFieldValues = d),
      (l.savedRowsWithCustomFieldValues = m));
  },
  98,
);
