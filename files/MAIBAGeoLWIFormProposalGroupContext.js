__d(
  "MAIBAGeoLWIFormProposalGroupContext",
  ["groupLWIFormProposals", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (e || (e = o("react"))).createContext,
      u = "MAIBAContentComponentLWIFormProposal",
      c = s(null);
    function d(e) {
      return {
        __typename: "XFBMAIBAClientValue",
        attributes_json: e,
        format_type: "LWI_FORM_PROPOSAL",
      };
    }
    function m(e) {
      if (e.blockType !== u || e.propertiesJSON == null) return null;
      try {
        var t = JSON.parse(e.propertiesJSON);
        return t != null &&
          typeof t == "object" &&
          !Array.isArray(t) &&
          typeof t.attributes_json == "string"
          ? t.attributes_json
          : null;
      } catch (e) {
        return null;
      }
    }
    function p(e, t, n, r) {
      if (Array.isArray(e)) {
        e.forEach(function (e, o) {
          return p(e, Array.isArray(t) ? t[o] : null, n, r);
        });
        return;
      }
      if (!(e == null || typeof e != "object")) {
        if (typeof e.$t == "number") {
          var o,
            a = [].concat((o = n[e.$t]) != null ? o : []).sort(function (e, t) {
              return e.offset - t.offset;
            });
          for (var i of a) {
            var l = m(i);
            l != null && r.push({ entity: d(l), properties: null });
          }
          return;
        }
        var s =
            t != null && typeof t == "object" && !Array.isArray(t) ? t : null,
          c = s == null ? void 0 : s.properties;
        if (e.type === u) {
          c != null &&
            typeof c == "object" &&
            !Array.isArray(c) &&
            typeof c.attributes_json == "string" &&
            r.push({ entity: d(c.attributes_json), properties: c });
          return;
        }
        for (var _ of Object.keys(e)) p(e[_], s == null ? void 0 : s[_], n, r);
      }
    }
    function _(e) {
      var t =
        e != null && typeof e == "object" && !Array.isArray(e)
          ? e.layout
          : null;
      return t != null && typeof t == "object" && !Array.isArray(t)
        ? t.sections
        : null;
    }
    function f(e, t, n) {
      var o = [];
      p(_(e), _(t), n, o);
      var a = new WeakSet(),
        i = new WeakMap(),
        l = new WeakSet(),
        s = new Map(),
        u = new Set(),
        c =
          o.length === 0
            ? null
            : r("groupLWIFormProposals")([
                {
                  entity_ranges: o.map(function (e) {
                    var t = e.entity;
                    return { entity: t };
                  }),
                },
              ]);
      for (var d of o) {
        var m = d.entity,
          f = d.properties,
          g = c == null ? void 0 : c.groups.get(m),
          h = (c == null ? void 0 : c.skip.has(m)) === !0;
        f != null
          ? (a.add(f), g != null && i.set(f, g), h && l.add(f))
          : g != null
            ? s.set(m.attributes_json, g)
            : h && u.add(m.attributes_json);
      }
      return { blocks: a, groups: i, inlineGroups: s, inlineSkip: u, skip: l };
    }
    function g(e, t, n) {
      if (e == null) return { group: null, hidden: !1 };
      if (e.blocks.has(t)) {
        var r;
        return {
          group: (r = e.groups.get(t)) != null ? r : null,
          hidden: e.skip.has(t),
        };
      }
      var o = e.inlineGroups.get(n);
      return o != null
        ? { group: o, hidden: !1 }
        : { group: null, hidden: e.inlineSkip.has(n) };
    }
    ((l.MAIBAGeoLWIFormProposalGroupContext = c),
      (l.groupMAIBAGeoLWIFormProposals = f),
      (l.getMAIBAGeoLWIFormProposalGroup = g));
  },
  98,
);
