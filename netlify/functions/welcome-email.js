// VTW Productions welcome email (HTML + plain text). Table layout + inline styles for email clients.
const SITE = 'https://vtw-productions.com';
const INK = '#0a0a0a', CREAM = '#f4f0e6', RED = '#e0301e', GREY = '#9a958a';
const MONO = "'Courier New',Courier,monospace";
const SANS = "Arial,Helvetica,sans-serif";

const subject = 'Welcome to VTW Productions';

const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark"><title>${subject}</title>
<style>
@media (max-width:480px){.pad{padding-left:22px!important;padding-right:22px!important;}}
@media (prefers-color-scheme:dark){
 .bg-out{background:#000000!important;}
 .bg-card{background:#0a0a0a!important;}
 .t-main{color:#f4f0e6!important;}
 .t-link{color:#ff6b57!important;}
 .t-foot{color:#9a958a!important;}
 .t-footlink{color:#f4f0e6!important;}
 .rule{background:#2a2a2a!important;}
}
</style></head>
<body class="bg-out" style="margin:0;padding:0;background:#e9e4d6;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#e9e4d6;">You're on the list. Clue opens at Phoenix Artist Club, Soho, 5 March 2027.</div>
<table role="presentation" class="bg-out" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#e9e4d6" style="background:#e9e4d6;"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" class="bg-card" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${CREAM}" style="width:100%;max-width:600px;background:${CREAM};border-radius:12px;overflow:hidden;">
 <tr><td style="padding:0;line-height:0;font-size:0;"><a href="${SITE}"><img src="${SITE}/email/vtw-welcome-hero.jpg" width="600" alt="VTW Productions. In the room. Curtain up soon." style="display:block;border:0;width:100%;max-width:600px;height:auto;"></a></td></tr>
 <tr><td style="padding:0;line-height:0;font-size:0;"><img src="${SITE}/email/vtw-welcome-strip.png" width="600" alt="Live at the Phoenix Artist Club, Soho. Clue, 5 to 20 March 2027. Tickets on sale now." style="display:block;border:0;width:100%;max-width:600px;height:auto;"></td></tr>
 <tr><td class="pad t-main" style="padding:38px 40px 6px 40px;font-family:${SANS};font-size:16px;line-height:1.65;color:${INK};">
  <p class="t-main" style="margin:0 0 18px 0;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:30px;line-height:1.15;color:${INK};">Thanks for joining the list.</p>
  <p style="margin:0 0 16px 0;">VTW Productions is a new London theatre company, founded by Henry Calvert and named for Valerie and Tom Webster. You'll hear from us first when tickets go on sale, when casting is announced, and when there's something worth seeing behind the curtain.</p>
 </td></tr>
 <tr><td class="pad" style="padding:14px 40px 8px 40px;line-height:0;font-size:0;"><a href="${SITE}/#tickets"><img src="${SITE}/email/vtw-welcome-clue.png" width="520" alt="Clue, opening first, live on stage. One storm. One mansion. Everyone's a suspect. 5 to 20 March 2027, Fridays and Saturdays, 7.30pm, Phoenix Artist Club, Soho, WC2H 8BU. Book Clue." style="display:block;border:0;width:100%;max-width:520px;height:auto;border-radius:10px;"></a></td></tr>
 <tr><td class="pad t-main" style="padding:22px 40px 8px 40px;font-family:${SANS};font-size:15px;line-height:1.65;color:${INK};">
  <p style="margin:0 0 14px 0;">Planning a night out for six or more? <a class="t-link" href="${SITE}/#tickets" style="color:#c2281a;text-decoration:underline;">Ask us about groups</a>. Or just hit reply &mdash; it goes straight to the team.</p>
 </td></tr>
 <tr><td class="pad" style="padding:10px 40px 0 40px;"><div class="rule" style="height:1px;background:#d9d3c3;line-height:1px;font-size:1px;">&nbsp;</div></td></tr>
 <tr><td class="pad t-foot" style="padding:20px 40px 34px 40px;font-family:${MONO};font-size:11px;line-height:1.8;letter-spacing:1px;color:#6b675d;">
  VALERIE &amp; TOM WEBSTER PRODUCTIONS &middot; SOHO, LONDON<br>
  <a class="t-footlink" href="mailto:info@vtw-productions.com" style="color:${INK};text-decoration:none;">info@vtw-productions.com</a> &nbsp;/&nbsp; <a class="t-footlink" href="${SITE}" style="color:${INK};text-decoration:none;">vtw-productions.com</a><br>
  <span style="letter-spacing:0;">You're getting this because you joined the list at vtw-productions.com. Don't want these? <a class="t-foot" href="mailto:info@vtw-productions.com?subject=Unsubscribe" style="color:#6b675d;text-decoration:underline;">Reply &ldquo;unsubscribe&rdquo;</a> and we'll remove you.</span>
 </td></tr>
 <tr><td bgcolor="${RED}" height="10" style="background:${RED};height:10px;line-height:10px;font-size:10px;">&nbsp;</td></tr>
</table>
</td></tr></table>
</body></html>`;

const text = `IN THE ROOM. Curtain up soon.

Thanks for joining the list.

VTW Productions is a new London theatre company, founded by Henry Calvert and named for Valerie and Tom Webster. You'll hear from us first when tickets go on sale, when casting is announced, and when there's something worth seeing behind the curtain.

OPENING FIRST: CLUE
5-20 March 2027 - Fridays and Saturdays, 7.30pm
Phoenix Artist Club, 1 Phoenix Street, Soho, WC2H 8BU
Book: ${SITE}/#tickets

Planning a night out for six or more? Ask us about groups at ${SITE}/#tickets, or just reply to this email.

Valerie & Tom Webster Productions - Soho, London
info@vtw-productions.com - vtw-productions.com

You're getting this because you joined the list at vtw-productions.com. Don't want these? Reply "unsubscribe" and we'll remove you.
`;

module.exports = { subject, html, text };
