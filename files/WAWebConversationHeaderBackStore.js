__d(
  "WAWebConversationHeaderBackStore",
  [],
  function (t, n, r, o, a, i) {
    var e = null,
      l = new Set();
    function s(t) {
      return (
        m(t),
        function () {
          e === t && m(null);
        }
      );
    }
    function u(t) {
      e != null && !e.chatId.equals(t) && m(null);
    }
    function c() {
      return e;
    }
    function d(e) {
      return (
        l.add(e),
        function () {
          l.delete(e);
        }
      );
    }
    function m(t) {
      t !== e &&
        ((e = t),
        l.forEach(function (e) {
          return e();
        }));
    }
    ((i.showConversationHeaderBack = s),
      (i.keepConversationHeaderBackFor = u),
      (i.getConversationHeaderBack = c),
      (i.subscribeToConversationHeaderBack = d));
  },
  66,
);
