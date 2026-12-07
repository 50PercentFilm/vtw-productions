// VTW Productions welcome email (HTML + plain text). Table layout + inline styles for email clients.
const SITE = 'https://vtw-productions.com';
const INK = '#0a0a0a', CREAM = '#f4f0e6', RED = '#e0301e', GREY = '#9a958a';
const MONO = "'Courier New',Courier,monospace";
const SANS = "Arial,Helvetica,sans-serif";

const BG = (c) => `background-color:${c};background-image:linear-gradient(${c},${c});`;

const subject = 'Welcome to VTW Productions';

const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><style>:root{color-scheme:dark;supported-color-schemes:dark;}body{background-color:#000000;}@media (max-width:480px){.pad{padding-left:22px!important;padding-right:22px!important;}.btn{padding:14px 20px!important;letter-spacing:1px!important;}}</style><title>${subject}</title></head>
<body style="margin:0;padding:0;${BG('#000000')}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#000000;">You're on the list. Clue opens at Phoenix Artist Club, Soho, 5 March 2027.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#000000" style="${BG('#000000')}"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${INK}" style="width:100%;max-width:600px;${BG(INK)}border-radius:12px;overflow:hidden;">
 <tr><td style="padding:0;line-height:0;font-size:0;"><a href="${SITE}"><img src="${SITE}/email/vtw-welcome-hero.jpg" width="600" alt="VTW Productions. In the room. Curtain up soon." style="display:block;border:0;width:100%;max-width:600px;height:auto;"></a></td></tr>
 <tr><td style="padding:0;line-height:0;font-size:0;"><img src="${SITE}/email/vtw-welcome-strip.png" width="600" alt="Live at the Phoenix Artist Club, Soho. Clue, 5 to 20 March 2027. Tickets on sale now." style="display:block;border:0;width:100%;max-width:600px;height:auto;"></td></tr>
 <tr><td class="pad" bgcolor="${INK}" style="${BG(INK)}padding:38px 40px 6px 40px;font-family:${SANS};font-size:16px;line-height:1.65;color:${CREAM};">
  <p style="margin:0 0 18px 0;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:30px;line-height:1.15;color:${CREAM};">Thanks for joining the list.</p>
  <p style="margin:0 0 16px 0;">VTW Productions is a new London theatre company, founded by Henry Calvert and named for Valerie and Tom Webster. You'll hear from us first when tickets go on sale, when casting is announced, and when there's something worth seeing behind the curtain.</p>
 </td></tr>
 <tr><td bgcolor="${INK}" style="${BG(INK)}padding:12px 0 0 0;line-height:0;font-size:0;">&nbsp;</td></tr>
 <tr><td class="pad" bgcolor="${INK}" style="${BG(INK)}padding:0 40px;line-height:0;font-size:0;"><a href="${SITE}/#clue"><img src="${SITE}/email/vtw-welcome-clue.png" width="520" alt="Clue. One storm. One mansion. Everyone's a suspect." style="display:block;border:0;width:100%;max-width:520px;height:auto;border-radius:10px 10px 0 0;"></a></td></tr>
 <tr><td class="pad" bgcolor="${INK}" style="${BG(INK)}padding:0 40px 8px 40px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#6b0f16" style="${BG('#6b0f16')}border-radius:0 0 10px 10px;"><tr><td bgcolor="#6b0f16" style="${BG('#6b0f16')}padding:2px 22px 28px 22px;">
   <div style="border-top:1px dashed #a85a60;line-height:1px;font-size:1px;margin-bottom:18px;">&nbsp;</div>
   <div style="font-family:${SANS};font-size:15px;line-height:1.7;color:#f4ede0;">5&ndash;20 March 2027 &middot; Fridays and Saturdays, 7.30pm<br><a href="https://maps.google.com/?q=Phoenix+Artist+Club+1+Phoenix+Street+London+WC2H+8BU" style="color:#f4ede0;text-decoration:none;">Phoenix Artist Club, 1 Phoenix Street, Soho, WC2H 8BU</a></div>
   <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:20px;"><tr><td bgcolor="#f4ede0" style="${BG('#f4ede0')}border-radius:999px;"><a class="btn" href="${SITE}/#tickets" style="display:inline-block;white-space:nowrap;padding:15px 26px;font-family:${MONO};font-size:13px;letter-spacing:1.5px;text-transform:uppercase;color:#6b0f16;text-decoration:none;font-weight:bold;">Book Clue &#8599;</a></td></tr></table>
  </td></tr></table>
 </td></tr>
 <tr><td class="pad" bgcolor="${INK}" style="${BG(INK)}padding:22px 40px 8px 40px;font-family:${SANS};font-size:15px;line-height:1.65;color:${CREAM};">
  <p style="margin:0 0 14px 0;">Planning a night out for six or more? <a href="${SITE}/#tickets" style="color:#ff6b57;text-decoration:underline;">Ask us about groups</a>. Or just hit reply &mdash; it goes straight to the team.</p>
 </td></tr>
 <tr><td class="pad" bgcolor="${INK}" style="${BG(INK)}padding:10px 40px 0 40px;"><div style="height:1px;background:#2a2a2a;line-height:1px;font-size:1px;">&nbsp;</div></td></tr>
 <tr><td class="pad" bgcolor="${INK}" style="${BG(INK)}padding:20px 40px 34px 40px;font-family:${MONO};font-size:11px;line-height:1.8;letter-spacing:1px;color:${GREY};">
  VALERIE &amp; TOM WEBSTER PRODUCTIONS &middot; SOHO, LONDON<br>
  <a href="mailto:info@vtw-productions.com" style="color:${CREAM};text-decoration:none;">info@vtw-productions.com</a> &nbsp;/&nbsp; <a href="${SITE}" style="color:${CREAM};text-decoration:none;">vtw-productions.com</a><br>
  <span style="letter-spacing:0;">You're getting this because you joined the list at vtw-productions.com. Don't want these? <a href="mailto:info@vtw-productions.com?subject=Unsubscribe" style="color:${GREY};text-decoration:underline;">Reply &ldquo;unsubscribe&rdquo;</a> and we'll remove you.</span>
 </td></tr>
 <tr><td bgcolor="${RED}" height="10" style="${BG(RED)}height:10px;line-height:10px;font-size:10px;">&nbsp;</td></tr>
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
