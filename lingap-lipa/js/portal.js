/* Resident portal */
(function () {
  var L = LL,
    esc = L.esc,
    num = L.num,
    icon = L.icon,
    badge = L.badge,
    stat = L.stat,
    opts = L.opts,
    dl = L.dl,
    btn = L.btn,
    ui = L.ui;
  var cur = null,
    prefill = null,
    upload = {};
  function S() {
    return L.S();
  }
  function me(u) {
    return L.resident(u.id);
  }
  function mine(u) {
    return S()
      .requests.filter(function (r) {
        return r.resident === u.id;
      })
      .sort(function (a, b) {
        return a.id < b.id ? 1 : -1;
      });
  }
  function open(r) {
    return r.status !== "Completed" && r.status !== "Rejected";
  }
  function label(s) {
    return s === "More info needed" ? "More info needed" : s;
  }
    function isReady(r) {
    return !!r.ready && r.status === "Verified";
  }
  function stLabel(r) {
    return isReady(r) ? "Ready for pick-up" : r.status;
  }
  function ph(title, sub, right) {
    return (
      '<div class="' +
      (right ? "top " : "") +
      'ph">' +
      (right ? "<div>" : "") +
      '<div class="eyebrow">Resident Portal</div><h1>' +
      title +
      '</h1><p class="sub">' +
      sub +
      "</p>" +
      (right ? "</div>" + right : "") +
      "</div>"
    );
  }
  function field(lbl, inner, help) {
    return (
      '<label class="f">' +
      lbl +
      inner +
      (help ? '<span class="help">' + help + "</span>" : "") +
      "</label>"
    );
  }
  function input(name, value, type, ph_, extra) {
    return (
      '<input data-k="' +
      name +
      '" name="' +
      name +
      '" type="' +
      (type || "text") +
      '" value="' +
      esc(value || "") +
      '" placeholder="' +
      esc(ph_ || "") +
      '"' +
      (extra || "") +
      ">"
    );
  }
  function select(name, list, sel, extra) {
    return (
      '<select data-k="' +
      name +
      '" name="' +
      name +
      '"' +
      (extra || "") +
      ">" +
      opts(list, sel) +
      "</select>"
    );
  }
  function medOptions() {
    return S().meds.map(function (m) {
      return [m.id, m.name + " " + m.strength + " " + m.form.toLowerCase()];
    });
  }
  function val(sec, name) {
    var e = document.querySelector("#" + sec + ' [name="' + name + '"]');
    return e ? e.value.trim() : "";
  }
  function err(sec, msg) {
    var e = document.querySelector("#" + sec + " .ll-err");
    if (e) {
      e.textContent = msg;
      e.hidden = false;
      e.scrollIntoView({ block: "center" });
    } else L.message("Please check", esc(msg));
  }
  var ERR = '<p class="ll-err" role="alert" hidden></p>';
  function pastChart(u) {
    var l = mine(u)
      .slice()
      .sort(function (a, b) {
        return a.date > b.date ? 1 : -1;
      })
      .slice(-4);
    return L.card(
      "Past request quantities",
      "Pieces per request",
      L.columns(
        l.map(function (r) {
          var m = L.med(r.med);
          return {
            label: L.monthShort(r.date.slice(0, 7)) + " · " + m.name,
            bars: [
              {
                v: r.qty,
                cls: "c1",
                tip: L.dShort(r.date) + " · " + m.name + " · Quantity: " + r.qty + " pcs",
              },
            ],
          };
        }),
        "pcs",
      ),
    );
  }
  function rq(r, extra) {
    var cls = r.status === "More info needed" ? " w" : r.status === "Rejected" ? " r" : "";
    return (
      '<div class="rq"><div class="h"><div><b>' +
      esc(L.medFull(r.med)) +
      "</b><br/><small>" +
      r.id +
      " · Qty " +
      r.qty +
      " · " +
      L.when(r.date) +
      "</small></div>" +
      badge(stLabel (r), label(stLabel (r))) +
      '</div><div class="fb' +
      cls +
      '">' +
      esc(r.feedback) +
      "</div><div>" +
      extra +
      "</div></div>"
    );
  }
  function uploadBox(sec, title, required) {
    return (
      '<div class="ur"><input aria-label="Use sample document" class="chk smp" id="smp_' +
      sec +
      '" type="checkbox" data-change="sample" data-id="' +
      sec +
      '"/><label class="drop">' +
      icon("cloud-upload") +
      "<b>" +
      title +
      '</b><br/><small style="color:var(--text2)">Photo or PDF · max 10 MB</small><input accept="image/*,.pdf" aria-label="Upload document" required type="file" data-change="file" data-id="' +
      sec +
      '"/></label><div class="row" style="margin-top:10px;justify-content:center"><label class="btn s sm" for="smp_' +
      sec +
      '" style="cursor:pointer">' +
      icon("flask-conical") +
      'Try with a sample document</label></div><div class="read"><span class="ai">' +
      icon("sparkles") +
      'AI Document Reader</span><p class="scanl">' +
      icon("loader") +
      'Reading your document…</p><div class="scan" style="margin-top:8px"><i></i></div><div class="res"><p class="sub ll-read" style="margin:12px 0"></p><div class="note" style="margin-top:14px">' +
      icon("info") +
      "<span>AI results are suggestions only. The Barangay Health Office staff will verify your document.</span></div></div></div></div>"
    );
  }

  var pages = {
    dash: function (u) {
      var r = me(u),
        l = mine(u),
        pend = l.filter(function (x) {
          return x.status === "Pending" || x.status === "Processing";
        }),
        done = l.filter(function (x) {
          return x.status === "Completed";
        }),
        other = l.length - pend.length - done.length;
      var notes = S().notes.filter(function (n) {
          return n.to === "res:" + u.id;
        }),
        unread = notes.filter(function (n) {
          return !n.read;
        }).length;
      var updates = l.filter(open).slice(0, 3);
      var recent = notes
        .slice()
        .sort(function (a, b) {
          return a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id;
        })
        .slice(0, 3);
      return (
        '<div class="ph"><div class="eyebrow">Resident Portal</div><h1>Hello, ' +
        esc(r.first) +
        '!</h1><p class="sub">Welcome to your Lingap Lipa resident portal.</p></div><div class="hero"><div><h2>Need a medicine?</h2><p>Send a request to your Barangay Health Office in a few taps.</p></div><a class="btn" href="request-medicine.html">' +
        icon("pill") +
        'Request medicine</a></div><div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><span><b><i data-lucide="bot" style="color:var(--secondary)"></i> Lingap Assistant (AI)</b><br/><small style="color:var(--text2)">Ask about registration, documents and request status.</small></span><label class="btn s" for="cb" style="cursor:pointer">' +
        icon("message-circle") +
        "Ask a question</label></div>" +
        '<div class="grid s2">' +
        stat("Total submitted", "send", "b", l.length, "medicine requests", "#myreq") +
        stat("Pending", "hourglass", "y", pend.length, "awaiting action", "#myreq") +
        stat("Completed", "circle-check", "g", done.length, "released to you", "#history") +
        stat("Notifications", "bell", "p", unread, "new updates", "#notifs") +
        "</div>" +
        '<div class="grid g2">' +
        L.card(
          "My requests",
          "All requests you have submitted",
          l.length
            ? L.donut(
                [
                  { label: "Completed", v: done.length, cls: "c1" },
                  { label: "Pending", v: pend.length, cls: "c3" },
                  { label: "Other", v: other, cls: "cm" },
                ],
                "requests",
                "requests",
              )
            : '<p class="vsub">No requests yet.</p>',
        ) +
        pastChart(u) +
        "</div>" +
        '<div class="grid g2"><div class="card"><h2>My account</h2>' +
        dl([
          ["Name", esc(L.fullName(r))],
          ["Resident ID", r.id],
          ["Barangay", "Brgy. " + L.HOME + ", Lipa City"],
          ["Mobile", esc(r.mobile || "–")],
          [
            "Status",
            '<span class="b ' +
              (r.status === "Verified"
                ? 'ok">' + icon("circle-check") + "Verified resident"
                : 'wait">' + icon("hourglass") + "Pending") +
              "</span>",
          ],
        ]) +
        '<div style="margin-top:16px"><a class="btn s sm" href="profile.html">' +
        icon("user") +
        "View my profile</a></div></div>" +
        '<div class="card"><h2>Request medicine (quick form)</h2><div class="row" style="flex-direction:column;align-items:stretch">' +
        field(
          "Medicine",
          '<select data-k="quickMed" id="quickMed">' +
            opts(medOptions().concat([["other", "Other (enter on next page)"]]), r.med || "M01") +
            "</select>",
        ) +
        field(
          "Quantity",
          '<input data-k="quickQty" id="quickQty" placeholder="e.g. 30" type="number" min="1"/>',
        ) +
        "<div>" +
        btn("Continue to full form", "quick", null, "", "arrow-right") +
        "</div></div></div></div>" +
        '<div class="grid g2"><div class="card"><h2>Request status updates <a class="btn s sm" href="my-requests.html">All</a></h2><ul class="tl">' +
        (updates
          .map(function (x) {
            var s = {
            Verified: isReady(x)
                ? [
                    "ok",
                    "package-check",
                    x.id + " ready for pick-up",
                    "Pick it up at the Barangay Health Center" +
                      (x.pickupBy ? " · until " + L.dShort(x.pickupBy) : ""),
                  ]
                : ["ok", "circle-check", x.id + " verified", "Waiting for pick-up notice"],  
              "More info needed": [
                "wait",
                "circle-help",
                x.id + " needs more information",
                "Please reply",
              ],
              Processing: ["wait", "settings-2", x.id + " received", "Under barangay verification"],
              Pending: ["wait", "hourglass", x.id + " submitted", "Waiting for barangay review"],
            }[x.status];
            return (
              '<li><span class="d ' +
              s[0] +
              '">' +
              icon(s[1]) +
              "</span><span><b>" +
              s[2] +
              "</b><small>" +
              s[3] +
              " · " +
              L.when(x.history[x.history.length - 1].d) +
              '</small><a href="request-details.html" data-act="openReq" data-id="' +
              x.id +
              '">Open request</a></span></li>'
            );
          })
          .join("") ||
          '<li><span class="d">' +
            icon("circle") +
            "</span><span><b>No active requests</b><small>Send one when you need medicine.</small></span></li>") +
        "</ul></div>" +
        '<div class="card"><h2>Recent notifications <a class="btn s sm" href="notifications.html">All</a></h2><ul class="list">' +
        (recent
          .map(function (n, i) {
            return (
              "<li><span><b>" +
              esc(n.text) +
              '</b><br/><small style="color:var(--text2)">' +
              L.when(n.date) +
              '</small></span><a class="btn ' +
              (i ? "o " : "") +
              'sm" href="' +
              L.url(n.link) +
              '" data-act="note" data-id="' +
              n.id +
              '">Open</a></li>'
            );
          })
          .join("") || "<li><span>No notifications yet.</span></li>") +
        "</ul></div></div>"
      );
    },
    profile: function (u) {
      var r = me(u);
      return (
        ph("My Profile", "Your registration, personal, contact and address information.") +
        '<div class="grid g2"><div class="card"><h2>Registration information</h2>' +
        dl([
          ["Resident ID", r.id],
          ["Registered on", L.dLong(r.registered)],
          ["Registered via", esc(r.via)],
          ["Household", esc(r.household)],
          [
            "Status",
            '<span class="b ' +
              (r.status === "Verified"
                ? 'ok">' + icon("circle-check") + "Verified by barangay"
                : 'wait">' + icon("hourglass") + "Pending verification") +
              "</span>",
          ],
        ]) +
        '</div><div class="card"><h2>Register another account</h2><p class="sub" style="margin:0 0 14px">Registering a family member or a new resident? Create their account here. You can upload an ID and let the AI read it.</p><a class="btn" href="register.html">' +
        icon("user-plus") +
        "Register an account</a></div></div>" +
        '<div class="card"><h2>Personal information</h2><div class="two">' +
        field("First name", input("first", r.first)) +
        field("Middle name", input("middle", r.middle)) +
        field("Last name", input("last", r.last)) +
        field("Birth date", input("birth", r.birth, "date")) +
        field("Sex", select("sex", ["Female", "Male"], r.sex)) +
        field("Civil status", select("civil", ["Married", "Single", "Widowed"], r.civil)) +
        '</div><div style="margin-top:16px">' +
        btn("Save personal information", "savePersonal", null, "", "save") +
        "</div></div>" +
        '<div class="grid g2"><div class="card"><h2>Contact details</h2><div style="display:grid;gap:14px">' +
        field("Mobile number", input("mobile", r.mobile)) +
        field("Email", input("email", r.email, "email")) +
        "<div>" +
        btn("Save contact details", "saveContact", null, "", "save") +
        "</div></div></div>" +
        '<div class="card"><h2>Residential address</h2><div style="display:grid;gap:14px">' +
        field("Street / house no.", input("street", r.street)) +
        field("Purok / Zone", select("purok", L.PUROKS, r.purok)) +
        field(
          "Barangay",
          input("brgy", "Brgy. " + L.HOME, "text", "", " readonly"),
          "Contact the Barangay Health Office to change barangay.",
        ) +
        "<div>" +
        btn("Save address", "saveAddress", null, "", "save") +
        "</div></div></div></div>"
      );
    },
    register: function () {
      return (
        ph("Register an account", "Create a resident account. No app needed.") +
        '<div class="note">' +
        icon("qr-code") +
        "<span>You opened this page by scanning the barangay QR code. Your details are only used by the Barangay Health Office.</span></div>" +
        '<div class="card"><h2>Upload a valid ID (optional)</h2>' +
        uploadBox("register", "Tap to upload your valid ID") +
        "</div>" +
        '<div class="card"><h2>Personal details</h2><div class="two">' +
        field("First name", input("first", "", "text", "First name")) +
        field("Last name", input("last", "", "text", "Last name")) +
        field("Birth date", input("birth", "", "date")) +
        field("Sex", select("sex", ["Female", "Male"])) +
        field("Mobile number", input("mobile", "", "text", "09XX XXX XXXX")) +
        field("Email", input("email", "", "email", "name@example.ph")) +
        field("Street / house no.", input("street", "", "text", "Street")) +
        field("Purok / Zone", select("purok", L.PUROKS)) +
        '</div><label class="cb" style="margin-top:16px"><input type="checkbox" data-k="agree" name="agree"/>I agree to the use of my information by the Barangay Health Office.</label>' +
        ERR +
        '<div class="row" style="margin-top:16px">' +
        btn("Create account", "register", null, "", "user-plus") +
        btn("Cancel", "cancelRegister", null, "o") +
        "</div></div>"
      );
    },
    request: function (u) {
      var r = me(u),
        p = prefill || {},
        isOther = p.med === "other",
        m = L.med(p.med && !isOther ? p.med : r.med || "M01");
      
      return (
        ph("Request Medicine", "Fill in the form and send it for barangay verification.") +
        '<div class="card"><h2>1. Medicine</h2><div class="two">' +
        field(
          "Select medicine",
          select(
            "med",
            medOptions().concat([["other", "Other / not listed"]]),
            isOther ? "other" : m.id,
            ' data-change="medPick"',
          ),
        ) +
        field(
          "Or enter medicine name",
          input("custom", "", "text", "Generic name, e.g. Salbutamol"),
        ) +
        field("Strength", input("strength", isOther ? "" : m.strength, "text", "e.g. 500mg")) +
        field(
          "Formulation",
          select(
            "form",
            ["Tablet", "Capsule", "Syrup", "Suspension", "Sachet", "Nebule"],
            isOther ? "Tablet" : m.form,
          ),
        ) +
        field("Quantity needed", input("qty", p.qty || "", "number", "e.g. 30", ' min="1"')) +
        "</div></div>" +
        '<div class="card"><h2>2. Medical information</h2><div class="two">' +
        field("Health condition", input("condition", r.condition, "text", "e.g. Hypertension")) +
        field("Known allergies", input("allergy", r.allergy, "text", "e.g. Penicillin")) +
        '</div><div style="margin-top:14px">' +
        field(
          "Other medicines you are taking",
          input("others", "", "text", "List current medicines"),
        ) +
        '</div><div style="margin-top:14px">' +
        field(
          "Notes for the health worker",
          '<textarea data-k="notes" name="notes" placeholder="Anything we should know?"></textarea>',
        ) +
        "</div></div>" +
        '<div class="card"><h2>3. Prescription or supporting documents <span class="help" style="font-weight:400">(optional)</span></h2>' +
        uploadBox(
          "request",
          "Tap to upload your prescription or supporting document (if you have one)",
        ) +
        "</div>" +
        ERR +
        '<div class="row">' +
        btn("Submit for barangay verification", "submit", null, "", "send") +
        '<a class="btn o" href="index.html">Cancel</a></div>'
      );
    },
    myreq: function (u) {
      var l = mine(u),
        act = l.filter(open),
        pend = l.filter(function (x) {
          return x.status === "Pending" || x.status === "Processing";
        }),
        info = l.filter(function (x) {
          return x.status === "More info needed";
        });
      var avail = act
        .slice(0, 5)
        .map(function (r) {
          var ok = isReady (r);
          return (
            "<li><span><b>" +
            esc(L.medName(r.med)) +
            '</b><br/><small style="color:var(--text2)">' +
            r.id +
            " · " +
            (ok
              ? "Ready for pick-up at the Barangay Health Center" +
                (r.pickupBy ? " · until " + L.dShort(r.pickupBy) : "")
              : r.status === "Verified"
                ? "Verified. Waiting for the pick-up notice"
                : "Waiting for barangay verification") +
            '</small></span><span class="b ' +
            (ok
              ? 'ok">' + icon("circle-check") + "Ready"
              : 'wait">' + icon("hourglass") + "Waiting") +
            "</span></li>"
          );
        })
        .join("");
      return (
        ph(
          "My Requests",
          "Track your medicine requests and barangay feedback.",
          '<a class="btn" href="request-medicine.html">' + icon("plus") + "New request</a>",
        ) +
        '<div class="grid s2">' +
        stat("Pending", "hourglass", "y", pend.length, "awaiting action", "#myreq") +
        stat("Need more info", "circle-help", "r", info.length, "please reply", "#myreq") +
        "</div>" +
        '<div class="rl">' +
        (act
          .map(function (r) {
                      return rq(
              r,
              btn(
                r.status === "More info needed" ? "Provide information" : "View details",
                "openReq",
                r.id,
                r.status === "More info needed" ? "sm" : "o sm",
              ) +
                (r.status === "Pending"
                  ? " " + btn("Cancel request", "cancelReq", r.id, "bad sm", "x")
                  : ""),
            );
          })
          .join("") || '<p class="ll-empty">You have no active requests.</p>') +
        "</div>" +
        '<div class="card"><h2>Medicine release updates</h2><ul class="list">' +
        (avail || "<li><span>No updates yet.</span></li>") +
        "</ul></div>"
      );
    },
    reqd: function (u) {
      var l = mine(u),
        r =
          l.filter(function (x) {
            return x.id === cur;
          })[0] ||
          l.filter(function (x) {
            return x.status === "More info needed";
          })[0] ||
          l[0];
      if (!r)
        return (
          ph("Request details", "You have no requests yet.") +
          '<a class="btn" href="request-medicine.html">' +
          icon("plus") +
          "New request</a>"
        );
      cur = r.id;
      var bad = r.status === "More info needed",
        ok = r.status === "Verified" || r.status === "Completed";
      var chk = ["Resident information", "Medicine and quantity", "Prescription"];
      var done = [r.checks[0], r.checks[1] && r.checks[2], r.checks[3]];
      return (
        '<div class="top ph"><div><div class="eyebrow">Resident Portal</div><h1>Request ' +
        r.id +
        '</h1><p class="sub">' +
        esc(L.medFull(r.med)) +
        " · " +
        r.qty +
        " pcs · " +
        L.dLong(r.date) +
        "</p></div>" +
        badge(stLabel(r), label(stLabel(r))) +
        "</div>" +
        '<div class="grid g2"><div class="card"><h2>Request progress</h2>' +
        L.reqTrack(r) +
        '</div><div class="card"><h2>Verification results</h2><ul class="list">' +
        chk
          .map(function (c, i) {
            var s = done[i]
              ? ["ok", "circle-check", "Checked"]
              : bad && i === 2
                ? ["bad", "flag", "Unclear"]
                : ["wait", "hourglass", "Not yet"];
            return (
              "<li>" + c + '<span class="b ' + s[0] + '">' + icon(s[1]) + s[2] + "</span></li>"
            );
          })
          .join("") +
        '</ul><div class="fb' +
        (bad ? " w" : r.status === "Rejected" ? " r" : "") +
        ' rq" style="margin-top:12px;padding:10px 12px;box-shadow:none;border:0;border-left:3px solid var(--' +
        (bad ? "wait" : ok ? "ok" : "wait") +
        ");background:var(--" +
        (ok ? "ok" : "wait") +
        '-bg)"><b>Barangay feedback</b><span>' +
        esc(r.feedback) +
        '</span></div><div style="margin-top:14px">' +
        btn("Open request form", "viewReq", r.id, "s sm", "file-text") +
        "</div></div></div>" +
        (bad
          ? '<div class="card"><h2>Provide additional information</h2><label class="f">Your reply<textarea data-k="reply" name="reply" placeholder="Message to the barangay health worker"></textarea></label><div style="margin-top:16px">' +
            uploadBox("reqd", "Tap to upload your prescription or supporting document") +
            "</div>" +
            ERR +
            '<div class="row" style="margin-top:16px">' +
            btn("Send to barangay", "reply", r.id, "", "send") +
            '<a class="btn o" href="my-requests.html">' +
            icon("arrow-left") +
            "Back</a></div></div>"
          : '<div class="row"><a class="btn o" href="my-requests.html">' +
            icon("arrow-left") +
            "Back</a>" +
            (r.status === "Pending"
              ? btn("Cancel request", "cancelReq", r.id, "bad", "trash-2")
              : "") +
            "</div>")
      );
    },
    history: function (u) {
      var show = ui.hShow || "All",
        year = ui.hYear || "2026";
      var l = mine(u).filter(function (r) {
        return !open(r) && (show === "All" || r.status === show) && r.date.slice(0, 4) === year;
      });
      return (
        ph("Request History", "Your previous medicine requests.") +
        '<div class="card"><div class="row">' +
        field(
          "Show",
          '<select data-f="hShow">' + opts(["All", "Completed", "Rejected"], show) + "</select>",
        ) +
        field("Year", '<select data-f="hYear">' + opts(["2026", "2025"], year) + "</select>") +
        btn("Apply", "apply", null, "o", "filter") +
        "</div></div>" +
        pastChart(u) +
        '<div class="rl">' +
        (l
          .map(function (r) {
            return rq(
              r,
              r.status === "Rejected"
                ? btn("Request again", "again", r.id, "sm", "rotate-cw")
                : btn("View details", "openReq", r.id, "o sm"),
            );
          })
          .join("") || '<p class="ll-empty">No requests match this filter.</p>') +
        "</div>"
      );
    },
    account: function (u) {
      var r = me(u);
      return (
        ph("Account Settings", "Account information and preferences.") +
        '<div class="grid g2"><div class="card"><h2>Account information</h2><div style="display:grid;gap:14px">' +
        field("Resident ID", input("rid", r.id, "text", "", " readonly")) +
        field(
          "Full name",
          input("fullname", L.fullName(r), "text", "", " readonly"),
          "Change your name in My profile.",
        ) +
        field("Email", input("email", r.email, "email")) +
        field("Mobile number", input("mobile", r.mobile)) +
        "<div>" +
        btn("Save changes", "saveAccount") +
        "</div></div></div>" +
        '<div class="card"><h2>Account security</h2><div style="display:grid;gap:16px"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><span><b>Login alerts</b><br/><small style="color:var(--text2)">Notify me of new sign-ins.</small></span><label class="sw on"><input aria-label="login alerts" checked type="checkbox"/><span></span></label></div><div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><span><b>Recent sign-in</b><br/><small style="color:var(--text2)">Today · this device</small></span><span class="b ok">' +
        icon("circle-check") +
        "Active</span></div></div></div>" +
        '<div class="card"><h2>Preferences</h2><div style="display:grid;gap:16px">' +
        field("Language", "<select><option>English</option><option>Filipino</option></select>") +
        '<div style="display:flex;justify-content:space-between;align-items:center"><span><b>Dark mode</b><br/><small style="color:var(--text2)">Switch the portal appearance.</small></span><label class="sw d" for="dk" title="Dark mode"><span></span></label></div><div><a class="btn bad" href="#out">' +
        icon("log-out") +
        "Log out</a></div></div></div></div>"
      );
    },
    notifs: function (u) {
      return (
        '<div class="ph"><div class="eyebrow">Resident Portal</div><h1>Notifications</h1><p class="sub">Request status and medicine release updates.</p></div><div class="card" style="padding:0">' +
        L.notifList(u) +
        "</div>"
      );
    },
  };

  /* ---------- document reader: details go straight into the form fields ---------- */
  var SAMPLE_ID = {
    first: "Ramon",
    last: "Villanueva",
    birth: "1958-07-19",
    sex: "Male",
    street: "45 Mabini St.",
    purok: "Purok 3",
  };
  function fill(sec, name, value, conf) {
    var e = document.querySelector("#" + sec + ' [name="' + name + '"]');
    if (!e) return;
    e.value = value;
    var lab = e.closest("label");
    if (!lab) return;
    var old = lab.querySelector(".b");
    if (old) old.remove();
    var b = document.createElement("span");
    b.className = "b " + (conf < 85 ? "wait" : "ok");
    b.innerHTML = icon(conf < 85 ? "triangle-alert" : "circle-check") + conf + "%";
    lab.insertBefore(b, e);
    lab.insertBefore(document.createTextNode(" "), b);
  }
  var timers = {};
  function readDoc(sec) {
    var box = document.querySelector("#" + sec + " .ll-read");
    if (!box) return;
    box.textContent = "";
    clearTimeout(timers[sec]);
    timers[sec] = setTimeout(function () {
      if (sec === "register") {
        var d = SAMPLE_ID;
        [
          ["first", 97],
          ["last", 97],
          ["birth", 95],
          ["sex", 93],
          ["street", 76],
          ["purok", 82],
        ].forEach(function (f) {
          fill(sec, f[0], d[f[0]], f[1]);
        });
        box.textContent =
          "The details read from your ID were filled into the form below. Please check and correct them before continuing.";
      } else if (sec === "request") {
        var u = currentUser,
          r = me(u),
          pick = document.querySelector("#request [name=med]");
        var id = prefill && prefill.med && prefill.med !== "other" ? prefill.med : r.med || "M01",
          m = L.med(id);
        var typed = val("request", "qty");
        fill(sec, "med", id, 96);
        fill(sec, "strength", m.strength, 94);
        fill(sec, "form", m.form, 91);
        fill(sec, "qty", typed || 60, 78);
        document.querySelector("#request [name=custom]").value = "";
        box.textContent =
          "The details read from your document were filled into the medicine form above. Please check and correct them before continuing.";
      } else {
        box.textContent =
          "Your document is attached to this request. The barangay health worker will check it.";
      }
      L.icons();
    }, 1900);
  }
  var currentUser = null;

  function saveFields(u, sec, names) {
    var r = me(u),
      bad = names.filter(function (n) {
        return ["first", "last", "birth", "street"].indexOf(n) >= 0 && !val(sec, n);
      });
    if (bad.length)
      return L.message(
        "Please check",
        "First name, last name, birth date and street cannot be empty.",
      );
    names.forEach(function (n) {
      r[n] = val(sec, n);
    });
    L.commit();
    L.render("profile");
    L.render("account");
    L.message("Saved", "Your information was updated.");
  }

  var actions = {
    openReq: function (id) {
      cur = id;
      L.render();
      L.go("#reqd");
    },
    viewReq: function (id) {
      var r = L.request(id);
      L.modal({ title: "Medicine request form", body: L.requestForm(r), print: true });
    },
    apply: function () {
      L.render();
    },
    quick: function () {
      prefill = {
        med: document.getElementById("quickMed").value,
        qty: document.getElementById("quickQty").value,
      };
      delete upload.request;
      L.reset("request");
      L.go("#request");
    },
    again: function (id) {
      var r = L.request(id);
      prefill = { med: r.med, qty: r.qty };
      delete upload.request;
      L.reset("request");
      L.go("#request");
    },
    medPick: function (id, el) {
      var o = el.value === "other";
      var m = o ? null : L.med(el.value);
      document.querySelector("#request [name=strength]").value = o ? "" : m.strength;
      if (!o) document.querySelector("#request [name=form]").value = m.form;
      if (!o) document.querySelector("#request [name=custom]").value = "";
    },
    sample: function (sec, el) {
      if (el.checked) {
        upload[sec] = {
          name: sec === "register" ? "Sample ID.jpg" : "Sample prescription.jpg",
          data: null,
        };
        readDoc(sec);
      }
    },
    file: function (sec, el) {
      var f = el.files[0];
      if (!f) return;
      if (f.size > 10485760) {
        el.value = "";
        delete upload[sec];
        return L.message("File too large", "Please choose a file that is 10 MB or smaller.");
      }
      L.readFile(f, function (d) {
        upload[sec] = d;
      });
      readDoc(sec);
    },
        cancelReq: function (id) {
      var r = L.request(id);
      if (!r || r.status !== "Pending") {
        return L.message(
          "Cannot cancel",
          "Only requests that the barangay has not received yet can be cancelled.",
        );
      }
      L.message(
        "Cancel this request?",
        "<b>" + id + "</b> will be removed and the Barangay Health Office will no longer see it. This cannot be undone.",
        [
          {
            label: "Yes, cancel request",
            cls: "bad",
            icon: "trash-2",
            fn: function () {
              var s = L.S();
              s.requests = s.requests.filter(function (q) {
                return q.id !== id;
              });
              s.notes = s.notes.filter(function (n) {
                return n.ref !== id;
              });
              s.dist = s.dist.filter(function (d) {
                return d.req !== id;
              });
              if (cur === id) cur = null;
              L.persist();
              L.closeModal();
              if (document.getElementById("myreq")) L.render();
              else location.href = "my-requests.html";
            },
          },
        ],
      );
    },
    submit: function (x, el, e, u) {
      var custom = val("request", "custom"),
        sel = val("request", "med"),
        qty = parseInt(val("request", "qty"), 10),
        strength = val("request", "strength"),
        form = val("request", "form");
      if (sel === "other" && !custom)
        return err("request", "Enter the medicine name, or choose one from the list.");
      if (!strength) return err("request", "Enter the strength of the medicine.");
      if (!(qty > 0 && qty <= 1000))
        return err("request", "Enter the quantity needed (1 to 1,000).");
      var medId;
      if (custom) medId = L.A.findMed(custom, strength, form);
      else {
        var m = L.med(sel);
        medId =
          m.strength === strength && m.form === form ? sel : L.A.findMed(m.name, strength, form);
      }
      var name = u.id;
      var d = {
        med: medId,
        qty: qty,
        condition: val("request", "condition"),
        allergy: val("request", "allergy"),
        others: val("request", "others"),
        notes: val("request", "notes"),
        doc: upload.request || null,
      };
      prefill = null;
      delete upload.request;
      var id = L.A.submitRequest(name, d);
      cur = id;
      L.reset("request");
      L.message(
        "Request submitted",
        id +
          " was sent to the Barangay Health Office for verification. You will be notified of any update.",
        [
          {
            label: "Track this request",
            icon: "clipboard-list",
            fn: function () {
              L.closeModal();
              L.render();
              L.go("#reqd");
            },
          },
        ],
      );
    },
    reply: function (id) {
      var t = val("reqd", "reply");
      if (!t && !upload.reqd) return err("reqd", "Write a reply or attach a document first.");
      var d = upload.reqd;
      delete upload.reqd;
      document.querySelector("#reqd [name=reply]").value = "";
      L.A.replyRequest(id, t, d);
      L.message(
        "Sent to barangay",
        "Your information for " + id + " was sent. The request is back in the barangay queue.",
      );
    },
    savePersonal: function (x, el, e, u) {
      saveFields(u, "profile", ["first", "middle", "last", "birth", "sex", "civil"]);
      L.setUser();
    },
    saveContact: function (x, el, e, u) {
      saveFields(u, "profile", ["mobile", "email"]);
    },
    saveAddress: function (x, el, e, u) {
      saveFields(u, "profile", ["street", "purok"]);
    },
    saveAccount: function (x, el, e, u) {
      saveFields(u, "account", ["email", "mobile"]);
    },
    cancelRegister: function () {
      delete upload.register;
      if (document.body.classList.contains("ll-guest")) L.lock();
      else {
        L.reset("register");
        L.go("#profile");
      }
    },
    register: function () {
      var v = {};
      ["first", "last", "birth", "sex", "mobile", "email", "street", "purok"].forEach(function (n) {
        v[n] = val("register", n);
      });
      var agree = document.querySelector("#register [name=agree]").checked;
      if (!v.first || !v.last || !v.birth || !v.street)
        return err("register", "Please fill in your first name, last name, birth date and street.");
      if (v.birth > L.today()) return err("register", "The birth date cannot be in the future.");
      if (!agree)
        return err("register", "Please agree to the use of your information to continue.");
      var s = S();
      if (
        s.residents.some(function (r) {
          return (
            r.birth === v.birth &&
            r.first.toLowerCase() === v.first.toLowerCase() &&
            r.last.toLowerCase() === v.last.toLowerCase()
          );
        })
      )
        return err(
          "register",
          "A resident with the same name and birth date is already registered. Please visit the Barangay Health Office.",
        );
      var id = L.A.newRef();
      s.residents.push({
        id: id,
        ref: id,
        first: v.first,
        middle: "",
        last: v.last,
        sex: v.sex,
        birth: v.birth,
        civil: "Single",
        purok: v.purok,
        street: v.street,
        household: "New household",
        condition: "",
        med: "",
        allergy: "",
        blood: "",
        status: "Pending",
        mobile: v.mobile,
        email: v.email,
        registered: L.today(),
        updated: L.today(),
        via: "QR code · Brgy. " + L.HOME,
        history: [],
      });
      L.note(
        "bho",
        "user-plus",
        "info",
        "New resident registration: " + v.first + " " + v.last + " (" + id + ")",
        "#residents",
      );
      delete upload.register;
      L.commit();
      var guest = document.body.classList.contains("ll-guest");
      L.message(
        "Registration submitted",
        "Your reference ID is <b>" +
          id +
          "</b>. Keep it. Use <b>Track my account status</b> on the log in page to check your registration. Your Resident ID will appear there once the Barangay Health Office approves your account.",
        guest
          ? [
              {
                label: "Back to log in",
                icon: "log-in",
                fn: function () {
                  L.lock();
                },
              },
            ]
          : [],
      );
      L.reset("register");
      if (guest) ((document.getElementById("register").innerHTML = pages.register()), L.icons());
    },
  };

  /* guests can open the registration page from the login screen */
  function showGuest() {
    var box = document.getElementById("llLogin");
    if (box) box.style.display = "none";
    document.body.classList.remove("ll-locked");
    document.body.classList.add("ll-guest");
    try {
      sessionStorage.setItem("ll.guest", "1");
    } catch (e) {}
    var el = document.getElementById("register");
    el.innerHTML = pages.register();
    L.icons();
  }
  document.addEventListener("click", function (e) {
    if (!e.target.closest("[data-guest]")) return;
    e.preventDefault();
    if (document.getElementById("register")) return showGuest();
    try {
      sessionStorage.setItem("ll.guest", "1");
    } catch (x) {}
    location.href = "register.html";
  });

  /* ---------- state carried from one page to the next ---------- */
  var STATE = "ll.resident.state";
  function readState() {
    try {
      return JSON.parse(sessionStorage.getItem(STATE)) || {};
    } catch (e) {
      return {};
    }
  }
  function writeState(v) {
    try {
      sessionStorage.setItem(STATE, JSON.stringify(v));
    } catch (e) {}
  }
  var saved = readState(),
    skipSave = false;
  var wasGuest = false;
  try {
    wasGuest = sessionStorage.getItem("ll.guest") === "1";
  } catch (e) {}
  /* pages whose unsent input is kept while you visit another page */
  var DRAFTS = ["dash", "request", "reqd"];
  function changed(el) {
    if (el.tagName === "SELECT") {
      var def =
        Array.prototype.filter.call(el.options, function (o) {
          return o.defaultSelected;
        })[0] || el.options[0];
      return !def || el.value !== def.value;
    }
    return el.value !== el.defaultValue;
  }
  function saveState() {
    if (
      skipSave ||
      document.body.classList.contains("ll-locked") ||
      document.body.classList.contains("ll-guest")
    )
      return;
    var drafts = saved.drafts || {},
      sec = document.querySelector("main>.pg");
    if (sec && DRAFTS.indexOf(sec.id) >= 0) {
      var values = {};
      sec.querySelectorAll("[data-k]").forEach(function (el) {
        if (changed(el)) values[el.getAttribute("data-k")] = el.value;
      });
      drafts[sec.id] = { ref: sec.id === "reqd" ? cur : null, values: values };
    }
    saved = {
      cur: cur,
      prefill: prefill,
      upload: upload,
      ui: Object.assign({}, L.ui),
      drafts: drafts,
    };
    writeState(saved);
  }
  function restoreDraft() {
    var sec = document.querySelector("main>.pg");
    if (!sec || document.body.classList.contains("ll-locked")) return;
    var d = saved.drafts && saved.drafts[sec.id];
    if (d && (sec.id !== "reqd" || d.ref === cur))
      Object.keys(d.values).forEach(function (k) {
        var el = sec.querySelector('[data-k="' + k + '"]');
        if (el) el.value = d.values[k];
      });
    var box = sec.querySelector(".ll-read");
    if (box && upload[sec.id]) {
      box.closest(".read").style.display = "block";
      box.textContent = "Attached document: " + upload[sec.id].name;
    }
  }
  addEventListener("pagehide", saveState);
  /* reload a page restored by the Back button so it shows the latest data */
  addEventListener("pageshow", function (e) {
    if (e.persisted) {
      skipSave = true;
      location.reload();
    }
  });

  /* account status tracking, opened from the log in screen with the reference ID only */
  var tracked = "";
  function refKey(v) {
    return String(v)
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "");
  }
  function openTrack() {
    var box = document.getElementById("llLogin");
    tracked = "";
    box.innerHTML =
      '<form class="box" novalidate><span aria-label="Lingap Lipa" class="lg big" role="img"></span><h2 style="font-size:20px">Track my account status</h2><p class="sub">Enter your reference ID.</p>' +
      '<div class="ll-fields"><label class="f">Reference ID<input name="ref" type="text" placeholder="e.g. REF-XXXX-XXXX" autocomplete="off" required></label></div>' +
      '<p class="ll-err" role="alert" hidden></p><div class="ll-track" aria-live="polite" hidden></div>' +
      '<div class="row" style="justify-content:center"><button type="submit" class="btn">' +
      icon("search") +
      'Check status</button><button type="button" class="btn o" data-track-back>Back to log in</button></div></form>';
    box.querySelector("form").addEventListener("submit", function (e) {
      e.preventDefault();
      L.reload();
      tracked = e.target.elements.ref.value.trim();
      showStatus();
    });
    L.icons();
    box.querySelector("[name=ref]").focus();
  }
  function showStatus() {
    var box = document.getElementById("llLogin"),
      out = box && box.querySelector(".ll-track");
    if (!out) return;
    var er = box.querySelector(".ll-err"),
      s = L.S(),
      k = refKey(tracked),
      msg = "";
    var r = s.residents.filter(function (x) {
      return x.ref && refKey(x.ref) === k;
    })[0];
    if (!k) msg = "Please fill in reference id.";
    else if (!r)
      msg = Object.keys(s.closedRefs || {}).some(function (x) {
        return refKey(x) === k;
      })
        ? "This registration matched an existing record. Please visit the Barangay Health Office."
        : "No registration was found for this reference ID.";
    er.textContent = msg;
    er.hidden = !msg;
    out.hidden = !!msg;
    if (msg) {
      out.innerHTML = "";
      return;
    }
    var ok = r.status === "Verified";
    out.innerHTML =
      dl([
        ["Reference ID", r.ref],
        ["Name", esc(L.fullName(r))],
        [
          "Status",
          '<span class="b ' +
            (ok
              ? 'ok">' + icon("circle-check") + "Approved"
              : 'wait">' + icon("hourglass") + "Waiting for approval") +
            "</span>",
        ],
      ]) +
      L.tl([
        ["ok", "Registration submitted", L.dLong(r.registered)],
        [
          ok ? "ok" : "wait",
          "Barangay verification",
          ok
            ? "Approved by the Barangay Health Office" +
              (r.approved ? " · " + L.dLong(r.approved) : "")
            : "Waiting for the Barangay Health Office",
        ],
        [ok ? "ok" : "", "Resident ID", ok ? "Ready to use" : "Appears here after approval"],
      ]) +
      (ok
        ? '<div class="note">' +
          icon("circle-check") +
          '<span>Your Resident ID is <b class="ll-rid">' +
          r.id +
          "</b>. Use it with your name to log in.</span></div>"
        : "");
    L.icons();
  }
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-track]")) {
      e.preventDefault();
      openTrack();
    } else if (e.target.closest("[data-track-back]")) {
      e.preventDefault();
      L.lock();
    }
  });

  /* guest actions (the engine only runs actions for the registration form) */
  function norm(s) {
    return String(s).toLowerCase().replace(/[.,]/g, " ").replace(/\s+/g, " ").trim();
  }

  L.start({
    portal: "resident",
    pages: pages,
    forms: ["profile", "register", "request", "account"],
    actions: actions,
    noteKey: function (u) {
      return "res:" + u.id;
    },
    who: function (u) {
      var r = me(u);
      return {
        initials: (r.first.charAt(0) + r.last.charAt(0)).toUpperCase(),
        name: L.fullName(r),
        role: "Resident · Brgy. " + L.HOME,
      };
    },
    user: function (id) {
      var r = L.resident(id);
      if (!r || r.status !== "Verified") return null;
      currentUser = { id: r.id };
      return currentUser;
    },
    openRef: function (ref) {
      cur = ref;
    },
    onLogin: function () {
      cur = null;
      prefill = null;
      upload = {};
      saved = {};
      writeState({});
    },
    restore: function (ui) {
      cur = saved.cur || null;
      prefill = saved.prefill || null;
      upload = saved.upload || {};
      Object.assign(ui, saved.ui || {});
    },
    onReset: function (id) {
      if (saved.drafts) delete saved.drafts[id];
    },
    after: function (u) {
      var r = me(u),
        b = document.querySelector(".chat .bub.bot");
      if (b)
        b.textContent =
          "Hi " +
          r.first +
          "! I'm the Lingap Assistant. I can answer questions about registration, medicine requests, required documents and request status.";
      var st = document.getElementById("llBc");
      if (!st) {
        st = document.createElement("style");
        st.id = "llBc";
        document.head.appendChild(st);
      }
      st.textContent =
        cur && document.getElementById("reqd")
          ? '.bc b::after{content:"My Requests / ' + cur.replace(/[^A-Z0-9-]/g, "") + '"}'
          : "";
    },
    login: {
      title: "Log in to the Resident Portal",
      sub: "Enter your name and Resident ID.",
      fields: [
        ["name", "Full name", "text", "e.g. Juan D. Cruz"],
        ["rid", "Resident ID", "text", "e.g. LL-0000"],
      ],
      extra:
        '<button type="button" class="btn o" data-guest>Register an account</button><button type="button" class="btn o" data-track>Track my account status</button>',
      verify: function (v) {
        var id = v.rid.toUpperCase().replace(/\s/g, ""),
          r = L.resident(id),
          n = norm(v.name);
        var ok =
          r &&
          [
            r.first + " " + r.last,
            r.first + " " + r.middle + " " + r.last,
            r.first + " " + r.middle.charAt(0) + " " + r.last,
          ].some(function (c) {
            return norm(c) === n;
          });
        if (!ok)
          return { error: "The name and Resident ID do not match our records. You cannot log in." };
        if (r.status !== "Verified")
          return { error: "Your registration is still waiting for barangay verification." };
        return { id: r.id };
      },
    },
  });

  if (
    wasGuest &&
    document.getElementById("register") &&
    document.body.classList.contains("ll-locked")
  )
    showGuest();
  else restoreDraft();

  /* an open status page updates by itself when the barangay approves the account */
  addEventListener("storage", function () {
    if (tracked) showStatus();
  });
})();
