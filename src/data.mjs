// Single source for the features page and the "what works" table, so marketing
// copy and the parity table cannot drift apart.
// Status: yes | part | no | off (never offered). when: 'launch' | 'later'. plan: free | family | plus
const f = (name, text, android, ios, plan, when = 'launch', note = '') => ({ name, text, android, ios, plan, when, note });

export const groups = [
  { id: 'time', title: 'Screen time and apps', intro: 'Set the limits once. Your child gets a warning 10 and 5 minutes before time runs out.', items: [
    f('Daily limits', 'Overall, per app and per category, with separate weekday and weekend rules.', 'yes', 'yes', 'free'),
    f('School, homework and bedtime schedules', 'Phone calls, maps and school apps can stay on. Emergency calls are never blocked.', 'yes', 'yes', 'free'),
    f('Pause all and bonus time', 'Pause every device at once, or give 15, 30 or 60 extra minutes from a notification.', 'yes', 'yes', 'free'),
    f('App approval', 'See the age rating and a one-line risk summary before you say yes.', 'yes', 'yes', 'free', 'launch', 'iPhone uses Apple’s Ask to Buy.'),
    f('School mode', 'Follows the school timetable and allows only the learning apps you list.', 'yes', 'yes', 'family', 'later'),
  ]},
  { id: 'web', title: 'Web and search', intro: 'The filter works in every browser on the phone, including the ones inside other apps.', items: [
    f('Web filter', 'More than 30 categories, plus your own allow and block lists for each child.', 'yes', 'yes', 'free'),
    f('Ask for access', 'Your child taps a button on a blocked page. You allow it for an hour, a day or always.', 'yes', 'yes', 'free'),
    f('Safe search', 'Kept on for Google, Bing and YouTube.', 'yes', 'yes', 'free'),
    f('YouTube history', 'What was watched and searched for.', 'yes', 'no', 'free', 'launch', 'Apple does not share this with other apps.'),
  ]},
  { id: 'ai', title: 'AI chatbots and companions', intro: 'ChatGPT, Gemini, character.ai, Replika and others, treated as something your child uses every day.', items: [
    f('Allow, limit or block each AI app', 'One rule covers the app and its website.', 'yes', 'yes', 'family'),
    f('AI chat safety check', 'Looks for self-harm, sexual role-play, emotional dependence and attempts to get around controls.', 'yes', 'no', 'family', 'launch', 'On iPhone, checks for AI chats in the browser are planned after launch.'),
    f('Weekly AI summary', 'Which tools, how long, and broad topics such as homework or advice.', 'yes', 'part', 'family', 'later', 'Limited to what Apple allows us to see.'),
  ]},
  { id: 'messages', title: 'Messages and social apps', intro: 'You see the moment that looked unsafe and a little context. You never get the full conversation.', items: [
    f('Message safety check', 'Bullying, sexual content, grooming, self-harm, drugs and violence, in apps where messages can be read.', 'yes', 'no', 'family', 'launch', 'Apple does not let any app read messages inside other apps.'),
    f('Nudity warnings', 'Checks images on the phone where permitted.', 'yes', 'part', 'family', 'launch', 'iPhone uses Apple’s Communication Safety.'),
    f('New friend alerts', 'When a new contact is added on Roblox, Discord, Snapchat or Instagram.', 'yes', 'no', 'family', 'later'),
    f('“Move to another app” alerts', 'Flags lines such as “add me on Snap” in game and social chat.', 'yes', 'no', 'family', 'later'),
    f('Call and SMS logs', 'We do not collect a record of calls or texts.', 'off', 'off', ''),
  ]},
  { id: 'games', title: 'Games', intro: 'Limits for each game, and help with the safety settings the game already has.', items: [
    f('Time limits for each game', 'Set a limit for one game without touching the rest.', 'yes', 'yes', 'family'),
    f('Spending alerts', 'Know when something is bought inside a game.', 'yes', 'yes', 'family', 'launch', 'iPhone uses Ask to Buy.'),
    f('Game safety guides', 'Step-by-step checklists for Roblox, Fortnite, Minecraft and others.', 'yes', 'yes', 'family'),
  ]},
  { id: 'location', title: 'Location', intro: 'Your child always sees that location is shared, and history is deleted after 7 days.', items: [
    f('Live family map', 'Every child on one Google Map with battery level and time of last update.', 'yes', 'yes', 'free'),
    f('Places and zones', 'Arrive and leave alerts, and an alert if your child isn’t at school when expected.', 'yes', 'yes', 'free', 'launch', '2 zones on Free, 20 per child on paid plans.'),
    f('Route history', 'Stops and routes for the last 7 days.', 'yes', 'yes', 'free'),
    f('Check-ins', 'One tap for “Reached school” or “Pick me up”.', 'yes', 'yes', 'free'),
    f('SOS button', 'Sends location and an optional 30-second audio clip to all parents.', 'yes', 'yes', 'family', 'later'),
  ]},
  { id: 'bypass', title: 'Tamper shield', intro: 'When protection is turned off, you hear about it, and your child is told that you know.', items: [
    f('Protection turned off', 'An alert when the app is removed, disabled or loses a permission.', 'yes', 'yes', 'family'),
    f('VPN and proxy detection', 'Block them or just be told. It’s your choice.', 'yes', 'yes', 'family'),
    f('Clock changes', 'Changing the phone’s time does not add more screen time.', 'yes', 'yes', 'family'),
    f('Web versions of blocked apps', 'If an app is blocked, its website is too.', 'yes', 'yes', 'family'),
    f('Fake location detection', 'Spots apps that pretend the phone is somewhere else.', 'yes', 'no', 'family'),
    f('New profile and guest mode alerts', 'Finds second accounts made to avoid the rules.', 'yes', 'part', 'family', 'later', 'Only where Apple makes it detectable.'),
    f('Factory reset protection', 'Optional, for families who choose the strictest setup.', 'yes', 'no', 'family', 'later'),
  ]},
  { id: 'family', title: 'Growing up and family life', intro: 'Rules should loosen as your child shows they can handle more.', items: [
    f('A page that shows the real rules', 'Your child can always check what you see and which rules apply.', 'yes', 'yes', 'free'),
    f('Conversation guides', 'Every type of alert comes with a short guide on how to talk about it.', 'yes', 'yes', 'family'),
    f('Monitoring ends at 18', 'It stops automatically, and your child keeps or deletes their data.', 'yes', 'yes', 'free'),
    f('Family agreement and levels', 'Write the rules together, then move up a level when they are kept.', 'yes', 'yes', 'family', 'later'),
    f('Rewards', 'Earn screen time from chores, reading or exercise.', 'yes', 'yes', 'family', 'later'),
    f('Two households', 'Each home has its own rules, switched by calendar or location.', 'yes', 'yes', 'plus', 'later'),
    f('Carer access', 'Let a grandparent or babysitter see status and pause devices for a set time.', 'yes', 'yes', 'plus', 'later'),
  ]},
];

