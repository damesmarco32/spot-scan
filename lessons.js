// Spot scan coaching: a full lesson for every trick, written like a coach standing next to you.
// Each entry: s = stages [title, what to do], x = what goes wrong [problem, fix].
// Technique follows widely taught trick-tip method (foot position, pop, mid-air, catch, ride away).
(function(root){
const T={};
const add=(id,s,x)=>{T[id]={s,x}};

// ---------------- AIR: flat ground ----------------
add('ollie',[
 ['Feet','Back foot ball on the tail, toes near the middle. Front foot just behind the front bolts, a little angled. Shoulders over the board, knees bent.'],
 ['Pop','Crouch low, then snap the tail down fast with the ball of your back foot, like a quick calf jump. Snap, don\'t stomp.'],
 ['Slide','As the tail hits, drag the side of your front shoe up the grip toward the nose. The ankle bends up. This levels the board.'],
 ['Suck up','Pull both knees toward your chest. The higher your knees, the higher the board can go.'],
 ['Land','Push the board back down with both feet over the bolts, knees bent to soak it up. Eyes forward.']],
 [['Board goes up but not level','Slide your front foot further and higher, all the way to the nose.'],
  ['Board shoots out forward','Your shoulders are behind you. Keep them over the board and jump up, not back.'],
  ['Low ollies','Pop faster, not harder, and pull your knees up more.']]);
add('bs-shove',[
 ['Feet','Back foot toes on the tail\'s toe-side pocket so you can scoop. Front foot loose in the middle, toes near the edge.'],
 ['Scoop','Scoop the tail back and behind your heels, a short low pop. The board spins backside, behind you.'],
 ['Jump','Jump straight up as you scoop. Keep your shoulders square to the board so you don\'t turn with it.'],
 ['Catch','Watch it come round and let your back foot meet it first, then the front.'],
 ['Land','Land on the bolts with bent knees and roll away.']],
 [['You turn with the board','Shoulders stay still: look at a spot straight ahead.'],
  ['Board goes too far','Scoop softer. It only needs half a turn.'],
  ['Feet land behind the board','Jump a little forward, with your rolling direction.']]);
add('fs-shove',[
 ['Feet','Back foot toes on the heel-side pocket of the tail, heel hanging off. Front foot in the middle.'],
 ['Push','Push the tail forward with your toes, in front of you. Pop low. This feels backwards at first, that\'s normal.'],
 ['Jump','Jump straight up. Lean a touch forward, shoulders square.'],
 ['Catch','The board spins in front of you. Look for the grip, then step down on it.'],
 ['Land','Bolts, bent knees, ride away.']],
 [['Board flies away in front','Push less and keep your back foot over the tail longer.'],
  ['You keep stepping off','Practise standing still on grass, holding something.']]);
add('bs-360-shove',[
 ['Feet','Like a shove-it, but back foot deeper in the toe-side pocket and toes hanging slightly off.'],
 ['Scoop','Scoop much harder and longer, sweeping the tail all the way behind you. Pop a bit more than a shove-it.'],
 ['Jump','Jump higher than you think. A big spin needs time.'],
 ['Wait','Keep shoulders still. Let it spin past half, wait until you see the grip come round again.'],
 ['Land','Catch with your back foot first, stomp the bolts.']],
 [['Only goes 180','Scoop harder and longer, and jump higher.'],
  ['Board over-spins','Catch earlier with the back foot to stop it.']]);
add('fs-360-shove',[
 ['Feet','Back foot heel-side pocket, toes on the edge. Front foot loose near the middle.'],
 ['Push','Push the tail out hard in front of you and round. Longer push than a fs shove.'],
 ['Jump','Big jump, shoulders still.'],
 ['Wait','Let it go past half and wait for the grip.'],
 ['Land','Back foot meets it first. Land on the bolts.']],
 [['Board drifts away','Push round, not out. Keep it under you.']]);
add('fs-180',[
 ['Feet','Ollie position.'],
 ['Wind up','As you crouch, start turning your shoulders frontside, so your chest begins to open toward where you\'re rolling. That pre-turn carries the spin.'],
 ['Pop and open','Pop and open your chest to where you\'re going. Shoulders lead, hips follow, board follows your hips.'],
 ['Look','Look over your front shoulder at the ground you\'ll land on.'],
 ['Land','Land rolling fakie, knees bent, weight over the board.']],
 [['Only gets to 90','Wind up more and turn your head first.'],
  ['Board turns but you don\'t','Turn your shoulders, not just your feet.']]);
add('bs-180',[
 ['Feet','Ollie position.'],
 ['Wind up','As you crouch, start turning your shoulders backside, so your back begins to turn toward where you\'re rolling. Look over your lead shoulder.'],
 ['Pop and turn','Pop and swing your shoulders round so your back faces where you\'re going. Look over your lead shoulder.'],
 ['Let it finish','The turn finishes itself if your shoulders lead. Keep knees up.'],
 ['Land','Land fakie with weight centred and roll away.']],
 [['Under-rotate','Look further round over your shoulder.'],
  ['Scared of the blind turn','Do bs 90s then bs 180s on grass first.']]);
add('fs-360',[
 ['Feet','Fs 180 feet, toes slightly deeper on the tail.'],
 ['Wind up','As you crouch, start turning your shoulders frontside, so your chest begins to open toward where you\'re rolling. That pre-turn carries the spin.'],
 ['Pop and turn','Pop and throw your head and shoulders round. Eyes find the landing early.'],
 ['Keep turning','Don\'t stop at 180, keep your head going.'],
 ['Land','A small pivot on the back wheels to finish is fine at first.']],
 [['Stops at 270','Pop higher and keep turning your head.']]);
add('bs-360',[
 ['Feet','Bs 180 feet.'],
 ['Wind up','As you crouch, start turning your shoulders backside, so your back begins to turn toward where you\'re rolling. Look over your lead shoulder.'],
 ['Pop and turn','Pop and turn your back to the direction, eyes over your shoulder.'],
 ['Spot it','Look for the landing at 270 and keep turning.'],
 ['Land','Finish with a small pivot if needed and ride away.']],
 [['Lose balance in the air','Keep knees tucked and arms close for a tighter spin.']]);
add('kickflip',[
 ['Feet','Back foot on the tail like an ollie. Front foot just behind the bolts, about 45 degrees, toes pointing toward the nose, heel near or just off the heel edge.'],
 ['Pop','Pop like an ollie, but slide the front foot up and toward the heel side.'],
 ['Flick','Flick off the heel-side corner of the nose, up and out, not down. Your chest faces a little more toward the nose than in an ollie.'],
 ['Get out of the way','Pull your front knee up and out so the board can flip.'],
 ['Catch','See the grip, catch with your back foot, then your front.'],
 ['Land','Land on the bolts, knees bent, shoulders level.']],
 [['Board flips away from you','You flicked down. Flick up and out off the nose corner, with your chest turned a bit toward the nose.'],
  ['Board only half flips','Flick off the corner of the nose, not the side.'],
  ['Landing with one foot','Jump a bit higher and pull both knees up.'],
  ['Board goes behind you','Pop forward with your rolling direction.']]);
add('heelflip',[
 ['Feet','Back foot on the tail. Front foot near the bolts, toes hanging off the toe edge.'],
 ['Pop','Pop like an ollie, front foot sliding up.'],
 ['Kick','Kick your front heel forward and out, past the nose.'],
 ['Get out of the way','Front knee goes up, leg out in front.'],
 ['Catch and land','See the grip, catch with your back foot first, land on the bolts.']],
 [['Board turns sideways','Kick straight forward, not out to the side.'],
  ['Board flies off forward','Kick less out, more up.'],
  ['Shoulders open','Keep your chest facing the side, not forward.']]);
add('varial-flip',[
 ['Feet','Back foot in the toe-side pocket like a shove-it. Front foot like a kickflip but further back.'],
 ['Scoop','Scoop the tail backside like a shove-it, softer pop.'],
 ['Flick','Small kickflip flick as you scoop. The scoop does most of the work.'],
 ['Jump','Jump straight up, shoulders still.'],
 ['Catch and land','Catch with the back foot on the tail, land on the bolts.']],
 [['Too much flip, not enough spin','Scoop more, flick less.'],
  ['Board goes behind you','Jump forward with your roll.']]);
add('hardflip',[
 ['Feet','Back foot heel-side pocket for a fs shove. Front foot kickflip spot, toes a bit toward the nose.'],
 ['Pop','Pop hard and push the tail forward like a fs shove.'],
 ['Flick','Flick down toward the nose. The board flips up between your legs.'],
 ['Open up','Spread your legs and let it come up through the middle.'],
 ['Catch and land','Back foot catches, land on the bolts.']],
 [['Looks like a varial','Pop more, the board needs to go vertical.'],
  ['Hits your legs','Jump higher and spread your knees.']]);
add('360-flip',[
 ['Feet','Back foot deep in the toe-side pocket, toes hanging off. Front foot loose, angled, near the bolts.'],
 ['Scoop','Big threeshove scoop: down and back, swinging the tail round behind you.'],
 ['Flick','Light kickflip flick off the nose corner, front foot pulls away early.'],
 ['Jump','Jump up and slightly forward. Shoulders square.'],
 ['Catch and land','Wait for the grip, catch with the back foot, land on the bolts.']],
 [['Only gets a varial','Scoop harder and jump higher.'],
  ['Board flies out front','Back foot scoops back, not out.'],
  ['Turning your body','Look ahead, keep your chest still.']]);
add('varial-heel',[
 ['Feet','Back foot in the heel-side pocket. Front foot heelflip spot.'],
 ['Push','Push the tail forward like a fs shove.'],
 ['Kick','Heelflip kick at the same time.'],
 ['Catch and land','Catch with the back foot, land on the bolts.']],
 [['Too much heelflip','Push the tail more, kick less.']]);
add('inward-heel',[
 ['Feet','Back foot toe-side pocket for a bs scoop. Front foot heelflip spot.'],
 ['Scoop','Scoop backside like a shove-it, pop high.'],
 ['Kick','Heelflip kick forward. The board flips inward between your legs.'],
 ['Catch and land','Spread your knees, catch with the back foot, land on the bolts.']],
 [['Board hits your shin','Jump higher, legs apart.']]);
add('laser',[
 ['Feet','Back foot deep in the heel-side pocket. Front foot heelflip spot.'],
 ['Push','Big fs 360 push round in front of you.'],
 ['Kick','Small heel kick with the front foot.'],
 ['Wait','Shoulders still. Jump high and wait.'],
 ['Catch and land','Back foot catches, land on the bolts.']],
 [['Only goes 180','Push harder and longer with the back foot.']]);
add('fs-flip',[
 ['Feet','Kickflip feet.'],
 ['Wind up','As you crouch, start turning your shoulders frontside, so your chest begins to open toward where you\'re rolling. That pre-turn carries the spin.'],
 ['Pop and flick','Pop, flick, and open your chest at the same moment.'],
 ['Turn','Body turns fs, eyes look for the landing.'],
 ['Catch and land','Catch with the back foot, land rolling fakie.']],
 [['Flips but doesn\'t turn','Wind up more before the pop.'],
  ['Turns but no flip','Flick down off the nose corner.']]);
add('bs-flip',[
 ['Feet','Kickflip feet.'],
 ['Wind up','As you crouch, start turning your shoulders backside, so your back begins to turn toward where you\'re rolling. Look over your lead shoulder.'],
 ['Pop and flick','Pop and flick while turning your back toward where you\'re going.'],
 ['Look','Look over your lead shoulder at the landing.'],
 ['Catch and land','Back foot first, land fakie.']],
 [['Board flips behind you','Flick more forward and pop with your roll.']]);
add('fs-heel',[
 ['Feet','Heelflip feet.'],
 ['Wind up','As you crouch, start turning your shoulders backside, so your back begins to turn toward where you\'re rolling. Look over your lead shoulder.'],
 ['Pop and kick','Pop, heel kick and open your chest together.'],
 ['Catch and land','Catch, land fakie.']],
 [['No turn','Lead with your shoulders, not your legs.']]);
add('bs-heel',[
 ['Feet','Heelflip feet.'],
 ['Wind up','As you crouch, start turning your shoulders backside, so your back begins to turn toward where you\'re rolling. Look over your lead shoulder.'],
 ['Pop and kick','Pop, kick and turn your back to the direction.'],
 ['Catch and land','Spot the landing over your shoulder, land fakie.']],
 [['Board flies forward','Kick up more, not out.']]);
add('bs-bigspin',[
 ['Feet','Threeshove feet.'],
 ['Wind up','As you crouch, start turning your shoulders backside, so your back begins to turn toward where you\'re rolling. Look over your lead shoulder.'],
 ['Scoop and turn','Threeshove scoop while you turn bs 180.'],
 ['Catch and land','Board spins 360, you spin 180. Land fakie.']],
 [['Board under-spins','Scoop harder, the board must go twice as far as you.']]);
add('fs-bigspin',[
 ['Feet','Fs 360 shove feet.'],
 ['Wind up','As you crouch, start turning your shoulders frontside, so your chest begins to open toward where you\'re rolling. That pre-turn carries the spin.'],
 ['Push and turn','Push the board fs 360 while you turn fs 180.'],
 ['Catch and land','Land fakie.']],
 [['Board ends up sideways','Push longer and jump higher.']]);
add('impossible',[
 ['Feet','Back foot in the middle of the tail, toes hanging off the toe edge. Front foot light near the middle, ready to come off.'],
 ['Pop','Pop and scoop the tail up and forward, around your back foot.'],
 ['Wrap','The board wraps end over end around your back foot like a stick round a finger. Take your front foot out of the way.'],
 ['Catch and land','Catch it with your front foot as it comes round and land on the bolts.']],
 [['Looks like a shove-it','Scoop up, not round. The board has to go vertical.'],['Board leaves your foot','Keep the back foot in contact the whole way round.']]);
add('bigspin-flip',[
 ['Feet','Back foot deep in the toe-side pocket like a threeshove. Front foot in kickflip spot, at about 45 degrees, heel near the heel edge.'],
 ['Wind up','As you crouch, start turning your shoulders backside, so your back begins to turn toward where you\'re rolling. Look over your lead shoulder.'],
 ['Pop, scoop, flick','Threeshove scoop with the back foot while the front foot gives a light kickflip flick. Start the bs turn at the same time.'],
 ['In the air','Your body turns 180, the board spins 360 and flips once. Keep your knees up and look over your lead shoulder.'],
 ['Catch and land','Back foot finds the tail first. Land fakie over the bolts.']],
 [['Board under-spins','The scoop is doing too little. Scoop down and back harder.'],
  ['Flip goes sideways','Flick lighter. The scoop does most of the work, like a 360 flip.']]);
add('bigspin-heel',[
 ['Feet','Back foot deep in the toe-side pocket. Front foot in heelflip spot, toes off the toe edge.'],
 ['Wind up','As you crouch, start turning your shoulders backside, so your back begins to turn toward where you\'re rolling. Look over your lead shoulder.'],
 ['Pop, scoop, kick','Threeshove scoop plus a heel kick forward, turning bs as you go.'],
 ['In the air','The board spins and flips under you while you turn 180. Knees up.'],
 ['Catch and land','Back foot catches. Land fakie.']],
 [['Board spins but won\'t flip','Kick forward off the nose, not down.'],
  ['Body over-turns','Turn only 180. The board does the rest.']]);
add('heel-sex',[
 ['Feet','Normal heelflip feet.'],
 ['Pop and kick','Pop and kick a straight heelflip.'],
 ['Turn your body','While the board flips, turn your body 180 above it. The board stays pointing forward.'],
 ['Land','You land with your feet swapped, nose and tail the same, rolling switch.']],
 [['Board turns with you','Kick straight forward and turn only from the hips up.'],
  ['Late turn','Start the body turn as you pop, not after.']]);
add('kick-sex',[
 ['Feet','Normal kickflip feet.'],
 ['Pop and flick','Pop and flick a straight kickflip.'],
 ['Turn your body','Turn your body 180 above the board while it flips. The board stays pointing forward.'],
 ['Land','Land rolling switch.']],
 [['Board turns with you','Flick straight and keep the turn in your body.'],
  ['Landing on the board edge','Pop higher so you have time to turn and catch.']]);
add('ollie-north',[
 ['Feet','Normal ollie feet.'],
 ['Pop','Pop a proper high ollie with the board level.'],
 ['Kick','At the very top, kick your front foot forward off the nose. The back foot stays on the tail and holds the board.'],
 ['Bring it back','Pull the front foot back onto the bolts before the board drops.'],
 ['Land','Land on the bolts, knees bent.']],
 [['Board drops away','Pop higher and keep the back foot pressing down.'],
  ['Front foot lands late','Make the kick short and snappy.']]);
add('body-varial',[
 ['Feet','Normal ollie feet, front foot a bit further back.'],
 ['Pop','Small, level ollie.'],
 ['Turn','Spin your body 180 in the air while the board stays pointing the same way.'],
 ['Land','Land with feet swapped on the same board, rolling switch.']],
 [['Board turns too','Pop straight with light feet, don\'t steer the board.'],
  ['Scared of the turn','Do it standing on grass first.']]);
add('double-flip',[
 ['Feet','Kickflip feet, front foot a little further back for a longer flick.'],
 ['Pop','Pop higher than a normal kickflip.'],
 ['Flick','Flick harder and more down off the nose corner.'],
 ['Wait','Count two rotations before you look to catch.'],
 ['Catch and land','Catch with the back foot, land on the bolts.']],
 [['Only one flip','Pop higher and flick harder.'],
  ['Board flies away','Flick down, not out.']]);
add('double-heel',[
 ['Feet','Heelflip feet, front foot a bit further back.'],
 ['Pop','Pop higher than a heelflip.'],
 ['Kick','Harder heel kick forward off the nose.'],
 ['Wait','Count two flips before you catch.'],
 ['Catch and land','Catch and land.']],
 [['Board flies out','Kick up and forward, not out to the side.']]);
add('late-flip',[
 ['Feet','Ollie feet, front foot slightly toward the heel edge.'],
 ['Pop','Pop a high, level ollie.'],
 ['Flick late','At the top, flick the board with the side of your front foot while the back foot keeps it close.'],
 ['Catch and land','Catch it quickly and land.']],
 [['No time to catch','Pop higher.'],
  ['Board drops too early','Keep the back foot on the tail until you flick.']]);
add('dolphin',[
 ['Feet','Back foot on the tail. Front foot near the nose, toes slightly over the edge.'],
 ['Pop','Pop the tail hard so the board goes up vertical.'],
 ['Push','Push the nose down and forward between your legs. The board flips end over end.'],
 ['Spread','Open your legs so it can pass.'],
 ['Catch and land','Catch as it comes round, land on the bolts.']],
 [['Board flips sideways','Push the nose straight down, not to the side.']]);
add('fs-bigspin-flip',[
 ['Feet','Back foot in the heel-side pocket for a fs push. Front foot in kickflip spot.'],
 ['Wind up','As you crouch, start turning your shoulders frontside, so your chest begins to open toward where you\'re rolling. That pre-turn carries the spin.'],
 ['Push, flick, turn','Fs 360 push plus a kickflip flick, body turns fs 180.'],
 ['Catch and land','Catch with the back foot, land fakie.']],
 [['Board flips sideways','Learn fs bigspins and hardflips first.']]);

// ---- deeper air lessons ----
add('heelflip',[
 ['Feet','Back foot on the tail like an ollie, toes near the middle. Front foot just behind the front bolts, pointing almost straight across, toes hanging an inch off the toe edge so your heel sits on the board.'],
 ['Crouch','Knees bent, shoulders square over the board and level. Keep your chest facing the side, not forward.'],
 ['Pop','Snap the tail like an ollie. As the board comes up, slide your front foot up the grip.'],
 ['Kick','When your front foot reaches the nose, kick your heel forward and slightly out off the toe-side corner of the nose. The heel does the work, not the whole leg.'],
 ['Get out of the way','Front knee lifts straight up and the foot goes out in front of you. Back knee pulls up too so the tail has room.'],
 ['Catch','Watch the grip come round. Catch with your back foot on the tail first, then put the front foot down.'],
 ['Land','Both feet over the bolts, knees bent, ride away.']],
 [['Board turns sideways','You kicked out to the side. Kick forward along the board, toward the nose.'],
  ['Board flies off forward','Kick up more and less out, and jump straight up.'],
  ['Shoulders open up','Keep your chest to the side. Opening up turns the board.'],
  ['Board flips but lands upside down','Kick lighter, it\'s over-flipping.']]);
add('fs-heel',[
 ['Feet','Heelflip feet: front toes hanging off the toe edge'],
 ['Wind up','As you crouch, start turning your shoulders frontside, so your chest begins to open toward where you\'re rolling. That pre-turn carries the spin.'],
 ['Pop and kick','Snap the tail and kick the heelflip as you unwind your shoulders forward. The turn and the kick start at the same time.'],
 ['Turn','Open your chest to where you\'re going. Shoulders lead, hips follow, the board turns with your hips.'],
 ['Catch','Look for the grip over your front shoulder and catch it with your back foot.'],
 ['Land','Land fakie over the bolts, knees bent, weight a touch toward the tail.']],
 [['Board flips but doesn\'t turn','Wind up more before the pop, and lead with your shoulders.'],
  ['Turns but no flip','Kick forward off the nose corner, not down.'],
  ['Landing at 90','Look further round before you land.']]);
add('bs-heel',[
 ['Feet','Heelflip feet.'],
 ['Wind up','As you crouch, start turning your shoulders backside, so your back begins to turn toward where you\'re rolling. Look over your lead shoulder.'],
 ['Pop and kick','Snap the tail and kick the heelflip while swinging your shoulders round backside.'],
 ['Turn','Your back turns to where you\'re going. Look over your lead shoulder at the landing.'],
 ['Catch','Catch with the back foot when you see the grip.'],
 ['Land','Land fakie, knees bent.']],
 [['Board flies forward','Kick up more and less out.'],['Under-turn','Look further round over your shoulder.']]);
add('fs-flip',[
 ['Feet','Kickflip feet: front foot just behind the front bolts at about 45 degrees, toes pointing toward the nose, heel near or just off the heel edge'],
 ['Wind up','As you crouch, start turning your shoulders frontside, so your chest begins to open toward where you\'re rolling. That pre-turn carries the spin.'],
 ['Pop and flick','Snap the tail, flick off the nose corner, and unwind your shoulders all at once.'],
 ['Turn','Chest opens toward where you\'re going. Hips follow, board follows your hips. Keep your knees up.'],
 ['Catch','Spot the grip, catch with your back foot first.'],
 ['Land','Land fakie over the bolts.']],
 [['Flips but doesn\'t turn','Wind up more before the pop.'],
  ['Turns but no flip','Flick down off the nose corner, not out.'],
  ['Board under your heels','Your shoulders opened too late. Start the turn as you pop.']]);
add('bs-flip',[
 ['Feet','Kickflip feet.'],
 ['Wind up','As you crouch, start turning your shoulders backside, so your back begins to turn toward where you\'re rolling. Look over your lead shoulder.'],
 ['Pop and flick','Snap, flick and turn your back to where you\'re going, all together.'],
 ['Turn','Look over your lead shoulder at the ground you\'ll land on.'],
 ['Catch','Catch with the back foot when you see the grip.'],
 ['Land','Land fakie, knees bent.']],
 [['Board flips behind you','Flick more forward and pop with your roll.'],['Under-turn','Turn your head first.']]);
add('bs-180',[
 ['Feet','Ollie feet.'],
 ['Wind up','As you crouch, start turning your shoulders backside, so your back begins to turn toward where you\'re rolling. Look over your lead shoulder.'],
 ['Pop and turn','Snap the tail and swing your shoulders round so your back faces where you\'re going.'],
 ['Look','Look over your lead shoulder at the landing. Where your head goes, the board goes.'],
 ['Let it finish','Keep your knees up. The turn finishes itself if your shoulders lead.'],
 ['Land','Land rolling fakie, weight centred, knees bent.']],
 [['Only gets to 90','Look further round over your shoulder and wind up more.'],
  ['Scared of the blind turn','Do bs 90s then bs 180s on grass first.'],
  ['Landing on the tail','Pop level, slide the front foot up like a normal ollie.']]);
add('fs-360',[
 ['Feet','Fs 180 feet, back toes a bit deeper on the tail for more leverage.'],
 ['Wind up','As you crouch, start turning your shoulders frontside, so your chest begins to open toward where you\'re rolling. That pre-turn carries the spin.'],
 ['Pop and turn','Pop hard and throw your head and shoulders round frontside.'],
 ['Keep turning','Don\'t stop at 180. Keep your head going until you find the landing again.'],
 ['Spot it','At about 270 you\'ll see the ground in front. Aim for it.'],
 ['Land','Land over the bolts. A small pivot on the back wheels to finish is fine at first.']],
 [['Stops at 270','Pop higher and keep your head turning.'],['Losing balance','Tuck your knees and pull your arms in to spin tighter.']]);
add('bs-360',[
 ['Feet','Bs 180 feet, back toes deeper on the tail.'],
 ['Wind up','As you crouch, start turning your shoulders backside, so your back begins to turn toward where you\'re rolling. Look over your lead shoulder.'],
 ['Pop and turn','Pop and turn your back to the direction, head first.'],
 ['Keep turning','Keep your eyes over your shoulder and keep going past 180.'],
 ['Spot it','Look for the landing around 270.'],
 ['Land','Land over the bolts, finish with a small pivot if needed.']],
 [['Under-rotate','Pop higher and throw your arms.'],['Lose balance','Knees tucked, arms close.']]);
add('fs-360-shove',[
 ['Feet','Back foot in the heel-side pocket of the tail, toes on the edge, heel off. Front foot loose near the middle.'],
 ['Pop','A bit more pop than a fs shove-it.'],
 ['Push','Push the tail forward and round in front of you, longer and harder than a fs shove.'],
 ['Jump','Jump straight up, shoulders square and still.'],
 ['Wait','Let it spin past half and wait until you see the grip come round again.'],
 ['Land','Back foot meets it first. Land on the bolts.']],
 [['Board drifts away in front','Push round, not out. Keep it under you.'],['Only goes 180','Push longer and jump higher.']]);
add('varial-flip',[
 ['Feet','Back foot in the toe-side pocket like a shove-it, toes hanging slightly off. Front foot like a kickflip but a little further back toward the middle.'],
 ['Pop','A soft, low pop. Not a full ollie.'],
 ['Scoop','Scoop the tail backside like a shove-it. The scoop does most of the work.'],
 ['Flick','Add a small kickflip flick off the nose as the board starts spinning.'],
 ['Jump','Jump straight up, shoulders still, legs apart.'],
 ['Catch','Catch with the back foot on the tail when you see the grip.'],
 ['Land','Land on the bolts and ride away.']],
 [['Too much flip, not enough spin','Scoop more, flick less.'],['Board goes behind you','Jump forward with your roll.'],['Board hits your legs','Jump higher and spread your knees.']]);
add('hardflip',[
 ['Feet','Back foot in the heel-side pocket like a fs shove. Front foot in kickflip spot, toes pointing a bit more toward the nose.'],
 ['Pop','Pop hard, harder than a kickflip.'],
 ['Push','Push the tail forward like a fs shove so the board stands up.'],
 ['Flick','Flick down and forward toward the nose. The board flips up between your legs.'],
 ['Open up','Spread your knees and let it come up through the middle.'],
 ['Catch','Catch with the back foot as the grip comes round.'],
 ['Land','Land on the bolts.']],
 [['Looks like a varial flip','Pop more. The board needs to go vertical.'],['Hits your legs','Jump higher and spread your knees.'],['Board flies forward','Push less with the back foot.']]);
add('varial-heel',[
 ['Feet','Back foot in the heel-side pocket of the tail like a fs shove. Front foot in heelflip spot, toes off the toe edge.'],
 ['Pop','Medium pop.'],
 ['Push','Push the tail forward and round like a fs shove-it.'],
 ['Kick','Heelflip kick forward at the same time.'],
 ['Jump','Jump straight up, shoulders still.'],
 ['Catch and land','Catch with the back foot, land on the bolts.']],
 [['Too much heelflip','Push the tail more, kick less.'],['Board goes in front','Jump forward with it.']]);
add('inward-heel',[
 ['Feet','Back foot on the tail for a backside scoop. Front foot below the front bolts with your toes hanging off, like a heelflip.'],
 ['Pop and scoop','Pop and scoop the tail backside, off the heel side of the tail. Don\'t over-scoop: it only needs a normal shove-it.'],
 ['Flick','As the board starts spinning, flick your heel straight out to the side and back toward the tail, not up or down.'],
 ['Stay over it','Keep the board under you. Spread your knees so it can flip between them.'],
 ['Catch and land','Back foot catches, land on the bolts.']],
 [['It turns into a 360 shove-it','Too much back foot. Scoop softer.'],['Board comes up between your legs','You flicked up or down. Flick straight out to the side.'],['Board ends up in front of you','Jump forward with it.']]);
add('laser',[
 ['Feet','Back foot deep in the heel-side pocket, toes on the edge. Front foot heelflip spot.'],
 ['Pop','Pop hard.'],
 ['Push','Big fs 360 push round in front of you.'],
 ['Kick','Light heel kick with the front foot as it spins.'],
 ['Wait','Shoulders still, knees up high. Wait for it.'],
 ['Catch and land','Back foot catches, land on the bolts.']],
 [['Only goes 180','Push harder and longer with the back foot.'],['Board drifts away','Push round, not out.']]);
add('bs-bigspin',[
 ['Feet','Threeshove feet: back foot deep in the toe-side pocket. Front foot loose near the middle.'],
 ['Wind up','As you crouch, start turning your shoulders backside, so your back begins to turn toward where you\'re rolling. Look over your lead shoulder.'],
 ['Pop and scoop','Threeshove scoop while you turn bs 180 with your body.'],
 ['In the air','The board spins 360 under you while you turn 180. Keep your knees up.'],
 ['Catch','Back foot finds the tail.'],
 ['Land','Land fakie over the bolts.']],
 [['Board under-spins','Scoop harder, the board must go twice as far as you.'],['You turn too far','Only 180 with your body.']]);
add('fs-bigspin',[
 ['Feet','Fs 360 shove feet: back foot heel-side pocket. Front foot loose.'],
 ['Wind up','As you crouch, start turning your shoulders frontside, so your chest begins to open toward where you\'re rolling. That pre-turn carries the spin.'],
 ['Pop and push','Push the board fs 360 while you turn fs 180.'],
 ['In the air','Knees up, let the board catch up.'],
 ['Catch and land','Back foot catches, land fakie.']],
 [['Board ends up sideways','Push longer and jump higher.']]);
add('double-heel',[
 ['Feet','Heelflip feet, front foot a bit further back toward the middle for a longer kick.'],
 ['Pop','Pop higher than a heelflip.'],
 ['Kick','A harder heel kick forward off the nose.'],
 ['Get out of the way','Knees right up.'],
 ['Wait','Count two flips before you look to catch.'],
 ['Catch and land','Catch with the back foot, land on the bolts.']],
 [['Board flies out','Kick up and forward, not out to the side.'],['Only one flip','Pop higher, kick harder.']]);
add('late-flip',[
 ['Feet','Ollie feet, front foot slightly toward the heel edge.'],
 ['Pop','Pop a high, level ollie. This is the most important part.'],
 ['Hold','At the top, keep the back foot lightly on the tail so the board stays with you.'],
 ['Flick late','Flick the board with the side of your front foot while it\'s already in the air.'],
 ['Catch and land','Catch it quickly and land on the bolts.']],
 [['No time to catch','Pop higher.'],['Board drops too early','Keep the back foot on the tail until you flick.']]);

// ---------------- GRINDS AND SLIDES ----------------
// side: bs = obstacle on your heel side as you roll up, fs = on your toe side
// [id, side, lock, balance, out, mistakes]
const G={};
const g=(id,side,lock,bal,out,x)=>{G[id]={side,lock,bal,out,x}};
g('5050','bs','Both trucks land on top of the edge. The board sits along it, wheels just over the edge.','Weight in the middle, knees bent, shoulders lined up with the edge.','Near the end, press the tail a little so the nose lifts, and roll off.',
 [['You slip off the far side','Ollie up, not across. Land on top, not over.'],['You stop dead','More speed. A 50-50 needs more than you think.']]);
g('50','bs','Only the back truck grinds. The nose is up in the air.','Weight over the back foot, front knee bent. Hold it like a manual.','Let the nose drop or pop out at the end.',
 [['Nose drops and catches','Lean back a touch more.'],['Tail scrapes and stops you','You\'re too far back. Find the manual balance first.']]);
g('nosegrind','bs','Only the front truck grinds. The tail is up.','Weight over the front foot, back leg light. Like a nose manual.','Press the nose and pop out, or let the tail drop at the end.',
 [['Tail drops','Lean forward more.'],['Board goes over the edge','Ollie a bit higher and land on top.']]);
g('board','bs','The board lands across the edge with the middle of the deck on it. One foot on each side. You end up facing down the obstacle.','Weight centred over the middle, knees bent, shoulders lined up with the edge.','Turn your shoulders back the way you came and the board follows off the end.',
 [['Slides off the side','Turn the full 90 and land with the edge under the middle.'],['Front truck catches','Ollie higher so the front truck clears.']]);
g('lip','fs','The tail swings over the edge and the middle of the board lands on it. The board crosses the edge, one foot each side.','Centred, knees bent.','Turn back 90 to roll off.',
 [['Tail clips the edge','Lift your back foot higher as you turn.'],['Not turning enough','Wind up your shoulders before the pop.']]);
g('fsnose','fs','The nose lands on top of the edge. The board points into the obstacle at about 90.','Weight over your front foot, back knee bent.','Turn your shoulders back and drop off the end.',
 [['Nose slips off','Lean further over the nose.'],['Too much turn','Only turn 90.']]);
g('bsnose','bs','The nose lands on top of the edge. The board points away from the obstacle at about 90.','Weight over your front foot.','Turn back and roll off.',
 [['Nose slips','Lean forward more.']]);
g('fstail','fs','The tail lands on top of the edge, board at 90.','Weight over your back foot.','Turn back and roll off.',
 [['Tail slips','Lean back more, keep your hips over the tail.']]);
g('bstail','bs','The tail lands on top of the edge, board at 90.','Weight over your back foot. Look over your shoulder.','Turn back and roll off.',
 [['Tail slips','Lean back over the tail.'],['Scared of the blind turn','Start on a curb with low speed.']]);
g('crook','bs','The front truck grinds with the nose pressed down on top of the edge, and the tail angled out toward the side you came from.','Weight over your front foot, pinching the nose down.','Pop off the nose at the end, like a nollie.',
 [['Turns into a nosegrind','Push the nose further over so it pinches.'],['Slips off','Ollie a bit higher, land with the front truck on top.']]);
g('smith','bs','The back truck grinds. The front truck dips down below the edge, on the side you came from.','Weight over your back foot, front knee loose. Arms out.','Lift the front truck up and turn out of it.',
 [['Board flattens into a 5-0','Dip the front truck lower.'],['Hangs up','Go faster.']]);
g('feeble','bs','The back truck grinds. The front truck goes over the edge and hangs down the far side.','Weight over your back foot.','Pull the nose back up over the edge and ride off.',
 [['Slides off the far side','Keep the back truck on top and lean back.']]);
g('fs5050','fs','Both trucks land on top of the edge.','Weight centred, knees bent.','Lift the nose a little and roll off.',
 [['Slips off','Land on top, not across.']]);
g('fs50','fs','Only the back truck grinds, nose up.','Weight over the back foot.','Drop the nose and ride off.',
 [['Nose drops','Lean back.']]);
g('fsnosegrind','fs','Only the front truck grinds, tail up.','Weight over the front foot.','Pop out or drop the tail.',
 [['Tail drops','Lean forward.']]);
g('fsboard','fs','The board lands across the edge, middle of the deck on it. You end up with your back facing down the obstacle.','Weight centred. Look over your front shoulder at the end.','Turn back 90 and roll off.',
 [['Slides off','Turn the full 90.'],['Scared because you can\'t see','Start on a low flat bar or curb.']]);
g('fscrook','fs','The front truck grinds with the nose pressed down on the edge and the tail angled out.','Weight over the front foot.','Pop off the nose at the end.',
 [['Turns into a nosegrind','Push the nose further over.']]);
g('fssmith','fs','The back truck grinds. The front truck dips below the edge on your side.','Weight over the back foot.','Lift the front truck and turn out.',
 [['Flattens','Dip the front truck lower.']]);
g('fsfeeble','fs','The back truck grinds. The front truck goes over the far side.','Weight over the back foot.','Pull the nose back over and ride off.',
 [['Slides off','Lean back.']]);
g('salad','bs','The back truck grinds like a 5-0, but the nose is angled out toward the side you came from.','Weight over your back foot.','Straighten the board and ride off.',
 [['Turns into a 5-0','Turn the nose out more.']]);
g('suski','fs','The back truck grinds like a fs 5-0, but the nose is angled out.','Weight over your back foot.','Straighten the board and ride off.',
 [['Turns into a 5-0','Turn the nose out more.']]);
g('willy','bs','The front truck grinds. The back truck dips below the edge on the side you came from.','Weight over your front foot.','Lift the back truck and ride off.',
 [['Slips','Lean forward more.']]);
g('fsnosefakie','fs','The nose lands on top of the edge. The board points into the obstacle at about 90.','Weight over your front foot.','Shift your weight back and roll away fakie.',
 [['Turns back regular','Keep your shoulders back and let the board roll backwards.']]);
g('overcrook','bs','The front truck grinds with the board angled across the edge, nose hanging over the far side.','Weight over your front foot.','Pop off the nose at the end.',
 [['Slips','Lean over more.']]);
g('hurricane','fs','Turn about 180 onto the edge. The back truck grinds and the nose hangs over the far side.','Weight over your back foot.','Turn back out and ride away.',
 [['Slides off','Lock the back truck.']]);
g('bsblunt','bs','The tail lands flat on top of the edge with the back wheels pressed over it. The board points up.','Weight over your back foot, shoulders forward.','Pop back out by pressing the tail and lifting the nose over.',
 [['Slips','Ollie higher.']]);
g('fsblunt','fs','The tail lands flat on top of the edge with the back wheels pressed over it. The board points up.','Weight over your back foot.','Pop back out by pressing the tail.',
 [['Slips','Ollie higher.']]);
g('bsnoseblunt','bs','The nose lands on top of the edge with the front wheels pressed over it. The board points up.','Weight over your front foot.','Pop back out off the nose.',
 [['Slips','Ollie higher.']]);
g('fsnoseblunt','fs','The nose lands on top of the edge with the front wheels pressed over it.','Weight over your front foot.','Pop back out off the nose.',
 [['Slips','Ollie higher.']]);

// ---- feet for each grind, and fuller locks for the thinner ones ----
const GF={'5050':'Ollie feet. Back foot on the tail, front foot behind the front bolts.','50':'Back foot on the tail, front foot over the front bolts so you can hold the nose up like a manual.',
 nosegrind:'Front foot near the nose, back foot over the back bolts, ready to lift the tail.',board:'Ollie feet. Front foot a bit further forward so it is past the obstacle when the board crosses it.',
 lip:'Ollie feet, back foot ready to lift the tail high.',fsnose:'Front foot near the nose, back foot on the tail.',bsnose:'Front foot near the nose, back foot on the tail.',
 fstail:'Back foot on the tail, front foot over the front bolts.',bstail:'Back foot on the tail, front foot over the front bolts.',crook:'Front foot on the nose, slightly toward the toe edge so you can press it down. Back foot on the tail.',
 smith:'Back foot on the tail, front foot over the front bolts, loose so it can dip.',feeble:'Back foot on the tail, front foot over the front bolts.',fs5050:'Ollie feet.',fs50:'Back foot on the tail, front foot over the front bolts.',
 fsnosegrind:'Front foot near the nose, back foot over the back bolts.',fsboard:'Ollie feet, front foot a bit forward.',fscrook:'Front foot on the nose, toward the heel edge. Back foot on the tail.',
 fssmith:'Back foot on the tail, front foot over the front bolts.',fsfeeble:'Back foot on the tail, front foot over the front bolts.',salad:'Back foot on the tail, front foot over the front bolts, ready to turn the nose out.',
 suski:'Back foot on the tail, front foot over the front bolts.',willy:'Front foot near the nose, back foot over the back bolts, loose so it can dip.',fsnosefakie:'Front foot near the nose, back foot on the tail.',
 overcrook:'Front foot on the nose, back foot on the tail.',hurricane:'Ollie feet, back foot ready to turn.',bsblunt:'Back foot on the tail, front foot over the front bolts.',fsblunt:'Back foot on the tail, front foot over the front bolts.',
 bsnoseblunt:'Front foot on the nose, back foot over the back bolts.',fsnoseblunt:'Front foot on the nose, back foot over the back bolts.'};
for(const k in GF)if(G[k])G[k].feet=GF[k];
Object.assign(G.fstail,{lock:'Turn frontside about 90 and set the tail on top of the edge. The board points away from the obstacle, your chest faces it.',bal:'Weight over the back foot, front leg relaxed and the nose hovering. Look down the obstacle.',out:'Turn your shoulders back and let the board come off the end.'});
Object.assign(G.bstail,{lock:'Turn backside about 90 and set the tail on top of the edge. Your back faces the obstacle.',bal:'Weight over the back foot. Look over your shoulder down the obstacle.',out:'Turn back the way you came and roll off the end.'});
Object.assign(G.bsnose,{lock:'Turn backside about 90 and set the nose on top of the edge. The board points away from the obstacle.',bal:'Weight over the front foot, back leg light. Look along the obstacle.',out:'Turn your shoulders back and drop off the end, or turn out early.'});
Object.assign(G.fs5050,{lock:'Both trucks land on top of the edge, board along it.',bal:'Weight centred, knees bent, toes over the edge. Look at the end.',out:'At the end, press the tail a little so the nose lifts, and roll off.'});
Object.assign(G.fs50,{lock:'Only the back truck grinds, nose up.',bal:'Weight over the back foot, hold the nose up like a manual. Look at the end.',out:'Let the nose drop at the end, or pop out.'});
Object.assign(G.fsnosegrind,{lock:'Only the front truck grinds, tail up.',bal:'Weight over the front foot, hold the tail up like a nose manual.',out:'Press the nose and pop out at the end.'});
Object.assign(G.fssmith,{lock:'The back truck grinds. The front truck dips down below the edge on your side. The board twists a little.',bal:'Weight over the back foot. Arms out, front knee loose.',out:'Lift the front truck back up and turn out of it.'});
Object.assign(G.fsfeeble,{lock:'The back truck grinds. The front truck goes over the edge and hangs down the far side.',bal:'Weight over the back foot.',out:'Pull the nose back over the edge and roll away.'});
Object.assign(G.fscrook,{lock:'The front truck grinds with the nose pressed down on top of the edge and the tail angled out.',bal:'Weight over the front foot, pinch the nose down.',out:'Pop off the nose at the end, like a nollie.'});

// ---------------- MANUALS, OLD SCHOOL, TRANSITION, FREESTYLE ----------------
const O={};const o=(id,st,x)=>{O[id]={s:st,x}};
o('manual',[['Feet','Back foot on the tail, front foot just behind the front bolts.'],['Lift','Roll at a walking pace and shift your weight back until the nose lifts a few inches.'],['Balance','Hold it with your hips, not your arms. Small moves of your front foot keep it level.'],['Set down','Put the nose down gently and ride away.']],[['Tail scrapes','You leaned too far back. Find the point just before the tail touches.'],['Short manuals','Look ahead, not at the board.']]);
o('nose-manual',[['Feet','Front foot on the nose, back foot just behind the back bolts.'],['Lift','Shift your weight forward until the tail lifts.'],['Balance','Hold it with your hips. Keep the back leg light.'],['Set down','Drop the tail and roll away.']],[['Nose scrapes','Too far forward. Ease off.'],['Falls back down','Lean further over the nose.']]);
o('nocomply',[['Feet','Back foot on the tail, front foot near the heel side of the middle.'],['Step off','Step your front foot off on the heel side and plant it on the ground.'],['Pop','At the same time pop the tail so the board jumps up next to you.'],['Jump back on','Jump off your planted foot and land with both feet over the bolts.']],[['Board goes too far','Pop softer.']]);
o('nocomply180',[['Feet','No-comply feet.'],['Step off','Plant your front foot heel side.'],['Pop and turn','Pop the tail and swing it 180 frontside round your planted foot.'],['Jump back on','Jump back on and roll away fakie.']],[['Board stops at 90','Swing the tail harder with your back foot.']]);
o('boneless',[['Feet','Back foot on the tail, front foot near the heel side.'],['Grab','Reach down with your front hand and grab the board.'],['Plant','Plant your front foot on the ground.'],['Jump','Jump off the planted foot and lift the board with you.'],['Land','Put the board back under you and land.']],[['Board flips','Grab the toe edge firmly.']]);
o('wallie',[['Approach','Roll at a wall, bench or bank at an angle, not too fast.'],['Hit it','Let your front wheels hit the wall and roll up.'],['Pop','As the back wheels hit, pop off the obstacle.'],['Land','Land on the bolts with bent knees.']],[['Board kicks out','Hit the wall with more speed and a straighter board.']]);
o('bonk',[['Approach','Roll at a pole or object at medium speed.'],['Ollie','Ollie and hit it with your front or back truck.'],['Land','Land and ride away.']],[['Board stops','Ollie higher so you only tap it.']]);
o('polejam',[['Approach','Roll at the jam with medium speed.'],['Ollie','Small ollie as your front wheels hit the pole.'],['Ride up','Let the board roll up the pole.'],['Land','Land on the bolts.']],[['Board kicks out','Hit it straight on.']]);
o('slappy',[['Approach','Roll alongside the curb, close to it, with speed.'],['Lean','Lean toward the curb without popping.'],['Slap','Let your trucks slap up onto the edge and grind.'],['Exit','Lean away at the end and ride off.']],[['Wheels bounce off','Lean more and go faster.']]);
o('dropin',[['Set up','Tail on the coping with the back truck hooked behind it. Back foot on the tail, pressing down.'],['Front foot','Place your front foot over the front bolts, still keeping weight on the back foot.'],['Commit','Push your front foot down hard and lean your whole body forward, chest over the nose, like you\'re leaning down the ramp.'],['Ride','Stay forward and low as you roll down. Knees bent.'],['Roll away','Stand up a bit at the bottom and ride across.']],[['Board shoots out in front','You leaned back. Lean forward, it feels wrong but it\'s right.'],['Hesitating','Practise on a small ramp, or have a friend hold your hand.']]);
o('rock',[['Approach','Ride up straight with just enough speed to reach the coping. Too fast is scarier.'],['Hang','Lift the nose over the coping and set the middle of the board on it, front truck hanging over the deck.'],['Turn back','Lift the nose back over the coping.'],['Roll away','Roll back down fakie.']],[['Front truck hangs up','Lift the nose clean over.']]);
o('axle',[['Approach','Ride up with enough speed to reach the coping.'],['Lock','Put both trucks on the coping.'],['Balance','Weight centred.'],['Roll in','Push back down and roll away.']],[['Slip back','Go faster.']]);
o('tailstall',[['Approach','Ride up fakie or turn up to the coping.'],['Stall','Put your tail on the coping.'],['Balance','Weight over your back foot.'],['Roll in','Lean forward and roll in.']],[['Slip','Lock the tail on.']]);
o('fsrock',[['Approach','Ride up with medium speed.'],['Rock','Turn fs and rock the middle of the board over the coping.'],['Turn back','Turn back fs.'],['Roll away','Roll back down forwards.']],[['Hangs up','Lift the nose clean over.']]);
o('rocknroll',[['Approach','Ride up with medium speed.'],['Rock','Rock the board on the coping.'],['Turn','Turn bs 180 on the coping.'],['Roll away','Roll back down forwards.']],[['Under-turn','Look over your shoulder.']]);
o('fsdisaster',[['Approach','Ride up with speed.'],['Turn','Ollie fs 180 above the coping.'],['Land','Land with the middle of the board on the coping.'],['Roll in','Lift the front wheels over and roll in.']],[['Hang up','Lift the nose clean over.']]);
o('bsdisaster',[['Approach','Ride up with speed.'],['Turn','Ollie bs 180 above the coping.'],['Land','Land with the middle of the board on the coping.'],['Roll in','Roll back in.']],[['Hang up','Lift the nose clean over.']]);
o('wallride',[['Approach','Ride at the wall at a shallow angle.'],['Ollie','Ollie and turn onto the wall.'],['Ride','Let your wheels roll along the wall.'],['Land','Turn back off and land.']],[['Bounce off','Go faster and hit it flatter.']]);
o('casper',[['Feet','Back foot on the tail, front foot under the board.'],['Flip','Flip the board half over.'],['Balance','Balance with your back foot on the tail.'],['Return','Flip it back.']],[['Fall off','Hold on to something first.']]);
o('railstand',[['Feet','Stand on the board.'],['Flip','Flip the board on its side.'],['Balance','Stand on the edge.'],['Return','Flip back.']],[['Fall off','Learn standing still.']]);
o('primo',[['Feet','Rail stand position.'],['Roll','Roll forward.'],['Slide','Slide on the board edge.'],['Return','Flip back.']],[['Fall off','Learn standing still.']]);
o('pogo',[['Feet','Stand on the board vertically.'],['Bounce','Bounce on the tail.'],['Balance','Keep your weight centred.'],['Return','Drop back down.']],[['Fall off','Hold on to something.']]);
o('walkdog',[['Feet','Stand on the board.'],['Step','Step around the board as it turns.'],['Turn','Turn 180.'],['Return','Step back on.']],[['Board stops','Step lighter.']]);
o('pivot360',[['Feet','Back foot on the tail.'],['Turn','Pivot on the back wheels.'],['Keep going','Keep turning 360.'],['Return','Roll away.']],[['Stops at 180','Swing harder.']]);
o('shove-manual',[['Feet','Shove-it feet.'],['Shove','Pop a small shove-it.'],['Land in manual','Land with your weight back.'],['Hold','Hold the manual.'],['Set down','Put the nose down.']],[['Tail scrapes','Land with more weight centred.']]);
o('heel-manual',[['Feet','Heelflip feet.'],['Heelflip','Pop a small heelflip.'],['Land in manual','Land with your weight back.'],['Hold','Hold the manual.'],['Set down','Put the nose down.']],[['Tail scrapes','Land more centred.']]);
o('kick-manual',[['Feet','Kickflip feet.'],['Kickflip','Pop a small kickflip.'],['Land in manual','Land with your weight back.'],['Hold','Hold the manual.'],['Set down','Put the nose down.']],[['Tail scrapes','Land more centred.']]);
o('manual-shove',[['Feet','Manual feet.'],['Manual','Hold a manual.'],['Shove out','Pop a shove-it out of it.'],['Land','Land and roll away.']],[['No pop','Press the tail before you pop.']]);
o('shove-nose-manual',[['Feet','Shove-it feet, front foot further forward.'],['Shove','Pop a small shove-it.'],['Land in nose manual','Land with weight forward.'],['Hold','Hold it.'],['Set down','Drop the tail.']],[['Tail drops','Lean further forward.']]);
o('nose-manual-shove',[['Feet','Nose manual feet.'],['Nose manual','Hold a nose manual.'],['Shove out','Pop a nollie shove-it out of it.'],['Land','Land and roll away.']],[['No pop','Press the nose before you pop.']]);
o('fakie-manual',[['Feet','Manual feet, rolling fakie.'],['Lift','Shift your weight onto the tail as you roll backwards.'],['Balance','Hold it with your hips.'],['Set down','Put the nose down.']],[['Tail scrapes','Ease off.']]);
o('fakie-nose-manual',[['Feet','Nose manual feet, rolling fakie.'],['Lift','Shift your weight onto the nose as you roll backwards.'],['Balance','Hold it.'],['Set down','Put the tail down.']],[['Nose scrapes','Ease off.']]);
o('revert',[['Feet','Normal stance.'],['Turn','Turn your shoulders bs.'],['Slide','Let the wheels slide 180.'],['Roll away','Roll away fakie.']],[['Stops','Go faster.']]);
o('fs-revert',[['Feet','Normal stance.'],['Turn','Turn your shoulders fs.'],['Slide','Let the wheels slide 180.'],['Roll away','Roll away fakie.']],[['Stops','Go faster.']]);
o('powerslide',[['Feet','Normal stance.'],['Turn','Turn your shoulders and push the board sideways.'],['Slide','Let the wheels slide.'],['Straighten','Turn back straight.']],[['Board grips','Push harder.']]);
o('fastplant',[['Feet','Back foot on the tail.'],['Plant','Plant your back foot on the ground.'],['Pop','Pop the board up with your front foot.'],['Land','Jump back on.']],[['Board flies','Pop softer.']]);
o('nocomply-shove',[['Feet','No-comply feet.'],['Step off','Plant your front foot.'],['Shove','Pop and shove the tail.'],['Land','Jump back on.']],[['Board stops','Shove harder.']]);
o('bs-air',[['Approach','Ride up the ramp with speed.'],['Ollie','Ollie off the lip.'],['Grab','Grab the board between your feet with your front hand as you turn backside.'],['Turn','Keep turning your shoulders until you face back down the ramp.'],['Land','Let go, put the board under you, land on the transition, not the flat.']],[['No air','More speed and pump on the way up.'],['Landing on the coping','Turn more so you land in.']]);
o('fs-air',[['Approach','Ride up with speed.'],['Ollie','Ollie off the lip.'],['Grab','Grab the toe edge between your feet with your back hand.'],['Turn','Turn frontside, chest leading, until you face down the ramp.'],['Land','Let go and land on the transition.']],[['No air','More speed.']]);
o('indy',[['Approach','Ride up with speed.'],['Ollie','Ollie off the lip.'],['Grab','Grab the toe edge between your feet with your back hand.'],['Land','Land back in.']],[['No air','More speed.']]);
o('melon',[['Approach','Ride up with speed.'],['Ollie','Ollie off the lip.'],['Grab','Grab the heel edge between your feet with your front hand.'],['Land','Land back in.']],[['No air','More speed.']]);
o('stalefish',[['Approach','Ride up with speed.'],['Ollie','Ollie off the lip.'],['Grab','Grab the heel edge behind your back leg with your back hand.'],['Land','Land back in.']],[['No air','More speed.']]);
o('lien',[['Approach','Ride up with speed.'],['Ollie','Ollie off the lip.'],['Grab','Grab the heel edge near the nose with your front hand, usually on a fs air.'],['Land','Let go and land on the transition.']],[['No air','More speed.']]);
o('nosestall',[['Approach','Ride up with speed.'],['Stall','Put the nose on the coping.'],['Balance','Weight forward.'],['Roll in','Roll back in fakie.']],[['Slip','Lock the nose on.']]);
o('pivot',[['Approach','Ride up.'],['Pivot','Pivot on the back truck at the coping.'],['Turn','Turn 180.'],['Roll in','Roll back in fakie.']],[['Hang up','Lift more.']]);
o('blunt',[['Approach','Ride up straight with more speed than a tail stall.'],['Stall','Push the back wheels up over the coping so the tail rests on the deck and the board points up.'],['Balance','Weight over the tail, front leg bent.'],['Roll in','Press the tail, lift the board back over and roll in fakie.']],[['Slip','Lock it on.']]);
o('handplant',[['Approach','Ride up with good speed.'],['Plant','Plant your back hand on the coping as you reach the top.'],['Grab','Grab the board with your front hand and lift it over your head as you go upside down.'],['Turn','Turn backside on your planted arm.'],['Roll in','Put the board back under you and roll in.']],[['Fall','Practise on a smaller ramp.']]);
o('tailgrab',[['Approach','Ride up with speed.'],['Ollie','Ollie off the lip.'],['Grab','Grab the tail.'],['Land','Land back in.']],[['No air','More speed.']]);
o('feeblestall',[['Approach','Ride up with speed.'],['Stall','Back truck on the coping, front truck over it.'],['Balance','Weight over the back truck.'],['Roll in','Roll back in.']],[['Slip','Lock it on.']]);
o('sweeper',[['Approach','Ride up with speed.'],['Plant','Plant your front foot on the coping.'],['Sweep','Sweep the board round.'],['Roll in','Roll back in.']],[['Fall','Practise slower.']]);

// ---- deeper lessons for manuals, old school and transition ----
const M2=(id,name)=>o(id,[['Feet',`${name} feet: set them the same as you would for the flip on its own, maybe a touch further back.`],['Pop small',`Pop a small, low ${name.toLowerCase()}. Height doesn\'t matter here, control does.`],['Catch','Catch it with your back foot first and keep your weight back.'],['Into the manual','As you land, let the nose rise a little and hold your hips over the back truck.'],['Hold','Look ahead, balance with your hips, arms loose.'],['Set down','Put the nose down gently and roll away.']],[['Tail scrapes on landing','You leaned back too much. Land centred, then shift back.'],['Nose slaps down','Land with more weight on the back foot.'],['Manual is wobbly','Practise plain manuals until you hold them for 3 seconds.']]);
M2('shove-manual','Shove-it');M2('heel-manual','Heelflip');M2('kick-manual','Kickflip');
o('nose-manual',[['Feet','Front foot on the nose, ball of the foot near the edge of the kick. Back foot just behind the back bolts.'],['Speed','Roll at a walking pace to start.'],['Lift','Shift your hips forward until the tail lifts a few inches.'],['Balance','Hold it with your hips. The back leg stays light, almost floating.'],['Look','Look ahead, not at the nose.'],['Set down','Drop the tail gently and roll away.']],[['Nose scrapes','Too far forward. Ease off.'],['Tail falls back down','Shift your hips further over the nose.']]);
o('nocomply',[['Feet','Back foot on the tail, toes near the middle. Front foot near the heel edge of the middle, ready to step off.'],['Step off','Step your front foot off the heel side and plant it on the ground next to the board.'],['Pop','As your foot plants, pop the tail. The board jumps up beside your planted leg.'],['Guide it','Your back foot stays on the tail and guides the board up.'],['Jump back on','Push off your planted foot and land with both feet over the bolts.']],[['Board goes too far','Pop softer.'],['Can\'t get back on','Plant closer to the board.']]);
o('nocomply180',[['Feet','No-comply feet.'],['Step off','Plant your front foot on the heel side.'],['Pop and swing','Pop the tail and swing it frontside 180 around your planted leg with your back foot.'],['Jump back on','Push off your planted foot and land on the board.'],['Roll away','You ride away fakie.']],[['Board stops at 90','Swing the tail harder.'],['Board lands far away','Keep your back foot on it the whole time.']]);
o('boneless',[['Feet','Back foot on the tail, front foot near the heel side.'],['Grab','Bend down and grab the toe edge between your feet with your front hand.'],['Plant','Step your front foot off and plant it next to the board.'],['Jump','Jump off your planted foot, pulling the board up with your hand and back foot.'],['Land','Put your front foot back on and land on the bolts.']],[['Board flips','Grab firmer.'],['No height','Jump harder off the planted foot.']]);
o('wallie',[['Approach','Roll at a bench, wall or bank at a slight angle with medium speed.'],['Front wheels','Let your front wheels hit the obstacle and roll up it.'],['Pop','As the back wheels hit, pop off the obstacle like an ollie.'],['In the air','Pull your knees up and level the board.'],['Land','Land over the bolts with bent knees.']],[['Board kicks out','Hit the obstacle straighter and with more speed.'],['Front wheels stick','Lift the nose a little as you hit.']]);
o('bonk',[['Approach','Roll at the pole or object with medium speed.'],['Ollie','Small ollie as you reach it.'],['Bonk','Tap it with your front truck, or back truck for a tail bonk.'],['Land','Land on the bolts and roll away.']],[['Board stops dead','Ollie higher so you only tap it.']]);
o('polejam',[['Approach','Roll straight at the jam with medium speed.'],['Pop','A small ollie just as your front wheels hit the pole.'],['Ride up','Let the board roll up the pole.'],['In the air','Knees up, board level.'],['Land','Land over the bolts and roll away.']],[['Board kicks out','Hit it straight on, not at an angle.'],['Front wheels stick','Ollie a bit earlier.']]);
o('slappy',[['Approach','Roll alongside the curb, close to it, with good speed.'],['Lean','Lean toward the curb without popping.'],['Slap','Let your trucks slap up onto the edge and grind.'],['Balance','Weight centred, knees bent.'],['Exit','Lean away at the end and ride off.']],[['Wheels bounce off','Lean more and go faster.'],['Hang up','Wax the curb.']]);
o('axle',[['Approach','Ride up the ramp straight with enough speed to reach the coping.'],['Lock','Put both trucks on the coping, back truck first.'],['Balance','Weight centred over both trucks, knees bent.'],['Roll in','Lean forward and push back down, rolling in forwards.']],[['Slip back down','Go faster.'],['Back truck hangs up','Lift the front wheels over before you roll in.']]);
o('tailstall',[['Approach','Ride up the ramp with enough speed to reach the coping.'],['Stall','Turn and set your tail on the coping.'],['Balance','Weight over your back foot, front foot light.'],['Roll in','Lean forward and roll back in.']],[['Slip back','Lock the tail on.'],['Scared to roll in','Practise drop-ins first.']]);
o('fsrock',[['Approach','Ride up the ramp with medium speed.'],['Rock','Lift the nose over the coping and set the middle of the board on it.'],['Turn','Turn frontside back toward the ramp.'],['Roll away','Roll back down forwards.']],[['Hang up','Lift the nose clean over.']]);
o('rocknroll',[['Approach','Ride up with medium speed.'],['Rock','Set the middle of the board on the coping, nose over the deck.'],['Turn','Turn bs 180 on the coping.'],['Roll away','Roll back down forwards.']],[['Under-turn','Look over your shoulder.']]);
o('fsdisaster',[['Approach','Ride up with speed.'],['Turn','Ollie fs 180 above the coping.'],['Land','Land with the middle of the board on the coping.'],['Roll in','Lift the front wheels over and roll in.']],[['Hang up','Lift the nose clean over.']]);
o('bsdisaster',[['Approach','Ride up with speed, slightly angled.'],['Turn','Ollie bs 180 above the coping, looking over your shoulder.'],['Land','Land with the middle of the board on the coping, front wheels on the deck side.'],['Roll in','Lift the front wheels over and roll back in.']],[['Hang up','Lift the nose clean over.'],['Under-turn','Look further round.']]);
o('wallride',[['Approach','Ride at the wall at a shallow angle, with speed.'],['Ollie','Ollie up and turn onto the wall.'],['Ride','Let your wheels roll along the wall, body leaning toward the wall.'],['Land','Turn back off the wall and land.']],[['Bounce off','Go faster and hit it flatter.']]);
o('manual-shove',[['Feet','Manual feet.'],['Manual','Roll into a manual, weight over the back truck.'],['Press','Press the tail a little lower.'],['Shove out','Pop a shove-it out of the manual.'],['Land','Catch it and roll away.']],[['No pop','Press the tail before you pop.']]);
o('shove-nose-manual',[['Feet','Shove-it feet with the front foot further forward.'],['Shove','Pop a small shove-it.'],['Land in nose manual','Land with weight forward.'],['Hold','Hold it with your hips.'],['Set down','Drop the tail.']],[['Tail drops','Lean further forward.']]);
o('nose-manual-shove',[['Feet','Nose manual feet.'],['Nose manual','Roll into a nose manual, weight over the front truck.'],['Press','Press the nose a little lower.'],['Shove out','Pop a nollie shove-it out of it.'],['Land','Catch it and roll away.']],[['No pop','Press the nose before you pop.']]);
o('fakie-manual',[['Feet','Manual feet, rolling fakie.'],['Lift','Shift your weight onto the tail as you roll backwards.'],['Balance','Hold it with your hips.'],['Set down','Put the nose down.']],[['Tail scrapes','Ease off.']]);
o('fakie-nose-manual',[['Feet','Nose manual feet, rolling fakie.'],['Lift','Shift your weight onto the nose as you roll backwards.'],['Balance','Hold it.'],['Set down','Put the tail down.']],[['Nose scrapes','Ease off.']]);
o('revert',[['Speed','Roll at medium speed.'],['Weight','Shift your weight slightly over your front foot.'],['Turn','Turn your shoulders backside.'],['Slide','Let the back wheels slide round 180.'],['Roll away','Roll away fakie.']],[['Stops dead','Go faster.'],['Back wheels grip','Lighter weight on the back foot.']]);
o('fs-revert',[['Speed','Roll at medium speed.'],['Weight','Shift your weight slightly over your front foot.'],['Turn','Turn your shoulders frontside.'],['Slide','Let the back wheels slide round 180.'],['Roll away','Roll away fakie.']],[['Stops dead','Go faster.']]);
o('powerslide',[['Speed','Roll at medium speed.'],['Weight','Shift your weight slightly back.'],['Turn','Turn your shoulders and push the board sideways with your back foot.'],['Slide','Let the wheels slide.'],['Straighten','Turn back straight and ride away.']],[['Board grips','Push harder.']]);
o('fastplant',[['Feet','Back foot on the tail, front foot near the middle.'],['Plant','Step your back foot off and plant it on the ground behind the board.'],['Pop','Pop the board up with your front foot.'],['Jump','Jump off your planted foot.'],['Land','Land on the board and roll away.']],[['Board flies away','Pop softer.']]);
o('nocomply-shove',[['Feet','No-comply feet.'],['Step off','Plant your front foot heel side.'],['Shove','Pop and shove the tail round with your back foot.'],['Jump back on','Push off your planted foot.'],['Land','Land on the board.']],[['Board stops','Shove harder.']]);
o('indy',[['Approach','Ride up the ramp with speed.'],['Ollie','Ollie off the lip as you reach the top.'],['Grab','Grab the toe edge between your feet with your back hand.'],['Turn','Turn frontside, chest leading.'],['Land','Let go and land on the transition.']],[['No air','More speed.']]);
o('melon',[['Approach','Ride up the ramp with speed.'],['Ollie','Ollie off the lip.'],['Grab','Grab the heel edge between your feet with your front hand.'],['Turn','Turn backside.'],['Land','Let go and land on the transition.']],[['No air','More speed.']]);
o('stalefish',[['Approach','Ride up the ramp with speed.'],['Ollie','Ollie off the lip.'],['Grab','Reach behind your back leg and grab the heel edge with your back hand.'],['Turn','Turn backside.'],['Land','Let go and land on the transition.']],[['No air','More speed.']]);
o('tailgrab',[['Approach','Ride up the ramp with speed.'],['Ollie','Ollie off the lip.'],['Grab','Grab the tail with your back hand.'],['Turn','Turn back toward the ramp.'],['Land','Let go and land on the transition.']],[['No air','More speed.']]);
o('nosestall',[['Approach','Ride up the ramp straight with enough speed to reach the coping.'],['Stall','Lift the back wheels and set the nose on the coping.'],['Balance','Weight forward over the nose.'],['Roll in','Push off and roll back in fakie.']],[['Slip back','Lock the nose on.']]);
o('pivot',[['Approach','Ride up the ramp with medium speed.'],['Pivot','Pivot on the back truck at the coping.'],['Turn','Turn 180.'],['Roll in','Roll back in fakie.']],[['Hang up','Lift more.']]);
o('feeblestall',[['Approach','Ride up with speed.'],['Stall','Back truck on the coping, front truck over it.'],['Balance','Weight over the back truck.'],['Roll in','Roll back in.']],[['Slip','Lock it on.']]);
o('sweeper',[['Approach','Ride up with speed.'],['Plant','Plant your front foot on the coping.'],['Sweep','Sweep the board round with your back foot.'],['Roll in','Roll back in.']],[['Fall','Practise slower.']]);

root.SkateLessons={T,G,O};
})(typeof window!=='undefined'?window:globalThis);

