# CareConnect RO

Practical, no-BS platform matching Romanian families with verified home caregivers for elderly relatives.

## The gap (real numbers)
- ~4.1 million people 65+ (19% of population), growing fast.
- Only ~5-7% of those with care needs receive formal services.
- 1.3 million elderly live alone. Millions of children work abroad or in cities.
- Official shortage occupations include îngrijitori. Families currently use Facebook groups, neighbors, or expensive unregulated agencies.

**Geography**: Start in Bucharest + Ilfov, Cluj-Napoca, Timișoara, Iași. Highest density of dual-income families with parents in smaller towns or villages.

## How we make money
- 15% commission on the first month of a successful placement (or fixed 200-400 RON success fee).
- Optional monthly priority matching for families: 149 RON.
- Caregiver verification fee: 99 RON (covers basic background + ID check).
- Later: insurance partnerships, training courses.

Target: 50 placements/month in year 1 = solid profit with low overhead.

## Action plan — practical steps

**Week 1**
1. Talk to 10 families currently hiring caregivers (Facebook groups "îngrijitori bătrâni"). Ask what they hate.
2. Talk to 10 caregivers. What do they want (fair pay, no middlemen who take 30%, reliable clients)?
3. Check legal: non-medical assistance is lighter regulated than nursing. Consult a local lawyer for 1 hour.
4. Register SRL (or PFA if starting solo). Open business bank account.

**Week 2-3**
- Soft launch: Google Form or this app for intake.
- Manually match via WhatsApp/phone. Build trust first.
- Take 10 free matches in exchange for testimonials and reviews.
- Price: family pays caregiver directly at first (we take success fee after confirmation).

**Month 2**
- Add simple payments (Stripe or local: Netopia, EuPlatesc).
- Partner with 2-3 senior centers or churches for referrals.
- Post in local Facebook groups with real photos and reviews.

**Month 3+**
- Expand to 2 more cities.
- Add background check partner (or simple police record request).
- Hire 1 coordinator who does the matching.

Keep the tech simple. The hard part is trust and operations. This repo is the matching layer you can deploy in 10 minutes.

## Tech
Next.js 14 App Router + Tailwind. Deploy on Vercel in one click. Mock data included so it works immediately.

```bash
npm install
npm run dev
```

Or `docker-compose up`.

## Next features (don't overbuild)
- Geo search by city/județ
- Availability calendar
- In-app messaging
- Rating system