export const status = {
  yes: ['Works', 'ok'], part: ['Partly', 'mid'], no: ['Not available', 'none'], off: ['Not offered', 'none'],
};
export const planName = { free: 'Free', family: 'Family', plus: 'Family Plus' };

export const presets = [
  { id: 'u8', label: 'Under 8', line: 'A small, hand-picked corner of the internet.', rows: { 'Daily limit': '1 hour, 2 at weekends', 'Web': 'Only sites you allow', 'New apps': 'You approve each one', 'AI chatbots': 'Blocked', 'Bedtime': '19:30 to 07:00', 'Location': 'On' } },
  { id: 'a8', label: '8 to 12', line: 'A first phone, with a grown-up checking new things.', rows: { 'Daily limit': '2 hours, 3 at weekends', 'Web': 'Strict filter', 'New apps': 'You approve each one', 'AI chatbots': 'Approved helpers, 30 min', 'Bedtime': '21:00 to 07:00', 'Location': 'On' } },
  { id: 'a13', label: '13 to 15', line: 'More room to explore, with a safety check on the riskier parts.', rows: { 'Daily limit': '3 hours, 4 at weekends', 'Web': 'Moderate filter', 'New apps': 'You approve apps rated 16+', 'AI chatbots': 'Allowed and checked, 1 hour', 'Bedtime': '22:00 to 06:30', 'Location': 'On' } },
  { id: 'a16', label: '16 to 17', line: 'Light-touch safety on the way to independence.', rows: { 'Daily limit': 'None, you see a report', 'Web': 'Illegal and adult sites only', 'New apps': 'You’re told, no approval', 'AI chatbots': 'Allowed and checked', 'Bedtime': 'Off', 'Location': 'Optional, visible to them' } },
];
