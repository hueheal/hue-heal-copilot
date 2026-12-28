/* Every guide, written once. The website, the offline page and the PDFs are all made from this file.
   After changing it, run: node guides/make.cjs
   parts: h heading, p text, ol steps in order, ul list, warn safety note, rows [name, value]. Checked December 2026. */
const PRICE_NOTE = 'Worked out at 32.69p a unit, the average price cap for January to March 2027. Yours will differ a little.';
const GUIDES = [
  { id: 'power-cut', name: 'When the power goes', line: 'What to do in the first minute, hour and day.', urgent: true, parts: [
    { warn: 'Is someone in danger, or has someone lost power to medical equipment they need to stay alive? Call 999.' },
    { h: 'First minute', ol: ['Find a torch. Not a candle.', 'Look outside. Are the neighbours dark too?', 'If only you are out, check the fuse box. Switch a tripped switch back on once. If it trips again, leave it and call an electrician.', 'If everyone is out, call 105. It’s free. In Northern Ireland, call 03457 643 643.'] },
    { h: 'First ten minutes', ol: ['Turn off the oven, hob, iron and heaters, so nothing comes on by itself later.', 'Leave one lamp switched on. It will tell you when the power is back.', 'Keep the fridge and freezer shut.', 'Move everyone into one room and close the door.'] },
    { h: 'If it lasts', ul: ['Fridge food is safe for about 4 hours with the door shut. A full freezer lasts about 48 hours, a half-full one about 24.', 'Save your phone. Turn on low power mode and turn the screen down.', 'Knock on the door of anyone who lives alone.', 'Fill bottles with tap water while it still runs, especially in a flat.'] },
    { warn: 'Never use a generator, barbecue or camping stove indoors, in a garage or in a tent. They make carbon monoxide. You can’t see it or smell it, and it kills.' },
    { h: 'Signs of carbon monoxide', ul: ['Headache, dizziness, feeling sick, feeling weak or muddled.', 'Get everyone outside and leave the doors open. Don’t go back in.', 'Call 999 if someone is very unwell. Then call the gas emergency line, 0800 111 999.'] },
    { h: 'Stay away from', ul: ['Fallen power lines. Keep well back and call 105, or 999 if someone is in danger.', 'Flood water near sockets or the fuse box.'] },
    { h: 'When it comes back', ul: ['Turn things on one at a time.', 'Check food before you eat it.', 'Recharge everything, ready for next time.'] }
  ], from: [['Powercut 105', 'https://powercut105.com/'], ['GOV.UK Prepare', 'https://beready.campaign.gov.uk/get-prepared-for-emergencies/'], ['NHS', 'https://www.nhs.uk/conditions/carbon-monoxide-poisoning/']] },

  { id: 'get-ready', name: 'Get ready in an hour', line: 'A short list for a quiet afternoon, before you need it.', parts: [
    { h: 'Put in one box', ul: ['A torch for each person, and spare batteries', 'A charged power bank and cable', 'A wind-up or battery radio', 'A first aid kit and any medicines you rely on', 'Warm layers and blankets', 'Food that needs no cooking, and a tin opener', 'Wet wipes and hand sanitiser', 'Some cash'] },
    { h: 'Water', p: 'Three litres a day for each person, just for drinking. More for cooking and washing. Aim for three days if you have the space.' },
    { h: 'Write on paper', ul: ['Phone numbers for family, a neighbour, your doctor and your energy supplier', 'Medicines and doses', 'Where your fuse box, gas valve and water stopcock are'] },
    { h: 'Sign up', p: 'The Priority Services Register is free. It’s for people with young children, a disability or long-term illness, and anyone of pension age. Ask your energy supplier, or visit thepsr.co.uk. In Northern Ireland it’s called the Customer Care Register.' },
    { h: 'Twice a year', p: 'When the clocks change, top up the batteries, check the dates and swap the water.' }
  ], from: [['GOV.UK Prepare', 'https://beready.campaign.gov.uk/get-prepared-for-emergencies/']] },

  { id: 'keep-warm', name: 'Keep warm without heating', line: 'Heat the person, not the house.', parts: [
    { h: 'Make one warm room', ol: ['Pick a small room, ideally one that gets the sun.', 'Close the doors and roll a towel along the gap.', 'Shut the curtains as soon as it gets dark.', 'Bring everyone in, pets too.'] },
    { h: 'Warm yourself', ul: ['Several thin layers beat one thick one. Add a hat and socks.', 'Sit on something soft. A cold floor takes your heat.', 'Move about for a few minutes every hour.', 'Have warm food and drinks if you can.'] },
    { h: 'Hot water bottles', ul: ['Use hot water, never boiling. Fill it two-thirds and squeeze the air out.', 'Always use a cover.', 'Never use one in a bed with an electric blanket, even if it’s off.', 'Not for babies.'] },
    { h: 'How warm is warm enough?', p: 'Try to keep the rooms you use at 18°C or more. This matters most if you’re over 65, not very mobile, or have a health condition.' },
    { warn: 'Slurred speech, slow breathing, confusion, or cold, pale skin? This can be hypothermia. Call 999.' },
    { warn: 'Never heat a room with a barbecue, camping stove or gas oven.' }
  ], from: [['NHS', 'https://www.nhs.uk/live-well/seasonal-health/keep-warm-keep-well/'], ['GOV.UK fire safety', 'https://www.gov.uk/government/publications/fire-safety-in-the-winter/fire-safety-in-the-winter-accessible']] },

  { id: 'food-water', name: 'Food and water', line: 'What’s safe, what isn’t, and how much you need.', parts: [
    { h: 'How long food keeps', rows: [['Fridge, door shut', '4 hours'], ['Freezer, half full', '24 hours'], ['Freezer, full', '48 hours'], ['Chilled food above 8°C', 'Eat within 4 hours']] },
    { p: 'If you’re not sure, throw it away. You can’t always see or smell food that’s gone off.' },
    { h: 'Eat in this order', ol: ['Fresh food from the fridge.', 'Food from the freezer, as it thaws. Cook it if you can.', 'Tins, packets and ready meals.'] },
    { h: 'If it’s cold out', p: 'If it’s below 8°C outside, you can keep food out there in a sealed box, away from animals and sun.' },
    { h: 'Water', ul: ['Three litres a day for each person to drink. More for babies’ bottles, cooking and washing.', 'If the taps stop, call your water company. They bring bottles to people on their priority list.', 'If you’re told to boil water, bring it to a rolling boil and let it cool.'] },
    { h: 'Making water safe', ol: ['Start with the clearest water you can find.', 'Strain it through a clean cloth.', 'Boil it. If you can’t, use water tablets and follow the packet.'] },
    { warn: 'Don’t drink flood water, even filtered or treated. It can hold sewage and fuel.' },
    { h: 'The loo', p: 'You can flush by pouring a bucket of rainwater or used washing water into the bowl. Keep clean water for drinking.' }
  ], from: [['GOV.UK food safety', 'https://www.gov.uk/government/publications/food-safety-in-a-power-cut-advice-for-consumers/food-safety-in-a-power-cut-advice-for-consumers'], ['GOV.UK Prepare', 'https://beready.campaign.gov.uk/get-prepared-for-emergencies/']] },

  { id: 'medicines', name: 'Medicines and machines', line: 'For insulin, CPAP, oxygen, stairlifts and anything you rely on.', parts: [
    { warn: 'If someone’s life depends on a machine and the power is off, call 999. Don’t wait for a battery to run down.' },
    { h: 'Before a cut', ol: ['Ask the clinic or company that gave you the machine how long its battery lasts, and what to do when it runs out.', 'Join the free Priority Services Register through your energy supplier. Say what equipment you use.', 'Write the machine’s name, settings and helpline on paper.', 'Agree where you’d go if the power was off all night.'] },
    { h: 'Medicines in the fridge', ul: ['Keep the fridge shut. Most cuts end before it warms up.', 'Don’t put insulin in the freezer or against ice. Freezing ruins it.', 'Many medicines are fine at room temperature for a while, but each one is different. Ask your pharmacist, or call 111.'] },
    { h: 'Moving around', ul: ['Find out now how to lower your stairlift, bed or hoist by hand.', 'Keep a torch by the bed and a clear path to the loo.', 'Pendant alarms may need power or phone signal. Ask your provider how long theirs lasts.'] },
    { p: 'A power box can help you through a cut, but treat it as a back-up. It isn’t a medical device.' }
  ], from: [['Priority Services Register', 'https://www.thepsr.co.uk/'], ['GOV.UK Prepare', 'https://beready.campaign.gov.uk/get-prepared-for-emergencies/']] },

  { id: 'stay-connected', name: 'Stay in touch', line: 'Phones, internet and news when the sockets are dead.', parts: [
    { h: 'Make your phone last', ol: ['Turn on low power mode.', 'Turn the screen down and close the apps you’re not using.', 'Text instead of calling. It uses less battery and often gets through when calls won’t.', 'No signal at all? Turn on flight mode, and check every half hour.'] },
    { h: 'Your home phone may not work', p: 'Many landlines now run through the internet, so they stop when the power does. If you rely on yours, or have no mobile signal at home, ask your provider for a free back-up. It must give you at least an hour of emergency calls.' },
    { h: 'Calling 999 with no signal', p: 'Try anyway. Your phone can use any network it finds, not just yours.' },
    { h: 'Wi-Fi', p: 'A small battery can keep your router going. It won’t help if the cut has also hit the cabinet in your street, so have a plan B.' },
    { h: 'News', p: 'Tune a battery or wind-up radio to your local BBC station. A car radio works too. Never run the engine in a garage.' },
    { h: 'Agree this now', ul: ['One person outside your area that everyone can check in with.', 'One place to meet if phones are down.', 'Key numbers on paper, because nobody remembers them.'] }
  ], from: [['Ofcom', 'https://www.ofcom.org.uk/phones-and-broadband/landline-phones/future-of-landline-calls']] },

  { id: 'baby', name: 'Babies and small children', line: 'Feeding, warmth and keeping it calm.', parts: [
    { h: 'Feeding', ul: ['Breastfeeding carries on as normal. Eat and drink well yourself.', 'Ready-to-feed formula is the easiest choice in a cut. It needs no water and no heating.', 'Powdered formula needs fresh tap water, boiled and left to cool for no more than 30 minutes, so it’s still at least 70°C. Cool the bottle before feeding.', 'If you can’t boil water, use ready-to-feed formula instead. Don’t mix powder with cool water.'] },
    { h: 'Warmth', ul: ['Feel their chest or the back of their neck. It should be warm, not hot or sweaty. Add or take off one light layer at a time.', 'Take hats off indoors for sleep.', 'No hot water bottles, electric blankets, duvets or loose blankets for babies.'] },
    { h: 'Light', p: 'Use battery lights, never candles, in a child’s room. Keep button batteries well out of reach. If a child swallows one, go straight to A&E.' },
    { h: 'Keep it calm', ul: ['Tell them what’s happening in one sentence, then give them a job. Torch keeper is a good one.', 'Keep bedtime at the usual time.', 'Have one game that lives in the box.'] },
    { p: 'If you have a child under five, you can join the free Priority Services Register.' }
  ], from: [['NHS formula advice', 'https://www.nhs.uk/baby/breastfeeding-and-bottle-feeding/bottle-feeding/making-up-baby-formula/'], ['The Lullaby Trust', 'https://www.lullabytrust.org.uk/baby-safety/safer-sleep-information/room-temperature/']] },

  { id: 'lower-bills', name: 'Cut your electricity bill', line: 'The few changes that matter, with the sums shown.', parts: [
    { p: 'The rule is simple. Things that make heat cost the most. Things that make light or sound cost very little. Start with heat.' },
    { h: 'What things cost to run', rows: [['Fan heater, one hour', '65p'], ['Tumble dryer, one full load', 'about £1.31'], ['Electric shower, 10 minutes', '49p'], ['Electric shower, 4 minutes', '20p'], ['Kettle, full boil', '6p'], ['Heated throw, one hour', '3p'], ['LED bulb, one hour', 'under 1p']] },
    { p: PRICE_NOTE },
    { h: 'Do these first, for free', ol: ['Dry clothes on a rack when you can. Three fewer dryer loads a week saves about £200 a year.', 'Cut showers to four minutes. For one person showering daily under an electric shower, that’s about £107 a year.', 'Warm the person, not the room. A heated throw costs about 3p an hour, a fan heater 65p.', 'Wash at 30°C, with full loads.', 'Switch things off at the wall, not just on standby.', 'Boil only the water you need.'] },
    { h: 'Then spend a little', ul: ['Swap any old halogen bulbs. One 50 watt bulb used four hours a day costs about £21 a year more than an LED.', 'Fit draught strips to doors and windows.', 'Ask for a smart meter and look at a cheap-night-rate tariff. It pays if you can move the washing and charging to those hours.'] },
    { h: 'Then the big step', p: 'The government puts typical savings from rooftop solar at around £500 a year. Panels cost thousands of pounds, so get three quotes and check how many years they take to pay back.' },
    { h: 'Can you halve it?', p: 'Some homes can: ones with electric heating, a busy dryer, or room for solar. Most can’t with habits alone. Be wary of any gadget that promises 50%, above all one that plugs into a socket.' },
    { p: 'Struggling to pay? Call your supplier. They have to help you agree a plan you can afford. The Citizens Advice debt helpline is free on 0800 240 4420.' }
  ], from: [['Ofgem price cap', 'https://www.ofgem.gov.uk/energy-price-cap'], ['Citizens Advice', 'https://www.citizensadvice.org.uk/consumer/energy/energy-supply/']] },

  { id: 'grow', name: 'Grow something to eat', line: 'Start on a windowsill this week. No garden needed.', parts: [
    { p: 'You won’t live off a windowsill. You will have something fresh when the shops are shut, and you’ll learn a skill that grows with you.' },
    { h: 'Pick your speed', rows: [['Sprouts, in a jar', 'About a week'], ['Pea shoots and cress', '2 to 3 weeks'], ['Salad leaves', '4 to 8 weeks'], ['Potatoes, in a bucket', '3 to 4 months']] },
    { h: 'Your first jar', ol: ['Soak a spoonful of sprouting seeds overnight.', 'Drain them. Rest the jar at an angle.', 'Rinse and drain twice a day with clean water.', 'When they’ve sprouted, cook them until steaming hot.'] },
    { warn: 'Buy seeds sold for sprouting. Raw sprouts can carry germs, so cook them. Skip them altogether if anyone is pregnant, very young, elderly or unwell.' },
    { h: 'Your first windowsill', ol: ['Fill a tray with 5 cm of damp compost.', 'Scatter dried peas close together and cover them lightly.', 'Keep them damp, in the brightest window you have.', 'Snip them at about 10 cm. Leave the bottom leaf and they often grow again.'] },
    { h: 'If you get hooked', ul: ['Potatoes in a bucket by the back door.', 'Herbs that look after themselves: mint, chives, rosemary.', 'A water butt under the gutter, for the garden only.', 'An allotment. Join the council’s list now, because the wait can be long.'] },
    { h: 'What about grow lights?', p: 'They’re great in winter, but they need power every day. Think of them as a hobby, not a back-up.' }
  ], from: [['European Food Safety Authority on sprouts', 'https://www.efsa.europa.eu/en/press/news/111115']] },

  { id: 'off-grid', name: 'Going off grid, step by step', line: 'You don’t have to move to a cabin. Start with an evening.', parts: [
    { p: 'Off grid just means you can manage without the mains. That can be one evening or all year. Each step here is useful by itself, so stop wherever suits you.' },
    { h: 'Step 1. One evening', p: 'Turn everything off at the wall on a Friday night. Use your kit. Write down what you missed. That’s your shopping list.' },
    { h: 'Step 2. One day', p: 'Add a power box for the fridge and Wi-Fi, a way to heat water, and stored drinking water.' },
    { h: 'Step 3. A weekend', p: 'Add a folding solar panel to refill the box. Learn how much power you really use. Most people guess too high for lights and too low for heat.' },
    { h: 'Step 4. Part of your home', p: 'Run one room or a garden office from solar all summer. Anything wired into the house needs a qualified electrician.' },
    { h: 'Step 5. All year', p: 'A cabin, boat or smallholding needs solar, a second source for winter, safe water, heating and a plan for waste. Winter is the test, because there’s little sun in December.' },
    { h: 'Ask before you build', ul: ['Planning rules can cover cabins, wind turbines and living on your land.', 'Private water supplies need testing before you drink from them.', 'Stoves and chimneys need proper fitting and a carbon monoxide alarm.', 'Tell your insurer.'] }
  ], from: [] }
];
const TEL = [['999', 'Someone is in danger', '999'], ['105', 'Power cut', '105'], ['0800 111 999', 'Smell gas, or an alarm sounds', '0800111999'], ['111', 'Medical help, not an emergency', '111']];
const guidePart = b => (b.h ? `<h2>${b.h}</h2>` : '') + (b.p ? `<p>${b.p}</p>` : '') + (b.warn ? `<p class="warn">${b.warn}</p>` : '')
  + (b.ol ? `<ol>${b.ol.map(t => `<li>${t}</li>`).join('')}</ol>` : '') + (b.ul ? `<ul>${b.ul.map(t => `<li>${t}</li>`).join('')}</ul>` : '') + (b.rows ? `<dl>${b.rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : '');
const guideBody = g => g.parts.map(b => `<section>${guidePart(b)}</section>`).join('') + (g.from.length ? `<p class="from">Main sources: ${g.from.map(([n, u]) => `<a href="${u}">${n}</a>`).join(", ")}. Read December 2026.</p>` : '');
const callRow = `<ul class="tel">${TEL.map(([n, t, h]) => `<li><a href="tel:${h}"><b>${n}</b><span>${t}</span></a></li>`).join('')}</ul>`;

/* The whole set as one plain page. No images, fonts or scripts to load, so it works from a phone with no signal.
   live is true for the copy on the website, which also saves itself for offline use. */
const guidePage = live => `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offgrid guides</title>${live ? '<link rel="manifest" href="../manifest.webmanifest"><link rel="apple-touch-icon" href="../brand/logo/icon/app-icon-180.png"><meta name="theme-color" content="#123c2c">' : ''}<style>
:root{color-scheme:light dark;--g:light-dark(#1d6b47,#c5f25c);--l:light-dark(#dbe6e0,#28443a)}*{box-sizing:border-box}body{margin:0;font:18px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif;background:light-dark(#fff,#0b1d16);color:light-dark(#12241c,#eef5f0)}
main,header>div{max-width:680px;margin:auto;padding:0 20px}header{background:#123c2c;color:#fff;padding:28px 0 26px}h1{font-size:34px;line-height:1.1;letter-spacing:-.03em;font-weight:600;margin:0 0 8px}header p{margin:0;color:#cfe0d7}
ul,ol,dl{margin:0;padding:0;list-style:none}.tel{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-top:22px}.tel a{display:block;height:100%;background:#c5f25c;color:#123c2c;border-radius:18px;padding:12px 14px;text-decoration:none;line-height:1.3}.tel b{display:block;font-size:21px;white-space:nowrap}.tel span{font-size:15px}
summary{cursor:pointer;list-style:none;padding:22px 0;font-size:22px;font-weight:600;letter-spacing:-.015em;line-height:1.25}summary::-webkit-details-marker{display:none}summary span{display:block;font-size:16px;font-weight:400;letter-spacing:0;color:light-dark(#53665d,#a5b9af);margin-top:4px}details{border-bottom:1px solid var(--l)}details[open]{padding-bottom:28px}
section{margin-bottom:26px}h2{font-size:20px;margin:0 0 8px;line-height:1.3}p{margin:0}section ol{counter-reset:n;display:grid;gap:10px}section ol li{counter-increment:n;padding-left:32px;position:relative}section ol li::before{content:counter(n);position:absolute;left:4px;font-weight:700;color:var(--g)}section ul{display:grid;gap:10px}section ul li{padding-left:32px;position:relative}section ul li::before{content:"";position:absolute;left:4px;top:10px;width:9px;height:9px;border-radius:3px;background:var(--g)}
dl div{display:flex;justify-content:space-between;gap:16px;padding:9px 0;border-bottom:1px solid var(--l)}dd{margin:0;font-weight:600;text-align:right}.warn{background:light-dark(#d9ecf3,#17394a);border-radius:18px;padding:16px 18px;font-weight:500}.from{font-size:15px;color:light-dark(#53665d,#a5b9af)}a{color:inherit}main>.from{padding:28px 0 60px}:focus-visible{outline:3px solid #3a9cc4;outline-offset:3px}
</style></head><body><header><div><h1>Offgrid guides</h1><p>Works with no internet. Tap a number to call.</p>${callRow}</div></header><main>${GUIDES.map((g, i) => `<details id="${g.id}" ${i ? '' : 'open'}><summary>${g.name}<span>${g.line}</span></summary>${guideBody(g)}</details>`).join('')}<p class="from">General advice for homes in the UK, checked December 2026. In an emergency, do what the emergency services tell you.</p></main>${live ? '<script>if("serviceWorker"in navigator&&location.protocol==="https:"||location.hostname==="localhost")navigator.serviceWorker.register("../sw.js")</script>' : ''}</body></html>`;
