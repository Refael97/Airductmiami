/**
 * Miami-Dade County, second batch of service-area pages: the unincorporated
 * suburbs of west Kendall and west Miami-Dade, and the south Dade
 * communities around Homestead.
 *
 * Every place here except Florida City is unincorporated, so the permit for
 * a replacement door comes from Miami-Dade County. Florida City is its own
 * municipality and permits its own addresses. All of Miami-Dade is inside
 * the High Velocity Hurricane Zone, so a replacement door needs a
 * Miami-Dade Notice of Acceptance everywhere; repairs need no permit.
 *
 * Prices are the published ones from services.ts and the existing
 * Miami-Dade entries. Nothing here invents an HOA, a statistic or a review.
 */

import type { City } from '../types';

export const miamiDadeMoreBCities: City[] = [
  {
    slug: 'west-kendall',
    name: 'West Kendall',
    region: 'miami-dade-county',
    county: 'Miami-Dade County',
    tier: 2,
    metaTitle: 'Garage Door Repair in West Kendall, FL | From $150',
    metaDescription:
      'Garage door repair in West Kendall, FL. Springs from $150, opener repair from $95, NOA doors from $1,800 with the county permit. Same-day, in writing.',
    answer:
      'Garage door repair in West Kendall starts at $150 per spring, $95 for opener repair and $275 for a new opener installed, with same-day service west of the Turnpike out toward Krome Avenue and a written estimate before any work. West Kendall is unincorporated Miami-Dade, so a replacement door needs a Miami-Dade NOA and a county permit, and most subdivisions here want HOA approval first.',
    intro: [
      'West Kendall is the stretch of unincorporated Miami-Dade west of the Turnpike, filled in from the 1980s through the 2000s with planned subdivisions laid out around retention lakes, most of them behind a guardhouse or at least under an HOA. The typical house is a one or two story concrete block home with a 16 foot double door, and the newer two story models often add a single beside it. Kendall Drive, SW 137th Avenue and SW 147th Avenue carry the traffic, and the streets off them are where nearly all of our West Kendall calls come from.',
      'Age splits the area in two. The subdivisions finished before August 1992 lost doors to Hurricane Andrew and had them replaced in the rebuild, so those doors are now past thirty years. The ones finished afterward went up under the stricter post-Andrew code, and their doors are wind rated but still carry builder-grade openers and springs from the late 1990s and 2000s. Both groups have reached the same point: a spring that snaps on a cool morning, a chain drive that hums without moving, rollers worn flat. Garage door repair in West Kendall is priced the same across both: springs $150 to $350 each, the second spring at the same visit $120 to $250, opener repair $95 to $300 and off track repair from $140.',
      'Replacing a door here goes through two approvals. The HOA architectural committee signs off on the color and panel design, and Miami-Dade County issues the permit, because West Kendall has no city government of its own. The door must carry a Miami-Dade Notice of Acceptance, since the whole county sits in the High Velocity Hurricane Zone. A hurricane-rated door starts at $1,800 installed, with the permit and final inspection inside that written price.',
    ],
    localNotes: [
      '1980s to 2000s planned subdivisions west of the Turnpike, most under an HOA',
      'Pre-Andrew streets carry 1993 rebuild doors; post-Andrew streets carry original builder hardware',
      'Two story models with a double and a single door side by side',
      'Unincorporated: Miami-Dade County issues the permit, and the door needs a Miami-Dade NOA',
    ],
    nearby: ['the-hammocks', 'kendale-lakes', 'kendall'],
    faq: [
      {
        question: 'Do you cover the gated subdivisions in West Kendall?',
        answer:
          'Yes. Leave our name with the guardhouse or send the gate code when you book, and the technician calls ahead from the entrance. Same-day service runs seven days a week across West Kendall, from the Turnpike west toward Krome Avenue, including Kendall West, The Hammocks and Three Lakes.',
      },
      {
        question: 'How much does a spring replacement cost in West Kendall?',
        answer:
          'One spring is $150 to $350 installed, and replacing the second at the same visit adds $120 to $250. Most West Kendall doubles hang on two torsion springs of the same age, so when one breaks we price both and let you choose. The number is in writing before the old spring comes off, and a repair needs no permit.',
      },
      {
        question: 'My HOA approved a new door color. Do I still need a county permit?',
        answer:
          'Yes, for a full replacement. The HOA controls the look, Miami-Dade County controls the permit, and the door must carry a Miami-Dade NOA either way. We supply the spec sheet, color and NOA number for the HOA application, wait for the approval, then file the permit. A hurricane-rated door starts at $1,800 installed with permit and inspection included.',
      },
    ],
  },
  {
    slug: 'the-hammocks',
    name: 'The Hammocks',
    region: 'miami-dade-county',
    county: 'Miami-Dade County',
    tier: 2,
    metaTitle: 'Garage Door Repair in The Hammocks, FL | From $150',
    metaDescription:
      'Garage door repair in The Hammocks, FL. Springs from $150, cable repair from $95, off track from $140, townhouse and double doors. Same-day, in writing.',
    answer:
      'Garage door repair in The Hammocks starts at $150 per spring, $95 for cable repair and $140 for a door off its track, with same-day service and a written estimate before work. The Hammocks is an unincorporated planned community in west Kendall built from the 1980s on, so its doors range from townhouse singles to 16 foot doubles, and a replacement needs a Miami-Dade NOA and a county permit.',
    intro: [
      'The Hammocks is one of the large master-planned communities of west Kendall, laid out in the 1980s and built out through the 1990s with a chain of lakes running between its neighborhoods. Villas, townhouses and detached homes sit side by side inside it, which gives it a wider spread of garage doors than most suburbs: 8 and 9 foot singles on the attached homes and 16 foot doubles on the detached ones. A master association and the individual neighborhood associations both have a say in how the outside of a house looks.',
      'Most homes here date from shortly before or after Hurricane Andrew, which damaged much of west Kendall in 1992, so the doors on these streets are largely rebuild era or 1990s originals now around thirty years old. On the townhouses the usual call is a single torsion spring at the end of its cycles, or a door pushed off its track by a car in a short driveway. On the detached homes it is cables and bottom brackets rusted by decades of lake humidity, which we price as cable repair at $95 to $300 or, when the drum has gone too, cable and drum at $225 to $400.',
      'Because The Hammocks is not a city, the permit for a replacement door comes from Miami-Dade County, and the door needs a Miami-Dade Notice of Acceptance like every door in the county. We bring the NOA number and the color options the association asks for, and the replacement price, from $1,800 installed, covers the permit and the inspection.',
    ],
    localNotes: [
      'Villas, townhouses and detached homes in one community, so singles and doubles side by side',
      'Master association plus neighborhood associations reviewing exterior changes',
      'Lake humidity rusting cables and bottom brackets on 1990s doors',
      'Unincorporated: replacement permits come from Miami-Dade County',
    ],
    nearby: ['west-kendall', 'three-lakes', 'kendall'],
    faq: [
      {
        question: 'My townhouse door is only 8 feet wide. Is the repair cheaper?',
        answer:
          'Sometimes a little. A single door usually hangs on one torsion spring rather than two, so a spring job is one spring at $150 to $350 instead of a pair. Rollers, cables and opener work cost the same as on a double. The written estimate shows exactly what is being replaced before we start.',
      },
      {
        question: 'Who approves a new garage door in The Hammocks?',
        answer:
          'Two parties. The association reviews color and design, and Miami-Dade County issues the building permit, which must list the door\'s Miami-Dade NOA. We give you the paperwork the association asks for, hold the order until it approves, then pull the permit. Hurricane-rated doors start at $1,800 installed.',
      },
      {
        question: 'Can you come today?',
        answer:
          'In most cases, yes, seven days a week. Tell us the street and the problem when you call, and give the gate our name if your section is gated. You get the arrival window and a price range on the phone, and for an emergency or after-hours call the $150 to $300 premium is quoted before dispatch.',
      },
    ],
  },
  {
    slug: 'kendale-lakes',
    name: 'Kendale Lakes',
    region: 'miami-dade-county',
    county: 'Miami-Dade County',
    tier: 2,
    metaTitle: 'Garage Door Repair in Kendale Lakes, FL | From $150',
    metaDescription:
      'Garage door repair in Kendale Lakes, FL. Springs from $150, opener repair from $95, tune-up $85 to $160. Same-day service and a written estimate first.',
    answer:
      'Garage door repair in Kendale Lakes starts at $150 per spring, $95 for opener repair and $85 for a tension adjustment, with same-day service and a written estimate before any work. Kendale Lakes is an unincorporated community of 1970s and 1980s block homes set around lakes and canals, so most doors here are on their second or third set of springs, and a replacement goes through Miami-Dade County for the permit.',
    intro: [
      'Kendale Lakes grew up in the 1970s and 1980s on the west side of Kendall, with single story concrete block houses lined up along lakes and canals. Most homes have a 16 foot double door at the front of the house, and a good share of the original doors were replaced after Hurricane Andrew tore through south and west Kendall in 1992. The community is unincorporated, so Miami-Dade County, not a city hall, handles its building permits.',
      'The doors on these streets are old enough that the first round of failures is long past. What we see now is the second round: replacement springs from the 2000s wearing out, cable drums with grooves cut into them, and openers from the same years with tired logic boards. Water is the other factor. Like most of west Kendall the ground here is low and flat, and a door whose bottom seal has hardened lets wind-driven rain onto the slab in summer storms, so we check the seal as part of a tune-up at $85 to $160.',
      'A replacement door in Kendale Lakes needs a Miami-Dade NOA and a county permit, the same as anywhere in the High Velocity Hurricane Zone. Where the house sits in a section with an active association, the color and style go through it first. Hurricane-rated doors start at $1,800 installed, and the written price covers removal of the old door, the new hardware, the permit and the final inspection.',
    ],
    localNotes: [
      '1970s and 1980s single story block homes with front facing doubles',
      'Many doors replaced after Andrew in 1992 are now on a second round of repairs',
      'Low, flat ground: hardened bottom seals let summer rain under the door',
      'No city government: Miami-Dade County permits every replacement door',
    ],
    nearby: ['kendall', 'tamiami', 'west-kendall'],
    faq: [
      {
        question: 'Is it worth repairing a door from the 1990s?',
        answer:
          'Usually, if the sections are straight and the struts are not rusted through. A spring at $150 to $350, cable and drum work at $225 to $400 or a single section from $250 keeps a sound door working. If the bottom section has rotted or the struts that give the door its wind rating are corroded, a Miami-Dade NOA door from $1,800 installed is the better spend, and we tell you which case you are in.',
      },
      {
        question: 'My opener runs but the door does not move. What does that cost?',
        answer:
          'That is usually a stripped drive gear or a broken trolley, and opener repair runs $95 to $300. If the unit is past about 15 years old we also price a new opener at $275 to $600 installed, so you can compare the two numbers before deciding.',
      },
      {
        question: 'Do you cover the area around Kendale Lakes?',
        answer:
          'Yes. Kendale Lakes, Kendall, Tamiami, The Hammocks and West Kendall are all on the same-day schedule, seven days a week. Give us your street and we confirm the arrival window.',
      },
    ],
  },
  {
    slug: 'tamiami',
    name: 'Tamiami',
    region: 'miami-dade-county',
    county: 'Miami-Dade County',
    tier: 3,
    metaTitle: 'Garage Door Repair in Tamiami, FL | From $150 | Same Day',
    metaDescription:
      'Garage door repair in Tamiami, FL. Springs from $150, cable repair from $95, new opener from $275. Spanish speaking technician on request.',
    answer:
      'Garage door repair in Tamiami starts at $150 per spring, $95 for cable repair and $275 for a new opener installed, with same-day service and a written estimate before any work. Tamiami is an unincorporated, largely Cuban American suburb near Florida International University, and a technician who speaks Spanish is available on request. A replacement door needs a Miami-Dade NOA and a Miami-Dade County permit.',
    intro: [
      'Tamiami takes its name from the Tamiami Trail, SW 8th Street, and sits along it on the western side of the county near Florida International University. It is one of the census designated places of unincorporated Miami-Dade, with no city hall of its own, and most of its housing is single family concrete block from the 1960s through the 1980s, with some gated townhouse communities added later. Spanish is the first language in most homes, and a large share of families are Cuban American.',
      'The garages reflect that era. Many houses were built with a single or a narrow double door, and a fair number of garages have since become a bedroom or a family room with the door left in place on the front. On the doors still in daily use the usual repairs are extension springs that have stretched, cables frayed at the bottom bracket and chain drive openers with worn sprockets. Springs run $150 to $350 each and cable repair $95 to $300, and when the door and the headroom allow it we can quote a conversion from extension to torsion springs.',
    ],
    localNotes: [
      '1960s to 1980s single family block homes along and near the Tamiami Trail',
      'Converted garages with the original door still on the front of the house',
      'Extension spring doors and chain drive openers on the older streets',
      'Unincorporated: Miami-Dade County permit and NOA door for every replacement',
    ],
    nearby: ['westchester', 'sweetwater', 'kendale-lakes'],
    faq: [
      {
        question: 'Can I get a technician who speaks Spanish in Tamiami?',
        answer:
          'Yes. Say so when you call and we send a Spanish speaking technician. The estimate and the invoice carry the same prices and the same one year parts and labor warranty in either language.',
      },
      {
        question: 'My garage is a room now, but the door is falling apart. What are my options?',
        answer:
          'If the door only has to look right and close, a repair is usually enough: a spring from $150, a tension adjustment at $85 to $140 or a damaged section from $250. If it has to be replaced, it still counts as an exterior opening, so the new door needs a Miami-Dade NOA and a county permit, from $1,800 installed. We quote both before you decide.',
      },
      {
        question: 'Who issues garage door permits in Tamiami?',
        answer:
          'Miami-Dade County, because Tamiami is unincorporated. Sweetwater, nearby, is its own city and issues its own permits. In both, the replacement door must carry a Miami-Dade NOA because the county is inside the High Velocity Hurricane Zone. Repairs to springs, cables, openers and panels need no permit.',
      },
    ],
  },
  {
    slug: 'fontainebleau',
    name: 'Fontainebleau',
    region: 'miami-dade-county',
    county: 'Miami-Dade County',
    tier: 3,
    metaTitle: 'Garage Door Repair in Fontainebleau, FL | From $150',
    metaDescription:
      'Garage door repair in Fontainebleau, FL, west of the airport. Springs from $150, off track from $140, single sections from $250. Same-day, in writing.',
    answer:
      'Garage door repair in Fontainebleau starts at $150 per spring, $140 for a door off its track and $275 for a new opener installed, with same-day service and a written estimate before work. Fontainebleau is the unincorporated community west of Miami International Airport, just south of Doral, where most garages belong to townhouses and to the single family streets at its edges.',
    intro: [
      'Fontainebleau grew from the 1970s on as a mix of condos, apartments and townhouses on the land west of Miami International Airport, and it remains one of the most densely built of the county\'s unincorporated communities. It shares only a name with the Miami Beach hotel. Many residents live in buildings with shared parking, so the garages we service here are mainly on townhouses and on the single family streets around the edges.',
      'Townhouse garages here are narrow, usually a single 8 or 9 foot door opening onto a short shared drive, and that layout produces a familiar list of calls: a bottom section creased by a bumper, a track knocked out of line, a single torsion spring giving out after years as the only door the household uses. Off track repair starts at $140 and a single section from $250. Many of these units are now decades old, so the original rollers and hinges are often the next thing to go, and the opener usually needs nothing more than a repair at $95 to $300.',
      'If the townhouse association controls exteriors, it will want to approve the replacement door first. After that, Miami-Dade County issues the permit, because Fontainebleau is unincorporated, and the door must carry a Miami-Dade NOA. A hurricane-rated single door sits near the bottom of the range that starts at $1,800 installed.',
    ],
    localNotes: [
      'Dense 1970s and later townhouse and condo community west of the airport',
      'Narrow single doors on short shared drives, often bumped by cars',
      'Associations that control exterior color and style on townhouses',
      'Unincorporated: Miami-Dade County permit and NOA door on every replacement',
    ],
    nearby: ['doral', 'sweetwater', 'miami'],
    faq: [
      {
        question: 'Do you work on townhouse garage doors in Fontainebleau?',
        answer:
          'Yes, that is most of our work here. Single doors on one torsion spring and short drives where a car can clip the bottom section are routine. Tell us if your association needs notice before work on the outside of the unit, and we plan the visit around it.',
      },
      {
        question: 'A car hit my garage door. Can one panel be replaced?',
        answer:
          'Often, yes. If only one section is creased and that profile is still made, replacing the section starts at $250. If the track is bent too, off track repair starts at $140. When two or more sections are damaged, a new Miami-Dade NOA door from $1,800 installed usually makes more sense, and we show you both prices in writing.',
      },
      {
        question: 'Is Fontainebleau inside Doral or the City of Miami?',
        answer:
          'Neither. Fontainebleau is unincorporated Miami-Dade, so permits come from the county, while Doral to the north issues its own. Your record with the Miami-Dade Property Appraiser lists the municipality if you are unsure, and we confirm it before we quote a replacement.',
      },
    ],
  },
  {
    slug: 'country-walk',
    name: 'Country Walk',
    region: 'miami-dade-county',
    county: 'Miami-Dade County',
    tier: 2,
    metaTitle: 'Garage Door Repair in Country Walk, FL | From $150',
    metaDescription:
      'Garage door repair in Country Walk, FL. Springs from $150, cable and drum $225 to $400, NOA doors from $1,800 with the permit. Same-day, written estimate.',
    answer:
      'Garage door repair in Country Walk starts at $150 per spring, $95 for cable repair and $275 for a new opener installed, with same-day service and a written estimate before any work. Country Walk took one of the worst hits of Hurricane Andrew in 1992 and was largely rebuilt in the years after, so most doors here belong to that rebuild, and the HOA reviews any replacement.',
    intro: [
      'Country Walk is a planned community in unincorporated south Kendall, built in the 1980s with single family homes, townhouses and villas around common greens and lakes. On 24 August 1992 Hurricane Andrew passed almost directly over it, and the pictures of its flattened streets became some of the best known images of the storm. The damage there showed how weak the roof and wall connections of the time had been, and it fed into the much tougher South Florida Building Code that followed.',
      'Most of what stands today was repaired or rebuilt in 1993 and 1994, which makes the garage doors here a single generation now past thirty years. The rebuild doors were heavier than what they replaced, with reinforcing struts and stronger brackets, and they hang on heavier springs to match. When we open one up we usually find springs on their third set, cables rusted where they meet the bottom bracket and an opener that has been replaced once already. Springs are $150 to $350 each with $120 to $250 for the second at the same visit, and cable and drum work is $225 to $400.',
      'Country Walk has an HOA, and exterior changes such as door style and color go through it. The building permit comes from Miami-Dade County, since the community is unincorporated, and the new door must carry a Miami-Dade NOA. A rebuild era door that still has its rating hardware can often be repaired; one whose struts are corroded is usually worth replacing, from $1,800 installed with the permit included.',
    ],
    localNotes: [
      'Andrew struck Country Walk directly in 1992; most doors date from the 1993 to 1994 rebuild',
      'Heavier rated doors on heavier springs, now on their third set',
      'HOA review of style and color before any replacement',
      'Unincorporated south Kendall: permits from Miami-Dade County',
    ],
    nearby: ['richmond-west', 'kendall', 'three-lakes'],
    faq: [
      {
        question: 'My door went in after Andrew. Should I replace it now?',
        answer:
          'Not automatically. If the sections are straight and the struts and brackets are not rusted through, a spring, cable or roller repair keeps it working. If corrosion has reached the parts that carry the wind rating, it is time for a Miami-Dade NOA door, from $1,800 installed. We look at it and tell you which applies before quoting.',
      },
      {
        question: 'What does a new opener cost in Country Walk?',
        answer:
          '$275 to $600 installed, depending on drive type and features, and battery backup adds $60 to $150. Backup is worth considering in south Dade, where outages follow most storms and a heavy rated door is hard to lift by hand.',
      },
      {
        question: 'Do you cover the areas around Country Walk?',
        answer:
          'Yes. Country Walk, Richmond West, Three Lakes, the rest of Kendall and Palmetto Estates are all on the same-day schedule, seven days a week. Tell us the street and we confirm the window.',
      },
    ],
  },
  {
    slug: 'richmond-west',
    name: 'Richmond West',
    region: 'miami-dade-county',
    county: 'Miami-Dade County',
    tier: 3,
    metaTitle: 'Garage Door Repair in Richmond West, FL | From $150',
    metaDescription:
      'Garage door repair in Richmond West, FL. Springs from $150, opener repair from $95, tune-up $85 to $160 for post-Andrew doors. Same-day, written estimate.',
    answer:
      'Garage door repair in Richmond West starts at $150 per spring, $95 for opener repair and $140 for a door off its track, with same-day service and a written estimate before work. Richmond West is an unincorporated south Dade community where much of the housing went up or was rebuilt after Hurricane Andrew, so its doors are mostly wind rated and now reaching their first major repairs.',
    intro: [
      'Richmond West lies in south Dade, southwest of Kendall, in unincorporated Miami-Dade. Hurricane Andrew crossed this ground in August 1992, and much of what stands today was either rebuilt after the storm or built new in the subdivisions that followed through the late 1990s and 2000s. The result is a neighborhood of concrete block homes with 16 foot double doors and, on the newer two story models, a single door beside the double.',
      'Because the houses went up under the post-Andrew code, the doors themselves are generally rated, with struts across the sections. What wears out is everything the builder chose for price: a single torsion spring on a heavy door, nylon rollers that crack, and chain drive openers with plastic gears. A spring is $150 to $350, and when one undersized spring has been carrying a heavy door we explain whether a two spring setup is the better fix. A tune-up at $85 to $160 catches worn rollers and hinges before they pull the door off its track.',
      'Replacement doors in Richmond West need a Miami-Dade NOA and a county permit, because the community is unincorporated and the whole county is in the High Velocity Hurricane Zone. Where a subdivision has an HOA, its approval comes first. A hurricane-rated door starts at $1,800 installed with the permit and inspection included.',
    ],
    localNotes: [
      'Much of the housing rebuilt or built new after Andrew in 1992',
      'Post-Andrew rated doors with builder-grade springs, rollers and openers',
      'Two story homes with a double and a single door',
      'Unincorporated: replacement permits from Miami-Dade County',
    ],
    nearby: ['country-walk', 'palmetto-estates', 'cutler-bay'],
    faq: [
      {
        question: 'My house is from the early 2000s. Why is the door already failing?',
        answer:
          'Because the parts that move were chosen to a price. The panels on a post-Andrew house usually hold up, but the original spring, rollers and opener gear have done twenty years of daily cycles in a hot garage. Replacing them, a spring from $150 or opener repair from $95, costs far less than a new door, and the rated panels stay in place.',
      },
      {
        question: 'Do I need a permit to replace my garage door in Richmond West?',
        answer:
          'Yes, from Miami-Dade County, and the door must carry a Miami-Dade NOA. We file it with the NOA number and the inspection closes it. The permit is inside our replacement price, from $1,800 installed. Spring, cable, opener and panel repairs need no permit.',
      },
      {
        question: 'Can I get service on a weekend?',
        answer:
          'Yes. Hours are 8:00 to 18:00 on Saturday and 9:00 to 17:00 on Sunday, with same-day service in most cases. An emergency or after-hours call adds $150 to $300, which we state before anyone is dispatched.',
      },
    ],
  },
  {
    slug: 'olympia-heights',
    name: 'Olympia Heights',
    region: 'miami-dade-county',
    county: 'Miami-Dade County',
    tier: 3,
    metaTitle: 'Garage Door Repair in Olympia Heights, FL | From $150',
    metaDescription:
      'Garage door repair in Olympia Heights, FL. Springs from $150, tension adjustment $85 to $140, opener repair from $95. Same-day, Spanish spoken on request.',
    answer:
      'Garage door repair in Olympia Heights starts at $150 per spring, $85 for a tension adjustment and $95 for opener repair, with same-day service and a written estimate before any work. Olympia Heights is an unincorporated suburb of 1960s and 1970s block houses around Bird Road in west Miami-Dade, so many doors are older singles, and replacements are permitted by Miami-Dade County.',
    intro: [
      'Olympia Heights is one of the established neighborhoods of unincorporated west Miami-Dade, built mostly in the 1960s and 1970s with single story concrete block ranch houses on regular lots. Bird Road runs through it, and the shops and traffic along that corridor set the rhythm of the area. A large majority of residents are Hispanic, many of Cuban descent, and most of our calls here start in Spanish.',
      'The garages are a mixed set. Some houses were built with carports that were later enclosed, others with a single or narrow double door, and a good number of garages have been turned into living space with the door kept on the front. The doors still in service are often older steel models on extension springs, which stretch with age and let the door sag to one side. We adjust or replace them, $85 to $140 for a tension adjustment or $150 to $350 per spring, and for a door that has outlived its hardware we can quote a conversion to torsion springs.',
    ],
    localNotes: [
      '1960s and 1970s single story block ranch houses',
      'Older doors on extension springs that sag with age',
      'Converted garages and enclosed carports with the door left in place',
      'Unincorporated: permits from Miami-Dade County, NOA door required',
    ],
    nearby: ['westwood-lakes', 'westchester', 'tamiami'],
    faq: [
      {
        question: 'Why does my door close crooked?',
        answer:
          'On an older door with extension springs, one spring usually stretches more than the other, or a cable has slipped on its pulley. That leaves one side heavier and the door lands unevenly. A tension adjustment at $85 to $140 or a spring replacement at $150 to $350 per spring fixes it, and on extension springs we replace them in pairs.',
      },
      {
        question: 'Do you send a technician who speaks Spanish?',
        answer:
          'Yes, on request. Mention it when you call. The price, the written estimate and the one year parts and labor warranty are identical whichever language the visit is in.',
      },
      {
        question: 'Do I need a permit for a new garage door in Olympia Heights?',
        answer:
          'Yes. Olympia Heights is unincorporated, so Miami-Dade County issues it, and the door must have a Miami-Dade NOA. We pull the permit, which is included in the replacement price from $1,800 installed, and schedule the inspection. Repairs need no permit.',
      },
    ],
  },
  {
    slug: 'westwood-lakes',
    name: 'Westwood Lakes',
    region: 'miami-dade-county',
    county: 'Miami-Dade County',
    tier: 3,
    metaTitle: 'Garage Door Repair in Westwood Lakes, FL | From $150',
    metaDescription:
      'Garage door repair in Westwood Lakes, FL. Springs from $150, cable repair from $95, low headroom openers $450 to $800. Same-day, written estimate first.',
    answer:
      'Garage door repair in Westwood Lakes starts at $150 per spring, $95 for cable repair and $250 for a single damaged section, with same-day service and a written estimate before work. Westwood Lakes is a small unincorporated neighborhood of mid-century houses in west Miami-Dade, so the doors are mostly older singles, and replacements go through Miami-Dade County.',
    intro: [
      'Westwood Lakes is a compact, established neighborhood in unincorporated west Miami-Dade, mostly single story concrete block homes from the 1950s and 1960s with mature trees. It sits near Olympia Heights and Glenvar Heights, and like them it has no city government, so county offices handle permits and code enforcement.',
      'Houses of this age were built for smaller cars, so many garages have a single door 8 or 9 feet wide and limited room above it. That matters when an opener is replaced: a standard rail opener needs clearance the ceiling may not have, and on a door with torsion springs a wall mount jackshaft opener at $450 to $800 installed is often the cleaner fit. On the door itself, cables and bottom brackets rusted by decades of humidity are the usual find, and cable repair runs $95 to $300 with both cables replaced together.',
    ],
    localNotes: [
      '1950s and 1960s single story homes with single doors',
      'Limited headroom that rules out some ceiling mounted openers',
      'Decades of humidity on cables and bottom brackets',
      'Unincorporated: Miami-Dade County permit and NOA on replacements',
    ],
    nearby: ['olympia-heights', 'glenvar-heights', 'kendall'],
    faq: [
      {
        question: 'Will a new opener fit in my low garage?',
        answer:
          'Usually, one way or another. We measure the clearance above the door. If there is enough for a rail, a new opener installed starts at $275. If not, a wall mount jackshaft opener at $450 to $800 installed sits beside the door and needs almost no ceiling space, provided the door runs on torsion springs.',
      },
      {
        question: 'One section of my door is dented. Can it be replaced alone?',
        answer:
          'If the same panel profile is still made, yes, from $250 per section. On a door from the 1980s or older the profile is often discontinued, and then a new door is the only clean fix: in Westwood Lakes that means a Miami-Dade NOA door from $1,800 installed with a county permit.',
      },
      {
        question: 'How soon can someone come?',
        answer:
          'Same day in most cases, seven days a week, with weekday hours from 7:00 to 20:00. Tell us what the door is doing and we give you a price range and an arrival window before we dispatch.',
      },
    ],
  },
  {
    slug: 'coral-terrace',
    name: 'Coral Terrace',
    region: 'miami-dade-county',
    county: 'Miami-Dade County',
    tier: 3,
    metaTitle: 'Garage Door Repair in Coral Terrace, FL | From $150',
    metaDescription:
      'Garage door repair in Coral Terrace, FL. Springs from $150, opener repair from $95, county permits for NOA doors from $1,800. Same-day, written estimate.',
    answer:
      'Garage door repair in Coral Terrace starts at $150 per spring, $95 for opener repair and $275 for a new opener installed, with same-day service and a written estimate before work. Coral Terrace is an unincorporated neighborhood just west of Coral Gables with 1940s to 1960s homes, so permits come from Miami-Dade County rather than Coral Gables, and every replacement needs a Miami-Dade NOA.',
    intro: [
      'Coral Terrace sits immediately west of Coral Gables, between Coral Way and Bird Road, and many people assume it is part of the Gables. It is not: it is unincorporated Miami-Dade, built mostly in the 1940s, 1950s and 1960s with modest block houses on tree-lined streets. The difference matters for a garage door, because the Gables runs its own permits and design review while Coral Terrace goes through the county.',
      'The garages here are old enough to have been through every phase: original wood doors replaced with steel, carports enclosed, garages converted into rooms. The working doors we see are mostly singles, often on extension springs, with openers added years after the house was built and fastened to whatever framing was available. Loose opener mounts, worn rollers and stretched springs are the common calls. Springs run $150 to $350 each, opener repair $95 to $300, and a tune-up that tightens and lubricates the whole system is $85 to $160.',
    ],
    localNotes: [
      'Unincorporated area west of Coral Gables: county permits, not Gables permits',
      '1940s to 1960s homes with single doors and retrofit openers',
      'Extension springs and worn rollers on older steel doors',
      'HVHZ: Miami-Dade NOA required on every replacement',
    ],
    nearby: ['coral-gables', 'westchester', 'glenvar-heights'],
    faq: [
      {
        question: 'My address says Miami but I live next to Coral Gables. Whose permit is it?',
        answer:
          'If the property is in Coral Terrace, it is unincorporated and Miami-Dade County issues the permit. Coral Gables only permits addresses inside its city limits. Your record with the Miami-Dade Property Appraiser shows the municipality, and we confirm it before quoting a replacement from $1,800 installed.',
      },
      {
        question: 'My opener shakes the ceiling when it runs. Is that dangerous?',
        answer:
          'It means the mount or the rail has loosened, which wears out the opener and can let the rail drop. We anchor it back to solid framing and check the drive, usually as an opener repair in the $95 to $300 range. If the motor itself is failing, a new opener installed starts at $275.',
      },
      {
        question: 'Do you have Spanish speaking technicians?',
        answer:
          'Yes, on request. Ask when you book, and the visit, the estimate and the invoice can all be handled in Spanish.',
      },
    ],
  },
  {
    slug: 'glenvar-heights',
    name: 'Glenvar Heights',
    region: 'miami-dade-county',
    county: 'Miami-Dade County',
    tier: 3,
    metaTitle: 'Garage Door Repair in Glenvar Heights, FL | From $150',
    metaDescription:
      'Garage door repair in Glenvar Heights, FL. Springs from $150, cable repair from $95, off track repair from $140. Same-day service, written estimate first.',
    answer:
      'Garage door repair in Glenvar Heights starts at $150 per spring, $95 for cable repair and $140 for off track repair, with same-day service and a written estimate before work. Glenvar Heights is an unincorporated neighborhood of 1950s and 1960s houses next to South Miami, so replacement doors are permitted by Miami-Dade County and need a Miami-Dade NOA.',
    intro: [
      'Glenvar Heights is a residential pocket of unincorporated Miami-Dade next to South Miami, close to the Palmetto Expressway and a short drive from Dadeland. The housing is mostly 1950s and 1960s single story concrete block, with a scattering of newer two story houses on lots where the original home was torn down. That mix means we see some of the oldest and some of the newest garage doors in this part of the county within a few blocks of each other.',
      'On the original houses the door is usually a single, and the common problems are frayed cables, worn rollers and doors that jump the track after a roller breaks. Off track repair starts at $140 and cable repair at $95. On the newer houses the door is a rated double with a modern opener, and the calls are smaller: a safety sensor knocked out of alignment, a remote to program, a keypad to replace, mostly handled as opener work from $95.',
    ],
    localNotes: [
      '1950s and 1960s single story homes with single doors',
      'Newer two story houses with rated doubles on the same streets',
      'Off track doors after a roller breaks are a frequent call',
      'Unincorporated: replacement permits from Miami-Dade County',
    ],
    nearby: ['south-miami', 'coral-terrace', 'coral-gables'],
    faq: [
      {
        question: 'My door came off its track. Can I push it back?',
        answer:
          'Please do not. A door off its track is held up by springs under tension, and forcing it can drop the door or release a cable. Leave the opener unplugged and the door where it is. Off track repair starts at $140, and if the track is bent or a section creased we quote that too before starting.',
      },
      {
        question: 'Is Glenvar Heights covered by South Miami permits?',
        answer:
          'No. South Miami is a city and permits its own addresses, but Glenvar Heights is unincorporated, so Miami-Dade County issues the permit for a replacement door. Both require a Miami-Dade NOA door. The permit is included in our replacement price from $1,800 installed.',
      },
      {
        question: 'Can you replace my keypad or program new remotes?',
        answer:
          'Yes. Keypads, remotes and safety sensors are handled as opener work, from $95, and we test the full open and close cycle and the safety reverse before leaving.',
      },
    ],
  },
  {
    slug: 'princeton',
    name: 'Princeton',
    region: 'miami-dade-county',
    county: 'Miami-Dade County',
    tier: 3,
    metaTitle: 'Garage Door Repair in Princeton, FL | From $150 | Same Day',
    metaDescription:
      'Garage door repair in Princeton, FL. Springs from $150, opener repair from $95, new opener from $275, served on our south Dade run. Written estimate first.',
    answer:
      'Garage door repair in Princeton, FL starts at $150 per spring, $95 for opener repair and $275 for a new opener installed, with same-day service and a written estimate before work. Princeton is an unincorporated south Dade community between Cutler Bay and Homestead that Hurricane Andrew devastated in 1992 and that has grown quickly with new subdivisions since, so most doors here are post-Andrew and many still run on builder hardware.',
    intro: [
      'Princeton sits along US 1 and the Turnpike in south Dade, between Goulds and Naranja, in the part of the county that took the core of Hurricane Andrew in August 1992. The older homes were repaired or rebuilt to the post-Andrew code, and from the 2000s on large new subdivisions filled in former farmland, so much of Princeton\'s housing is less than twenty five years old.',
      'In the newer subdivisions the doors are rated steel doubles installed by the builder, often on a single torsion spring with a basic chain or belt drive opener. They tend to reach their first spring failure within the first decade or so, and the opener is usually the next thing to go. On the rebuild houses from the mid 1990s the doors are older and heavier, and the calls are rusted cables and second or third springs. Springs are $150 to $350 each, the second at the same visit $120 to $250, and cable repair starts at $95.',
      'Princeton is unincorporated, so Miami-Dade County issues replacement permits, and the door must carry a Miami-Dade NOA. Most of the newer subdivisions have HOAs that approve color and style first. A hurricane-rated replacement starts at $1,800 installed with the permit and inspection in the written price.',
    ],
    localNotes: [
      'In Andrew\'s path in 1992: older homes rebuilt to the post-Andrew code',
      'Large 2000s and 2010s subdivisions with builder-grade springs and openers',
      'HOA approval in most newer subdivisions before a replacement',
      'Unincorporated: Miami-Dade County permit and NOA door required',
    ],
    nearby: ['homestead', 'leisure-city', 'cutler-bay'],
    faq: [
      {
        question: 'Is Princeton too far south for same-day service?',
        answer:
          'No. We run south Dade, including Princeton, Naranja, Leisure City, Homestead and Florida City, on its own schedule, so same day is the norm here. Tell us your street and we give you an arrival window and a price range before dispatch.',
      },
      {
        question: 'My builder door has one spring. Should it have two?',
        answer:
          'Not always, but heavier 16 foot doors often run better on two. When the original spring breaks we weigh the door and tell you whether one correctly sized spring will do or whether a pair is the better choice. A spring is $150 to $350, and the second at the same visit is $120 to $250.',
      },
      {
        question: 'Who handles the permit for a new door in Princeton?',
        answer:
          'Miami-Dade County, because Princeton is not a city. We file it with the door\'s Miami-Dade NOA number, arrange the inspection and include the permit in the price, which starts at $1,800 installed for a hurricane-rated door. Repairs need no permit.',
      },
    ],
  },
  {
    slug: 'leisure-city',
    name: 'Leisure City',
    region: 'miami-dade-county',
    county: 'Miami-Dade County',
    tier: 3,
    metaTitle: 'Garage Door Repair in Leisure City, FL | From $150',
    metaDescription:
      'Garage door repair in Leisure City, FL. Springs from $150, cable repair from $95, off track from $140, county permits for NOA doors. Same-day, in writing.',
    answer:
      'Garage door repair in Leisure City starts at $150 per spring, $95 for cable repair and $140 for a door off its track, with same-day service and a written estimate before work. Leisure City is an unincorporated community just north of Homestead that Hurricane Andrew hit head on in 1992, so most homes were rebuilt after it, and replacement doors need a Miami-Dade NOA and a county permit.',
    intro: [
      'Leisure City was laid out in the 1950s as an affordable subdivision of small concrete block houses north of Homestead, and it remains one of the more modest housing areas in south Dade. In August 1992 Hurricane Andrew passed close by, and much of the neighborhood was destroyed or heavily damaged. Many homes were rebuilt on their original lots in the following years, so the streets mix 1950s footprints with 1990s construction and some newer infill.',
      'Many of the original houses had a carport rather than a garage, and the garages that exist are often single doors added or rebuilt after the storm. Those doors are now around thirty years old, built heavy for the code of the time, and their springs, cables and rollers have been through decades of south Dade humidity. A door that drops fast, closes crooked or rattles on its track is the usual call. Springs run $150 to $350, cable repair $95 to $300, and off track repair starts at $140.',
    ],
    localNotes: [
      '1950s subdivision heavily damaged by Andrew and largely rebuilt in the 1990s',
      'Single doors and enclosed carports more common than doubles',
      'Thirty year old rebuild hardware worn by south Dade humidity',
      'Unincorporated: Miami-Dade County permits, not the City of Homestead',
    ],
    nearby: ['homestead', 'princeton', 'florida-city'],
    faq: [
      {
        question: 'My mailing address says Homestead. Is that a City of Homestead permit?',
        answer:
          'Not necessarily. Many Leisure City addresses use a Homestead mailing address but sit in unincorporated Miami-Dade, where the county issues the permit. We check the property record before quoting. Either way the replacement door needs a Miami-Dade NOA, and hurricane-rated doors start at $1,800 installed.',
      },
      {
        question: 'Can you repair the door instead of replacing it?',
        answer:
          'Most of the time, yes. Springs, cables, rollers, an opener or a single section from $250 cost far less than a new door. We recommend replacement only when the sections are rusted through or the struts are gone, and we put both options in writing.',
      },
      {
        question: 'Do you have a technician who speaks Spanish?',
        answer:
          'Yes, on request. Many of our south Dade calls are in Spanish, and the estimate, the invoice and the one year warranty are the same in both languages.',
      },
    ],
  },
  {
    slug: 'florida-city',
    name: 'Florida City',
    region: 'miami-dade-county',
    county: 'Miami-Dade County',
    tier: 2,
    metaTitle: 'Garage Door Repair in Florida City, FL | From $150',
    metaDescription:
      'Garage door repair in Florida City, FL. Springs from $150, cable and drum $225 to $400, city permits for NOA doors from $1,800. Same-day, written estimate.',
    answer:
      'Garage door repair in Florida City starts at $150 per spring, $95 for opener repair and $275 for a new opener installed, with same-day service and a written estimate before work. Florida City is an incorporated city, the southernmost in Miami-Dade, so a replacement door is permitted by the City of Florida City rather than the county, and it still needs a Miami-Dade NOA.',
    intro: [
      'Florida City sits at the southern end of the Florida Turnpike, where US 1 and Card Sound Road head toward the Keys, and it is the last city drivers pass on the mainland on the way south. Farmland surrounds much of it. Hurricane Andrew hit it as hard as Homestead in 1992, much of the housing was repaired or rebuilt afterward, and newer subdivisions have gone up on the edges of the city since the 2000s.',
      'That leaves two kinds of door. The rebuild doors from the 1990s are heavy rated steel, now around thirty years old, with rust working into the cables, drums and bottom brackets. The doors on newer homes are rated too, but they came with entry-level openers and single springs, and those are the parts that fail first. Cable and drum work runs $225 to $400, springs $150 to $350 each, and opener repair $95 to $300.',
      'The permit is what people most often get wrong in Florida City. Because it is its own municipality, a new door is permitted through the City of Florida City, not through Miami-Dade County and not through Homestead next door. The door must still carry a Miami-Dade NOA, as everywhere in the High Velocity Hurricane Zone. Our replacement price starts at $1,800 installed and includes the permit and the final inspection.',
    ],
    localNotes: [
      'Incorporated city: replacement permits come from the City of Florida City',
      'Rebuild era doors from the 1990s with rusting cables and drums',
      'Newer subdivisions with entry-level openers and single springs',
      'Southern end of the Turnpike, served on our south Dade schedule',
    ],
    nearby: ['homestead', 'redland', 'leisure-city'],
    faq: [
      {
        question: 'Do you come as far south as Florida City the same day?',
        answer:
          'Yes. Florida City is part of our south Dade run with Homestead, Leisure City and the Redland, so same-day service is normal, seven days a week. An emergency or after-hours call adds $150 to $300, stated before dispatch.',
      },
      {
        question: 'Who issues the garage door permit in Florida City?',
        answer:
          'The City of Florida City, for addresses inside its limits. Neighboring unincorporated areas such as the Redland go through Miami-Dade County, and Homestead permits its own addresses. All of them require a Miami-Dade NOA door. We confirm the jurisdiction from the property record before quoting.',
      },
      {
        question: 'My cables are rusty and frayed. Is it safe to use the door?',
        answer:
          'No. Rusty cables usually fail while the door is moving, and the door can drop or jam crooked. Leave it closed and the opener off, and call us. Cable repair is $95 to $300, and if the drums are rusted too, cable and drum work together is $225 to $400. We replace both cables at once.',
      },
    ],
  },
  {
    slug: 'redland',
    name: 'Redland',
    region: 'miami-dade-county',
    county: 'Miami-Dade County',
    tier: 3,
    metaTitle: 'Garage Door Repair in the Redland, FL | From $150',
    metaDescription:
      'Garage door repair in the Redland, FL. Springs from $150, tune-up $85 to $160 for dusty tracks, detached garages and workshops. Same-day south Dade run.',
    answer:
      'Garage door repair in the Redland starts at $150 per spring, $95 for opener repair and $85 for a tune-up, with same-day service on our south Dade run and a written estimate before work. The Redland is unincorporated agricultural land west of Homestead, with large lots, nurseries and detached garages, so permits come from Miami-Dade County and a replacement door needs a Miami-Dade NOA.',
    intro: [
      'The Redland is the farming district of south Miami-Dade, spread along Krome Avenue west and north of Homestead: plant nurseries, tropical fruit groves and homes on acreage, with the county\'s Fruit and Spice Park as one of its landmarks. It is unincorporated, so Miami-Dade County handles permits, and the lots are big enough that many properties have a detached garage or a workshop with its own overhead door in addition to the one on the house.',
      'Doors here work harder than in the suburbs. Dust from fields and nursery yards settles on the tracks and rollers and turns gritty in the humidity, and a property far from the road means the opener runs every time someone comes or goes. Andrew flattened much of the Redland in 1992, nurseries included, so most homes and their doors date from after the storm. A tune-up at $85 to $160 that cleans and lubricates the moving parts goes a long way here, and springs are $150 to $350 each when one finally breaks.',
    ],
    localNotes: [
      'Agricultural lots with detached garages and workshops',
      'Field and nursery dust on tracks and rollers',
      'Most homes and doors date from after Andrew in 1992',
      'Unincorporated: Miami-Dade County permit and NOA on replacements',
    ],
    nearby: ['homestead', 'florida-city', 'princeton'],
    faq: [
      {
        question: 'Do you service detached garages and workshop doors?',
        answer:
          'Yes, as long as it is a residential sectional garage door. Springs, cables, rollers and openers are priced the same as on the house: springs $150 to $350, cable repair $95 to $300, opener repair $95 to $300. Give us the size of the door when you call so the right springs are on the truck.',
      },
      {
        question: 'Is the Redland part of Homestead?',
        answer:
          'No. The Redland is unincorporated, so Miami-Dade County issues building permits there, while Homestead and Florida City each permit their own addresses. Wherever you are, a replacement door must carry a Miami-Dade NOA, from $1,800 installed with the permit included.',
      },
      {
        question: 'How will the technician find a property on a long farm road?',
        answer:
          'Send us a map pin or describe the gate when you book, and the technician calls before arriving. We schedule the Redland with our south Dade runs, so same-day service is the norm.',
      },
    ],
  },
  {
    slug: 'palmetto-estates',
    name: 'Palmetto Estates',
    region: 'miami-dade-county',
    county: 'Miami-Dade County',
    tier: 3,
    metaTitle: 'Garage Door Repair in Palmetto Estates, FL | From $150',
    metaDescription:
      'Garage door repair in Palmetto Estates, FL. Springs from $150, cable and drum $225 to $400, battery backup $60 to $150. Same-day, written estimate first.',
    answer:
      'Garage door repair in Palmetto Estates starts at $150 per spring, $95 for cable repair and $275 for a new opener installed, with same-day service and a written estimate before work. Palmetto Estates is an unincorporated south Dade neighborhood near Palmetto Bay and Cutler Bay that took serious damage from Hurricane Andrew in 1992, and its replacement permits come from Miami-Dade County.',
    intro: [
      'Palmetto Estates is a residential community in unincorporated south Dade, near US 1 and the neighboring municipalities of Palmetto Bay and Cutler Bay, both of which incorporated in the 2000s while Palmetto Estates stayed under the county. Its streets are mostly single story concrete block homes built before Hurricane Andrew, and the storm passed close enough in August 1992 that a large share of doors and roofs had to be replaced.',
      'So the typical door here is a rebuild door from the mid 1990s, heavier than what came before and now past thirty years. Its springs have been replaced at least once, and the cables, drums and bottom brackets show the rust that three decades of south Dade humidity leave behind. Springs are $150 to $350 each, cable and drum work $225 to $400, and a single damaged section from $250. When the struts that carry the wind rating have corroded, we say so and price a Miami-Dade NOA door from $1,800 installed alongside the repair.',
    ],
    localNotes: [
      'Unincorporated, unlike neighboring Palmetto Bay and Cutler Bay',
      'Pre-Andrew homes with doors replaced in the mid 1990s rebuild',
      'Rust on cables, drums and bottom brackets after thirty years',
      'Miami-Dade County permit and NOA door on every replacement',
    ],
    nearby: ['palmetto-bay', 'cutler-bay', 'richmond-west'],
    faq: [
      {
        question: 'Is my house in Palmetto Bay or Palmetto Estates?',
        answer:
          'Check your record with the Miami-Dade Property Appraiser. Palmetto Bay is a village with its own permit office; Palmetto Estates is unincorporated, so the county permits it. We confirm it before quoting, and either way the replacement door needs a Miami-Dade NOA.',
      },
      {
        question: 'How much is it to fix a garage door that will not open?',
        answer:
          'It depends on why. A broken spring is $150 to $350, an opener that hums without moving is usually an opener repair at $95 to $300, and a snapped cable is $95 to $300. The technician finds the cause first and writes the price down before starting.',
      },
      {
        question: 'Is a battery backup worth it here?',
        answer:
          'In south Dade, often yes. Power goes out after most storms, and a heavy rebuild era door is hard to lift by hand. Adding battery backup to an opener costs $60 to $150, and a new opener installed from $275 can include it.',
      },
    ],
  },
  {
    slug: 'three-lakes',
    name: 'Three Lakes',
    region: 'miami-dade-county',
    county: 'Miami-Dade County',
    tier: 3,
    metaTitle: 'Garage Door Repair in Three Lakes, FL | From $150',
    metaDescription:
      'Garage door repair in Three Lakes, FL. Springs from $150, opener repair from $95, smart openers $350 to $750. Same-day service and a written estimate.',
    answer:
      'Garage door repair in Three Lakes starts at $150 per spring, $95 for opener repair and $140 for a door off its track, with same-day service and a written estimate before any work. Three Lakes is an unincorporated community in west Kendall made up mostly of newer subdivisions with HOAs, so a replacement door needs association approval, a Miami-Dade County permit and a Miami-Dade NOA.',
    intro: [
      'Three Lakes is one of the census designated places of west Kendall, a cluster of subdivisions built mostly from the 1990s on, with lakes between the neighborhoods and HOAs governing most of them. The homes are concrete block, one and two story, with 16 foot double doors on most. It is unincorporated, so Miami-Dade County is the permitting authority.',
      'Because most of the houses went up after Andrew, the doors were wind rated from the start. Twenty or more years later, the original torsion spring, nylon rollers and builder-grade opener are what fail. Openers from that era tend to lose their logic boards to garage heat, and chain drives wear out their sprockets. Opener repair runs $95 to $300, a new opener installed is $275 to $600, and a smart opener with phone control is $350 to $750.',
    ],
    localNotes: [
      'Subdivisions from the 1990s on, set around lakes, nearly all with an HOA',
      'Post-Andrew rated doors with original builder hardware',
      'Openers of that era losing logic boards to garage heat',
      'Unincorporated: replacement permits from Miami-Dade County',
    ],
    nearby: ['the-hammocks', 'country-walk', 'west-kendall'],
    faq: [
      {
        question: 'Can you add phone control to my garage door?',
        answer:
          'Yes. A smart opener with phone control is $350 to $750 installed. If your current opener is in good shape and you only want app control, ask and we tell you whether that is possible on your model before recommending a new unit.',
      },
      {
        question: 'What does a spring replacement cost in Three Lakes?',
        answer:
          'One spring is $150 to $350 installed, and the second at the same visit is $120 to $250. If your door has a single spring we check whether it is sized correctly for the door\'s weight, because an undersized original spring is a common reason an opener struggles.',
      },
      {
        question: 'Does my HOA need to approve a repair?',
        answer:
          'Usually not. Repairs that keep the same door, such as springs, cables, rollers or an opener, do not change the outside of the house and need no permit. A full replacement changes the look, so the HOA approves it first and Miami-Dade County issues the permit, from $1,800 installed with the permit included.',
      },
    ],
  },
];
