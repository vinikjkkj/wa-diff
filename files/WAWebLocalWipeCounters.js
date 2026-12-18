__d(
  "WAWebLocalWipeCounters",
  ["WALogger", "WAPromiseTimeout", "WAWebODS", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 1e3,
      c = {
        yes: function () {
          return r("WAWebODS").incr("web.local_wipe.other.push_yes");
        },
        no: function () {
          return r("WAWebODS").incr("web.local_wipe.other.push_no");
        },
        unknown: function () {
          return r("WAWebODS").incr("web.local_wipe.other.push_unknown");
        },
      },
      d = new Map([
        [
          "logout.unlink_ok",
          {
            yes: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.logout.unlink_ok.push_yes",
              );
            },
            no: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.logout.unlink_ok.push_no",
              );
            },
            unknown: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.logout.unlink_ok.push_unknown",
              );
            },
          },
        ],
        [
          "logout.unlink_error",
          {
            yes: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.logout.unlink_error.push_yes",
              );
            },
            no: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.logout.unlink_error.push_no",
              );
            },
            unknown: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.logout.unlink_error.push_unknown",
              );
            },
          },
        ],
        [
          "logout.unlink_timeout_3s",
          {
            yes: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.logout.unlink_timeout_3s.push_yes",
              );
            },
            no: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.logout.unlink_timeout_3s.push_no",
              );
            },
            unknown: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.logout.unlink_timeout_3s.push_unknown",
              );
            },
          },
        ],
        [
          "fatal_logout.unlink_ok",
          {
            yes: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.fatal_logout.unlink_ok.push_yes",
              );
            },
            no: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.fatal_logout.unlink_ok.push_no",
              );
            },
            unknown: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.fatal_logout.unlink_ok.push_unknown",
              );
            },
          },
        ],
        [
          "fatal_logout.unlink_error",
          {
            yes: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.fatal_logout.unlink_error.push_yes",
              );
            },
            no: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.fatal_logout.unlink_error.push_no",
              );
            },
            unknown: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.fatal_logout.unlink_error.push_unknown",
              );
            },
          },
        ],
        [
          "fatal_logout.unlink_timeout_3s",
          {
            yes: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.fatal_logout.unlink_timeout_3s.push_yes",
              );
            },
            no: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.fatal_logout.unlink_timeout_3s.push_no",
              );
            },
            unknown: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.fatal_logout.unlink_timeout_3s.push_unknown",
              );
            },
          },
        ],
        [
          "prev_logout_wipe.dirty_bit",
          {
            yes: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.prev_logout_wipe.dirty_bit.push_yes",
              );
            },
            no: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.prev_logout_wipe.dirty_bit.push_no",
              );
            },
            unknown: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.prev_logout_wipe.dirty_bit.push_unknown",
              );
            },
          },
        ],
        [
          "prev_logout_wipe.orphaned_login",
          {
            yes: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.prev_logout_wipe.orphaned_login.push_yes",
              );
            },
            no: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.prev_logout_wipe.orphaned_login.push_no",
              );
            },
            unknown: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.prev_logout_wipe.orphaned_login.push_unknown",
              );
            },
          },
        ],
        [
          "login_stale_wipe.interrupted",
          {
            yes: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.login_stale_wipe.interrupted.push_yes",
              );
            },
            no: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.login_stale_wipe.interrupted.push_no",
              );
            },
            unknown: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.login_stale_wipe.interrupted.push_unknown",
              );
            },
          },
        ],
        [
          "login_stale_wipe.stale_registration",
          {
            yes: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.login_stale_wipe.stale_registration.push_yes",
              );
            },
            no: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.login_stale_wipe.stale_registration.push_no",
              );
            },
            unknown: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.login_stale_wipe.stale_registration.push_unknown",
              );
            },
          },
        ],
        [
          "login_stale_wipe.guest_session",
          {
            yes: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.login_stale_wipe.guest_session.push_yes",
              );
            },
            no: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.login_stale_wipe.guest_session.push_no",
              );
            },
            unknown: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.login_stale_wipe.guest_session.push_unknown",
              );
            },
          },
        ],
        [
          "login_stale_wipe.guest_session_failed",
          {
            yes: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.login_stale_wipe.guest_session_failed.push_yes",
              );
            },
            no: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.login_stale_wipe.guest_session_failed.push_no",
              );
            },
            unknown: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.login_stale_wipe.guest_session_failed.push_unknown",
              );
            },
          },
        ],
        [
          "start_logout.stream_error_516",
          {
            yes: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.start_logout.stream_error_516.push_yes",
              );
            },
            no: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.start_logout.stream_error_516.push_no",
              );
            },
            unknown: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.start_logout.stream_error_516.push_unknown",
              );
            },
          },
        ],
        [
          "start_logout.adv_validation_failure",
          {
            yes: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.start_logout.adv_validation_failure.push_yes",
              );
            },
            no: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.start_logout.adv_validation_failure.push_no",
              );
            },
            unknown: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.start_logout.adv_validation_failure.push_unknown",
              );
            },
          },
        ],
        [
          "start_logout.pairing_host_mismatch",
          {
            yes: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.start_logout.pairing_host_mismatch.push_yes",
              );
            },
            no: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.start_logout.pairing_host_mismatch.push_no",
              );
            },
            unknown: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.start_logout.pairing_host_mismatch.push_unknown",
              );
            },
          },
        ],
        [
          "start_logout.logged_out_socket",
          {
            yes: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.start_logout.logged_out_socket.push_yes",
              );
            },
            no: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.start_logout.logged_out_socket.push_no",
              );
            },
            unknown: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.start_logout.logged_out_socket.push_unknown",
              );
            },
          },
        ],
        [
          "conflict.device_removed",
          {
            yes: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.conflict.device_removed.push_yes",
              );
            },
            no: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.conflict.device_removed.push_no",
              );
            },
            unknown: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.conflict.device_removed.push_unknown",
              );
            },
          },
        ],
        [
          "conflict.unknown",
          {
            yes: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.conflict.unknown.push_yes",
              );
            },
            no: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.conflict.unknown.push_no",
              );
            },
            unknown: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.conflict.unknown.push_unknown",
              );
            },
          },
        ],
        [
          "failure_stanza",
          {
            yes: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.failure_stanza.push_yes",
              );
            },
            no: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.failure_stanza.push_no",
              );
            },
            unknown: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.failure_stanza.push_unknown",
              );
            },
          },
        ],
        [
          "storage_init_failure",
          {
            yes: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.storage_init_failure.push_yes",
              );
            },
            no: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.storage_init_failure.push_no",
              );
            },
            unknown: function () {
              return r("WAWebODS").incr(
                "web.local_wipe.storage_init_failure.push_unknown",
              );
            },
          },
        ],
        ["other", c],
      ]);
    function m(e, t) {
      var n,
        r = (n = d.get(e)) != null ? n : c,
        o = t === "yes" ? r.yes : t === "no" ? r.no : r.unknown;
      o();
    }
    function p(t) {
      try {
        var n,
          a = (n = JSON.parse(t)) != null ? n : {},
          i = a.path,
          l = a.push;
        if (typeof i != "string") return;
        m(i, typeof l == "string" ? l : "unknown");
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[logout] could not read the recorded local wipe path",
              ])),
          )
          .catching(r("getErrorSafe")(t));
      }
    }
    async function _(e, t) {
      m(e, t ? await f() : "unknown");
    }
    async function f() {
      try {
        var e = navigator.serviceWorker;
        if (e == null) return "no";
        var t = await o("WAPromiseTimeout").promiseTimeout(
          e.getRegistration().then(function (e) {
            var t;
            return e == null ||
              (t = e.pushManager) == null ||
              t.getSubscription == null
              ? void 0
              : t.getSubscription();
          }),
          u,
        );
        return t != null ? "yes" : "no";
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[logout] push subscription lookup for the wipe record failed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          "unknown"
        );
      }
    }
    ((l.countLocalWipePath = m),
      (l.countRecordedLocalWipe = p),
      (l.countSurvivedLocalWipe = _),
      (l.lookUpPushSubscription = f));
  },
  98,
);
