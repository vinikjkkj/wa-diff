__d(
  "WAWebContactsAndGroupsBirthdayWishesFlow",
  [
    "WATimeUtils",
    "WAWebContactsAndGroupsBirthdayWishAction",
    "WAWebContactsAndGroupsBirthdayWishDialog.react",
    "WAWebContactsAndGroupsBirthdayWished",
    "WAWebContactsAndGroupsGroupTitle",
    "WAWebContactsAndGroupsLogging",
    "WAWebContactsAndGroupsSampleData",
    "WAWebContactsAndGroupsTodoHiddenItems",
    "WAWebContactsAndGroupsTodoLogging",
    "WDSDialogBridge",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      var t = e.groups,
        n = e.person,
        r = e.todoItem,
        a = e.wishKey;
      d({
        choices: t.map(function (e) {
          return {
            id: e.id,
            title: o(
              "WAWebContactsAndGroupsGroupTitle",
            ).getContactsAndGroupsGroupTitle(e),
          };
        }),
        loadsPictures: !0,
        person: n,
        post: function (n, o, i) {
          return m(
            t.filter(function (e) {
              return n.some(function (t) {
                return t.equals(e.id);
              });
            }),
            o,
            { dialog: i, todoItem: r, wishKey: a },
          );
        },
        todoItem: r,
        wishKey: a,
      });
    }
    function c(e) {
      var t = e.groups,
        n = e.person,
        r = e.todoItem,
        a = e.wishKey;
      d({
        choices: t.map(function (e) {
          var t = e.id,
            n = e.name;
          return { id: t, title: n };
        }),
        loadsPictures: !1,
        person: n,
        post: function (t, n, i) {
          return (
            o("WAWebContactsAndGroupsTodoLogging").logTodoDecisionOutcome(
              r,
              "birthday_wish_send",
              {
                errorCode: null,
                failedCount: 0,
                isSuccessful: !0,
                itemCount: t.length,
              },
              o("WAWebContactsAndGroupsLogging").notePeopleTap(r.key),
            ),
            o("WAWebContactsAndGroupsSampleData").showSampleDataToast(),
            i.closeAfterPosting(),
            o("WAWebContactsAndGroupsBirthdayWished").markBirthdayWished(
              a,
              t,
              o("WATimeUtils").unixTime(),
            ),
            Promise.resolve(!0)
          );
        },
        todoItem: r,
        wishKey: a,
      });
    }
    function d(e) {
      var t = e.choices,
        n = e.loadsPictures,
        a = e.person,
        i = e.post,
        l = e.todoItem,
        u = e.wishKey,
        c = document,
        d = c.activeElement,
        m = d instanceof HTMLElement ? d : null,
        p = null,
        _ = !0,
        f = !1,
        g = 0,
        h = {
          closeAfterPosting: function () {
            var e;
            ((f = !0),
              _ &&
                ((e = p) == null || e.close(),
                m == null || m.focus({ preventScroll: !0 })));
          },
          isOpen: function () {
            return _;
          },
        };
      ((p = o("WDSDialogBridge").openWDSDialogWithLifetime(
        s.jsx(r("WAWebContactsAndGroupsBirthdayWishDialog.react"), {
          firstName: a.firstName,
          groups: t,
          handle: a.handle,
          loadsPictures: n,
          name: a.name,
          nameLabel: a.nameLabel,
          onDismiss: function () {
            var e;
            return (e = p) == null ? void 0 : e.close();
          },
          onSend: async function (t, n) {
            g++;
            try {
              return await i(t, n, h);
            } finally {
              g--;
            }
          },
          personId: a.id,
          sentGroupIds: o(
            "WAWebContactsAndGroupsBirthdayWished",
          ).getGroupsWished(
            o("WAWebContactsAndGroupsTodoHiddenItems").getHiddenTodoItems(),
            u,
            t.map(function (e) {
              var t = e.id;
              return t;
            }),
            o("WATimeUtils").unixTime(),
          ),
        }),
        function () {
          ((_ = !1),
            !f &&
              g === 0 &&
              o("WAWebContactsAndGroupsTodoLogging").logTodoAction(
                l,
                "birthday_wish_cancel",
              ));
        },
        m,
      )),
        o("WAWebContactsAndGroupsTodoLogging").logTodoDecisionOutcome(
          l,
          "birthday_wish_open",
          { errorCode: null, isSuccessful: !0 },
          o("WAWebContactsAndGroupsLogging").getPeopleVisitContext(l.key),
        ));
    }
    async function m(e, t, n) {
      var r,
        a,
        i = n.dialog,
        l = n.todoItem,
        s = n.wishKey,
        u = o("WAWebContactsAndGroupsLogging").notePeopleTap(l.key),
        c = await o(
          "WAWebContactsAndGroupsBirthdayWishAction",
        ).sendBirthdayWishes(e, t),
        d = c.filter(function (e) {
          var t = e.errorCode;
          return t != null;
        });
      if (
        (o("WAWebContactsAndGroupsTodoLogging").logTodoDecisionOutcome(
          l,
          "birthday_wish_send",
          {
            errorCode:
              (r = (a = d[0]) == null ? void 0 : a.errorCode) != null
                ? r
                : null,
            failedCount: d.length,
            isSuccessful: d.length === 0,
            itemCount: e.length,
          },
          u,
        ),
        d.length < e.length &&
          (i.closeAfterPosting(),
          o("WAWebContactsAndGroupsBirthdayWished").markBirthdayWished(
            s,
            c
              .filter(function (e) {
                var t = e.errorCode;
                return t == null;
              })
              .map(function (e) {
                var t = e.chat;
                return t.id;
              }),
            o("WATimeUtils").unixTime(),
          )),
        d.length === 0)
      )
        return (
          o(
            "WAWebContactsAndGroupsBirthdayWishAction",
          ).showBirthdayWishesSentToast(e, function () {
            return o("WAWebContactsAndGroupsTodoLogging").logTodoAction(
              l,
              "open_chat",
            );
          }),
          !0
        );
      var p = d.map(function (e) {
        var t = e.chat;
        return t;
      });
      return (
        o(
          "WAWebContactsAndGroupsBirthdayWishAction",
        ).showBirthdayWishesNotSentToast(
          p,
          i.isOpen()
            ? null
            : function () {
                m(p, t, n);
              },
        ),
        !1
      );
    }
    ((l.openBirthdayWishes = u), (l.openSampleBirthdayWishes = c));
  },
  98,
);
