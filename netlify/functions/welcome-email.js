// VTW Productions welcome email (HTML + plain text). Table layout + inline styles for email clients.
const SITE = 'https://vtw-productions.com';
const INK = '#0a0a0a', CREAM = '#f4f0e6', RED = '#e0301e', GREY = '#9a958a';
const MONO = "'Courier New',Courier,monospace";
const SANS = "Arial,Helvetica,sans-serif";

const subject = 'You’re on the guest list (mind the candlestick)';

const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark light"><meta name="supported-color-schemes" content="dark light"><title>${subject}</title></head>
<body style="margin:0;padding:0;background:#000000;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#000000;">Dinner is at 7.30. A murder is not ruled out. Clue opens in Soho, 5 March 2027.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#000000" style="background:#000000;"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="${INK}" style="width:600px;max-width:100%;background:${INK};border-radius:12px;overflow:hidden;">
 <tr><td style="padding:30px 40px 6px 40px;"><a href="${SITE}"><img src="${SITE}/logos/png/vtw-lockup-cream.png" width="150" alt="VTW Productions" style="display:block;border:0;width:150px;height:auto;"></a></td></tr>
 <tr><td style="padding:0;"><img src="${SITE}/email/vtw-welcome-hero.png" width="600" alt="You're on the guest list. Mind the candlestick." style="display:block;border:0;width:100%;max-width:600px;height:auto;"></td></tr>
 <tr><td style="padding:34px 40px 8px 40px;font-family:${SANS};font-size:17px;line-height:1.6;color:${CREAM};">
  <p style="margin:0 0 16px 0;">Well, well. Look who's turned up.</p>
  <p style="margin:0 0 16px 0;">You're officially on the VTW Productions list, which means you'll hear about tickets, casting and behind-the-curtain gossip before anyone else. We're a brand new London theatre company, founded by Henry Calvert and named for Valerie and Tom Webster. Our first trick is a murder mystery. Obviously.</p>
 </td></tr>
 <tr><td style="padding:6px 40px 14px 40px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${CREAM}" style="background:${CREAM};border-radius:10px;"><tr><td style="padding:20px 24px;font-family:${MONO};font-size:13px;line-height:1.9;color:${INK};">
   <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#6b665c;padding-bottom:6px;">Case file No. 001 &middot; Confidential</div>
   <b>SUSPECT:</b> You<br>
   <b>MOTIVE:</b> Suspiciously good taste in theatre<br>
   <b>WEAPON:</b> A candlestick (provisional)<br>
   <b>ALIBI:</b> On our mailing list the whole time<br>
   <b>VERDICT:</b> Welcome. Dress for dinner.
  </td></tr></table>
 </td></tr>
 <tr><td style="padding:12px 40px 8px 40px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #2a2a2a;border-radius:10px;"><tr><td style="padding:22px 24px;">
   <div style="font-family:${MONO};font-size:11px;letter-spacing:2px;text-transform:uppercase;color:${GREY};">(First on the bill) Live on stage</div>
   <div style="font-family:Impact,'Arial Narrow Bold',${SANS};font-size:44px;line-height:1;text-transform:uppercase;color:${CREAM};padding-top:10px;">Clue</div>
   <div style="font-family:${SANS};font-size:15px;line-height:1.6;color:${CREAM};padding-top:10px;">5&ndash;20 March 2027 &middot; Fridays and Saturdays, 7.30pm<br>Phoenix Artist Club, 1 Phoenix Street, Soho, WC2H 8BU</div>
   <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:18px;"><tr><td bgcolor="${RED}" style="background:${RED};border-radius:999px;"><a href="${SITE}/#tickets" style="display:inline-block;padding:13px 24px;font-family:${MONO};font-size:12px;letter-spacing:2px;text-transform:uppercase;color:${INK};text-decoration:none;font-weight:bold;">Book your seat &rarr;</a></td></tr></table>
  </td></tr></table>
 </td></tr>
 <tr><td style="padding:22px 40px 8px 40px;font-family:${SANS};font-size:15px;line-height:1.6;color:${CREAM};">
  <p style="margin:0 0 14px 0;">Got a gang of six or more? <a href="${SITE}/#tickets" style="color:${RED};text-decoration:underline;">Tell us the occasion</a> and we\'ll plot something. Or just hit reply &mdash; a real human (probably not the culprit) will answer.</p>
 </td></tr>
 <tr><td style="padding:10px 40px 0 40px;"><div style="height:1px;background:#2a2a2a;line-height:1px;font-size:1px;">&nbsp;</div></td></tr>
 <tr><td style="padding:20px 40px 34px 40px;font-family:${MONO};font-size:11px;line-height:1.8;letter-spacing:1px;color:${GREY};">
  VALERIE &amp; TOM WEBSTER PRODUCTIONS &middot; SOHO, LONDON<br>
  <a href="mailto:info@vtw-productions.com" style="color:${CREAM};text-decoration:none;">info@vtw-productions.com</a> &nbsp;/&nbsp; <a href="${SITE}" style="color:${CREAM};text-decoration:none;">vtw-productions.com</a><br>
  <span style="letter-spacing:0;">You're getting this because you joined the list at vtw-productions.com. Don't want these? <a href="mailto:info@vtw-productions.com?subject=Unsubscribe" style="color:${GREY};text-decoration:underline;">Reply &ldquo;unsubscribe&rdquo;</a> and we'll remove you.</span>
 </td></tr>
 <tr><td bgcolor="${RED}" height="10" style="background:${RED};height:10px;line-height:10px;font-size:10px;">&nbsp;</td></tr>
</table>
</td></tr></table>
</body></html>`;

const text = `YOU'RE ON THE GUEST LIST. Mind the candlestick.

Well, well. Look who's turned up.

You're officially on the VTW Productions list, which means you'll hear about tickets, casting and behind-the-curtain gossip before anyone else. We're a brand new London theatre company, founded by Henry Calvert and named for Valerie and Tom Webster. Our first trick is a murder mystery. Obviously.

CASE FILE No. 001 - CONFIDENTIAL
Suspect: You
Motive: Suspiciously good taste in theatre
Weapon: A candlestick (provisional)
Alibi: On our mailing list the whole time
Verdict: Welcome. Dress for dinner.

FIRST ON THE BILL: CLUE
5-20 March 2027 - Fridays and Saturdays, 7.30pm
Phoenix Artist Club, 1 Phoenix Street, Soho, WC2H 8BU
Book your seat: ${SITE}/#tickets

Got a gang of six or more? Tell us the occasion at ${SITE}/#tickets and we'll plot something. Or just reply - a real human (probably not the culprit) will answer.

Valerie & Tom Webster Productions - Soho, London
info@vtw-productions.com - vtw-productions.com

You're getting this because you joined the list at vtw-productions.com. Don't want these? Reply "unsubscribe" and we'll remove you.
`;

module.exports = { subject, html, text };
