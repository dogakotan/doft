/* doft. mini form: opens over the page from any [data-form] button.
   Delivery: set FORM_KEY to a Web3Forms access key to receive submissions by email.
   While it is empty, the form prepares the message, copies it and opens the Instagram DM. */
(function () {
  var FORM_KEY = 'cabd2e1f-7e58-45fe-96b4-a9ec28bb1a1d';
  var DM = 'https://ig.me/m/wearedoft';

  var T = {
    tr: {
      title: 'Ücretsiz analiz isteyin',
      sub: 'Birkaç bilgi bırakın, hesabınızı inceleyip size dönelim.',
      name: 'Adınız', biz: 'İşletmenizin adı', ig: 'İşletmeniz veya Instagram hesabınız',
      contact: 'Telefon veya e-posta', need: 'Neye ihtiyacınız var?',
      opts: ['Sosyal medya', 'Web sitesi', 'Google profili', 'Hepsi'],
      note: 'Eklemek istedikleriniz (isteğe bağlı)',
      send: 'Gönder', sending: 'Gönderiliyor…',
      okH: 'Teşekkürler!', okP: 'Bilgileriniz bize ulaştı. En kısa sürede size döneceğiz.',
      dmH: 'Mesajınız hazır', dmP: 'Mesajınızı kopyaladık. Açılan Instagram sohbetine yapıştırıp göndermeniz yeterli.',
      dmB: 'Instagram\'ı aç', err: 'Bir sorun oldu. Lütfen Instagram\'dan bize yazın.',
      req: 'Lütfen adınızı ve size nasıl ulaşacağımızı yazın.', close: 'Kapat',
      msg: 'Merhaba, ücretsiz analiz istiyorum.'
    },
    en: {
      title: 'Get a free audit',
      sub: 'Leave a few details and we will review your account and get back to you.',
      name: 'Your name', biz: 'Business name', ig: 'Your business or Instagram account',
      contact: 'Phone or email', need: 'What do you need?',
      opts: ['Social media', 'Website', 'Google profile', 'All of it'],
      note: 'Anything else (optional)',
      send: 'Send', sending: 'Sending…',
      okH: 'Thank you!', okP: 'We received your details and will get back to you soon.',
      dmH: 'Your message is ready', dmP: 'We copied your message. Paste it into the Instagram chat that opens and send it.',
      dmB: 'Open Instagram', err: 'Something went wrong. Please message us on Instagram.',
      req: 'Please add your name and how we can reach you.', close: 'Close',
      msg: 'Hello, I would like a free audit.'
    }
  };
  var lang = function () { return (document.documentElement.lang || 'tr').slice(0, 2) === 'en' ? 'en' : 'tr'; };

  var css = '\
.df-ov{position:fixed;inset:0;z-index:200;background:rgba(30,30,28,.45);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;transition:opacity .25s}\
.df-ov.on{opacity:1}\
.df-box{position:relative;width:100%;max-width:440px;max-height:calc(100svh - 32px);overflow:auto;background:#F7F5F0;color:#2B2B2B;border-radius:28px;padding:26px 26px 22px;box-shadow:0 40px 80px -30px rgba(0,0,0,.45);transform:translateY(16px) scale(.98);transition:transform .3s cubic-bezier(.2,.7,.2,1);font-family:Manrope,system-ui,sans-serif}\
.df-ov.on .df-box{transform:none}\
.df-x{position:absolute;top:14px;right:14px;width:38px;height:38px;border-radius:50%;border:0;background:#EFECE4;font-size:20px;line-height:1;cursor:pointer;color:#2B2B2B}\
.df-box h3{font-size:24px;letter-spacing:-.02em;margin:0 40px 4px 0;font-weight:800}\
.df-box h3 i{display:inline-block;width:9px;height:9px;border-radius:50%;background:#F5C518;margin-left:4px}\
.df-sub{color:#5E5B55;font-size:15px;margin:0 0 14px}\
.df-f{display:grid;gap:9px}\
.df-f label{display:grid;gap:5px;font-size:13px;font-weight:700;color:#5E5B55}\
.df-f input,.df-f textarea{font:inherit;font-size:16px;font-weight:500;color:#2B2B2B;background:#fff;border:1px solid #DCD8CE;border-radius:14px;padding:10px 14px;outline:none;transition:border-color .2s,box-shadow .2s;width:100%;box-sizing:border-box}\
.df-f textarea{min-height:46px;resize:vertical}\
.df-f input:focus,.df-f textarea:focus{border-color:#2B2B2B;box-shadow:0 0 0 3px rgba(245,197,24,.35)}\
.df-chips{display:flex;flex-wrap:wrap;gap:8px}\
.df-chips button{font:inherit;font-size:14px;font-weight:700;border:1px solid #DCD8CE;background:#fff;color:#2B2B2B;border-radius:99px;padding:7px 13px;cursor:pointer;transition:background .2s,border-color .2s}\
.df-chips button.on{background:#2B2B2B;border-color:#2B2B2B;color:#F7F5F0}\
.df-send{margin-top:6px;font:inherit;font-weight:700;font-size:16px;border:0;border-radius:99px;padding:14px 22px;background:#2B2B2B;color:#F7F5F0;cursor:pointer}\
.df-send:disabled{opacity:.6;cursor:default}\
.df-msg{font-size:14px;color:#B3261E;min-height:0;margin:0}\
.df-done{text-align:center;padding:16px 0 6px}\
.df-done .df-ic{width:56px;height:56px;border-radius:50%;background:#F5C518;display:grid;place-items:center;margin:0 auto 14px;font-size:26px;font-weight:800}\
.df-done p{color:#5E5B55;margin:6px 0 18px}\
.df-hp{position:absolute;left:-9999px}';

  var ov, box, lastFocus;
  function el(h) { var d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; }

  function build(preset) {
    var t = T[lang()];
    if (!document.getElementById('df-css')) { var s = document.createElement('style'); s.id = 'df-css'; s.textContent = css; document.head.appendChild(s); }
    ov = el('<div class="df-ov" role="dialog" aria-modal="true" aria-labelledby="df-h"></div>');
    box = el('<div class="df-box"></div>');
    box.innerHTML =
      '<button class="df-x" type="button" aria-label="' + t.close + '">×</button>' +
      '<h3 id="df-h">' + t.title + '<i></i></h3><p class="df-sub">' + t.sub + '</p>' +
      '<form class="df-f" novalidate>' +
      '<label>' + t.name + '<input name="name" autocomplete="name" required></label>' +
      '<label>' + t.ig + '<input name="instagram" placeholder="@"></label>' +
      '<label>' + t.contact + '<input name="contact" autocomplete="tel" required></label>' +
      '<label>' + t.need + '</label><div class="df-chips">' + t.opts.map(function (o) { return '<button type="button">' + o + '</button>'; }).join('') + '</div>' +
      '<label>' + t.note + '<textarea name="note" rows="1"></textarea></label>' +
      '<input class="df-hp" name="botcheck" tabindex="-1" autocomplete="off">' +
      '<p class="df-msg" aria-live="polite"></p>' +
      '<button class="df-send" type="submit">' + t.send + ' →</button></form>';
    ov.appendChild(box);
    document.body.appendChild(ov);
    var chips = box.querySelectorAll('.df-chips button');
    chips.forEach(function (c, i) {
      if (preset != null && +preset === i) c.classList.add('on');
      c.addEventListener('click', function () { c.classList.toggle('on'); });
    });
    box.querySelector('.df-x').addEventListener('click', close);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    box.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); submit(this, t); });
    requestAnimationFrame(function () { ov.classList.add('on'); box.querySelector('input').focus(); });
    document.documentElement.style.overflow = 'hidden';
  }

  function close() {
    if (!ov) return;
    ov.classList.remove('on');
    var o = ov; ov = null;
    setTimeout(function () { o.remove(); }, 250);
    document.documentElement.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  function done(h, p, btn, href) {
    var t = T[lang()];
    var f = box.querySelector('form'); var sub = box.querySelector('.df-sub');
    if (sub) sub.remove();
    box.querySelector('h3').style.display = 'none';
    f.outerHTML = '<div class="df-done"><div class="df-ic">✓</div><h3>' + h + '</h3><p>' + p + '</p>' +
      (href ? '<a class="df-send" style="display:inline-block;text-decoration:none" href="' + href + '" target="_blank" rel="noopener">' + btn + ' ↗</a>'
            : '<button class="df-send" type="button">' + t.close + '</button>') + '</div>';
    var b = box.querySelector('.df-done button'); if (b) b.addEventListener('click', close);
  }

  function submit(f, t) {
    var v = function (n) { return (f.elements[n].value || '').trim(); };
    var msgEl = f.querySelector('.df-msg');
    if (!v('name') || !v('contact')) { msgEl.textContent = t.req; return; }
    if (v('botcheck')) return;
    var needs = [].slice.call(f.querySelectorAll('.df-chips .on')).map(function (b) { return b.textContent; }).join(', ');
    var lines = [t.msg, t.name + ': ' + v('name')];
    if (v('instagram')) lines.push(t.ig + ': ' + v('instagram'));
    lines.push(t.contact + ': ' + v('contact'));
    if (needs) lines.push(t.need + ' ' + needs);
    if (v('note')) lines.push(v('note'));
    var text = lines.join('\n');

    if (!FORM_KEY) {
      var copy = navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject();
      copy.catch(function () {}).then(function () { done(t.dmH, t.dmP, t.dmB, DM); });
      return;
    }
    var btn = f.querySelector('.df-send'); btn.disabled = true; btn.textContent = t.sending;
    fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: FORM_KEY, subject: 'doft. analiz talebi: ' + (v('instagram') || v('name')), from_name: 'wearedoft.com',
        name: v('name'), instagram: v('instagram'), contact: v('contact'), needs: needs, note: v('note'), page: location.pathname, lang: lang() })
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.success) done(t.okH, t.okP); else throw 0;
    }).catch(function () { btn.disabled = false; btn.textContent = t.send + ' →'; msgEl.textContent = t.err; });
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-form]');
    if (!a) return;
    e.preventDefault(); lastFocus = a; build(a.getAttribute('data-form') || null);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
