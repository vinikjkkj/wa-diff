__d(
  "CometNewsFeedConnectionHandler",
  [
    "CometNewsFeedConnectionDebugState",
    "CometNewsFeedReuseEdgesGating",
    "FBLogger",
    "RelayFBConnectionHandler",
    "XPlatReactEnvironment",
    "getCometNewsFeedDuplicateAdCounter",
    "gkx",
    "relay-runtime",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "comet_news_feed",
      s = "__connection_next_edge_index",
      u = "received_edges_count",
      c = "__connection_edges_request_qid",
      d = "__connection_edges_request_keys",
      m = "__connection_logged_keyless_edges",
      p = 200;
    function _(e, t) {
      var n,
        a,
        i,
        l = e.get(t.dataID);
      if (l) {
        var m = o("relay-runtime").ConnectionInterface.get(),
          p = m.EDGES;
        if (t.args.before != null)
          throw r("FBLogger")("comet_feed").mustfixThrow(
            "The newsfeed connection does not support backward pagination by design",
          );
        var _ = l.getLinkedRecord(t.fieldKey);
        if (!_) {
          r("FBLogger")("comet_feed").mustfix(
            "Newsfeed connection is null in the store, this means no feed stories will be shown",
          );
          return;
        }
        var b = o("relay-runtime").generateClientID(l.getDataID(), t.handleKey),
          v = l.getLinkedRecord(t.handleKey),
          S = v != null ? v : e.get(b),
          R = (n = _.getLinkedRecords(p)) != null ? n : [],
          L =
            t.args.after != null
              ? r("getCometNewsFeedDuplicateAdCounter")(
                  t.args.client_query_id,
                  R,
                )
              : null;
        if (!S) {
          var I = e.create(b, _.getType());
          (I.setValue(0, s), I.copyFieldsFrom(_));
          var T = R.map(function (t) {
            return o("relay-runtime").ConnectionHandler.buildConnectionEdge(
              e,
              I,
              t,
            );
          });
          (I.setLinkedRecords(T, p),
            I.setValue(T.length, u),
            l.setLinkedRecord(I, t.handleKey),
            o(
              "CometNewsFeedConnectionDebugState",
            ).recordConnectionUpdateForDebugging("initial", I.getDataID()),
            T.length > 0 &&
              o(
                "CometNewsFeedReuseEdgesGating",
              ).shouldReuseCometNewsFeedEdges() &&
              (I.setValue(f(T), c), I.setValue(g(T), d)),
            E(I, t, "initial", R),
            C(e, T, T, I, _));
          return;
        }
        v == null && l.setLinkedRecord(S, t.handleKey);
        var D = S,
          x = D.getLinkedRecords(p),
          $;
        if (
          t.args.after == null &&
          R.length > 0 &&
          o("CometNewsFeedReuseEdgesGating").shouldReuseCometNewsFeedEdges()
        ) {
          var P = f(R),
            N = g(R),
            M = P != null && D.getValue(c) === P && h(N, D.getValue(d));
          (D.setValue(P, c),
            D.setValue(N, d),
            ($ = M
              ? y(e, D, R, x)
              : R.map(function (t) {
                  return o(
                    "relay-runtime",
                  ).ConnectionHandler.buildConnectionEdge(e, D, t);
                })));
        } else
          $ = R.map(function (t) {
            return o("relay-runtime").ConnectionHandler.buildConnectionEdge(
              e,
              D,
              t,
            );
          });
        (D.setValue($.length, u), D.copyFieldsFrom(_));
        var w = [],
          A = new Set();
        (t.args.after != null ||
          ((a = (i = $) == null ? void 0 : i.length) != null ? a : 0) === 0) &&
          k(x != null ? x : [], w, A);
        var F = k($ != null ? $ : [], w, A, L);
        D.setLinkedRecords(w, p);
        var O = "replace";
        (t.args.after != null ? (O = "append") : $.length === 0 && (O = "keep"),
          o(
            "CometNewsFeedConnectionDebugState",
          ).recordConnectionUpdateForDebugging(O, D.getDataID()),
          E(D, t, O, R),
          C(
            e,
            o("XPlatReactEnvironment").isWeb() && r("gkx")("20836") ? F : $,
            w,
            D,
            _,
          ));
      }
    }
    function f(e) {
      for (var t of e) {
        var n,
          r =
            t == null || (n = t.getLinkedRecord("feed_backend_data")) == null
              ? void 0
              : n.getValue("qid");
        if ((typeof r == "string" || typeof r == "number") && String(r) !== "0")
          return String(r);
      }
      return null;
    }
    function g(e) {
      return e.map(function (e) {
        var t = e == null ? void 0 : e.getValue("deduplication_key");
        return typeof t == "string" ? t : null;
      });
    }
    function h(e, t) {
      return (
        Array.isArray(t) &&
        t.length > 0 &&
        t.length <= e.length &&
        t.every(function (t, n) {
          return t != null && t === e[n];
        })
      );
    }
    function y(e, t, n, r) {
      var a = new Map();
      for (var i of r != null ? r : []) {
        var l = i == null ? void 0 : i.getValue("deduplication_key");
        i != null && typeof l == "string" && !a.has(l) && a.set(l, i);
      }
      return n.map(function (n) {
        var r = n == null ? void 0 : n.getValue("deduplication_key"),
          i = typeof r == "string" ? a.get(r) : void 0;
        return n == null || i == null || typeof r != "string"
          ? o("relay-runtime").ConnectionHandler.buildConnectionEdge(e, t, n)
          : (a.delete(r),
            i.copyFieldsFrom(n),
            i.setValue(n.getValue("has_been_seen"), "has_been_seen"),
            i);
      });
    }
    function C(e, t, n, a, i) {
      var l = o("relay-runtime").ConnectionInterface.get(),
        s = l.END_CURSOR,
        u = l.HAS_NEXT_PAGE,
        c = l.HAS_PREV_PAGE,
        d = l.PAGE_INFO,
        m = l.PAGE_INFO_TYPE,
        p = i.getLinkedRecord(d),
        _ = a.getLinkedRecord(d);
      if (_ == null) {
        var f,
          g = o("relay-runtime").generateClientID(a.getDataID(), d);
        ((_ = (f = e.get(g)) != null ? f : e.create(g, m)),
          a.setLinkedRecord(_, d));
      }
      var h = p == null ? void 0 : p.getValue(s);
      (_.setValue(!1, c),
        _.setValue(
          t.length > 0 || (p == null ? void 0 : p.getValue(u)) === !0,
          u,
        ));
      var y = n != null ? n[n.length - 1] : null,
        C = null;
      if ((y != null && (C = y.getValue("cursor")), C == null && h == null)) {
        r("FBLogger")("comet_feed").info(
          "Unable to set end_cursor as neither the server end cursor, or last edge cursor is defined, this can happen on initial load when there are no stories but shouldn't happen otherwise",
          "comet_feed",
        );
        return;
      }
      _.setValue(h != null ? h : C, s);
    }
    function b(t, n, r) {
      var a = o("relay-runtime").getRelayHandleKey(e, n, null);
      return t.getLinkedRecord(a, r);
    }
    function v(t, n, r) {
      return o("RelayFBConnectionHandler").getAllConnectionsWithKey(t, n, r, e);
    }
    function S(e) {
      return typeof e == "string" ||
        (typeof e == "number" && Number.isFinite(e))
        ? String(e)
        : "";
    }
    function R(e) {
      if (e == null) return "null_node";
      var t = e.getType();
      return /^[A-Za-z_][A-Za-z0-9_]{0,99}$/.test(t) ? t : "unknown";
    }
    function L(e) {
      var t = e.split("(")[0];
      return /^[A-Za-z0-9_]{1,128}$/.test(t) ? t : "unknown";
    }
    function E(e, t, n, a) {
      try {
        var i = o("relay-runtime").ConnectionInterface.get(),
          l = i.NODE,
          s = [];
        if (
          (a.forEach(function (e, t) {
            var n, r;
            if (
              !(e == null || typeof e.getValue("deduplication_key") == "string")
            ) {
              var o = e.getLinkedRecord(l),
                a = R(o),
                i = S(e.getValue("cursor")),
                u = (n = o == null ? void 0 : o.getDataID()) != null ? n : "",
                c = S(
                  (r = e.getLinkedRecord("feed_backend_data")) == null
                    ? void 0
                    : r.getValue("qid"),
                ),
                d = JSON.stringify([
                  t,
                  a,
                  i,
                  u,
                  c,
                  i === "" && u === "" && c === "" ? e.getDataID() : "",
                ]);
              s.push({ identity: d, typename: a });
            }
          }),
          s.length === 0)
        )
          return;
        var u = e.getValue(m),
          c = Array.isArray(u)
            ? u.filter(function (e) {
                return typeof e == "string";
              })
            : [],
          d = new Set(c),
          _ = [];
        if (
          (s.forEach(function (e) {
            var t = e.identity,
              n = e.typename;
            d.has(t) || (d.add(t), c.push(t), _.push(n));
          }),
          _.length === 0)
        )
          return;
        e.setValue(c.slice(-p), m);
        var f = L(t.handleKey);
        _.forEach(function (e) {
          r("FBLogger")("comet_feed")
            .addMetadata("COMET_FEED", "FEED_UNIT_TYPE", e)
            .addMetadata("RELAY", "RELAY_EVENT", n)
            .addMetadata("COMET_FEED", "KEY", f)
            .addToCategoryKey(e)
            .mustfix(
              "Found edge without deduplication nodeID in comet_news_feed, this can lead to duplicate feed stories being rendered",
            );
        });
      } catch (e) {}
    }
    function k(e, t, n, r) {
      for (var o = [], a = 0; a < e.length; a++) {
        var i = e[a];
        if (i) {
          var l = i.getValue("deduplication_key");
          if (typeof l != "string") {
            t.push(i);
            continue;
          }
          if (n.has(l)) {
            r == null || r(i, a);
            continue;
          }
          (n.add(l), t.push(i), o.push(i));
        }
      }
      return o;
    }
    function I(e, t, n, a) {
      if (n == null) return n;
      var i = o("relay-runtime").ConnectionInterface.get(),
        l = i.EDGES,
        u = t.getValue(s);
      if (typeof u != "number")
        throw r("FBLogger")("comet_feed").mustfixThrow(
          "CometNewsFeedConnectionHandler: Expected edgeIndex to be a number",
        );
      var c =
          a != null
            ? a
            : o("relay-runtime").generateClientID(t.getDataID(), l, u),
        d = e.create(c, n.getType());
      return (d.copyFieldsFrom(n), t.setValue(u + 1, s), d);
    }
    ((l.update = _),
      (l.getConnection = b),
      (l.getAllConnectionsWithKey = v),
      (l.buildConnectionEdge = I),
      (l.insertEdgeBefore =
        o("relay-runtime").ConnectionHandler.insertEdgeBefore));
  },
  98,
);
