__d(
  "WAWebGroupMuseMemberCardContent",
  [
    "WAWebHatchBrowserTaskShownText",
    "WAWebHatchJarvisPayload",
    "WAWebHatchJarvisWidgets",
    "WAWebHatchJsonReaders",
    "WAWebUnifiedResponseUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "group-muse-member-card:0",
      s = new Set(["LOCAL", "SAVED"]);
    function u(t, n) {
      var r = c(t);
      if (r == null) return null;
      if (r.kind === "space") {
        var o = r.presentedSection;
        return {
          group: n,
          kind: "space",
          unifiedResponse: o != null ? v(t, null, o) : t,
        };
      }
      return {
        item: { card: r.card, group: n, type: "member_browser_task" },
        itemUrl: e,
        kind: "browser_task",
        unifiedResponse: v(t, r.sectionIndex, S()),
      };
    }
    function c(e) {
      var t,
        n =
          (t = o("WAWebHatchJarvisPayload").getHatchJarvisPayload(e)) == null
            ? void 0
            : t.presentation;
      return n != null ? d(n) : m(e.sections);
    }
    function d(e) {
      var t = e.data,
        n = e.kind;
      return n === "browser_task"
        ? f(t, null)
        : n === "space_build_completed"
          ? h(t)
          : null;
    }
    function m(e) {
      var t = e.map(function (e) {
          return o("WAWebUnifiedResponseUtils")
            .getPrimitives(e.view_model)
            .map(p);
        }),
        n = t.flatMap(function (e, t) {
          return e.some(_) ? [t] : [];
        });
      if (n.length !== 1 || t.flat().includes("file")) return null;
      var r = n[0],
        a = o("WAWebUnifiedResponseUtils").getPrimitives(e[r].view_model);
      return a.length !== 1
        ? null
        : (function (e) {
            return e === "browser_task"
              ? f(a[0], r)
              : e === "space" &&
                  C(
                    o("WAWebHatchJsonReaders").readString(a[0], "display_name"),
                    o("WAWebHatchJsonReaders").readString(a[0], "source"),
                  )
                ? { kind: "space", presentedSection: null }
                : null;
          })(t[r][0]);
    }
    function p(e) {
      return ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.__typename === "GenAIBrowserTaskPrimitive"
        ? "browser_task"
        : ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.__typename === "GenAISpaceCardPrimitive"
          ? "space"
          : ((typeof e == "object" && e !== null) || typeof e == "function") &&
              e.__typename === "GenAIFilePrimitive"
            ? "file"
            : "other";
    }
    function _(e) {
      return e === "browser_task" || e === "space";
    }
    function f(e, t) {
      var n = g(e);
      return n != null
        ? { card: n, kind: "browser_task", sectionIndex: t }
        : null;
    }
    function g(e) {
      var t,
        n =
          (t = o("WAWebHatchJsonReaders").readString(e, "browser_task_id")) ==
          null
            ? void 0
            : t.trim();
      return n == null || n === ""
        ? null
        : {
            taskID: n,
            title: o("WAWebHatchBrowserTaskShownText").withoutBrowserTaskMarkup(
              o("WAWebHatchJsonReaders").readString(e, "title"),
            ),
          };
    }
    function h(e) {
      var t,
        n,
        r,
        a,
        i = o("WAWebHatchJarvisWidgets").spaceCard(e);
      if (i == null) return null;
      var l = babelHelpers.extends({}, i, {
        artifact_ref:
          (t = o("WAWebHatchJsonReaders").readString(e, "artifact_ref")) != null
            ? t
            : i.artifact_ref,
        can_open:
          (n = o("WAWebHatchJsonReaders").readBool(e, "can_open")) != null
            ? n
            : i.can_open,
        source: (r = y(e, "source")) != null ? r : i.source,
        status: (a = y(e, "status")) != null ? a : i.status,
      });
      return C(
        o("WAWebHatchJsonReaders").readString(l, "display_name"),
        o("WAWebHatchJsonReaders").readString(l, "source"),
      )
        ? { kind: "space", presentedSection: b(l) }
        : null;
    }
    function y(e, t) {
      var n;
      return (n = o("WAWebHatchJsonReaders").readString(e, t)) == null
        ? void 0
        : n.trim().toUpperCase();
    }
    function C(e, t) {
      return (
        o("WAWebHatchJarvisWidgets").text(e) != null &&
        s.has(t != null ? t : "")
      );
    }
    function b(e) {
      return JSON.parse(
        JSON.stringify({
          __typename: "GenAIUnifiedResponseSection",
          view_model: {
            __typename: "GenAISingleLayoutViewModel",
            primitive: e,
          },
        }),
      );
    }
    function v(e, t, n) {
      return t == null
        ? {
            __typename: "XMSGGenAIUnifiedResponse",
            response_id: e.response_id,
            sections: [n],
          }
        : babelHelpers.extends({}, e, {
            sections: e.sections.map(function (e, r) {
              return r === t ? n : e;
            }),
          });
    }
    function S() {
      return {
        __typename: "GenAIUnifiedResponseSection",
        view_model: {
          __typename: "GenAISingleLayoutViewModel",
          primitive: { __typename: "GenAIFilePrimitive", title: e, url: e },
        },
      };
    }
    l.buildGroupMuseMemberCardRender = u;
  },
  98,
);
