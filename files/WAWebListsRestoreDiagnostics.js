__d(
  "WAWebListsRestoreDiagnostics",
  ["WALogger", "WAWebLabelCollection", "WAWebMobilePlatforms"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = null,
      c = new Set(),
      d = new Set();
    function m() {
      C({ status: "running" });
    }
    function p(t) {
      var n = o("WAWebLabelCollection").LabelCollection.length;
      (C({ status: "done", storedCount: t, collectionCount: n }),
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[Lists] restored ",
              " stored lists, ",
              " in the collection",
            ])),
          t,
          n,
        ));
    }
    function _() {
      C({ status: "failed" });
    }
    function f() {
      var e, t;
      return (e = (t = u) == null ? void 0 : t.status) != null ? e : "not_run";
    }
    function g(e) {
      return (
        d.add(e),
        function () {
          d.delete(e);
        }
      );
    }
    function h(e) {
      var t = e.availableCount,
        n = e.renderedRestoreStatus,
        r = e.shownCount;
      if (
        !(
          o("WAWebMobilePlatforms").isSMB() ||
          r > 0 ||
          t > 0 ||
          n !== f() ||
          c.has(n)
        )
      ) {
        c.add(n);
        var a = o("WAWebLabelCollection").LabelCollection.toArray(),
          i = a.filter(function (e) {
            return e.isActive !== !1;
          }),
          l = i.filter(function (e) {
            return !e.name;
          }).length,
          u = Array.from(
            new Set(
              a.map(function (e) {
                return String(e.type);
              }),
            ),
          ).join(",");
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[Lists] Manage lists has nothing to show: ",
                " lists, ",
                " active, ",
                " active without a name, types [",
                "], restore ",
                "",
              ])),
            a.length,
            i.length,
            l,
            u,
            b(),
          )
          .sendLogs("lists-manage-drawer-empty");
      }
    }
    function y() {
      ((u = null), c.clear(), d.clear());
    }
    function C(e) {
      ((u = e),
        d.forEach(function (e) {
          return e();
        }));
    }
    function b() {
      if (u == null) return "not run";
      if (u.status !== "done") return u.status;
      var e = u,
        t = e.collectionCount,
        n = e.storedCount;
      return n + " stored, " + t + " kept";
    }
    ((l.recordListsRestoreStarted = m),
      (l.recordListsRestored = p),
      (l.recordListsRestoreFailed = _),
      (l.getListsRestoreStatus = f),
      (l.subscribeToListsRestore = g),
      (l.reportIfManageListsDrawerEmpty = h),
      (l.resetListsRestoreDiagnosticsForTesting = y));
  },
  98,
);
