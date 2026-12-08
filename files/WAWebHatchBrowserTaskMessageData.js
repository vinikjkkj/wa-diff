__d(
  "WAWebHatchBrowserTaskMessageData",
  ["WAWebHatchBrowserTaskState", "WAWebUnifiedResponseUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.__typename === "GenAISingleLayoutViewModel" &&
          "primitive" in e
        ) {
          var t = e.primitive;
          return [t];
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          (e.__typename === "GenAIHScrollLayoutViewModel" ||
            e.__typename === "GenAIGridLayoutViewModel" ||
            e.__typename === "GenAIVStackLayoutViewModel") &&
          "primitives" in e
        ) {
          var n = e.primitives;
          return n;
        }
        return [];
      })(e);
    }
    function s(e, t) {
      var n = function (n) {
        return (function (e) {
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.__typename === "GenAIBrowserTaskPrimitive"
          ) {
            var r = e;
            return t(r);
          }
          return n;
        })(n);
      };
      return babelHelpers.extends({}, e, {
        sections: e.sections.map(function (e) {
          return babelHelpers.extends({}, e, {
            view_model: u(e.view_model, n),
          });
        }),
      });
    }
    function u(t, n) {
      return e(t).length === 0
        ? t
        : (function (e) {
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.__typename === "GenAISingleLayoutViewModel" &&
              "primitive" in e
            ) {
              var r = e.primitive,
                o = e;
              return babelHelpers.extends({}, o, { primitive: n(r) });
            }
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              "primitives" in e
            ) {
              var a = e.primitives,
                i = e;
              return babelHelpers.extends({}, i, { primitives: a.map(n) });
            }
            return t;
          })(t);
    }
    function c(e, t) {
      return e == null
        ? t == null
        : Number.isFinite(e) && e >= 0 && (t == null || e >= t);
    }
    function d(e) {
      return (function (e) {
        return e === "complete" || e === "completed"
          ? "completed"
          : e === "failed"
            ? "failed"
            : e === "stopped"
              ? "stopped"
              : null;
      })(m(e));
    }
    function m(e) {
      return e == null ? void 0 : e.trim().toLowerCase();
    }
    function p(e) {
      var t, n, r, o, a, i;
      return JSON.stringify(
        [
          (t = e.id) == null ? void 0 : t.toString(),
          e.type,
          (n = e.subtype) != null ? n : null,
          (r = (o = e.latestEditMsgKey) == null ? void 0 : o.toString()) != null
            ? r
            : null,
          (a = e.latestEditSenderTimestampMs) != null ? a : null,
          e.unifiedResponseRawData == null
            ? null
            : Array.from(e.unifiedResponseRawData),
          (i = e.botSignatureVerificationMetadata) != null ? i : null,
        ],
        function (e, t) {
          return t instanceof ArrayBuffer ? Array.from(new Uint8Array(t)) : t;
        },
      );
    }
    function _(e, t) {
      var n = e.unifiedResponse,
        r = t == null ? void 0 : t.unifiedResponse;
      if (t == null || r == null || n == null || p(t) !== p(e)) return n;
      var a = new Map();
      for (var i of r.sections)
        for (var l of o("WAWebUnifiedResponseUtils").getPrimitives(
          i.view_model,
        )) {
          var u = f(l);
          if (u != null) {
            var m = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(
                u.browser_task_id,
              ),
              _ = a.get(m);
            (_ == null || c(u.version, _.version)) && a.set(m, u);
          }
        }
      return s(n, function (e) {
        var t = a.get(
          o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(
            e.browser_task_id,
          ),
        );
        return t == null ||
          !c(t.version, e.version) ||
          d(t.state == null ? t.status : String(t.state)) == null
          ? e
          : babelHelpers.extends({}, e, {
              state: t.state,
              status: t.status,
              version: t.version,
              title: t.title,
              status_label: t.status_label,
              activity_title: t.activity_title,
              terminal_reason: t.terminal_reason,
            });
      });
    }
    function f(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.__typename === "GenAIBrowserTaskPrimitive"
        ) {
          var t = e;
          return t;
        }
        return null;
      })(e);
    }
    ((l.writableBrowserTaskPrimitives = e),
      (l.mapBrowserTasks = s),
      (l.canReplace = c),
      (l.terminal = d),
      (l.messageIdentity = p),
      (l.preserveBrowserTaskMessageResponse = _));
  },
  98,
);