// ---------------- put a full lesson together for any trick key ----------------
(function(root){
const L=root.SkateLessons,M=()=>root.SkateModel;
const STANCE={
 nollie:['Nollie stance','Your front foot moves onto the nose and does the pop. Your back foot moves up to about the back bolts and does the job your front foot normally does. Every step below works with your feet swapped like that.'],
 fakie:['Rolling fakie','You roll backwards in your normal stance. Pop the tail the same way, but keep a little more weight over the tail, because it\'s now the leading end.'],
 switch:['Switch stance','Your other foot forward, rolling forwards. Every step below is the same, mirrored. It will feel like learning again: do it standing on grass first, then rolling slowly.']};
const STFIX={nollie:['Nollie pop is weak','Pop from the ball of the front foot and keep your weight centred, not on the nose.'],
 fakie:['Board shoots out in front','Lean slightly toward the tail, the way you\'re rolling.'],switch:['Feels impossible','Do 20 switch ollies first every session until the pop feels normal.']};
const AIRPL={
 drop:{a:['Approach','Ride straight at the edge.'],p:'Pop right before your front wheels reach the edge.',l:['Land the drop','Keep the board level at the top, look at where you\'ll land, and bend your knees just before you touch down.'],x:['Nose dives on landing','Pop a bit later and keep the board level.']},
 stairs:{a:['Approach','Ride straight at the top step.'],p:'Pop right before your front wheels reach the top step.',l:['Land past the stairs','Keep the board level at the top, look at where you\'ll land past the bottom step, and bend your knees just before you touch down.'],x:['Clipping the last step','More speed, and pop at the lip, not early.']},
 qp:{a:['Approach','Ride up the bank or ramp at a slight angle with steady speed.'],p:'Pop near the top while you still have speed going up.',l:['Land back down','Land on the slope facing down it, weight forward, and roll away.'],x:['Landing too far back','Lean forward, down the slope.']}};
const GPL={
 curb:['Low and forgiving. Roll about a foot away at a slight angle, walking to jogging speed.','A small ollie, just higher than the curb.'],
 ledge:['Roll up at a shallow angle, about a foot away. A bit more speed than a curb so you reach the end.','Ollie just higher than the ledge, timed so you land on top, not before it.'],
 bar:['Ride at it at a slight angle, a bit further out than a ledge. You have to clear the bar, not just get up onto it.','Ollie above the bar and come down onto it.'],
 hand:['Ride straight down the path next to the rail with steady speed. Line up from the top so the rail is right beside you.','Pop at the top step, high enough to clear the rail, and come down onto it.'],
 coping:['Ride up the transition at an angle toward the coping, with enough speed to reach it.','At the lip, lift the board onto the coping instead of popping out.']};
const SIDE={bs:'The obstacle is on your heel side as you roll up, behind you.',fs:'The obstacle is on your toe side as you roll up, in front of you.'};
function lesson(key){const p=key.split('|');const out={stages:[],fix:[],check:''};
 if(p[0]==='a'){const[,st,b,pl]=p;const t=L.T[b];if(!t)return null;
  if(st!=='reg')out.stages.push(STANCE[st]);
  const P=(pl==='stairs'||pl==='drop')?AIRPL[pl]:null;if(P)out.stages.push(P.a);
  for(const s of t.s){if(P&&/^(Pop|Pop and|Scoop|Push)/.test(s[0])&&!out._p){out.stages.push([s[0],s[1]+' '+P.p]);out._p=1}else out.stages.push(s)}
  if(P)out.stages.push(P.l);
  out.fix=[...t.x];if(st!=='reg')out.fix.push(STFIX[st]);if(P)out.fix.push(P.x);
  const ride=M().rideAway(key);{const rw=ride==='regular'?'regular':ride;out.stages=out.stages.map(([a,b])=>/stance|Rolling fakie/i.test(a)?[a,b]:[a,b.replace(/\b(roll away|land|You land|You roll away|Land) (switch|fakie)\b/g,(m,x)=>x+' '+rw)])}out.check=`You land it and roll away ${ride==='regular'?'clean':ride}, both feet on the bolts, three tries in a row.`;delete out._p;return out}
 if(p[0]==='g'||p[0]==='c'){const id=p[1],pl=p[2];const g=L.G[id];if(!g)return null;const P=GPL[pl]||GPL.ledge;
  out.stages.push(['Read it',SIDE[g.side]]);if(g.feet)out.stages.push(['Feet',g.feet]);
  if(['5050','fs5050','50','fs50','nosegrind','fsnosegrind'].includes(id)&&(pl==='curb'||pl==='ledge'||!pl))out.stages.push(['Approach','Roll nearly parallel to the edge with only a slight angle, fairly slow at first. A steep angle makes you ollie and then have to turn.'],['Pop','Pop straight up first. Wait until the board is under you, then push it onto the edge. Don\'t turn before you pop.']);
  out.stages.push(['Lock in',g.lock]);if(g.bal)out.stages.push(['Balance',g.bal]);
  if(p[0]==='c'){const o=M().airBy[p[3]];out.stages.push(['Pop out',`As your back truck gets near the end, pop off the tail and do the ${o[1].toLowerCase()} as you leave. It\'s the same as doing it off a small curb.`],['Land','Land past the end with your knees bent and ride away.'])}
  else if(g.out)out.stages.push(['Out',g.out]);
  out.fix=[...g.x];if(pl==='curb'||pl==='ledge')out.fix.push(['Sticks and stops','Wax the edge, or go a bit faster.']);if(pl==='hand')out.fix.push(['Scared to commit','Bail to the side away from the rail. Practise the same grind on a flat bar first.']);
  out.check='You lock in, ride it to the end and roll away without stepping off, three tries in a row.';return out}
 if(p[0]==='o'){const o=L.O[p[1]];if(!o)return null;out.stages=[...o.s];out.fix=[...o.x];out.check='You do it and ride away clean, three tries in a row.';return out}
 return null}

// ---------- Sourced rewrites (Braille, skatedeluxe, MasterClass, Surfertoday, Sidewalk, Wikipedia) ----------
const AS=(id,o)=>{if(L.G[id])Object.assign(L.G[id],o)};
AS('5050',{feet:'Ollie feet. Both feet end up over the bolts during the grind.',lock:'Land both trucks on the edge with the wheels locked against it, so the wheels hold the board on. Don\'t land too far over toward the far side of the trucks.',bal:'Low stance, weight slightly forward. Stay centred.',out:'At the end, press the tail lightly so the nose lifts, slide off and roll away.',
 x:[['Board gets knocked out','You landed too far onto the far side of the trucks. Land on top with the wheels against the edge.'],['Board slides around','Lock the wheels against the edge.'],['Sticks','Wax the edge.']]});
AS('fs5050',{feet:'Ollie feet. Both feet over the bolts during the grind.',lock:'Land both trucks on the edge with the wheels locked against it.',bal:'Low stance, weight slightly forward. Look at the end.',out:'At the end, press the tail lightly so the nose lifts and roll off.',x:[['Board gets knocked out','Land on top, not over the far side.'],['Sticks','Wax the edge.']]});
AS('50',{lock:'Only the back truck grinds. Lift the nose and let the back truck land on the edge.',bal:'Weight over your back foot, but not so far back that you fall. Find the balance like a manual.',out:'Shift your weight forward, let the nose come down or pop out at the end.',x:[['Tail drags','Too far back. Weight just enough over the back truck.'],['Nose drops and catches','Lean back a touch more.']]});
AS('fs50',{lock:'Lift the nose and let the back truck land on the edge. On coping, use your heel to set the back truck down.',bal:'Weight over the back foot. On coping, keep pressure on your back heel to stay balanced.',out:'Shift your weight onto the front foot and come off at the end.',x:[['Back truck misses','Aim the back truck at a spot before you lift the nose.'],['Not enough speed','You need enough speed for the back truck to clear the lip and reach the end.']]});
AS('nosegrind',{feet:'Ollie feet. Your back foot steadies you during the grind.',lock:'Aim the front truck onto the edge. Keep the nose and the back truck off the obstacle.',bal:'Land smoothly and shift your weight onto the front truck.',out:'Near the end, push the nose slightly forward to lift the back truck so the tail doesn\'t drag. Land on the bolts.',x:[['Nose or tail touches','Weight more exactly over the front truck.'],['Hard to control','Go a bit slower. Nosegrinds are easier to come out of slower.']]});
AS('fsnosegrind',{feet:'Ollie feet. Your back foot steadies you.',lock:'Aim the front truck onto the edge. Frontside is easier to aim. Keep the nose and back truck off.',bal:'Shift your weight onto the front truck.',out:'Push the nose slightly forward near the end so the tail clears, land on the bolts.',x:[['Nose or tail touches','Weight more exactly over the front truck.'],['Hard to control','Go a bit slower.']]});
AS('board',{side:'bs',feet:'Ollie feet. Land with them on or near the bolts.',lock:'Wind your shoulders up slightly, then ollie frontside about 90 so the front wheels clear and the rail sits under the middle of the board. You end up facing down the obstacle.',bal:'Stay over the board the whole time and lean slightly forward.',out:'Near the end, turn the board 90 back with your hips and legs and roll away. Or keep turning the same way and roll away fakie.',x:[['Slip out','You leaned back. Lean slightly forward.'],['Faceplant','Too far forward. Stay centred over the rail.']]});
AS('fsboard',{side:'fs',feet:'Feet on top of the bolts.',lock:'Approach almost parallel with the obstacle in front of you. Pop and turn 90 so the middle of the board lands on it. You slide facing back the way you came, looking over your front shoulder.',bal:'Centre your weight right on top of the obstacle. Stay low.',out:'Turn your shoulders back to how you approached, the board follows 90 back. Bend your knees and roll away.',x:[['Board blocks on the edge','You ollied too high. Just high enough to clear it.'],['Fall backward or slip forward','Keep your weight centred on top.']]});
AS('lip',{lock:'Ollie frontside just before the edge, moving your front foot toward the nose. Turn so the tail goes over the obstacle first and the middle of the board lands on it, crossways.',bal:'Front foot near the nose, the edge between your trucks. Speed carries you.',out:'At the end, press the nose with your front foot to lift the back wheels over and come back in.',x:[['Not enough slide','Carry more speed.'],['Back wheels catch on exit','Press the nose harder to lift them.']]});
AS('bsnose',{lock:'Approach almost parallel. Ollie frontside about 90, like half a fs 180, aim the nose at the edge and lock it at 90.',bal:'Once locked, put your weight onto the nose and keep it balanced.',out:'At the end, push the nose forward to straighten out and roll away. Or pop the nose slightly and turn off the side with your shoulders and back foot.',x:[['Stuck','You didn\'t lock at a full 90.'],['Stick and fall forward / slip out back','Balance your weight on the nose.']]});
AS('fsnose',{lock:'Approach almost parallel. Ollie backside about 90, like half a bs 180, so the nose lands on the edge, locked at 90.',bal:'Put your weight onto the nose.',out:'Push the nose forward to straighten out, or pop the nose slightly and turn off the side with your shoulders and back leg.',x:[['Stuck','Lock at a full 90.']]});
AS('bstail',{lock:'The ledge is behind you, on your heel side. Approach almost parallel, ollie, and once you\'re above the ledge turn your hips backside 90 so the tail locks on the edge.',bal:'Put your weight onto the tail, then keep it centred so you don\'t slip out.',out:'Come out to regular or fakie, or pop off the side with a small pop of the tail.',x:[['Slip out','Centre your weight over the tail.']]});
AS('fstail',{lock:'Approach at an angle. Ollie before the edge, snapping the tail up onto it, then turn frontside so the tail lands on top. Aim to reach the edge, not jump over it.',bal:'Front foot over the front bolts, weight on the back foot on the tail. Stay balanced on the back foot.',out:'Let the front wheels drop and shift your weight to the front foot, or ollie out.',x:[['Miss the edge','Practise ollie to tail stall on a curb first.'],['Sticks','Wax it. The tail has a small sliding surface.']]});
AS('crook',{feet:'Ollie feet.',lock:'Approach parallel with good speed. Pop high enough to clear the edge, and steer the front truck onto it with your shoulders. Land with all your weight on the front foot, locking the front truck and wheel on the edge. The tail angles away.',bal:'Lift your back foot slightly and hold it, controlling the grind with the back foot. Watch your landing.',out:'Nollie out at the end, stay level, land with all four wheels at once, knees bent.',x:[['Slide off','Land with all your weight on the front foot.'],['Messy landing','Stay level when you nollie out.']]});
AS('fscrook',{feet:'Ollie feet, front foot slightly toward the front bolts.',lock:'Approach almost parallel and ollie onto the edge. Grind on the front truck with the board angled off to the side, the wheel on top of the edge.',bal:'All your weight onto the front truck.',out:'At the end, push the board out with the front truck still on top.',x:[['Harder than bs crooks','Normal. Learn the bs crook first.']]});
AS('smith',{lock:'The back truck grinds. The front truck dips down below the edge on the side you came from.',bal:'Weight over the back foot. On a ledge lean on your toes, on a rail lean on your heels.',out:'Lift the tail slightly so the nose comes up, and come out.'});
AS('fssmith',{feet:'Ollie feet.',lock:'Ollie up like a fs 50-50. The back truck grinds. Push the front truck sideways and down beside the edge, with your front leg stretched out.',bal:'All your weight on the back truck. Lean slightly away from the edge. On a ledge lean on your toes, on a rail lean on your heels. Keep your body tense.',out:'At the end, lift the tail slightly so the nose rises and come out.',x:[['Fall back','Weight on the back foot, but not past it.']]});
AS('feeble',{lock:'Approach like a boardslide, at a sharper angle, with the edge behind you. Ollie high enough for the front truck to clear the edge. The back truck grinds and the front truck hangs over the far side.',bal:'Weight on your back heel, centred over the rail.',out:'Near the end, shift your weight back slightly, lift the board and straighten it to ride away.',x:[['Front truck catches','Ollie higher so it clears.']]});
AS('fsblunt',{lock:'Approach almost parallel and ollie high enough for the back truck to clear the edge. Turn only your hips backside about 90, shoulders still facing the way you slide. Tail and back wheels land on top of the edge.',bal:'Weight on the tail, lean slightly away from the edge, board as vertical as you can.',out:'Pop out, or go on to fs smith once the slide is locked.',x:[['Slip out','Weight on the tail and the board more vertical.'],['Scared','Practise ollie to blunt stall first.']]});
AS('bsblunt',{lock:'Approach almost parallel and ollie high enough for the back truck to clear the edge. Turn your hips frontside about 90, shoulders facing the way you slide. Tail and back wheels land on top.',bal:'Weight on the tail, lean slightly away from the edge, board as vertical as you can.',out:'Turn your hips back straight and roll away, pop out, or turn to fakie.',x:[['Slip out','Weight on the tail, board more vertical.'],['Stuck','Not enough speed.'],['Too hard','Learn bs tailslides and bs boardslides first.']]});
// Grind definitions from Wikipedia (lock only, steps still unchecked)
AS('salad',{lock:'Like a 5-0, the back truck grinds, but the front truck sits over the far side of the edge.'});
AS('suski',{lock:'A raised smith: the back truck grinds and the front truck points toward your side of the edge without dropping down.'});
AS('overcrook',{lock:'Like a crooked grind on the front truck, but the tail is angled over the far side of the edge.'});

const OS=(id,st,x)=>{L.O[id]={s:st,x}};
OS('manual',[['Spot','Smooth flat ground. Roll with moderate speed.'],['Feet','Back foot on the tail, covering its edge. Front foot over the front truck. Knees slightly bent.'],['Lift','Gradually shift weight onto your back foot while leaning your upper body forward. The front wheels lift.'],['Balance','Keep your centre of gravity over the middle of the board and make small weight adjustments.'],['Set down','Shift your weight back to the front foot and stand up straight. The nose drops.']],
 [['Fall backwards','You leaned back. Lean your upper body forward while you weight the tail.'],['Tail scrapes','Less weight on the back foot.'],['Only a couple of seconds','Normal at first.']]);
OS('nose-manual',[['Feet','Front foot squarely on the nose. Back foot near the tail, by the back bolts.'],['Speed','Roll slowly on smooth ground.'],['Lift','Knees slightly bent, elbows up and out. Press down on the nose so the tail rises.'],['Balance','Bring the tail up until your weight is over the front wheels. Balance with arms and hips. Adjustments are harder here because the board is behind you.'],['Set down','Let the tail drop and roll away.']],
 [['Board dips over','You went too far. Normal at first.'],['Can\'t find it','Do slow, long fs 180 kickturns on the nose. They put you in a nose manual.']]);
OS('nocomply180',[['Feet','Front foot near the front bolts, between ollie and kickflip spot. Back foot in the middle of the tail. Roll slowly.'],['Wind up','Build momentum with your shoulders. You don\'t need to crouch much.'],['Step off','Your front foot leaves the board and touches the ground briefly, far enough away that the board won\'t hit your leg.'],['Pop and turn','Your back foot pushes the tail down and forward and stays on it, guiding a frontside 180. Head and shoulders turn with it.'],['Jump back on','Jump and get your front foot back on as the board comes round. Land on the bolts.'],['Roll away','You roll away fakie.']],
 [['Board flips','Your front foot was turned too much, like a kickflip.'],['Board gets away','Keep your back foot on the tail the whole time.'],['Board hits your foot','Step your front foot further out of the way.'],['Front foot gets back late','Get it on before the board comes down.']]);
OS('boneless',[['Crouch','Roll in ollie position and crouch with your legs, not your back.'],['Grab','Back hand reaches down: fingers under the deck, thumb on top, holding the toe edge between your feet.'],['Plant','Take your front foot off and plant it on the ground, weight onto it.'],['Lift and jump','Raise the front wheels and your arm, pop the tail with your back foot, and hop off the planted foot in one motion.'],['Land','Pull your front foot back on, let go, and land with both feet on the deck.']],
 [['No height','Jump properly off the planted foot.'],['Back hurts','Crouch with your legs.']]);
OS('dropin',[['Set up','Wheels over the coping, tail resting on it. Hold it with weight on your back foot.'],['Front foot','Put your front foot on the board.'],['Commit','Lean in and commit fully.'],['Balance','As the front wheels hit the wall, spread your weight evenly between both feet.'],['Roll away','Ride down and away.']],
 [['Fall backward','You kept your weight on the back foot. Lean in.']]);
OS('axle',[['Approach','Come at the coping like a normal pump, with enough speed to ride up the whole transition.'],['Turn','As your front wheels leave the top, turn your shoulders and kickturn only 90.'],['Lock','Back truck onto the coping first, then the front truck.'],['Stall','Stand up in it, weight centred over both trucks. Pause a second or two.'],['Come in','Turn back toward the ramp leading with your shoulders. Lift the front truck first, then come off the back truck. Four wheels down and pump away.']],
 [['Sloppy kickturn','Make it a real pause.'],['Over-turned','Only 90.'],['Can\'t reach it','More speed.'],['Off-centre','Keep your weight over the trucks.']]);
OS('tailstall',[['Approach','Roll up the ramp fakie with enough speed, built by pumping.'],['Stall','At the top lift the front wheels and set the tail on the coping. Back leg extends to tap the tail, front leg bends to lift the wheels.'],['Balance','Upper body barely moves. Shift up and over the coping if you can.'],['Drop in','Drop back in, like a drop-in, and roll away.']],
 [['Can\'t reach','More speed and pumping.'],['Scared to lift the wheels','Just tap the tail and drop back in at first.']]);
OS('rock',[['Approach','Ride straight up, board at 90 to the coping.'],['Rock','Light tail pressure lifts the front wheels over the coping. Then shift onto your front foot so the middle of the board rocks on it.'],['Come back','Shift back to your back foot, putting weight on the tail so the front truck clears the coping.'],['Roll away','Roll back down fakie.']],
 [['Fall backwards','Don\'t shift too far back.'],['Front truck hangs up','Weight the tail as you come back.']]);
OS('fsrock',[['Approach','Ride straight up with the board at 90 to the coping. Learn it on a mini ramp first.'],['Rock','Lift the front wheels slightly to clear the lip. Straighten your front leg to push the nose out. Bend your back leg, only your toe on the tail. The board stalls on its middle.'],['Turn','Pivot frontside as you come back in, like a fs kickturn.'],['Come in','Lift the front wheels so they clear the coping and ride away regular.']],
 [['Front wheels hang up','Lift them more on the way back in.']]);
OS('blunt',[['Approach','Ride up the quarter with enough speed, ollie feet. Shift your weight back just before the board reaches the coping.'],['Lock','As the back truck leaves the ramp, the tail and back wheels lock on top of the coping.'],['Hold','Weight on the tail, lean back over the back truck, board as vertical as you can.'],['Pop out','Push down hard on the tail and do the ollie motion, popping away from the coping so both trucks land back in the ramp.'],['Roll away','Ride down fakie.']],
 [['Slip out','Keep the board more vertical and lean back more.'],['Hang up','Pop away from the coping.'],['Not ready','Learn pivot to fakie and blunt stalls on a curb first.']]);
OS('powerslide',[['Speed','Build some speed first. A little downhill helps.'],['Feet','Front foot over the front bolts, back foot on the edge of the tail. Wider stance for control, knees bent.'],['Slide','Keep your head over the board. Push the board about 90 sideways with your back foot while your front foot anchors the pivot. Your body twists forward so you briefly ride backward.'],['Out','Ease off the back foot and let the board come back straight.']],
 [['Won\'t slide','Don\'t press down with full weight. Unweight slightly.'],['Front foot too far forward','Keep it over the bolts, not near the nose.'],['Fall when it slows','Stay centred and bend your knees.']]);
OS('bs-air',[['Approach','Ride up the wall like a kickturn.'],['Grab','As the front wheels lift, front hand grabs the heel side of the nose, under your front foot. Back foot stays on.'],['Turn','Don\'t pivot on the wall. Let your speed carry you over the lip and turn the 180 in the air.'],['Land','Keep your knees bent until the wheels clear the coping, then extend and set all four wheels on the ramp.']],
 [['Hang up on the coping','Keep your knees bent longer.'],['Pivoting on the wall','Turn in the air instead.']]);
Object.assign(L.T['hardflip'],{s:[['Feet','Front foot in kickflip position, mid-board or near the front bolts. Back foot in fs shove-it position, ball of the foot on the outside of the tail.'],['Pop','Pop like a fs pop shove-it.'],['Push and flick','Back foot pushes the tail forward. Front foot kicks out sideways or slightly behind you, not over the nose. The board flips while turning.'],['Open up','Bend your knees to keep your legs clear of the board.'],['Catch','Catch on the bolts once it\'s level.'],['Land','Land on the bolts.']],x:[['Hits your legs','Bend your knees and get your legs clear.'],['Too hard','Learn kickflips and fs pop shove-its first.']]});
Object.assign(L.T['fs-bigspin'],{s:[['Feet','Back foot in the heel-side pocket of the tail, heel angled about 45 toward the front foot. Front foot just in front of the front bolts, toes slightly off, like a heelflip.'],['Wind up','Shoulders wound slightly while still facing forward.'],['Pop','Snap the tail down hard, don\'t scoop. Then give it a small forward nudge.'],['Turn','Your shoulders turn frontside 180 as the board goes 360.'],['Catch','Catch with your front foot as it comes round. If you\'re low, turn with it and pivot off the nose.'],['Land','You roll away switch.']],x:[['Board flips','You scooped. Snap instead.'],['Board ends up behind you','Add the forward nudge.'],['Landing feels wrong','Practise riding switch.']]});
Object.assign(L.T['fs-360'],{s:[['Feet','Fs 180 feet, back foot about an inch further back for more pop.'],['Wind up','Wind your upper body up more than for a 180.'],['Pop and unwind','Unwind hard and snap the ollie as your shoulders line up with the board.'],['Finish','It often stalls at 180 to 270. Guide the rest with your front foot, back foot staying on the tail.'],['Land','Spot your landing and land as straight as you can.']],x:[['Stops at 180-270','Normal at first. Unwind harder.'],['Board gets away','Keep your back foot on the tail.']]});
Object.assign(L.T['bs-360'],{s:[['Feet','Bs 180 feet: back foot over the tail, front foot near the centre or just behind the front bolts.'],['Wind up','Bend your knees and wind your shoulders up a lot.'],['Pop and unwind','Pop, and about a quarter of the way round unwind your arms. That carries you to about 270.'],['Finish','Pivot or revert the rest of the way. That\'s normal when learning.'],['Land','Land over the bolts.']],x:[['Stops at 270','Normal at first. Pivot the rest.'],['Not ready','Get solid bs 180s first.']]});
const STANCE_SRC={nollie:['Nollie stance','Front foot on the nose, doing the pop: press the nose down. Back foot slides from about the middle of the board back toward the tail. Closer to the middle gives more height but less stability. Every step below works with your feet swapped like that.'],
 fakie:['Rolling fakie','Same stance, rolling backwards, so the tail leads. Look where you\'re going. Pop the tail as normal.'],
 switch:['Switch stance','Your other foot forward, nose leading. Every step below is the same, mirrored. Expect it to feel like learning again.']};
Object.assign(STANCE,STANCE_SRC);
STFIX.nollie=['Nollie wobbly','Back foot too far forward. Move it back a little.'];
STFIX.fakie=['Hard to control','Practise rolling fakie on flat before trying tricks.'];
STFIX.switch=['Feels impossible','Normal. Start with switch ollies.'];
// ---------- Sourced common problems: [what you see, why it happens ('' if the source gives no cause), fix, source] ----------
const BR='Braille',SD='skatedeluxe',MC='MasterClass',SIQ='SkateIQ',ST='Surfertoday',SW='Sidewalk',EM='Empire',HK='Human Kinetics',DS='Dose',SH='skateboardhere',IV='Ivan\'s 360 tips';
L.PROB={
'a:ollie':[['Ollie stays low, board barely leaves the ground','Back foot stays planted like an anvil, or the tail isn\'t snapped hard enough','Pop with a sharp ankle hop. Practise snapping the tail with the wheels in a sidewalk crack.',BR],
 ['Nose doesn\'t come up, ollie is flat','Front foot slides flat, or isn\'t sliding up at all','Roll the front foot onto its outside edge and drag it up toward the nose. The wear should show on the side of your shoe.',BR+', '+DS],
 ['Board doesn\'t level out in the air','Knees don\'t come up','Bring your knees up toward your chest so the board stays under you.',BR],
 ['Board shoots out on landing','Leaning back','Extend your legs to meet the ground, bend to absorb, keep your weight forward over the board.',BR+', '+DS]],
'a:kickflip':[['Board flips away from you','You flick down instead of up and out','Flick up and out off the nose corner, not down.',BR],
 ['Board runs out in front or twists','The back truck never gets higher than the front during the pop','Drill ollie to land on the nose: pop, drag the front foot back under you, set it on the nose.',SIQ],
 ['Board doesn\'t flip, front foot just slides','Too much focus on the front foot, the back foot isn\'t helping','Pull the tail back as you pop so the nose rises into your front foot.',SIQ],
 ['Board flips higher than your feet, you never land on it','You let the board come up instead of jumping above it','Jump high and keep the board low so your feet stay above it.',SIQ],
 ['Weak or awkward flick','Chest faces the toe side, or the flick is purely sideways','Turn your chest a little toward the nose and aim the flick with your big toe.',BR+', '+SIQ],
 ['Low pop','Back foot flat on the tail','Ball of the back foot on the tail, heel raised.',BR]],
'a:heelflip':[['Board lands behind you','You jump forward instead of up','Lean back slightly toward your heels and stay upright.',BR],
 ['Board flies away or won\'t start flipping','Kick goes the wrong way','Kick out diagonally forward toward the toe side.',MC],
 ['Board doesn\'t catch on the heel','Too little heel on the board','Toes hang off the toe edge, heel firmly on the board.',MC+', '+BR],
 ['Board flips slowly and you miss the landing','Feet too far apart, slow flick','Move the front foot a bit closer to the back foot.',BR],
 ['Board can\'t finish the flip','Back foot comes up too low','Lift your back foot high after the pop, knees toward your chest.',BR],
 ['Stepping off on landing','Stiff knees','Land with your knees bent.',BR]],
'a:bs-shove':[['Board flips under you or spins too far','You flick the back foot too hard','Use less force. It doesn\'t take much to pop and turn it.',BR],
 ['Board flips or turns away from you','Front foot too high or too far to the side, so it can\'t catch','Keep your front foot directly above the board.',BR],
 ['Can\'t get the rotation','Skipped the plain shove-it','Land regular shove-its first, then add the pop: scoop down and back.',BR],
 ['Spins too far / not far enough','Push too hard / too soft','Push lighter to stop over-spinning, firmer if it stops short.',MC],
 ['Board has no room to spin','Legs too straight','Bend your knees as it rises.',MC]],
'a:fs-shove':[['Board flips or lands primo','Board tilted during the pop, or front foot drifted away','Keep the board flat and the front foot close above it.',BR],
 ['Turns into a backside-style scoop','Back foot on the toe side, scooping back','Ball of the back foot on the heel side of the tail. Pop straight down and nudge forward.',BR],
 ['Hard to land','Rolling too slowly','Use a little or medium speed.',BR]],
'a:fs-180':[['You ollie then try to swap your feet round','No shoulder turn','Turn your head and shoulders during the ollie. That is the key.',BR],
 ['Landing feels wrong','You roll away backwards (fakie)','Get comfortable riding fakie first.',BR]],
'a:fs-flip':[['Board short of 180','Common on this trick','Get the full flip and catch with the back foot. If the 180 is short, go back to the practice steps.',BR],
 ['Board hits the front foot','The back foot pushes the board into it','Drill flicking the front foot out of the way fast.',BR],
 ['Can\'t land it','Stiff hips','Loosen up and stretch before and after sessions.',BR],
 ['Land on the nose and pivot','Turn not finished','Fine as a step. Pivot less each time.',BR]],
'a:bs-flip':[['Land primo','Flip not finished','Get the full flip and catch with the back foot.',BR],
 ['Board hits your shins','Weak front-foot flick','Commit and flick properly.',BR],
 ['Landing is blind','Your back foot lands where you can\'t see','Bend your legs and keep your hips loose to absorb it.',BR]],
'a:fs-heel':[['Board lands behind or in front of you','You jump forward, or put your feet down before the flip is done','Let your shoulders guide your legs. Lift your legs instead of jumping forward.',BR],
 ['Only the front foot lands, back foot touches the ground','Not committing, or uncomfortable turning','Use a fs pop shove-it motion with the back foot instead of popping straight up.',BR],
 ['Rotation not finished in the air','','Land at about 90 on the front wheels and pivot the rest. Reduce the pivot over time.',BR]],
'a:varial-flip':[['Board over- or under-turns','Scoop too strong','Pop mostly down with only a slight nudge. The scoop needs little force.',BR],
 ['Board flips too slowly','','Flick forward off the board like a karate kick, and stand a bit more toward the heel side.',BR],
 ['Back foot misses the board','','Lift the back foot high so it can come down on the board.',BR]],
'a:360-flip':[['Land in front of the board or on the nose','Leaning forward','Back straight, lean back slightly, open your shoulders like a kickflip.',BR],
 ['Over-flips or under-spins','Too much focus on the front foot','Light flick. Put the effort into the back-foot scoop.',BR+', '+SIQ],
 ['Flips like a kickflip','Flicking off the nose','Flick off the side of the board as it starts spinning.',BR],
 ['Doesn\'t spin all the way','Weak scoop, weight not on the back foot','Weight on the back foot, toes curled round the tail edge, scoop hard. Practise the scoop on its own.',BR+', '+SIQ],
 ['Board drifts away','Not jumping with it','Jump with the board and stay over it.',BR]],
'a:varial-heel':[['Board lands behind you','Hunched over and leaning onto your toes, so you jump in front of it','Back straight, shoulders in line with the bolts, chest forward.',BR],
 ['Timing feels off','Back foot does the whole spin like a fs shove','Pop almost straight up, about 45 frontside, and let the front foot finish.',BR],
 ['Board turns too slowly and hits the ground','Feet don\'t match how the board rotates','Adjust how far apart your feet are and how far your toes hang off.',BR],
 ['Flip comes from the heel','','Flick with your pinky toe off the toe-side pocket of the nose, not the heel.',BR],
 ['Landing on one foot','Knees don\'t come up, or you hesitate','Bring both knees up after the pop and commit.',BR]],
'a:hardflip':[['Board stops dead against your front leg','Front foot stays in the way as it comes up','Practise: pop, step off with the back foot, land on the front foot. It teaches the flick-and-clear.',BR],
 ['Lands primo or grip down','Flick too hard or, more often, not hard enough','Adjust the front foot and flick a bit harder.',BR],
 ['Board goes behind you','Back foot stops after the pop','Keep pushing the back foot forward after the pop.',BR]],
'a:inward-heel':[['Turns into a 360 shove-it','Too much back foot','Scoop softer.',BR],
 ['Board comes up between your legs','Flicking up or down','Flick straight out to the side, toward the tail.',BR],
 ['Board ends up in front of you','','Jump forward with it.',BR]],
'a:laser':[['Board won\'t stay under your feet','Flick and shove out of balance','Give more to the back-foot shove. Practise a fs shove-it stepping off, then add the heelflip.',BR],
 ['Rotation slows or cancels','Flicking forward with a stiff ankle, or at the wrong moment','Wait until the board reaches about 90, then bend the ankle and flick the way it is spinning.',BR],
 ['Board flies behind you','Jumping forward','Jump straight up.',BR]],
'a:bigspin-flip':[['Slip out on landing','Shoulders didn\'t finish the turn','Wind up your shoulders before the pop and keep your back straight.',BR],
 ['Board lands primo or upside down','Flip not learnt yet','Practise stepping off with the back foot and landing with only the front foot.',BR],
 ['Scoop is off','Over-scooping or popping straight down','Use a diagonal chop between a scoop and a pop, like your bs bigspin.',BR]],
'a:fs-bigspin':[['Board flips','You scooped','Snap the tail down hard instead.',BR],
 ['Board ends up behind you','No forward nudge','Add a small forward nudge after the snap.',BR],
 ['Rotation not finished','','Land on the nose and pivot. Curbs and small ledges give extra hang time.',BR]],
'a:fs-360':[['Stalls at 180 to 270','Normal when learning','Unwind harder. Guide the rest with the front foot, back foot on the tail.',IV]],
'a:bs-360':[['Stalls around 270','Normal when learning','Pivot or revert the rest.',IV]],
'g:5050':[['Board gets knocked out from under you','Landed too far onto the far side of the trucks','Land on top with the wheels against the edge.',ST],['Board slides around','Wheels not locked against the edge','Lock the wheels against the edge.',ST]],
'g:nosegrind':[['Nose or tail touches the ledge','Weight not over the front truck','Shift your weight onto the front truck.',SD],['Hard to come out','Too much speed','Go slower. Nosegrinds are easier to exit slower.',SD]],
'g:fsnosegrind':[['Nose or tail touches the ledge','Weight not over the front truck','Shift your weight onto the front truck.',SD]],
'g:bsnose':[['Stuck on the ledge','Nose not locked at a full 90','Lock it at 90.',SD],['Stick and fall forward, or slip out back','Weight not balanced on the nose','Balance your weight on the nose.',SD]],
'g:fsnose':[['Stuck on the ledge','Nose not locked at a full 90','Lock it at 90.',SD]],
'g:bstail':[['Slip out','Weight not centred','Centre your weight over the tail.',SD]],
'g:fstail':[['Miss the edge','','Practise ollie to tail stall on a curb first.',MC],['Sticks','Small sliding surface on the tail','Wax it.',MC]],
'g:board':[['Slip out','Leaning back','Lean slightly forward.',BR+', '+ST],['Faceplant','Leaning too far forward','Stay centred over the rail.',ST]],
'g:fsboard':[['Board blocks on the edge, or breaks','Ollied too high','Just high enough to clear it.',EM],['Fall back or slip forward','Weight not centred on top','Centre your weight on the obstacle.',EM]],
'g:crook':[['Messy landing out','','Stay level when you nollie out, all four wheels down at once.',SW]],
'g:fsblunt':[['Slip out of the blunt','Weight off the tail or board not vertical','Weight on the tail, board as vertical as you can.',SD]],
'g:bsblunt':[['Slip out','Board not vertical, weight off the tail','Weight on the tail, board vertical.',SD],['Stuck on the ledge','Not enough speed','More speed.',SD]],
'o:manual':[['Fall backwards','Leaning back while weighting the tail','Lean your upper body forward as you weight the back foot.',MC],['Tail scrapes','Too much weight back','Ease off the back foot.',MC]],
'o:nose-manual':[['Board dips over the nose','Went too far','Normal at first. Ease back.',HK]],
'o:nocomply180':[['Board flips','Front foot turned too much, like a kickflip','Keep the front foot straighter.',SD],['Board gets away','Back foot came off the tail','Keep the back foot on the tail the whole time.',SD+', '+ST],['Board hits your leg','Planted foot too close','Step the front foot further out.',SD+', '+ST],['Board too high or out of control','Upper body not turning with it','Turn your head and shoulders with the board.',ST]],
'o:boneless':[['No height','Not jumping off the planted foot','Jump off the planted foot as you lift the board.',SH],['Back strain','Crouching with your back','Crouch with your legs.',SH]],
'o:dropin':[['Fall backward','Weight stays on the back foot','Lean in and commit, weight even over both feet.',MC]],
'o:axle':[['Sloppy kickturn instead of a stall','','Make it a real pause.',SW],['Over-turned','Turned past 90','Only 90.',SW],['Can\'t reach the coping','Too slow','More speed.',SW]],
'o:tailstall':[['Can\'t reach the coping','Not enough speed or pumping','Pump more.',SH],['Hesitate to lift the wheels','Nerve','Just tap the tail and drop back in at first.',SH]],
'o:rock':[['Fall backwards','Shifted too far back','Don\'t lean back so far.',MC],['Front truck hangs on the coping','No tail pressure on the way back','Weight the tail as you come back in.',MC]],
'o:fsrock':[['Front wheels hang up','','Lift them over the coping as you come back in.',MC]],
'o:blunt':[['Slip out of the stall','Board not vertical or not leaning back enough','Keep it vertical and lean back.',SD],['Hang up','Didn\'t pop away from the coping','Pop away so both trucks land in the ramp.',SD]],
'o:powerslide':[['Won\'t slide','Full weight pressing down','Unweight slightly.',MC],['Hard to control','Front foot too close to the nose','Front foot over the bolts.',MC]],
'o:bs-air':[['Hang up on the coping','Legs extended too early','Keep your knees bent until the wheels clear.',MC],['Pivoting on the wall','','Turn in the air instead.',MC]]};
Object.assign(L.T['laser'],{s:[['Feet','Front foot centred, pointing straight across, most of the heel on the board and toes off the toe edge. Back foot in the tail pocket, toes angled about 45 away from the board. Find your own sweet spot.'],['Pop and shove','Pop a fs 360 shove-it with the back foot. Most of the power comes from here.'],['Flick','Wait until the board has turned about 90, then bend your front ankle and heelflip it in the direction it is spinning.'],['Stay up','Jump straight up, not forward.'],['Catch and land','Catch it and land on the bolts.']],x:[]});
Object.assign(L.T['bigspin-flip'],{s:[['Feet','360 flip feet: ball of the back foot near the toe-side edge of the tail, toes curled over. Front foot mid-board, angled, just below the front bolts.'],['Wind up','Wind your shoulders up before the pop.'],['Pop','A diagonal chop, between a scoop and a pop, like a bs bigspin.'],['Turn and flick','Your body turns bs 180 with the board. At about 90, flick off the heel side near the middle and follow through.'],['Land','Back straight, land with your shoulders fully turned.']],x:[]});
// ================= AUDIT v3: every shown lesson is rebuilt from trick tips. Unsourced tricks get a definition only. =================
const A3=(id,s)=>{L.T[id]={s,x:[]}};const O3=(id,s)=>{L.O[id]={s,x:[]}};
A3('ollie',[['Feet','Ball of your back foot on the tail with the toes just hanging off. Front foot just behind the front bolts, angled a little toward the nose. For higher ollies, set the front foot a bit further back.'],
 ['Crouch','Bend your knees and stay centred over the board. Leaning back sends the board forward, leaning forward makes it nose-dive.'],
 ['Pop','Snap the tail into the ground with a sharp hop from your back ankle. Don\'t leave the back foot planted on the tail like an anvil.'],
 ['Slide','As the tail hits, roll your front foot onto its outside edge and drag the side of your shoe up the grip toward the nose, in a straight line. Push it forward at the same moment your back foot lifts. Your shoe should wear on that side.'],
 ['Knees up','Pull both knees toward your chest so the board rises with you and stays under you, just in front.'],
 ['Land','Extend your legs to meet the ground, then bend your knees to soak it up. Keep your weight forward over the board, not leaning back.']]);
A3('kickflip',[['Feet','Back foot: ball of the foot in the middle of the tail, heel raised, not flat. Front foot: just behind the front bolts at about 45 degrees, heel hanging off the heel edge, toes pointing toward the toe-side pocket of the nose.'],
 ['Body','Chest turned a little toward the nose, shoulders square to the bolts. Not facing the toe side.'],
 ['Pop','Pop like an ollie, and pull the tail back as you pop so the nose rises into your front foot.'],
 ['Flick','Slide the front foot up and flick it off the heel-side corner of the nose with your ankle, up and out, not down. Aim with your big toe.'],
 ['Stay above it','Keep the front foot above the board after the flick instead of dropping it to the ground. Jump high and let the board flip low, under your feet.'],
 ['Catch','When you see the grip, bend your back knee and catch it with your back foot, then set the front foot down.'],
 ['Land','Land on the bolts with your knees bent.']]);
A3('heelflip',[['Feet','Front foot about as far up as for an ollie, toes hanging slightly off the toe edge, heel firmly on the board. Back foot in the tail pocket nearer the heel edge, on the ball of the foot, heel turned a few degrees toward the front foot.'],
 ['Posture','Stand up straight, back straight as you bend your knees, chest facing out, not down at the grip.'],
 ['Pop','Press the ball of the back foot into the tail as you bend, then pop hard and jump high like an ollie.'],
 ['Kick','Slide the front foot up and kick out diagonally forward toward the toe side, off the toe-side edge of the nose. The pinky-toe side of the foot does most of the flick, with the heel catching the edge.'],
 ['Knees up','Lift your back foot high after the pop and bring both knees toward your chest so the board can finish flipping.'],
 ['Catch and land','Watch the board and stomp the bolts as it comes under your feet. If it flips slowly, wait until the last moment. Bend your knees on landing.']]);
A3('bs-shove',[['Feet','Back foot centred on the tail, toes slightly hanging off the toe side. Front foot near the front bolts, about 45 degrees is fine.'],
 ['Scoop','Pop and scoop the tail down and back with your back foot. It takes very little force.'],
 ['Front foot','Keep your front foot directly above the board, not too high and not off to the side. As the board turns, it is there to stop it.'],
 ['Catch and land','Catch the board under you after a half turn and land on the bolts.']]);
A3('fs-shove',[['Feet','Back foot near the tip of the tail with the ball of the foot in the heel-side pocket. Front foot just below the front bolts, fairly straight.'],
 ['Speed','Roll at a little to medium speed. Too slow makes it harder.'],
 ['Pop','Pop straight down and nudge the tail forward in front of you. Not a backward scoop.'],
 ['Front foot','Keep the board flat and your front foot close above it as it turns.'],
 ['Catch and land','Catch it with your front foot after the half turn and land on the bolts.']]);
A3('bs-360-shove',[['Feet','Front foot in the middle, just before the front bolts, with a good amount of it on the board. Back foot on the tip of the tail, ball of the foot pressing the centre, toes barely off.'],
 ['Body','Shoulders parallel to the board, chest facing your toes, lined up with the bolts. Not opened like a 360 flip.'],
 ['Pop and scoop','Pop straight down with a slight backward scoop from the back foot, keeping the board flat.'],
 ['Let it spin','Bend your back knee so the board can turn a full 360 under you. Keep the front foot over the board as a failsafe.'],
 ['Land','Extend your back knee, land on the bolts and ride away.']]);
A3('fs-360-shove',[['Feet','Ball of the back foot on the tail. Front foot fairly flat between the middle of the board and the front truck, with most of your weight on it. Slight crouch.'],
 ['Pop','Press the tail down as hard as you can. As it hits, jump with both feet and snap the board forward with the back foot. Much more force than a fs shove-it.'],
 ['Spin','Jump high enough that the board has time to turn 360 under you.'],
 ['Catch','Put your front foot over the front truck to stop the spin, then the back foot.'],
 ['Land','Feet over the trucks, upper body centred, small crouch to absorb.']]);
A3('fs-180',[['Feet','Ball of the back foot on the very tip of the tail. Front foot near the front bolts like an ollie, toes can hang off a little.'],
 ['Wind up','Just before the pop, start turning your upper body frontside. Your hips and legs will follow.'],
 ['Pop and turn','Pop an ollie while already slightly turned. As the front foot slides up, turn your head and shoulders round toward your heel side. Don\'t ollie first and then try to swap your feet round.'],
 ['Finish','If you can\'t get all the way, land on the nose and pivot the last bit. The front wheels often touch first.'],
 ['Land','Bend your knees and roll away switch. Committing to the shoulder turn gives a smooth roll-away.']]);
A3('bs-180',[['Feet','Front foot in ollie position. Back foot centred on the tail, on the ball of the foot, not flat.'],
 ['Wind up','Back straight, bend down, and twist your body slightly to build momentum.'],
 ['Pop and turn','Pop and drag the front foot up toward the nose. Just before the tail hits the ground, turn your head and shoulders backside. At the peak they should be about 90 round.'],
 ['Finish','Follow through the last 90 by bringing your hips and legs round so the board stays under your feet.'],
 ['Land','Knees bent, land switch and roll away. Drill: ollie, land on the nose and pivot the rest, pivoting less each time.']]);
A3('varial-flip',[['Feet','Back foot in the tail pocket. Front foot just below the top bolts at about 45 degrees, standing a bit toward the heel side so it flips faster.'],
 ['Pop','Pop mostly straight down with only a slight nudge of the back foot to turn the board about 180. The scoop needs very little force.'],
 ['Flick','Flick the front foot forward off the board like a karate kick.'],
 ['Body','Keep your back straight, like a kickflip.'],
 ['Catch and land','Lift your back foot high so it can come down on the board, catch, and land.']]);
A3('360-flip',[['Feet','Back foot on the tail with your weight on it, toes curled slightly round the tail edge. Front foot loose for a light flick.'],
 ['Body','Back straight, lean back slightly and open your shoulders a bit, like a kickflip.'],
 ['Scoop','Scoop hard with the back foot. The scoop does the work.'],
 ['Flick','Only a light flick, off the side of the board as it starts to spin. Not off the nose like a kickflip.'],
 ['Stay over it','Jump with the board and stay over it.'],
 ['Catch and land','Spot it as it comes round, catch with your front foot, then extend the back knee and land the back foot on the board.']]);
A3('varial-heel',[['Feet','Front foot around the middle, just in front of the front bolts, big toe slightly off the edge, ball of the foot on the board. Back foot diagonal on the heel-side pocket, heel pointing toward your front foot.'],
 ['Posture','Bend with your legs, back straight, shoulders in line with the bolts, chest forward.'],
 ['Pop','Pop almost straight up, about 45 degrees frontside. Less scoop than you think.'],
 ['Flick','Flick with your pinky toe off the toe-side pocket of the nose, not with the heel. Let the front foot finish the flip.'],
 ['Knees up','Bring both knees up after the pop.'],
 ['Land','Give the board time to finish, then stomp it.']]);
A3('hardflip',[['Feet','Front foot mid-board in kickflip position, toes angled slightly toward the nose, a bit straighter than a kickflip. Back foot with the ball of the foot in the middle of the tail near the heel-side pocket.'],
 ['Pop','Pop straight down and scoop slightly forward as the tail touches down, like a fs pop shove-it. Keep pushing forward after the pop so the board doesn\'t go behind you.'],
 ['Flick','Flick your big toe off toward the front bolts, quick rather than hard. The board comes up between your legs.'],
 ['Clear it','Bend your back knee and bring your knees up so the board can rotate.'],
 ['Catch and land','Catch with the front foot and land on the bolts. Drill: pop, step off with the back foot, land on the front foot.']]);
A3('fs-flip',[['Feet','Front foot in kickflip position near the front bolts, angled. Back foot in the back pocket of the tail, ready to pop forward like a fs 180.'],
 ['Pop','Pop straight down and scoop the back foot forward.'],
 ['Flick and turn','Flick to start the kickflip and turn your head and shoulders frontside at the same moment. Get the front foot clear fast.'],
 ['Catch','Catch at the peak of the flip with your back foot, as in a kickflip.'],
 ['Land','Land softly, not stomping, and roll away. Drill: kickflip to the nose and pivot 180, pivoting less each time.']]);
A3('bs-flip',[['Feet','Front foot in kickflip position near the front bolts, angled across. Back foot in the centre of the tail, ready to pop straight down like a bs 180.'],
 ['Pop and flick','Pop straight down and drag the front foot up toward the toe side, as in a kickflip.'],
 ['Turn','Turn your head and shoulders at the same moment as the pop and flick. Watch the board turn under you.'],
 ['Catch','Catch it with your back foot once it has fully flipped.'],
 ['Land','Land the front foot and swing the back foot round toward where you\'re going to finish the 180. The back foot lands blind, so bend your knees and keep your hips loose.']]);
A3('fs-heel',[['Feet','Front foot about as far up as for an ollie, toes hanging off. Back foot on the corner of the tail in fs 180 position, on the ball of the foot, heel turned a few degrees toward the front foot.'],
 ['Wind up','Front shoulder in front of your chest, back shoulder out to the side and slightly dipped. First turn toward your back shoulder, against the spin.'],
 ['Pop and kick','Then turn toward your front shoulder. As you turn, bend your knees, pop, slide the front foot up and flick the heel off the corner pocket.'],
 ['Let it finish','Let your legs follow your upper body and let the board finish flipping before you catch. Don\'t jump forward or step down early.'],
 ['Land','If you can\'t finish in the air, land the front wheels at about 90 and pivot the rest before setting the back wheels down.']]);
A3('bs-bigspin',[['Feet','Front foot slightly angled near the middle, below the front bolts. Back foot on the tip of the tail, toes barely over the edge.'],
 ['Pop and scoop','Bend your knees, pop, and scoop a 360 shove-it hard with your back foot.'],
 ['Turn','Turn your shoulders with the board, backside. Your feet follow your shoulders.'],
 ['Catch','After the full spin, catch the board with your front foot.'],
 ['Land','You land fakie. Bend your knees and roll away. Drill: pop shove-it, catch the nose and pivot a bs 180 off it.']]);
A3('impossible',[['Feet','Front foot near the middle, just below the front bolts, slightly angled. Its only job is to stay out of the way. Back foot near the middle of the tail, toes well over the edge, heel nearly flush with the heel edge.'],
 ['Weight','Most of your weight on the back foot, just enough on the front to keep the front wheels down.'],
 ['Scoop','Lift the front foot and scoop forward with the back foot, toward where you\'re rolling, so the board wraps round your back foot. Scooping backward turns it into a 360 shove-it.'],
 ['Pull back','Pull your back foot back so it lands on the bolts near the tail, keeping the front foot up until the wrap is done.'],
 ['Land','Put the front foot on, bend your knees and roll away. Drill: front foot on the ground, wrap the board round your back foot standing still.']]);
A3('double-flip',[['Feet','Kickflip setup, but move your front foot further down the board for more leverage.'],
 ['Flick','Do a normal kickflip flick. The longer lever gives the flick about double the power.'],
 ['Catch and land','Catch and land as in a kickflip. If it goes three times, tone the flick down.']]);
A3('body-varial',[['Feet','Both feet on the bolts, not on the nose or tail.'],['Jump','Jump straight up and turn your body a small 180 while the board stays where it is.'],['Land','Land on the board with your knees bent and arms out, weight centred.']]);

// Grinds: lock text already carries the sourced approach, so the generic approach/pop lines are dropped.
const G3=(id,o)=>{if(L.G[id])Object.assign(L.G[id],o)};
G3('5050',{bal:'Once you\'re on, shift your weight to your heels and lean your upper body back a little. Leaning forward makes you fall off the front.'});G3('fs5050',{bal:'Once you\'re on, lean your upper body back a little. Leaning forward makes you fall off the front.'});
G3('50',{feet:'Ollie feet.',lock:'Lift the nose and let the back truck land on the edge. On coping, use your heel to set the back truck down.',bal:'Weight on the back foot, with enough pressure on the back heel to stay balanced.',out:'Shift your weight onto the front foot and come off at the end.'});
G3('smith',{feet:'Ollie feet.',lock:'Ollie up as for a 50-50. The back truck grinds. Dip the nose and front truck down beside the edge, on your side.'});
G3('feeble',{feet:'Ollie feet.',bal:'Weight on your back heel, centred over the edge.'});
G3('fsfeeble',{feet:'Regular ollie stance. Your front leg is fully stretched during the grind.',lock:'Approach at a slight frontside angle at medium speed, not full speed. Ollie with little rotation and land the back truck on the rail with both wheels over the edges. The nose, front truck and front wheels hang down the far side.',bal:'Weight centred over the back truck. Too far back speeds up the slide, too far forward makes you stick and fall forward. Let the nose hang out away from you.',out:'At the end, lift the nose up and toward you, point the board slightly up as the back truck leaves, land and roll away.'});
G3('lip',{feet:'Ollie feet.'});G3('fstail',{feet:'Ollie feet.'});G3('bstail',{feet:'Ollie feet.'});G3('fsnose',{feet:'Ollie feet.'});G3('bsnose',{feet:'Ollie feet.'});G3('bsblunt',{feet:'Ollie feet.'});G3('fsblunt',{feet:'Ollie feet.'});
// Others
O3('nocomply',[['Feet','Back foot on the tail, front foot right up on the nose. Roll at moderate speed, crouch and press on your back foot.'],
 ['Step off','Slip your front foot off the nose and plant it on the ground beside the board, on the heel side. Taking weight off the nose while pressing the tail makes the nose pop up.'],
 ['Pop','Push the tail down and scoop it with your back foot, and jump as the nose rises.'],
 ['Knee catch','As the nose comes up, your back knee catches the board against your lower leg.'],
 ['Land','Your knee sends the board back down. Put your front foot back on the nose, push it down, lean forward and roll away.']]);
O3('rocknroll',[['Approach','Roll into the quarter with enough speed that the front truck gets over the coping but the back truck doesn\'t.'],['Rock','As the front truck goes over, push your front foot out to put weight on the front of the board.'],['Turn','Keep your balance and turn your shoulders the way you want the board to come back round, a 180.'],['Back in','Take weight off the front leg and press the back truck onto the ramp, turning with your shoulders and hips, so the front truck comes out of the rock.'],['Roll away','With both trucks back on the ramp, balance and roll away forward.']]);
O3('fsdisaster',[['Approach','Roll at the coping with enough speed to roll out. Fs 180 ollie feet, wound up. Switch rocks should already feel easy.'],['Pop','Pop at least a board length before the coping, start unwinding and pop the fs 180 up over the coping.'],['Over','Point your back foot up and over the coping and keep the front foot up while you turn.'],['Land','Land the middle of the board on the coping, closer to the front truck, with your foot lined up over the coping. Extend the back leg to set the board down and crouch to absorb.'],['Back in','Stand up, lean back into the ramp, lift the back wheels and switch rock back in.']]);
O3('nosestall',[['Approach','Drop in, pump, and start with more speed than you think. Go straight up at the coping from the flat, like it\'s a curb.'],['Feet','Front foot solidly on the nose, not in pop position. Back foot stays on the board.'],['Stall','As the board tilts up the transition, shift your weight onto the nose and set it on the coping. Keep your back straight so your body goes up vertical.'],['Back in','Count half a second to a second, then drop back in fakie without stopping.']]);
O3('walkdog',[['Feet','Back foot in the centre of the board, facing forward. Front foot on the tail.'],['Start','Roll fakie with your body facing forward.'],['Pivot','Pivot the board while the centre foot keeps pointing forward, so it slides on the board as it turns under it.'],['Step','Set the board down and step forward. Repeat the pivot and step.']]);
O3('railstand',[['Feet','Front foot nearly sideways by the front bolts. Back toes hanging off by the back bolts.'],['Tip','Push down with your front foot to start tipping the board onto its edge.'],['Hook','Hop low and pull your back foot up, hooking the board so it comes up with you.'],['Stand','Land on the wheels on its edge. Practise holding a rail or ledge at first.'],['Out','Tip it back the way it came.']]);
O3('primo',[['Feet','Front foot angled almost parallel to the edge with heavy pressure on the toe. Back foot on the bolts, much of the toe hanging off, toes curled over the edge.'],['Tip','Hop slightly and press sharply on the front foot. As it tips, pull it onto its side with the back foot, which stays in contact.'],['Lean back','Push the board out ahead of you and lean back into the slide.'],['Ride it','Ride the momentum as long as you can.'],['Back over','When most speed is gone, push the board forward with both feet so it tips back onto its wheels.']]);
O3('casper',[['Feet','Front toe in line with the front bolts on the board\'s edge. Back foot hanging off the toe side of the tail.'],['Tip','Rolling fakie, tip the board onto its edge with the front foot and pull it over with the back foot, hopping backward a little.'],['Push','Push down quickly with the front foot while pushing the board ahead. Hook the toe under and get ready to catch.'],['Catch','Your back foot leaves as it flips and comes straight back to catch the tail. Pull the nose up, weight on the back foot. Front foot off the ground fast.'],['Out','Half flip it back over with your front toe, or shove it out.']]);
O3('revert',[['Set up','Roll in ollie position, crouched as for a bs ollie and wound up as for a kickturn.'],['Unweight','Start turning and take the weight off the back wheels without popping the tail.'],['Slide','Scoop the back wheels round on the ground about 180, backside.'],['Roll away','Straighten the board and roll away fakie.']]);
O3('fs-revert',[['Set up','Roll in ollie position, crouched and wound up as for a fs kickturn.'],['Unweight','Start turning frontside and take the weight off the back wheels without popping the tail.'],['Slide','Scoop the back wheels round on the ground about 180.'],['Roll away','Straighten the board and roll away fakie.']]);
O3('wallride',[['Approach','Medium speed, aimed at the wall at about 45 degrees. A straight or parallel approach is harder. This is the backside wallride.'],['Jump on','Steer slightly and ollie toward the wall at that angle. Jump onto it, don\'t bash into it. Lean hard toward your toe side.'],['On the wall','Keep pressure on the heel side of the tail with your back foot the whole time. Front foot stays loose. Hands on the wall are fine.'],['Turn down','At the top, start turning the board round. On the way down keep weight on the back heel and lower the board.'],['Out','Push the front foot so the nose scrapes the ground, level the board and ride away.']]);
O3('slappy',[['Approach','Moderate speed. On a normal curb, come in at a fairly sharp angle. Plan your exit first.'],['Body','Knees bent, weight forward, loose. Feet wide, one on the tail and one above the front bolts.'],['Get up','Just before the curb, lift the nose so the trucks line up with the edge, then skid the tail toward the curb so the board rides up onto it.'],['Grind','Shift your weight onto your front foot as you reach the curb. Lean slightly toward the nose, not too much.'],['Out','Ride off a sloped end, push off, or hop.']]);
O3('body-varial-x',[]);delete L.O['body-varial-x'];
// Definitions for tricks without a full lesson
L.DEF={'a:bigspin-heel':null,'a:heel-sex':null,'a:kick-sex':null,'a:bs-heel':null,'a:fs-bigspin-flip':null,
 'a:ollie-north':['An ollie where you kick your front foot off the nose, the "north" of the board.','skateboardhere'],
 'a:late-flip':['A kickflip done with a second motion of the front or back foot, after or at the peak of an ollie, not during it.','Wikipedia'],
 'a:dolphin':['After an ollie the front foot pushes off the nose so the board turns forward, nearly vertical, end over end.','Wikipedia'],
 'g:willy':['The front truck grinds the edge while the back truck sits below it, on your side. Like a backwards smith.','skateboardhere, Wikipedia'],
 'g:salad':['Like a 5-0, the back truck grinds, but the front truck sits over the far side of the edge.','Wikipedia'],
 'g:suski':['A raised smith: the back truck grinds and the front truck points toward your side without dropping down.','Wikipedia'],
 'g:overcrook':['Like a crooked grind on the front truck, but the tail is angled over the far side of the edge.','Wikipedia'],
 'g:hurricane':['A 180 into a switch over-willy, coming out with slightly less than a 180.','Wikipedia'],
 'g:bsnoseblunt':['The nose and front wheels slide on top of the edge after a 90 ollie, with the board pointing up.','Wikipedia'],
 'g:fsnoseblunt':['The nose and front wheels slide on top of the edge after a 90 ollie, with the board pointing up.','Wikipedia'],
 'o:bonk':['A short tap of the front truck on an obstacle.','MasterClass'],
 'o:bsdisaster':['A backside 180 in the air, landing the middle of the board on the coping before coming back in.','MasterClass'],
 'o:pogo':['Standing on the board held straight up: back foot on the back truck, front foot holding the board on the grip side.','skateboardhere'],
 'o:fastplant':['A high-speed backside foot plant: the back foot plants, you boost, and the foot goes back on the tail.','Wikipedia'],
 'o:fs-air':['An air where your back hand grabs the toe side between your feet while you turn frontside.','skateboardhere'],
 'o:indy':['An air where your back hand grabs the toe-side edge. Often the first grab to learn.','skateboardhere'],
 'o:stalefish':['A heel-side grab where your back hand reaches round behind your back leg.','skateboardhere'],
 'o:tailgrab':['An air where you grab the tail with your back hand.','skateboardhere'],
 'o:pivot':['A kickturn with the back truck on the coping, then rolling back in.','skateboardhere, Wikipedia'],
 'o:handplant':['A one-handed handstand on the coping while your other hand holds the board.','MasterClass'],
 'o:feeblestall':['Like a 50-50 stall, but the front truck reaches over the coping.','Wikipedia'],
 'o:sweeper':['A frontside nose-grab foot plant where your back foot rests on the coping.','Wikipedia']};
const CK=['a:ollie','a:kickflip','a:heelflip','a:bs-shove','a:fs-shove','a:bs-360-shove','a:fs-360-shove','a:fs-180','a:bs-180','a:fs-360','a:bs-360','a:varial-flip','a:360-flip','a:varial-heel','a:hardflip','a:inward-heel','a:laser','a:fs-flip','a:bs-flip','a:fs-heel','a:bs-bigspin','a:fs-bigspin','a:bigspin-flip','a:impossible','a:double-flip','a:body-varial',
 'g:5050','g:fs5050','g:50','g:fs50','g:nosegrind','g:fsnosegrind','g:board','g:fsboard','g:lip','g:bsnose','g:fsnose','g:bstail','g:fstail','g:crook','g:fscrook','g:smith','g:fssmith','g:feeble','g:fsfeeble','g:fsblunt','g:bsblunt',
 'o:manual','o:nose-manual','o:nocomply','o:nocomply180','o:boneless','o:dropin','o:axle','o:tailstall','o:rock','o:fsrock','o:rocknroll','o:fsdisaster','o:nosestall','o:blunt','o:powerslide','o:bs-air','o:walkdog','o:railstand','o:primo','o:casper','o:revert','o:fs-revert','o:wallride','o:slappy'];
// Tricks whose written steps were checked against trick tips. Anything else is labelled unchecked in the app.
L.CHECKED=new Set(CK);
L.STCHECKED=new Set(['reg','fakie','nollie','switch']);
L.isChecked=function(key){const p=key.split('|');if(p[0]==='a')return L.CHECKED.has('a:'+p[2])&&L.STCHECKED.has(p[1]);
 if(p[0]==='g')return L.CHECKED.has('g:'+p[1]);if(p[0]==='c')return L.CHECKED.has('g:'+p[1])&&L.CHECKED.has('a:'+p[3]);if(p[0]==='o')return L.CHECKED.has('o:'+p[1]);return false};
// ---- AUDIT v3 problems: [what you see, why, fix, source] ----
Object.assign(L.PROB,{
 'a:bs-180':[['The board lands behind you','Leaning or hunching forward over the board','Keep your back straight as you crouch and pop.','Braille'],['You step off on landing','Rolling away backwards still feels shaky','Practise rolling fakie until it feels normal.','Braille'],['Weak pop, little height','Back foot flat on the tail','Pop from the ball of your foot, not flat-footed.','Braille']],
 'a:bs-360-shove':[['It turns primo or flips','Toes hanging off the tail, so you push it sideways','Keep the ball of your foot centred on the tail and press straight down.','Braille'],['It only gets round 180 to 270','Chest opened toward the nose, like a 360 flip','Keep your shoulders parallel to the board, chest facing your toes.','Braille'],['Front foot gets in the way','Front foot too far back','Move it up to just before the front bolts.','Braille'],['Board flips over mid-spin','Front foot turned too far','Keep the front foot straighter.','skatedeluxe']],
 'a:fs-360-shove':[['It stops short of 360','Not enough force from the back foot','Press the tail as hard as you can and keep the back foot on until the spin is done.','skatedeluxe']],
 'a:bs-bigspin':[['Board stops short of the full spin','Weak scoop','Scoop the 360 shove-it harder with your back foot.','Braille'],['You turn 180 but the board ends up crossed','Shoulders not turning with the board','Turn your shoulders backside with the board. Your feet follow.','Braille'],['You can only do it with a pivot','Relying on the pivot drill','Use the pivot to learn the feeling, then pivot less each try.','Braille'],['You land it and fall','Rolling away backwards still feels shaky','Practise rolling fakie until it feels normal.','Braille']],
 'a:impossible':[['It spins flat instead of wrapping','Scooping backward','Scoop forward, toward where you\'re rolling.','Braille'],['Both feet land near the nose','Back foot not pulled back after the wrap','Pull the back foot back so it lands near the tail bolts.','Braille'],['Board hits your front foot','Front foot coming down too early','Keep the front foot up until the wrap is done.','Braille']],
 'a:double-flip':[['It goes round three times','Too much flick','Flick a little softer.','Braille']],
 'a:body-varial':[['You come down off the board','Weight off-centre or leaning back','Jump straight up with your weight centred over the bolts.','Braille']],
 'g:5050':[['You miss the edge','Approaching at too steep an angle, so you ollie then have to turn','Come in nearly parallel with only a slight angle.','Braille'],['Board leaves your feet','Pushing it onto the edge too fast','Slow down: pop, let the board come under you, then push it on.','Braille'],['You fall forward off the ledge','Leaning forward after landing','Shift your weight to your heels and lean back a little once you\'re on.','Braille'],['Front truck misses','Aiming with the front truck','Put the back truck on first and let the front follow.','Braille'],['Board gets knocked out from under you','Landed too far onto the far side of the trucks','Land on top with the wheels against the edge.','Surfertoday']],
 'g:fsfeeble':[['It turns into a lipslide','Ollie too low','Ollie higher so the back truck lands on the rail, not the deck.','Surfertoday'],['You shoot off fast','Weight too far back','Centre your weight over the back truck.','Surfertoday'],['You stick and fall forward','Weight too far forward','Centre your weight over the back truck.','Surfertoday']],
 'o:nocomply':[['The board shoots away','Not enough scoop','Push and scoop the tail down harder.','LiveAbout'],['The board barely comes up','Not committing','Pop harder and jump with it.','LiveAbout'],['You lose your front foot','Front foot slow coming back','Put your front foot back on the nose as the board comes down.','LiveAbout']],
 'o:nocomply180':[['Board hits your leg','Popped too flat','Pop it closer to vertical.','RadRat'],['Board flies away','Popped too far out','Guide it round your back foot.','RadRat'],['Board flips','Back foot not centred','Toward the heel makes it heelflip, toward the toes kickflip. Centre the back foot.','RadRat']],
 'o:rocknroll':[['You fall on your back','Leaning too far back','Keep your weight forward over the front foot until you turn.','skatedeluxe']],
 'o:fsdisaster':[['Board snaps','Landing too hard','Land softly, the middle of the board on the coping.','skateboardhere'],['You don\'t reach the coping','Not enough speed','Roll in faster.','skateboardhere'],['Board slides out','Landing near the back truck','Land closer to the front truck.','skateboardhere'],['You can\'t get back in','No switch rocks yet','Learn switch rock to fakie first.','skateboardhere']],
 'o:nosestall':[['You don\'t get on top','Back not straight, body not going up vertical','Stand tall and go straight up the transition.','RadRat'],['You shoot out','Too little speed','Pump more.','RadRat'],['You step off','Too much speed','Come in a little slower.','RadRat'],['You get stuck','Staying too long','Count half a second to a second, then drop in.','RadRat']],
 'o:railstand':[['Board wobbles','Loose trucks','Tighten them.','RadRat'],['You\'re scared to stand on it','Fear of falling','Hold a rail or ledge while you learn it.','RadRat'],['You miss the board','Hopping too high','Hop lower.','RadRat']],
 'o:primo':[['You stop dead','Weight too far forward','Lean back into the slide.','RadRat'],['It doesn\'t slide','Sticky surface','Wax the ground or find a smoother one.','RadRat']],
 'o:revert':[['It doesn\'t come round','Starting it after landing','Start the turn as part of the trick.','skateboardhere'],['Back wheels leave the ground','Popping the tail','Unweight the back wheels without popping.','skateboardhere']],
 'o:wallride':[['You don\'t reach the wall','Approach too straight','Come in at about 45 degrees.','Surfertoday'],['You stall at the top into primo','Not turning','Start turning the board round at the top.','Surfertoday'],['You bounce off','Bashing into the wall','Jump onto the wall instead.','Surfertoday'],['You slide off','Losing heel pressure','Keep heel pressure on the tail the whole time.','Surfertoday']],
 'o:slappy':[['You stop on the curb','Too slow or rough surface','Go a bit faster and wax the curb.','LiveAbout']],
 'o:walkdog':[['Your foot won\'t turn','Shoe sticks to the grip','Let the board turn under your centre foot.','RadRat']]});
L.probKey=k=>{const p=k.split('|');return p[0]==='a'?'a:'+p[2]:p[0]==='g'||p[0]==='c'?'g:'+p[1]:p[0]==='o'?'o:'+p[1]:''};
L.lesson=k=>{const o=lesson(k);if(o){o.checked=L.isChecked(k);o.probs=o.checked?(L.PROB[L.probKey(k)]||null):null;o.def=(L.DEF&&L.DEF[L.probKey(k)])||null}return o};
})(typeof window!=='undefined'?window:globalThis);
