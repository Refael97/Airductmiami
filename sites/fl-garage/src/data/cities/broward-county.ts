/**
 * Broward County: eight service-area pages, per research/fl-garage/BRIEF.md
 * section 6.
 *
 * All of Broward is inside the High Velocity Hurricane Zone. Every door
 * replacement here needs a Miami-Dade NOA rated door and a building permit
 * pulled by a licensed contractor. Repairs to springs, cables, rollers and
 * openers do not need a permit, and that distinction comes up on almost
 * every call, so each entry states it plainly.
 *
 * Every entry says something true about the housing era, the garages, or
 * the failures we actually see in that city. Where a city-level detail was
 * not certain, the copy says something true about the county instead.
 */

import type { City } from '../types';

export const browardCountyCities: City[] = [
  {
    slug: 'fort-lauderdale',
    name: 'Fort Lauderdale',
    region: 'broward-county',
    county: 'Broward County',
    tier: 1,
    metaTitle: 'Garage Door Repair in Fort Lauderdale, FL | From $150',
    metaDescription:
      'Garage door repair in Fort Lauderdale, FL. Springs from $150, cable repair from $95, openers installed from $275. Same-day service, written estimate first.',
    answer:
      'Garage door repair in Fort Lauderdale starts at $150 per spring, $95 for cable repair and $275 for a new opener installed. Same-day service is available across the city, and you get a written estimate before anything is touched. Fort Lauderdale is inside the High Velocity Hurricane Zone, so a replacement door needs a Miami-Dade NOA rating and a permit.',
    intro: [
      'The garage work in Fort Lauderdale is in the single family neighborhoods, not the towers on the beach. Victoria Park, Rio Vista and the older blocks of Coral Ridge are 1950s and 1960s concrete block ranches with a single door and low headroom, and many of those doors have been replaced at least once since Hurricane Wilma in 2005. The canal front streets off Las Olas and the Intracoastal run larger, with doubles and three car garages on rebuilt lots.',
      'Salt is the story east of US 1. A cable that would last fifteen years inland shows rust strands within seven or eight here, and bottom brackets, hinges and the torsion tube go with it. The most common call we get in Fort Lauderdale is a door that stopped halfway and is hanging crooked, which is a frayed cable or a snapped spring on hardware that corroded from the outside in. We replace both cables and both springs when one has gone, because the other is the same age and has seen the same air.',
    ],
    localNotes: [
      '1950s and 1960s CBS ranches with single doors and low headroom east of US 1',
      'Salt air corrodes cables, bottom brackets and torsion tubes fastest near the Intracoastal',
      'Replacement doors need a Miami-Dade NOA rating and a building permit',
      'Condo and townhouse work is limited to units with a private door of their own',
    ],
    nearby: ['hollywood', 'pompano-beach', 'davie', 'weston'],
    faq: [
      {
        question: 'My house is east of US 1. Does that change what you install?',
        answer:
          'Yes. Within a mile or two of the Intracoastal we specify galvanized or stainless cables, coated springs and stainless fasteners, and we tell you which parts are upgraded on the estimate. The labor is the same. The difference is a few dollars in hardware that buys years of life.',
      },
      {
        question: 'Do I need a permit to replace my garage door in Fort Lauderdale?',
        answer:
          'Yes. Fort Lauderdale is in the High Velocity Hurricane Zone, so a replacement door must carry a Miami-Dade Notice of Acceptance and the permit is pulled by a licensed contractor with the rating on it. A spring, cable, roller or opener repair does not need a permit. Hurricane-rated installation starts at $1,800 with the permit included in the quote.',
      },
      {
        question: 'How fast can you get to Fort Lauderdale?',
        answer:
          'Same day in most cases, seven days a week. Fort Lauderdale sits in the middle of our Broward coverage, so it is usually one of the shortest response times on our map. If you need after-hours dispatch, the emergency premium of $150 to $300 is stated before we send anyone.',
      },
    ],
  },
  {
    slug: 'hollywood',
    name: 'Hollywood',
    region: 'broward-county',
    county: 'Broward County',
    tier: 1,
    metaTitle: 'Garage Door Repair in Hollywood, FL | From $150 | Same Day',
    metaDescription:
      'Garage door repair in Hollywood, FL. Springs from $150, opener repair from $95, off-track repair from $140. Same-day service on both sides of I-95.',
    answer:
      'Garage door repair in Hollywood starts at $150 per spring, $95 for opener repair and $140 for an off-track door. Same-day service covers the whole city from the beach to I-75. Hollywood is in the High Velocity Hurricane Zone, so a replacement door needs a Miami-Dade NOA rating and a permit, while repairs do not.',
    intro: [
      'Hollywood splits at I-95. East of it, from Hollywood Lakes by the Intracoastal to the 1950s blocks along US 1 and Dixie Highway, the houses are concrete block ranches with a single 8 or 9 foot door, often under 7 feet of headroom, and often with a garage that has been half converted into a room. West of I-95, Emerald Hills and the subdivisions out toward Sheridan Street and I-75 were built in the 1970s through the 1990s with a 16 foot double on a two car garage, and those doors are now at or past the 10,000 cycle life of their original springs.',
      'The east side problem is corrosion. Salt air off the Atlantic and the Intracoastal eats cables, bottom brackets and the torsion tube, and a rusted cable is the most common thing we find when a Hollywood door stops crooked. The west side problem is age. Springs installed in the 1990s, openers with plastic gears that have spent thirty summers in a 100°F garage, and sections that have started to bow. We carry parts for both kinds of call on the truck.',
    ],
    localNotes: [
      '1950s CBS singles with low headroom east of I-95, many with partial garage conversions',
      '1970s to 1990s doubles in Emerald Hills and the west side, on original springs',
      'Salt corrosion on cables and brackets from Hollywood Lakes to the beach',
      'Replacement doors need a Miami-Dade NOA rating and a permit; repairs do not',
    ],
    nearby: ['fort-lauderdale', 'pembroke-pines', 'miramar', 'davie'],
    faq: [
      {
        question: 'My east Hollywood garage has very little headroom. Can you still fit an opener?',
        answer:
          'Usually yes. Many 1950s Hollywood garages have 6 to 8 inches above the door, which is too little for a standard torsion setup and rail. A low headroom track kit or a wall mounted jackshaft opener solves it. We measure first and tell you which one your garage takes before quoting. Jackshaft units run $450 to $800 installed.',
      },
      {
        question: 'The door in our Emerald Hills house is original from the 1990s. Repair or replace?',
        answer:
          'If the sections are straight and not rusted through, repair. A pair of springs is $150 to $350 each with $120 to $250 added for doing both together, and that door has years left. If the sections are bowed, the door is not rated for the current code, and you want it to survive a storm, a Miami-Dade NOA rated replacement starts at $1,800 with the permit in the quote. We tell you which case you are in.',
      },
    ],
  },
  {
    slug: 'coral-springs',
    name: 'Coral Springs',
    region: 'broward-county',
    county: 'Broward County',
    tier: 1,
    metaTitle: 'Garage Door Repair in Coral Springs, FL | From $150',
    metaDescription:
      'Garage door repair in Coral Springs, FL. Springs from $150, openers installed from $275, new doors from $950. Same-day service, city code and HOA handled.',
    answer:
      'Garage door repair in Coral Springs starts at $150 per spring, $275 for a new opener installed and $950 for a new wind-rated door. Almost every house in Coral Springs has a 16 foot double door installed between the 1970s and the 1990s, and those doors are reaching the end of their life together. A replacement must be Miami-Dade NOA rated, permitted, and acceptable under the city appearance code.',
    intro: [
      'Coral Springs was built almost all at once. The city went from pasture to full subdivisions between the early 1970s and the late 1990s, and nearly every house in Ramblewood, Eagle Trace, Wyndham Lakes and the older sections off University Drive got a two car garage with a single double door. The Heron Bay side in the north came later, in the 1990s and 2000s, with three car garages. Because so many doors went in within the same twenty years, the failures arrive in waves: the springs are past 10,000 cycles, the rollers are the original nylon or steel, and the openers are chain drives from the 1990s with plastic drive gears that have stripped.',
      'Coral Springs is known for the strictest appearance code in Broward, and most of the subdivisions add an HOA on top of it. A replacement door has to match the house and the neighborhood in color and style, and some associations want to approve the window layout before it goes in. We quote doors that pass, we give you the manufacturer sheet for the HOA packet, and we handle the permit, which in Coral Springs as everywhere in the HVHZ requires a Miami-Dade NOA rated door with the rating on the permit. The city is far enough inland that salt is not the enemy here. Cycle count and heat are.',
    ],
    localNotes: [
      '1970s to 1990s doubles on nearly every house, failing in waves at similar ages',
      'City appearance code plus HOA rules govern door color, style and window layout',
      'Inland, so heat and cycle count kill parts rather than salt',
      'Replacement doors need a Miami-Dade NOA rating and a permit',
    ],
    nearby: ['pompano-beach', 'weston', 'fort-lauderdale', 'davie'],
    faq: [
      {
        question: 'Will a new garage door pass the Coral Springs appearance code and my HOA?',
        answer:
          'Yes, if it is chosen for it. We quote doors in the standard colors and panel styles the code and most Coral Springs associations accept, and we give you the manufacturer specification sheet and color sample for your HOA application before you order. Wind-rated steel doors start at $950 installed and Miami-Dade NOA hurricane-rated doors start at $1,800, permit included.',
      },
      {
        question: 'My neighbors have all had spring failures recently. Should I replace mine before it breaks?',
        answer:
          'If the house was built in the 1980s or 1990s and the springs have never been changed, yes. A spring on a daily-use double door lasts about 10,000 cycles, roughly 7 to 10 years, and yours is likely well past it. Replacing both springs on your schedule is $150 to $350 per spring plus $120 to $250 for doing the pair. Replacing one after it snaps on a Sunday adds the emergency premium of $150 to $300.',
      },
      {
        question: "How much does it cost to replace a garage door in Coral Springs?",
        answer:
          "A hurricane-rated door with a Miami-Dade NOA starts at $1,800 installed with the permit, because Coral Springs is in Broward and inside the HVHZ. Insulated, carriage style and larger doors cost more, and the city appearance code and most HOAs have to approve the style and color first. We give you the manufacturer sheet for the application and do not order until it is approved.",
      },
    ],
  },
  {
    slug: 'pembroke-pines',
    name: 'Pembroke Pines',
    region: 'broward-county',
    county: 'Broward County',
    tier: 1,
    metaTitle: 'Garage Door Repair in Pembroke Pines, FL | From $150',
    metaDescription:
      'Garage door repair in Pembroke Pines, FL: springs from $150, opener repair from $95, new openers from $275 and NOA-rated door installation from $1,800.',
    answer:
      'Garage door repair in Pembroke Pines, FL starts at $150 per spring, $95 for a cable or an opener repair, $140 for a door off its track and $85 for a tune-up, and a new opener is installed from $275. Garage door installation in Pembroke Pines means a hurricane-rated door from $1,800, because the city is in Broward County inside the HVHZ: a replacement door needs a Miami-Dade NOA and a city permit, while repairs need neither. Most of western Pembroke Pines was built in a single 1990s wave, so the doors in Silver Lakes, Chapel Trail and Pembroke Falls are hitting spring and opener failure at the same time.',
    intro: [
      'Pembroke Pines has two housing stocks. East of University Drive, the neighborhoods near Hollywood are 1960s and 1970s concrete block ranches with a single door and the low headroom that comes with that era. West of Flamingo Road, Silver Lakes, Chapel Trail, Pembroke Falls and the gated communities out toward I-75 went up in one 1990s boom, almost all with a 16 foot double door on a two car garage, and the three car garages in the later sections have a double and a single. Century Village is a 55 plus condominium community, so the calls from there are for the single family streets around it rather than the buildings themselves.',
      'When thousands of doors are installed in the same five years, they fail in the same five years. A torsion spring is good for about 10,000 cycles, and a family garage in Pembroke Pines that opens four to six times a day burned through that long ago. The calls we get in the western communities are a snapped spring, a chain drive opener from 1996 with a stripped gear, and sections that have bowed from thirty summers of heat. Most of these subdivisions have HOA rules on door color and style, so a replacement has to match the street as well as carry the Miami-Dade NOA rating the permit requires.',
    ],
    localNotes: [
      '1990s doubles across Silver Lakes, Chapel Trail and Pembroke Falls, aging together',
      '1960s and 1970s singles with low headroom in the eastern neighborhoods',
      'HOA color and style rules in most western communities',
      'Townhouse rows with single car garages, where the association often decides what door goes in',
      'Heavier insulated and wind reinforced doubles that wear out springs and older openers early',
      'Replacement doors need a Miami-Dade NOA rating and a permit; repairs do not',
    ],
    nearby: ['miramar', 'hollywood', 'davie', 'weston'],
    depth: [
      {
        heading: 'Garage door spring repair in Pembroke Pines',
        paragraphs: [
          'Garage door repair in Pembroke Pines is spring work more than anything else. The 16 foot doubles in the western communities hang on two torsion springs, and when one snaps the other is the same age and not far behind, so we quote the pair. Plenty of those doors have since been swapped for insulated or wind reinforced models with steel struts across the sections, and that kind of door is noticeably heavier than the one the builder hung. If the springs were not resized for it, they wear out years early and the opener ends up lifting weight it was never meant to carry. When a spring breaks, leave the opener off: running it pulls the cables off the drums and can kink the top section, and a spring job of $150 to $350 per spring turns into cable and section work on top.',
          'A spring call here starts with the door, not the spring. We check what the door weighs now, after any insulated or reinforced replacement, and size the new pair to that weight rather than to the label on the old ones. Then the balance is set by hand, both cables and drums are checked for the jolt they took when the spring let go, and the opener force is reset to the corrected door. A single car townhouse door on one spring is the short version of the same visit.',
        ],
        table: {
          head: ['Spring work in Pembroke Pines', 'Published price'],
          rows: [
            ['One torsion spring replaced', '$150 to $350'],
            ['Second spring at the same visit', 'Adds $120 to $250'],
            ['Cable and drum, if the break damaged them', '$225 to $400'],
            ['Emergency or after-hours call-out', '$150 to $300 on top'],
          ],
        },
        link: { service: 'garage-door-spring-replacement', text: 'Garage door spring replacement, what the visit includes' },
      },
      {
        heading: 'Garage door opener repair in Pembroke Pines',
        paragraphs: [
          'Opener repair in Pembroke Pines comes down to heat and load. This far inland the salt does not eat the hardware the way it does in the beach towns, but a shut garage facing west on a July afternoon bakes the logic board and dries the grease on the drive, and the summer thunderstorms push surges down the line. Put a heavy insulated door that is slightly out of balance on top of that and the motor strains on every cycle until the gear strips or the board quits. A door that reverses with nothing in its path, a motor that hums without moving the door, or a door that stops partway is a job for us, and most opener repairs here come in between $95 and $300.',
          'Before anything on the opener is replaced, the door gets the balance test, because a 16 foot double that has drifted out of balance makes a healthy opener look broken. If the opener really is the fault, the repair is nearly always one of four: a drive gear kit, a logic board, a pair of safety sensors knocked out of line, or travel limits that have crept until the door stops short of the floor.',
        ],
        link: { service: 'garage-door-opener-repair', text: 'Garage door opener repair, from $95' },
      },
      {
        heading: 'Garage door opener installation in Pembroke Pines',
        paragraphs: [
          'A new opener makes sense in Pembroke Pines when the unit is one of the original 1990s chain drives, when the board and the gear have both gone, or when the door was upgraded to a heavier insulated model and the old motor is too small for it. We install the unit, the rail, the safety sensors and the wall button, set force and limits to your door, and take the old opener away.',
          'Where the garage is the everyday way in and out of the house, two options are worth the money: a belt drive, which runs far quieter than a chain when a bedroom sits over or beside the garage, and battery backup, which lets you get the car out when a summer storm cuts the power.',
        ],
        table: {
          head: ['Opener installed in Pembroke Pines', 'Published price'],
          rows: [
            ['Chain or belt drive opener, standard rail', '$275 to $600'],
            ['Smart WiFi opener, battery backup and camera options', '$350 to $750'],
            ['Battery backup added', '$60 to $150'],
          ],
        },
        link: { service: 'garage-door-opener-installation', text: 'Garage door opener installation, from $275' },
      },
      {
        heading: 'Garage door installation and replacement in Pembroke Pines',
        paragraphs: [
          'Before a new door is ordered in Pembroke Pines, three approvals have to line up. Broward is in the HVHZ, so the door needs a Miami-Dade NOA; the city permit has to carry that approval; and in most planned communities the association signs off on the color, the panel design and any windows. The townhouse rows are the strictest, because one door that does not match stands out along the whole row of single car garages. We measure the opening, the headroom and the side room, then give you one written price covering the door, new springs sized to its weight, the permit and hauling the old door away. Rated doors start at $1,800 installed, with a single car townhouse door toward the bottom of the range and an insulated 16 foot double toward the top.',
          'Replacement is not always the answer. If one or two sections are dented and the door is otherwise sound, a section from $250 is usually the cheaper fix, provided the profile is still made and the color has not faded too far to match. When the door is past saving, the price depends on the type of rated door, shown below, and the written quote names the NOA for the exact model. A stock rated steel door usually arrives 2 to 6 weeks after the order, so one ordered in March or April is hung before hurricane season opens on 1 June.',
        ],
        table: {
          head: ['New garage door installed in Pembroke Pines', 'Published price'],
          rows: [
            ['Hurricane-rated door with Miami-Dade NOA, permit in the quote', '$1,800 to $6,500'],
            ['Impact-rated steel door', '$2,400 to $5,000'],
            ['Door with impact glass', 'From $8,000'],
            ['One damaged section replaced instead', '$250 to $800 per section'],
          ],
        },
        link: { service: 'hurricane-rated-garage-door-installation', text: 'Hurricane-rated garage door installation, from $1,800' },
      },
      {
        heading: 'Choosing a garage door company in Pembroke Pines',
        paragraphs: [
          'Whoever you call in Pembroke Pines, ask three things on the phone: the price of the likely repair, whether there is a call-out fee, and whether a replacement door comes with the NOA and the permit included. Our answers are on this page. Prices are published and the written estimate comes before any work, there is no extra charge for a Saturday or Sunday visit, and parts and labor carry a one year warranty.',
          'The phone is answered 24 hours a day. Same-day visits in Pembroke Pines run seven days a week inside our hours, and a night call outside them carries the $150 to $300 emergency premium, stated before anyone is sent. We are an independent company: we repair and install doors from Clopay, Amarr, Wayne Dalton and the other brands on the site, and openers from LiftMaster, Chamberlain and Genie, without being a dealer for any of them.',
        ],
      },
    ],
    faq: [
      {
        question: 'Our Silver Lakes door was installed when the house was built in the 1990s. What usually goes first?',
        answer:
          'The springs, then the opener. A 1990s double on original springs is far past its 10,000 cycle rating, and replacement is $150 to $350 per spring with $120 to $250 added to do both together, which we recommend. The chain drive openers of that era strip their plastic drive gear in the summer heat; a gear kit is $95 to $300, and a new belt drive opener is $350 to $600 installed.',
      },
      {
        question: 'Does my HOA need to approve a replacement door in Pembroke Pines?',
        answer:
          'In most of the western communities, yes. Associations there typically require the door to match the house color and the style on the street. We give you the manufacturer sheet and color sample for the application and we do not order until the approval is in. The city permit is separate, and because Pembroke Pines is in the HVHZ it requires a door with a Miami-Dade NOA. Hurricane-rated doors start at $1,800 with the permit in the quote.',
      },
      {
        question: "How much is a garage door tune-up in Pembroke Pines?",
        answer:
          "$85 to $160. It covers a balance test, the rollers, hinges, cables, drums and bottom brackets, lubrication, tightening the hardware, the safety sensors and auto-reverse, the manual release, and the opener's force and limits. On a 1990s door in the western communities it is also how you find out the springs are near the end before one snaps. Once a year is right for most houses, ideally in April or May before hurricane season.",
      },
      {
        question: "What does a garage door replacement cost in Pembroke Pines?",
        answer:
          "A hurricane-rated replacement door with a Miami-Dade NOA starts at $1,800 installed, with the permit included in the quote, because Pembroke Pines is in the HVHZ. The price rises with size, insulation and finish, and a three car garage with a double and a single is quoted per door. If only one or two sections are damaged, section replacement from $250 is usually the cheaper route, as long as the profile is still made.",
      },
      {
        question: "Do you do regular garage door maintenance in Pembroke Pines, or only repairs?",
        answer:
          "Both. Maintenance is the tune-up, $85 to $160, and repairs are priced per job: springs from $150, cables from $95, opener repair from $95, off track repair from $140. A written estimate comes before any work, and there is no charge added for a Saturday or Sunday visit.",
      },
      {
        question: 'I own a townhouse in Pembroke Pines. Is the garage door mine to fix or the association\'s?',
        answer:
          'That depends on your association documents, so read them before you pay for anything. Some townhouse communities treat the garage door as part of the exterior the association maintains, and others leave everything inside the frame to the owner. Even where the owner pays for repairs, the association almost always controls the model and color of a replacement, and we quote to that specification. A single car townhouse door often runs on one spring, and spring replacement starts at $150.',
      },
      {
        question: 'Why does the opener on our insulated double door in Pembroke Pines strain or stop halfway?',
        answer:
          'Usually because the door is heavier than the springs are set for, not because the opener is weak. With the door fully closed and both springs intact, pull the release cord and lift the door by hand: a balanced door rises smoothly and stays put about halfway up, and one that feels like dead weight or slides back down needs spring work first. Once the balance is right we reset the force and travel limits and check the gear and the board. Opener repair runs $95 to $300, and on a unit past about 15 years we price a belt drive replacement at $350 to $600 installed next to it.',
      },
      {
        question: 'Can I keep my old opener when you install a new hurricane door in Pembroke Pines?',
        answer:
          'Often, yes. A rated double with its reinforcement struts is heavier, but the new springs we fit are sized to carry that weight, so a sound opener with working safety sensors can be reconnected. We recommend replacing it when the board or gear is near the end of its life, when it has no battery backup and you want one for storm outages, or when the unit is too small for the door. A new opener installed is $275 to $600, and battery backup adds $60 to $150.',
      },
      {
        question: 'Do you install new garage doors in Pembroke Pines?',
        answer:
          'Yes. A new garage door installation in Pembroke Pines starts with a measure of the opening, the headroom and the side room, then a written price for a door with a Miami-Dade NOA, springs sized to it, the city permit and removal of the old door. Rated doors start at $1,800 installed. If your community has an HOA, we send you the manufacturer sheet and color for the application and order only once it is approved.',
      },
      {
        question: 'Do I need a permit to repair my garage door in Pembroke Pines?',
        answer:
          'No. Work on the springs, cables, rollers and hinges is repair and needs no permit, and swapping the opener alone normally needs none either. Replacing the whole door does: Pembroke Pines issues the permit, and because the city is in the HVHZ the door on it must carry a Miami-Dade NOA. We pull that permit as part of the installation price.',
      },
      {
        question: 'Do you work on Clopay garage doors in Pembroke Pines?',
        answer:
          'Yes, on homes. We repair Clopay doors, replace single sections from $250 when the profile is still in production, and install new Clopay doors in the Miami-Dade NOA versions that Broward requires, from $1,800 for a rated door. We are an independent company and not a Clopay dealer, and the quote names the NOA for the exact door you are getting.',
      },
      {
        question: 'Which garage door opener should I install in a Pembroke Pines house?',
        answer:
          'For most of the 16 foot doubles in the western communities, a belt drive with battery backup: it is quiet, it handles an insulated door once the springs are right, and it opens the door during a power cut. A standard chain or belt drive installed is $275 to $600, a smart WiFi opener is $350 to $750, and battery backup on its own adds $60 to $150. If the door is out of balance, fix the springs first or the new opener wears out like the old one.',
      },
    ],
  },
  {
    slug: 'pompano-beach',
    name: 'Pompano Beach',
    region: 'broward-county',
    county: 'Broward County',
    tier: 2,
    metaTitle: 'Garage Door Repair in Pompano Beach, FL | From $150',
    metaDescription:
      'Garage door repair in Pompano Beach, FL. Springs from $150, cable repair from $95, opener repair from $95. Same-day service, rust-resistant parts on the coast.',
    answer:
      'Garage door repair in Pompano Beach starts at $150 per spring, $95 for cable repair and $95 for opener repair. Pompano Beach is coastal and its housing is mostly 1950s to 1970s concrete block, so the failures we see are corroded cables, brackets and springs on single doors that are decades old. As part of the HVHZ, any replacement door needs a Miami-Dade NOA rating and a permit.',
    intro: [
      'Pompano Beach is older than most of Broward. The blocks between Federal Highway and the Intracoastal, and the streets around Cresthaven and the older sections west of Dixie Highway, were built from the 1950s into the 1970s as concrete block ranches with a single door. Palm Aire and the golf course communities on the west side came in the 1970s and 1980s with doubles. Some of the older single doors are still wood, and wood at the bottom edge of a Pompano garage takes on water every afternoon for half the year.',
      'Salt does the damage here. Within two miles of the beach we find cables that have gone orange and stiff, bottom brackets that crumble when touched, and springs with pitting along the coil that makes them snap early. A door that has been cycled on a corroded cable will usually also have a damaged drum. We price cable and drum together at $225 to $400 so you know the full number, and we use galvanized or stainless hardware on the coastal side as standard.',
      'Garage door repair in Pompano Beach is priced from the same list on the beach side as in Palm Aire: springs $150 to $350 each, with $120 to $250 to do the second at the same visit, cable repair $95 to $300, opener repair $95 to $300, off track repair from $140 and a single damaged section from $250. Inland the heat does more harm than the salt, so the opener calls from the western side of the city are mostly logic boards and drive gears that have spent too many summers in a shut garage. Repairs need no permit, and the written number comes before any work.',
      'Garage door replacement in Pompano Beach starts with the approval. Broward County is inside the High Velocity Hurricane Zone, so the new door must carry a Miami-Dade NOA for its size and design pressure, rather than the standard Florida Product Approval used in most of the state. If the door has windows, the glass has to be impact rated and part of that same approval. The permit comes from the City of Pompano Beach, while Lighthouse Point, Deerfield Beach and Lauderdale-by-the-Sea issue their own. We file it with the NOA number on it, and the inspection after installation closes it.',
      'The published prices for a replacement door here: a hurricane-rated door from $1,800 installed, with most homes between $1,800 and $6,500; an impact-rated steel door $2,400 to $5,000; and doors with impact glass at $8,000 and above. A single car door on one of the 1950s and 1960s ranches sits toward the bottom of that range, and an insulated 16 foot double in Palm Aire toward the top. The written quote covers the door, track, struts, springs sized to the new door and brackets installed to the NOA drawing, the opener reconnected and tested, the old door hauled away, the permit and the inspection. Stock rated steel doors typically take 2 to 6 weeks, so March to May, before the season opens on 1 June, is the time to order.',
      'For the wood singles still left on the older streets, the replacement that keeps the look is a steel door with a wood grain finish or a carriage style door that carries its own NOA. Keep the paperwork when the job is done. The NOA, the permit and the inspection record are what a wind mitigation inspector asks for, and a rated door may qualify for an insurance credit, though the opening protection credit usually depends on the windows as well as the garage door, so ask your insurer before counting on it.',
    ],
    localNotes: [
      '1950s to 1970s CBS singles near the coast, 1970s and 1980s doubles in Palm Aire',
      'Coastal corrosion on cables, drums, brackets and springs is the leading failure',
      'Some remaining wood doors with water damage at the bottom edge',
      'Replacement doors need a Miami-Dade NOA rating and a permit',
      'Replacement permits from the City of Pompano Beach; Lighthouse Point and Deerfield Beach issue their own',
      'Doors with windows need impact glass that is part of the door\'s NOA',
      'Hurricane-rated replacement from $1,800 installed, permit and inspection in the quote',
    ],
    nearby: ['fort-lauderdale', 'coral-springs', 'hollywood', 'davie'],
    faq: [
      {
        question: 'The cable on my garage door is rusty but not broken. Should I wait?',
        answer:
          'No. A rusted cable is the most common visible warning we see in Pompano Beach, and it fails without further notice, usually with the door halfway up. Replacing it now is $95 to $300; replacing it after it drops the door and bends a section is that plus $250 to $800 per panel. We replace both cables at once because the other one has seen the same air.',
      },
      {
        question: 'Can you repair an older wood door in Pompano Beach, or does it have to go?',
        answer:
          'If the sections are sound we repair it, and a wood door needs a heavier spring than a steel one the same size, which we set for. If the bottom section is rotted or the door has no wind rating, replacement is the honest answer. In the HVHZ that means a Miami-Dade NOA rated door with a permit, from $1,800 installed, and a wood look is available in steel if you want to keep the appearance.',
      },
      {
        question: 'How much does garage door replacement cost in Pompano Beach?',
        answer:
          'A hurricane-rated door with a Miami-Dade NOA starts at $1,800 installed, and most homes fall between $1,800 and $6,500. An impact-rated steel door runs $2,400 to $5,000, and doors with impact glass run to $8,000 and above. The price includes removing the old door, new track and springs sized to the new door, the opener reconnected, the permit and the final inspection. A single car door sits toward the low end and an insulated 16 foot double toward the high end.',
      },
      {
        question: 'Does a new garage door in Pompano Beach need a Miami-Dade NOA?',
        answer:
          'Yes. Pompano Beach is in Broward County, and Broward and Miami-Dade make up the High Velocity Hurricane Zone, where the door is approved under a Miami-Dade Notice of Acceptance for its size and design pressure. The standard Florida Product Approval is the route in the rest of the state. Windows in the door must be impact glass covered by the same approval. The NOA number goes on the permit, and you keep a copy for your insurer.',
      },
      {
        question: 'Who issues the permit for a garage door replacement in Pompano Beach?',
        answer:
          'The City of Pompano Beach, for any address inside the city. Neighbors such as Lighthouse Point, Deerfield Beach and Lauderdale-by-the-Sea have their own building departments. We file the permit with the NOA number, schedule the inspection after installation and close the permit, and the fee is inside the replacement quote. Spring, cable, opener and panel repairs need no permit.',
      },
    ],
  },
  {
    slug: 'weston',
    name: 'Weston',
    region: 'broward-county',
    county: 'Broward County',
    tier: 2,
    metaTitle: 'Garage Door Repair in Weston, FL | From $150 | Same Day',
    metaDescription:
      'Garage door repair in Weston, FL. Springs from $150, openers installed from $275, hurricane-rated doors from $1,800. HOA approved styles, same-day service.',
    answer:
      'Garage door repair in Weston starts at $150 per spring, $275 for a new opener installed and $1,800 for a Miami-Dade NOA rated hurricane door. Weston was master planned from the 1980s to the 2000s, and its two and three car garages carry some of the largest and most expensive doors in Broward, under HOA rules that govern color and style in nearly every community.',
    intro: [
      'Weston is a planned city on the edge of the Everglades, and the garages show it. Weston Hills, The Ridges and Savanna were built from the late 1980s through the 2000s with three car garages on many lots, which means a 16 foot double next to a single, both often in a carriage style with windows across the top section. Bonaventure, the older section in the west, dates to the 1970s and 1980s and runs to doubles. The doors are heavy, the springs are sized for it, and the openers are doing more work per cycle than a standard door asks of them.',
      'Almost every Weston community has an association with a door standard, and many will not accept a replacement without an approved color and panel design. We quote from the styles that pass and we supply the paperwork. The city is inland, so salt is not the problem here; heat and cycle count are, plus the storm code. Weston is in the High Velocity Hurricane Zone, so a replacement must carry a Miami-Dade NOA and a permit, and on a wide carriage door that means a heavier, reinforced section than most homeowners expect. We price it in writing before you decide.',
    ],
    localNotes: [
      'Three car garages with a double and a single across Weston Hills, The Ridges and Savanna',
      'Carriage style and windowed doors are the norm and the HOA usually specifies them',
      '1970s and 1980s doubles in Bonaventure',
      'Replacement doors need a Miami-Dade NOA rating and a permit',
    ],
    nearby: ['davie', 'pembroke-pines', 'coral-springs', 'miramar'],
    faq: [
      {
        question: 'My HOA in Weston requires a specific door style. Can you match it?',
        answer:
          'Yes. Most Weston associations specify a carriage or raised panel design in an approved color, sometimes with a window pattern. We quote from doors that carry both the style and a Miami-Dade NOA, and we give you the specification sheet for the architectural review before anything is ordered. Hurricane-rated doors start at $1,800 installed; a wide carriage door with decorative hardware and glass runs higher and is quoted in writing.',
      },
      {
        question: 'Do heavier carriage doors need different springs?',
        answer:
          'Yes. Spring size is set by door weight, and an insulated carriage door with windows weighs considerably more than a plain steel door of the same size. We weigh the door and match the spring rather than assuming. Spring replacement is $150 to $350 per spring, and on a Weston double we recommend doing both, which adds $120 to $250.',
      },
      {
        question: 'We lose power in storms. What keeps the garage usable?',
        answer:
          'A battery backup on the opener, which adds $60 to $150 to any unit and cycles the door several times on its own power. Every opener also has a manual release cord, and we show you how it works before we leave. If the door is stuck after an outage, opener repair starts at $95.',
      },
    ],
  },
  {
    slug: 'davie',
    name: 'Davie',
    region: 'broward-county',
    county: 'Broward County',
    tier: 2,
    metaTitle: 'Garage Door Repair in Davie, FL | From $150 | Same Day',
    metaDescription:
      'Garage door repair in Davie, FL. Springs from $150, off-track repair from $140, new doors from $950. Wide doors, barns and detached garages, same-day service.',
    answer:
      'Garage door repair in Davie starts at $150 per spring, $140 for an off-track door and $950 for a new wind-rated door. Davie is the semi rural part of Broward, with large lots, detached garages, barns and doors wider than the county standard. Davie is inside the HVHZ, so any replacement door needs a Miami-Dade NOA rating and a permit, whatever building it hangs on.',
    intro: [
      'Davie kept its acreage when the rest of Broward was subdivided, and the garage work follows. Along Orange Drive, Flamingo Road and the equestrian streets there are detached garages, workshops, barns and RV bays with 18 foot doors and taller openings than the 7 foot standard, on lots big enough that the garage is the working building of the property. Forest Ridge and the subdivisions along University Drive and Nova Drive are conventional 1980s and 1990s doubles, and Pine Island Ridge is mostly townhouses and condominiums with single doors.',
      'Wide doors are heavier and their springs are bigger, and an off-track call on an 18 foot door is a two person job, which is why our off-track price runs from $140 to $600 depending on what bent. Detached garages and barns are also where we find the oldest hardware in the county, sometimes original extension springs with no safety cables, and openers that have never had the travel limits set. Davie is inland enough that salt is not the issue, but a barn door on a dirt floor sees more grit in the rollers and tracks than any residential door in Broward.',
    ],
    localNotes: [
      'Detached garages, barns and RV bays with 18 foot and taller doors on large lots',
      'Older extension spring setups without safety cables on outbuildings',
      '1980s and 1990s doubles in Forest Ridge and along University Drive',
      'Replacement doors need a Miami-Dade NOA rating and a permit on any building',
    ],
    nearby: ['weston', 'pembroke-pines', 'hollywood', 'fort-lauderdale'],
    faq: [
      {
        question: 'Do you work on barn and workshop doors, not just house garages?',
        answer:
          'Yes. A sectional door on a barn, workshop or RV bay uses the same springs, cables, tracks and openers as a house door, sized up. We carry springs for 18 foot and taller doors. What we do not do is one piece swing doors or agricultural sliding doors, which are a different trade. Tell us the door width and height when you call and we bring the right parts.',
      },
      {
        question: 'My detached garage has springs along the sides of the tracks, not above the door. Is that a problem?',
        answer:
          'Those are extension springs, and they are fine as long as each one has a safety cable running through it. A lot of older Davie outbuildings do not. Without the cable, a spring that snaps becomes a projectile. We add safety cables during any spring service, and if the door is heavy enough we recommend converting to torsion springs, which is quoted in writing first.',
      },
    ],
  },
  {
    slug: 'miramar',
    name: 'Miramar',
    region: 'broward-county',
    county: 'Broward County',
    tier: 2,
    metaTitle: 'Garage Door Repair in Miramar, FL | From $150 | Same Day',
    metaDescription:
      'Garage door repair in Miramar, FL. Springs from $150, cable repair from $95, openers installed from $275. Same-day service east to west, written estimate first.',
    answer:
      'Garage door repair in Miramar starts at $150 per spring, $95 for cable repair and $275 for a new opener installed. Western Miramar was built from the 1990s into the 2000s with a 16 foot double on nearly every house, and those doors are now hitting their first spring and opener failures at the same time. Miramar is inside the HVHZ, so a replacement door needs a Miami-Dade NOA rating and a permit.',
    intro: [
      'Miramar runs 14 miles from east to west and the doors change along the way. The eastern city near US 441 and Miramar Parkway is 1950s and 1960s concrete block with single doors and low headroom, the same era as its Hollywood neighbors. West of I-75, SilverLakes, Sunset Lakes, Silver Shores, Riviera Isles and Huntington were built in the 1990s and 2000s as gated communities with doubles, three car garages in the larger sections, and HOA rules on door color and style. That western wave is where most of our Miramar calls come from now.',
      'A 1990s door has done its 10,000 cycles. A 2000s door on a busy family garage is close. The pattern we see in western Miramar is a snapped torsion spring on a double, then within a year the opener gives out because it spent that year lifting an unbalanced door. We check balance on every spring job so the opener does not become the next call. Miramar is inland and salt is not the main problem here; heat, cycle count and the afternoon rain at the bottom seal are. We serve the city in English and Spanish.',
    ],
    localNotes: [
      '1990s and 2000s gated communities west of I-75 with doubles and three car garages',
      '1950s and 1960s singles with low headroom in the eastern neighborhoods',
      'HOA color and style rules across the western communities',
      'Replacement doors need a Miami-Dade NOA rating and a permit; repairs do not',
    ],
    nearby: ['pembroke-pines', 'hollywood', 'weston', 'davie'],
    faq: [
      {
        question: 'Our door in SilverLakes is original to the house. What should we budget for?',
        answer:
          'Springs first. Both springs on a 1990s or 2000s double is $150 to $350 per spring plus $120 to $250 to do the pair, and we recommend the pair because the second one is the same age. If the opener is also original, a gear kit or logic board is $95 to $300, and a new belt drive opener with battery backup is $350 to $600 plus $60 to $150 for the battery. A written estimate covers all of it before we start.',
      },
      {
        question: 'Do you offer service in Spanish in Miramar?',
        answer:
          'Yes. You can call us and speak Spanish, and every page on this site has a Spanish version. The estimate, the invoice and the one year parts and labor warranty are written the same way in either language.',
      },
    ],
  },
];
