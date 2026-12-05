# Florida Breeze Air Duct, A2P 10DLC registration (updated 29 Nov 2026)

Based on the owner's draft of 29 Nov. Site changes in the same commit.

## Done on floridabreezeairduct.com
1. Every lead form (/contact/, /es/contacto/, the popup, the ad landing pages) has an optional, unticked
   consent box under the fields, rendered in the static HTML (`src/components/SmsConsent.astro`).
   A ticked box arrives in Netlify as `sms_consent=yes`.
2. /privacy/ and /es/privacidad/ have a "Text messages and calls" section at `#sms`, and the
   "general template" line is gone.

## Consent text on the forms (unticked, optional)
EN: **Yes, you can text me.** Florida Breeze Air Duct may call or text this number about my quote and
appointment, including automated or AI assisted messages. Not required to book. Msg frequency varies;
msg and data rates may apply. Reply STOP to opt out, HELP for help. Privacy and SMS terms.

ES: **Sí, pueden escribirme por mensaje de texto.** Florida Breeze Air Duct puede llamarme o enviarme
textos a este número sobre mi cotización y mi cita, incluidos mensajes automáticos o asistidos por IA.
No es necesario para contratar. Frecuencia variable; pueden aplicar tarifas de mensajes y datos.
Responda STOP para cancelar o HELP para ayuda. Privacidad y términos de SMS.

Why not ticked in advance: CTIA rules, enforced by Twilio and The Campaign Registry, reject a campaign
whose opt in is pre-selected, and the TCPA needs the person's own action for automated or AI calls and texts.

## Twilio campaign (use case: Customer Care, or Mixed)
Description: Florida Breeze Air Duct texts homeowners who request a quote on floridabreezeairduct.com to
confirm the request, schedule air duct or dryer vent cleaning, and send appointment reminders.

Opt-in description: Customers enter their phone number on the website quote form (contact page, popup
or landing page) and may tick an optional, unchecked box: "Yes, you can text me. Florida Breeze Air Duct
may call or text this number about my quote and appointment, including automated or AI assisted
messages. Not required to book. Msg frequency varies; msg and data rates may apply. Reply STOP to opt
out, HELP for help." The box links to the SMS terms at https://floridabreezeairduct.com/privacy/#sms.
Opt-in screenshot URL: https://floridabreezeairduct.com/contact/
Privacy policy URL: https://floridabreezeairduct.com/privacy/

Sample 1: Hi {name}, this is Florida Breeze Air Duct. Thanks for your quote request for {service} in {city}. What day works for a visit? Reply STOP to opt out.
Sample 2: Florida Breeze Air Duct: your appointment is confirmed for {date} between {window}. Reply STOP to opt out.

Opt-out keywords: STOP. Help keywords: HELP.
Help reply: Florida Breeze Air Duct: for help call (786) 788-0118. Reply STOP to opt out.
Opt-out reply: Florida Breeze Air Duct: you are unsubscribed and will receive no more messages. Reply START to resubscribe.

## Open before submitting
- Brand: ADRT GROUP LTD (Israeli company 517169736, DUNS 600406601), verified by Twilio on 4 Dec 2026.
  The site names it as the operator ("Florida Breeze Air Duct, operated by ADRT GROUP LTD") in the
  footer and both privacy pages, so the campaign's brand matches the website.
- Text only numbers whose form arrived with sms_consent=yes.

## Campaign form requirements (Twilio, 5 Dec 2026)
- Privacy policy (https://floridabreezeairduct.com/privacy/): titled "Privacy Policy", says what is collected
  and how it is used, names the brand (ADRT GROUP LTD) and carries the exact sentence "We do not sell or
  share your SMS opt-in data or personal information with third parties for marketing purposes".
- Terms & Conditions (https://floridabreezeairduct.com/terms/): titled "Terms & Conditions", SMS Terms
  section at #sms, "message and data rates may apply", names the brand.
- Use case chosen: Low Volume Mixed ($1.50/month, $15 vetting per submission).
