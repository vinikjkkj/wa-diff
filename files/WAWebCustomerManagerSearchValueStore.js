__d(
  "WAWebCustomerManagerSearchValueStore",
  [
    "WAWebApiContact",
    "WAWebChatCollection",
    "WAWebChatModel",
    "WAWebContactCollection",
    "WAWebContactModel",
    "WAWebCustomerManagerChatJid",
    "WAWebCustomerManagerSearchValueCache",
    "WAWebL10N",
    "WAWebLabelCollection",
    "WAWebLabelItemModel",
    "WAWebLabelModel",
    "WAWebUIListener",
    "WAWebWid",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      var e = new (o(
          "WAWebCustomerManagerSearchValueCache",
        ).CustomerSearchValueCache)(),
        t = 0;
      return {
        cache: e,
        getSnapshot: function () {
          return t;
        },
        subscribe: function (r) {
          var n = function () {
              ((t += 1), r());
            },
            o = s(e, n);
          return (
            e.clear(),
            n(),
            function () {
              (o(), e.clear(), (t += 1));
            }
          );
        },
      };
    }
    function s(e, t) {
      var n = u(e, t),
        r = c(e, t);
      return function () {
        (n(), r());
      };
    }
    function u(e, t) {
      var n,
        a = new Map(),
        i = function (o) {
          o instanceof r("WAWebLabelItemModel") && (d(e, o.parentId), t());
        },
        l = function (t) {
          var e;
          ((e = a.get(t)) == null ||
            e.forEach(function (e) {
              return e.disengage();
            }),
            a.delete(t));
        },
        s = function (r) {
          e.invalidateLabel(r.id);
          for (var n of r.labelItemCollection.getModelsArray())
            d(e, n.parentId);
          t();
        },
        u = function (t) {
          (l(t.id),
            a.set(t.id, [
              m(t.labelItemCollection, "add remove change", i),
              m(t.labelItemCollection, "reset", function () {
                return s(t);
              }),
            ]));
        },
        c = function (t) {
          t instanceof o("WAWebLabelModel").Label && (u(t), s(t));
        },
        p = function (r) {
          r instanceof o("WAWebLabelModel").Label &&
            (l(r.id), e.invalidateLabel(r.id), t());
        },
        _ = function (r) {
          r instanceof o("WAWebLabelModel").Label &&
            (e.invalidateLabel(r.id), t());
        },
        f = function () {
          for (var n of a.keys()) l(n);
          (o("WAWebLabelCollection")
            .LabelCollection.getModelsArray()
            .forEach(u),
            e.clear(),
            t());
        },
        g = [
          m((n = o("WAWebLabelCollection")).LabelCollection, "add", c),
          m(n.LabelCollection, "remove", p),
          m(n.LabelCollection, "change:name", _),
          m(n.LabelCollection, "reset", f),
        ];
      return (
        n.LabelCollection.getModelsArray().forEach(u),
        function () {
          g.forEach(function (e) {
            return e.disengage();
          });
          for (var e of a.keys()) l(e);
        }
      );
    }
    function c(e, t) {
      var n = function () {
          (e.clear(), t());
        },
        a = function (o) {
          o instanceof r("WAWebContactModel") && (d(e, String(o.id)), t());
        },
        i = function (r) {
          r instanceof o("WAWebChatModel").Chat &&
            (d(e, String(r.id)),
            r.accountLid != null && d(e, String(r.accountLid)),
            t());
        },
        l = function () {
          for (var t = arguments.length, n = new Array(t), o = 0; o < t; o++)
            n[o] = arguments[o];
          var l = n[0],
            s = n[2];
          (s instanceof r("WAWebWid") && d(e, String(s)), a(l), i(l));
        },
        s = [
          m(
            o("WAWebContactCollection").ContactCollection,
            "add remove change:name change:orgMemberName change:pushname change:username change:verifiedName change:verifiedLevel change:phoneNumber change:locale change:labels",
            a,
          ),
          m(o("WAWebContactCollection").ContactCollection, "change:id", l),
          m(
            o("WAWebContactCollection").ContactCollection,
            "reset lid-pn-mapping-updated",
            n,
          ),
          m(
            o("WAWebChatCollection").ChatCollection,
            "add remove change:t change:labels",
            i,
          ),
          m(
            o("WAWebChatCollection").ChatCollection,
            "change:id change:accountLid",
            l,
          ),
          m(o("WAWebChatCollection").ChatCollection, "reset", n),
          m(r("WAWebL10N"), "locale_change", n),
        ];
      return function () {
        s.forEach(function (e) {
          return e.disengage();
        });
      };
    }
    function d(e, t) {
      e.invalidateCustomer(t);
      var n = o("WAWebCustomerManagerChatJid").toChatJidOrNull(t);
      if (n != null) {
        var r = o("WAWebWidFactory").createWid(String(n));
        if (r.isUser()) {
          var a = r.isLid()
            ? o("WAWebApiContact").getPnIfLidIsLatestMapping(
                o("WAWebWidFactory").asUserLidOrThrow(r),
              )
            : o("WAWebApiContact").getCurrentLid(
                o("WAWebWidFactory").asUserWidOrThrow(r),
              );
          a != null && e.invalidateCustomer(String(a));
        }
      }
    }
    function m(e, t, n) {
      var r = new (o("WAWebUIListener").Listener)(e, t, n, null, null);
      return (r.engage(), r);
    }
    l.createCustomerSearchValueStore = e;
  },
  98,
);
